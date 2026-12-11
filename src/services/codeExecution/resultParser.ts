import { CaseResult, ChallengeTestCase, GradedRunResult, RawExecuteResponse, VerdictStatus } from './types';

const BEGIN_RE = /^__DPC_BEGIN__:(\d+)$/;
const RESULT_RE = /^__DPC_RESULT__:(\d+)\|([01])\|([0-9.]+)\|(.*)$/;
const STDOUT_END_RE = /^__DPC_STDOUT_END__:(\d+)\|([0-9.]+)$/;
const ERROR_RE = /^__DPC_ERROR__:(\d+)\|(.*)$/;

/**
 * Normalize multiline pattern output:
 * - Preserves leading indentation spaces (critical for pyramids/diamonds/crowns)
 * - Strips harmless trailing whitespace on each line
 * - Trims leading and trailing blank lines
 */
export function normalizePatternOutput(text: string): string {
  const lines = text.replace(/\r\n/g, '\n').split('\n').map((l) => l.replace(/[ \t]+$/g, ''));
  while (lines.length > 0 && lines[0] === '') lines.shift();
  while (lines.length > 0 && lines[lines.length - 1] === '') lines.pop();
  return lines.join('\n');
}

export function parseGradedRun(
  raw: RawExecuteResponse,
  cases: ChallengeTestCase[],
  mode: 'sample' | 'submit'
): GradedRunResult {
  if (!raw.ok && raw.transportError) {
    return {
      verdict: raw.timedOut ? 'Time Limit Exceeded' : 'Execution Error',
      mode,
      provider: raw.provider,
      compilerId: raw.compilerId,
      passedCount: 0,
      totalCount: cases.length,
      runtimeError: raw.transportError,
      cases: [],
    };
  }

  if (raw.timedOut) {
    return {
      verdict: 'Time Limit Exceeded',
      mode,
      provider: raw.provider,
      compilerId: raw.compilerId,
      passedCount: 0,
      totalCount: cases.length,
      runtimeError: raw.stderr || 'Your program exceeded the cloud execution time limit (possible infinite loop).',
      cases: [],
    };
  }

  if (raw.compileError && raw.compileError.trim().length > 0) {
    return {
      verdict: 'Compile Error',
      mode,
      provider: raw.provider,
      compilerId: raw.compilerId,
      passedCount: 0,
      totalCount: cases.length,
      compileError: raw.compileError.trim(),
      cases: [],
    };
  }

  // Parse marker-delimited stdout per case
  const lines = raw.stdout.replace(/\r\n/g, '\n').split('\n');
  const stdoutMap = new Map<number, string[]>();
  const parsedMap = new Map<number, { passed: boolean; ms: number; actualRaw: string; error?: string }>();
  let activeIdx: number | null = null;

  for (const line of lines) {
    const b = BEGIN_RE.exec(line);
    if (b) {
      activeIdx = Number(b[1]);
      if (!stdoutMap.has(activeIdx)) stdoutMap.set(activeIdx, []);
      continue;
    }

    const r = RESULT_RE.exec(line);
    if (r) {
      const idx = Number(r[1]);
      parsedMap.set(idx, {
        passed: r[2] === '1',
        ms: parseFloat(r[3]) || 0,
        actualRaw: r[4],
      });
      activeIdx = null;
      continue;
    }

    const sEnd = STDOUT_END_RE.exec(line);
    if (sEnd) {
      const idx = Number(sEnd[1]);
      const captured = normalizePatternOutput((stdoutMap.get(idx) ?? []).join('\n'));
      const expectedNorm = normalizePatternOutput(String(cases[idx]?.expected ?? ''));
      parsedMap.set(idx, {
        passed: captured === expectedNorm,
        ms: parseFloat(sEnd[2]) || 0,
        actualRaw: captured,
      });
      // Pattern output IS the actual output, so don't duplicate it into debug stdout
      stdoutMap.set(idx, []);
      activeIdx = null;
      continue;
    }

    const e = ERROR_RE.exec(line);
    if (e) {
      const idx = Number(e[1]);
      parsedMap.set(idx, {
        passed: false,
        ms: 0,
        actualRaw: '',
        error: e[2],
      });
      activeIdx = null;
      continue;
    }

    if (activeIdx !== null) {
      stdoutMap.get(activeIdx)?.push(line);
    }
  }

  // If process exited non-zero and ZERO structured results came back, treat as Runtime/Compile error
  if (parsedMap.size === 0 && (raw.exitCode !== 0 || raw.stderr.trim().length > 0)) {
    const errText = raw.stderr.trim() || raw.stdout.trim() || `Process exited with code ${raw.exitCode}`;
    const looksLikeSyntax = /SyntaxError|IndentationError|error:|cannot find symbol|expected ';'/i.test(errText);
    return {
      verdict: looksLikeSyntax ? 'Compile Error' : 'Runtime Error',
      mode,
      provider: raw.provider,
      compilerId: raw.compilerId,
      passedCount: 0,
      totalCount: cases.length,
      compileError: looksLikeSyntax ? errText : undefined,
      runtimeError: looksLikeSyntax ? undefined : errText,
      cases: [],
    };
  }

  const results: CaseResult[] = cases.map((tc, idx) => {
    const info = parsedMap.get(idx);
    const caseStdout = (stdoutMap.get(idx) ?? []).join('\n').trim();
    if (!info) {
      return {
        index: idx,
        passed: false,
        args: tc.args,
        expected: tc.expected,
        actualRaw: '',
        stdout: caseStdout,
        error: raw.stderr.trim() || 'Program terminated before finishing this test case.',
      };
    }
    return {
      index: idx,
      passed: info.passed,
      args: tc.args,
      expected: tc.expected,
      actualRaw: info.actualRaw,
      stdout: caseStdout,
      runtimeMs: info.ms,
      error: info.error,
    };
  });

  const passedCount = results.filter((r) => r.passed).length;
  const anyError = results.find((r) => Boolean(r.error));
  const totalRuntimeMs = Number(
    results.reduce((sum, r) => sum + (r.runtimeMs ?? 0), 0).toFixed(2)
  );

  let verdict: VerdictStatus;
  if (passedCount === cases.length) {
    verdict = 'Accepted';
  } else if (anyError) {
    verdict = 'Runtime Error';
  } else {
    verdict = 'Wrong Answer';
  }

  return {
    verdict,
    mode,
    provider: raw.provider,
    compilerId: raw.compilerId,
    passedCount,
    totalCount: cases.length,
    totalRuntimeMs,
    memoryKb: raw.memoryKb,
    runtimeError: anyError?.error || (raw.stderr.trim() || undefined),
    cases: results,
  };
}
