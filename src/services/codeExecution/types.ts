export type CodeLanguage = 'cpp' | 'java' | 'python';

export interface LanguageMeta {
  id: CodeLanguage;
  label: string;
  shortLabel: string;
  versionLabel: string;
  fileName: string;
  judge0LanguageId: number;
}

export const LANGUAGE_META: Record<CodeLanguage, LanguageMeta> = {
  cpp: {
    id: 'cpp',
    label: 'C++ 17',
    shortLabel: 'C++',
    versionLabel: 'GCC C++17',
    fileName: 'Main.cpp',
    judge0LanguageId: 54,
  },
  java: {
    id: 'java',
    label: 'Java 17',
    shortLabel: 'Java',
    versionLabel: 'OpenJDK',
    fileName: 'Main.java',
    judge0LanguageId: 62,
  },
  python: {
    id: 'python',
    label: 'Python 3',
    shortLabel: 'Python',
    versionLabel: 'CPython 3',
    fileName: 'main.py',
    judge0LanguageId: 71,
  },
};

export interface RawExecuteRequest {
  language: CodeLanguage;
  code: string;
  stdin?: string;
}

export interface RawExecuteResponse {
  ok: boolean;
  provider: string;
  compilerId?: string;
  stdout: string;
  stderr: string;
  compileError: string;
  exitCode: number;
  timedOut?: boolean;
  runtimeMs?: number;
  memoryKb?: number;
  transportError?: string;
}

export type ParamType =
  | 'int'
  | 'boolean'
  | 'string'
  | 'int[]'
  | 'string[]'
  | 'int[][]'
  | 'ListNode'
  | 'TreeNode';

export type ReturnType =
  | 'int'
  | 'boolean'
  | 'string'
  | 'int[]'
  | 'string[]'
  | 'int[][]'
  | 'list2d'
  | 'ListNode'
  | 'TreeNode'
  | 'void_stdout';

export interface ChallengeParam {
  name: string;
  type: ParamType;
}

export interface ChallengeTestCase {
  label?: string;
  args: unknown[];
  expected: unknown;
}

export interface ChallengeExample {
  inputText: string;
  outputText: string;
  explanation?: string;
}

export interface CodingChallengeSpec {
  problemId: string;
  track?: 'dsa' | 'foundations';
  foundationChapterId?: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  patternId: string;
  patternTitle: string;
  companies?: string[];
  statement: string;
  signature: {
    functionName: string;
    pythonMethodName?: string;
    params: ChallengeParam[];
    returnType: ReturnType;
    /** Compare top-level array/sub-array outputs order-insensitively */
    unorderedOutput?: 'flat' | 'nested';
    /** For void_stdout challenges: normalize trailing whitespace per line */
    patternMode?: boolean;
  };
  starters: Record<CodeLanguage, string>;
  examples: ChallengeExample[];
  constraints: string[];
  sampleCases: ChallengeTestCase[];
  hiddenCases: ChallengeTestCase[];
}

export type VerdictStatus =
  | 'Accepted'
  | 'Wrong Answer'
  | 'Compile Error'
  | 'Runtime Error'
  | 'Time Limit Exceeded'
  | 'Execution Error';

export interface CaseResult {
  index: number;
  passed: boolean;
  args: unknown[];
  expected: unknown;
  actualRaw: string;
  stdout: string;
  runtimeMs?: number;
  error?: string;
}

export interface GradedRunResult {
  verdict: VerdictStatus;
  mode: 'sample' | 'submit';
  provider: string;
  compilerId?: string;
  passedCount: number;
  totalCount: number;
  totalRuntimeMs?: number;
  memoryKb?: number;
  compileError?: string;
  runtimeError?: string;
  cases: CaseResult[];
}
