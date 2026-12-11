import { CodeLanguage, LANGUAGE_META, RawExecuteRequest, RawExecuteResponse } from './types';

export interface CloudRunnerEnv {
  provider?: string;
  apiKey?: string;
  apiUrl?: string;
  rapidApiHost?: string;
}

interface WandboxCompilerEntry {
  name: string;
  language: string;
}

let cachedWandboxCompilers: { expiresAt: number; map: Record<CodeLanguage, string> } | null = null;

const FALLBACK_WANDBOX_COMPILERS: Record<CodeLanguage, string> = {
  cpp: 'gcc-head',
  java: 'openjdk-head',
  python: 'cpython-head',
};

function pickBestWandboxCompiler(list: WandboxCompilerEntry[], lang: CodeLanguage): string {
  if (lang === 'cpp') {
    const cppNames = list
      .filter((c) => c.language === 'C++' && !c.name.endsWith('-c'))
      .map((c) => c.name);
    const stableGcc =
      cppNames.find((n) => /^gcc-1[345]\./.test(n)) ||
      cppNames.find((n) => /^gcc-1[12]\./.test(n)) ||
      cppNames.find((n) => n === 'gcc-head');
    return stableGcc || cppNames[0] || FALLBACK_WANDBOX_COMPILERS.cpp;
  }
  if (lang === 'java') {
    const javaNames = list.filter((c) => c.language === 'Java').map((c) => c.name);
    const stableJdk =
      javaNames.find((n) => /^openjdk-jdk-2[1-9]/.test(n)) ||
      javaNames.find((n) => /^openjdk-jdk-17/.test(n)) ||
      javaNames.find((n) => n.startsWith('openjdk-jdk-')) ||
      javaNames.find((n) => n === 'openjdk-head');
    return stableJdk || javaNames[0] || FALLBACK_WANDBOX_COMPILERS.java;
  }
  const pyNames = list.filter((c) => c.language === 'Python').map((c) => c.name);
  const stablePy =
    pyNames.find((n) => /^cpython-3\.1[234]\./.test(n)) ||
    pyNames.find((n) => /^cpython-3\.1[01]\./.test(n)) ||
    pyNames.find((n) => n.startsWith('cpython-3.')) ||
    pyNames.find((n) => n === 'cpython-head');
  return stablePy || pyNames[0] || FALLBACK_WANDBOX_COMPILERS.python;
}

async function resolveWandboxCompiler(lang: CodeLanguage): Promise<string> {
  const now = Date.now();
  if (cachedWandboxCompilers && cachedWandboxCompilers.expiresAt > now) {
    return cachedWandboxCompilers.map[lang];
  }
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 7000);
    const resp = await fetch('https://wandbox.org/api/list.json', { signal: ctrl.signal });
    clearTimeout(timer);
    if (resp.ok) {
      const list = (await resp.json()) as WandboxCompilerEntry[];
      if (Array.isArray(list) && list.length > 0) {
        const map: Record<CodeLanguage, string> = {
          cpp: pickBestWandboxCompiler(list, 'cpp'),
          java: pickBestWandboxCompiler(list, 'java'),
          python: pickBestWandboxCompiler(list, 'python'),
        };
        cachedWandboxCompilers = { expiresAt: now + 30 * 60 * 1000, map };
        return map[lang];
      }
    }
  } catch {
    // Use fallback compiler IDs if list.json lookup times out
  }
  return FALLBACK_WANDBOX_COMPILERS[lang];
}

/**
 * Wandbox saves Java code as prog.java and runs `java prog`.
 * Rewrite `public class Main` / `class Main` cleanly so standard LeetCode / Main.java code runs seamlessly.
 */
function adaptJavaForWandbox(source: string): string {
  // If user/harness defines `public class Main` or `class Main` containing `main(String`,
  // rename class Main -> class prog (non-public or public class prog both work in prog.java)
  if (/\bclass\s+Main\b/.test(source)) {
    return source
      .replace(/\bpublic\s+class\s+Main\b/g, 'public class prog')
      .replace(/\bclass\s+Main\b/g, 'class prog');
  }
  return source;
}

async function runViaWandbox(req: RawExecuteRequest): Promise<RawExecuteResponse> {
  const compiler = await resolveWandboxCompiler(req.language);
  const adaptedCode = req.language === 'java' ? adaptJavaForWandbox(req.code) : req.code;

  const payload: Record<string, string> = {
    compiler,
    code: adaptedCode,
    stdin: req.stdin ?? '',
  };
  if (req.language === 'cpp') {
    payload.options = 'c++17';
  }

  const startedAt = Date.now();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 35000);

  try {
    const resp = await fetch('https://wandbox.org/api/compile.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: ctrl.signal,
    });
    clearTimeout(timer);

    if (!resp.ok) {
      return {
        ok: false,
        provider: 'wandbox',
        compilerId: compiler,
        stdout: '',
        stderr: '',
        compileError: '',
        exitCode: -1,
        transportError: `Cloud compiler returned HTTP ${resp.status}`,
      };
    }

    const data = (await resp.json()) as {
      status?: string;
      signal?: string;
      compiler_output?: string;
      compiler_error?: string;
      compiler_message?: string;
      program_output?: string;
      program_error?: string;
    };

    const elapsed = Date.now() - startedAt;
    const exitCode = data.status !== undefined ? Number(data.status) : 0;
    const compileError = (data.compiler_error || data.compiler_message || '').trim();
    const programOut = data.program_output ?? '';
    const programErr = (data.program_error ?? '').trim();
    const timedOut = Boolean(data.signal && /KILL|XCPU|ALRM/i.test(data.signal));

    // Only treat compiler_message as a fatal compile error when exitCode !== 0 and no program output ran
    const isCompileFailure = exitCode !== 0 && compileError.length > 0 && programOut.length === 0 && programErr.length === 0;

    return {
      ok: true,
      provider: 'wandbox',
      compilerId: compiler,
      stdout: programOut,
      stderr: data.signal ? `${programErr ? programErr + '\n' : ''}Terminated by signal: ${data.signal}` : programErr,
      compileError: isCompileFailure ? compileError : '',
      exitCode: Number.isNaN(exitCode) ? 1 : exitCode,
      timedOut,
      runtimeMs: elapsed,
    };
  } catch (err) {
    clearTimeout(timer);
    const isAbort = err instanceof Error && err.name === 'AbortError';
    return {
      ok: false,
      provider: 'wandbox',
      compilerId: compiler,
      stdout: '',
      stderr: '',
      compileError: '',
      exitCode: -1,
      timedOut: isAbort,
      transportError: isAbort
        ? 'Cloud execution timed out after 35 seconds.'
        : err instanceof Error
          ? err.message
          : 'Failed to reach cloud compiler.',
    };
  }
}

