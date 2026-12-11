import { buildBatchedHarness } from './harnessBuilder';
import { parseGradedRun } from './resultParser';
import {
  ChallengeTestCase,
  CodeLanguage,
  CodingChallengeSpec,
  GradedRunResult,
  RawExecuteRequest,
  RawExecuteResponse,
} from './types';

let lastRunTimestamp = 0;
const COOLDOWN_MS = 1000;

function getExecuteEndpoint(): string {
  const custom = (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_CODE_RUNNER_URL;
  return custom && custom.trim().length > 0 ? custom.trim() : '/api/code/execute';
}

export async function runRawCode(req: RawExecuteRequest): Promise<RawExecuteResponse> {
  const now = Date.now();
  const wait = COOLDOWN_MS - (now - lastRunTimestamp);
  if (wait > 0) {
    await new Promise((r) => setTimeout(r, wait));
  }
  lastRunTimestamp = Date.now();

  try {
    const resp = await fetch(getExecuteEndpoint(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req),
    });

    const contentType = resp.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return {
        ok: false,
        provider: 'proxy',
        stdout: '',
        stderr: '',
        compileError: '',
        exitCode: -1,
        transportError:
          resp.status === 404
            ? 'Code execution endpoint (/api/code/execute) is not running. Start via `npm run dev` or deploy the `/api/code/execute.ts` serverless route.'
            : `Unexpected response (${resp.status}) from execution proxy.`,
      };
    }

    return (await resp.json()) as RawExecuteResponse;
  } catch (err) {
    return {
      ok: false,
      provider: 'network',
      stdout: '',
      stderr: '',
      compileError: '',
      exitCode: -1,
      transportError: err instanceof Error ? err.message : 'Network error calling execution service.',
    };
  }
}

export async function runGradedChallenge(
  language: CodeLanguage,
  userCode: string,
  spec: CodingChallengeSpec,
  mode: 'sample' | 'submit',
  overrideCases?: ChallengeTestCase[]
): Promise<GradedRunResult> {
  const cases =
    overrideCases ??
    (mode === 'sample' ? spec.sampleCases : [...spec.sampleCases, ...spec.hiddenCases]);

  const harnessCode = buildBatchedHarness(language, userCode, spec, cases);
  const raw = await runRawCode({ language, code: harnessCode });
  return parseGradedRun(raw, cases, mode);
}