async function runViaJudge0Compatible(
  req: RawExecuteRequest,
  providerName: string,
  baseUrl: string,
  apiKey: string,
  rapidApiHost?: string
): Promise<RawExecuteResponse> {
  const endpoint = `${baseUrl.replace(/\/+$/, '')}/submissions?base64_encoded=false&wait=true`;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (rapidApiHost) {
    headers['X-RapidAPI-Key'] = apiKey;
    headers['X-RapidAPI-Host'] = rapidApiHost;
  } else if (apiKey) {
    headers['Authorization'] = `Bearer ${apiKey}`;
    headers['X-Auth-Token'] = apiKey;
  }

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 18000);

  try {
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        source_code: req.code,
        language_id: LANGUAGE_META[req.language].judge0LanguageId,
        stdin: req.stdin ?? '',
        cpu_time_limit: 5,
        memory_limit: 262144,
      }),
      signal: ctrl.signal,
    });
    clearTimeout(timer);

    if (!resp.ok) {
      return {
        ok: false,
        provider: providerName,
        stdout: '',
        stderr: '',
        compileError: '',
        exitCode: -1,
        transportError: `${providerName} returned HTTP ${resp.status}`,
      };
    }

    const data = (await resp.json()) as {
      stdout?: string | null;
      stderr?: string | null;
      compile_output?: string | null;
      message?: string | null;
      time?: string | null;
      memory?: number | null;
      status?: { id?: number; description?: string };
    };

    const statusId = data.status?.id ?? 3;
    const timedOut = statusId === 5;
    const isCompileErr = statusId === 6;

    return {
      ok: true,
      provider: providerName,
      compilerId: LANGUAGE_META[req.language].versionLabel,
      stdout: data.stdout ?? '',
      stderr: [data.stderr, data.message].filter(Boolean).join('\n').trim(),
      compileError: isCompileErr ? (data.compile_output ?? 'Compilation failed').trim() : '',
      exitCode: statusId === 3 ? 0 : 1,
      timedOut,
      runtimeMs: data.time ? Math.round(parseFloat(data.time) * 1000) : undefined,
      memoryKb: data.memory ?? undefined,
    };
  } catch (err) {
    clearTimeout(timer);
    const isAbort = err instanceof Error && err.name === 'AbortError';
    return {
      ok: false,
      provider: providerName,
      stdout: '',
      stderr: '',
      compileError: '',
      exitCode: -1,
      timedOut: isAbort,
      transportError: isAbort ? 'Execution timed out.' : err instanceof Error ? err.message : 'Network error.',
    };
  }
}

export async function executeCodeOnCloud(
  rawReq: RawExecuteRequest,
  env: CloudRunnerEnv = {}
): Promise<RawExecuteResponse> {
  if (!rawReq || !['cpp', 'java', 'python'].includes(rawReq.language)) {
    return {
      ok: false,
      provider: 'validation',
      stdout: '',
      stderr: '',
      compileError: '',
      exitCode: -1,
      transportError: 'Unsupported language. Allowed: cpp, java, python.',
    };
  }
  if (typeof rawReq.code !== 'string' || rawReq.code.trim().length === 0) {
    return {
      ok: false,
      provider: 'validation',
      stdout: '',
      stderr: '',
      compileError: '',
      exitCode: -1,
      transportError: 'Source code cannot be empty.',
    };
  }
  if (rawReq.code.length > 32768) {
    return {
      ok: false,
      provider: 'validation',
      stdout: '',
      stderr: '',
      compileError: '',
      exitCode: -1,
      transportError: 'Source code exceeds the 32 KB safety limit.',
    };
  }

  const provider = (env.provider || 'wandbox').toLowerCase();
  const apiKey = env.apiKey || '';

  if (provider === 'onlinecompiler' && apiKey) {
    return runViaJudge0Compatible(
      rawReq,
      'onlinecompiler',
      env.apiUrl || 'https://api.onlinecompiler.io/api/judge0',
      apiKey
    );
  }

  if (provider === 'judge0' && (env.apiUrl || apiKey)) {
    return runViaJudge0Compatible(
      rawReq,
      'judge0',
      env.apiUrl || 'https://judge0-ce.p.rapidapi.com',
      apiKey,
      env.rapidApiHost || 'judge0-ce.p.rapidapi.com'
    );
  }

  // Zero-Docker, zero-key open cloud default
  return runViaWandbox(rawReq);
}
