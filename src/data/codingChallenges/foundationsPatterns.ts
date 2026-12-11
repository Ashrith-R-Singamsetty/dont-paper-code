import { CodingChallengeSpec } from '../../services/codeExecution/types';

function makePatternSpec(cfg: {
  num: number;
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium';
  statement: string;
  hint: string;
  gen: (n: number) => string;
  sampleNs?: number[];
  hiddenNs?: number[];
}): CodingChallengeSpec {
  const sampleNs = cfg.sampleNs ?? [3, 5];
  const hiddenNs = cfg.hiddenNs ?? [1, 4, 6];
  const fn = 'printPattern';
  const pad = String(cfg.num).padStart(2, '0');

  return {
    problemId: cfg.id,
    track: 'foundations',
    foundationChapterId: 'loops',
    title: `Pattern ${pad}: ${cfg.title}`,
    difficulty: cfg.difficulty,
    patternId: 'logic-patterns',
    patternTitle: 'Logic Building · 22 Patterns',
    statement: `${cfg.statement} Print the pattern directly to standard output using loops (trailing spaces at the end of a line are ignored automatically, while leading indentation spaces must match).`,
    signature: {
      functionName: fn,
      params: [{ name: 'n', type: 'int' }],
      returnType: 'void_stdout',
      patternMode: true,
    },
    starters: {
      cpp: `class Solution {\npublic:\n    void ${fn}(int n) {\n        // ${cfg.hint}\n        // Print using cout << ... << "\\n";\n    }\n};`,
      java: `class Solution {\n    public void ${fn}(int n) {\n        // ${cfg.hint}\n        // Print using System.out.print(...) / System.out.println();\n    }\n}`,
      python: `class Solution:\n    def ${fn}(self, n: int) -> None:\n        # ${cfg.hint}\n        # Print directly using print(...)\n        pass`,
    },
    examples: sampleNs.map((n) => ({
      inputText: `n = ${n}`,
      outputText: cfg.gen(n),
    })),
    constraints: ['1 <= n <= 12', 'Print exact rows using nested loops (Striver A2Z Step 1.2).'],
    sampleCases: sampleNs.map((n) => ({ label: `n = ${n}`, args: [n], expected: cfg.gen(n) })),
    hiddenCases: hiddenNs.map((n) => ({ label: `n = ${n}`, args: [n], expected: cfg.gen(n) })),
  };
}

const p01 = (n: number) => Array.from({ length: n }, () => '*'.repeat(n)).join('\n');

const p02 = (n: number) => Array.from({ length: n }, (_, i) => '*'.repeat(i + 1)).join('\n');

const p03 = (n: number) =>
  Array.from({ length: n }, (_, i) =>
    Array.from({ length: i + 1 }, (_, j) => String(j + 1)).join(' ')
  ).join('\n');

const p04 = (n: number) =>
  Array.from({ length: n }, (_, i) =>
    Array.from({ length: i + 1 }, () => String(i + 1)).join(' ')
  ).join('\n');

const p05 = (n: number) => Array.from({ length: n }, (_, i) => '*'.repeat(n - i)).join('\n');

const p06 = (n: number) =>
  Array.from({ length: n }, (_, i) =>
    Array.from({ length: n - i }, (_, j) => String(j + 1)).join(' ')
  ).join('\n');

const p07 = (n: number) =>
  Array.from({ length: n }, (_, i) => ' '.repeat(n - 1 - i) + '*'.repeat(2 * i + 1)).join('\n');

const p08 = (n: number) =>
  Array.from({ length: n }, (_, i) => ' '.repeat(i) + '*'.repeat(2 * (n - i) - 1)).join('\n');

const p09 = (n: number) => `${p07(n)}\n${p08(n)}`;

const p10 = (n: number) => {
  const lines: string[] = [];
  for (let i = 1; i <= n; i++) lines.push('*'.repeat(i));
  for (let i = n - 1; i >= 1; i--) lines.push('*'.repeat(i));
  return lines.join('\n');
};

const p11 = (n: number) =>
  Array.from({ length: n }, (_, i) => {
    const row: string[] = [];
    let bit = i % 2 === 0 ? 1 : 0;
    for (let j = 0; j <= i; j++) {
      row.push(String(bit));
      bit = 1 - bit;
    }
    return row.join(' ');
  }).join('\n');

const p12 = (n: number) =>
  Array.from({ length: n }, (_, i) => {
    const r = i + 1;
    let left = '';
    for (let j = 1; j <= r; j++) left += String(j);
    let right = '';
    for (let j = r; j >= 1; j--) right += String(j);
    return left + ' '.repeat(2 * (n - r)) + right;
  }).join('\n');

const p13 = (n: number) => {
  let num = 1;
  return Array.from({ length: n }, (_, i) => {
    const row: string[] = [];
    for (let j = 0; j <= i; j++) row.push(String(num++));
    return row.join(' ');
  }).join('\n');
};

const p14 = (n: number) =>
  Array.from({ length: n }, (_, i) =>
    Array.from({ length: i + 1 }, (_, j) => String.fromCharCode(65 + j)).join(' ')
  ).join('\n');

const p15 = (n: number) =>
  Array.from({ length: n }, (_, i) =>
    Array.from({ length: n - i }, (_, j) => String.fromCharCode(65 + j)).join(' ')
  ).join('\n');

const p16 = (n: number) =>
  Array.from({ length: n }, (_, i) =>
    Array.from({ length: i + 1 }, () => String.fromCharCode(65 + i)).join(' ')
  ).join('\n');

const p17 = (n: number) =>
  Array.from({ length: n }, (_, i) => {
    const spaces = ' '.repeat(n - 1 - i);
    let chars = '';
    for (let j = 0; j <= i; j++) chars += String.fromCharCode(65 + j);
    for (let j = i - 1; j >= 0; j--) chars += String.fromCharCode(65 + j);
    return spaces + chars;
  }).join('\n');

const p18 = (n: number) =>
  Array.from({ length: n }, (_, i) => {
    const row: string[] = [];
    for (let code = 65 + n - 1 - i; code <= 65 + n - 1; code++) {
      row.push(String.fromCharCode(code));
    }
    return row.join(' ');
  }).join('\n');

const p19 = (n: number) => {
  const lines: string[] = [];
  for (let i = 0; i < n; i++) {
    lines.push('*'.repeat(n - i) + ' '.repeat(2 * i) + '*'.repeat(n - i));
  }
  for (let i = 1; i <= n; i++) {
    lines.push('*'.repeat(i) + ' '.repeat(2 * (n - i)) + '*'.repeat(i));
  }
  return lines.join('\n');
};

const p20 = (n: number) => {
  const lines: string[] = [];
  for (let i = 1; i <= n; i++) {
    lines.push('*'.repeat(i) + ' '.repeat(2 * (n - i)) + '*'.repeat(i));
  }
  for (let i = n - 1; i >= 1; i--) {
    lines.push('*'.repeat(i) + ' '.repeat(2 * (n - i)) + '*'.repeat(i));
  }
  return lines.join('\n');
};

const p21 = (n: number) => {
  if (n === 1) return '*';
  return Array.from({ length: n }, (_, r) =>
    Array.from({ length: n }, (_, c) =>
      r === 0 || r === n - 1 || c === 0 || c === n - 1 ? '*' : ' '
    ).join('')
  ).join('\n');
};

const p22 = (n: number) => {
  const size = 2 * n - 1;
  return Array.from({ length: size }, (_, r) =>
    Array.from({ length: size }, (_, c) => {
      const dist = Math.min(r, c, size - 1 - r, size - 1 - c);
      return String(n - dist);
    }).join(' ')
  ).join('\n');
};

export const FOUNDATIONS_PATTERN_CHALLENGES: CodingChallengeSpec[] = [
  makePatternSpec({
    num: 1,
    id: 'pat-01-rect-star',
    title: 'Rectangular Star Grid',
    difficulty: 'Easy',
    statement: 'Given an integer n, print an n × n solid square grid of stars (*) with no spaces between stars.',
    hint: 'Outer loop 0..n-1 rows, inner loop 0..n-1 printing "*".',
    gen: p01,
  }),
  makePatternSpec({
    num: 2,
    id: 'pat-02-right-triangle',
    title: 'Right-Angled Star Triangle',
    difficulty: 'Easy',
    statement: 'Given n, print a right-angled triangle of stars where row i (1-indexed) contains exactly i stars.',
    hint: 'Row i prints i stars with no spaces.',
    gen: p02,
  }),
  makePatternSpec({
    num: 3,
    id: 'pat-03-num-triangle',
    title: 'Right-Angled Number Pyramid',
    difficulty: 'Easy',
    statement: 'Given n, print n rows where row i prints space-separated numbers from 1 up to i.',
    hint: 'Row i prints 1, 2, ..., i separated by a space.',
    gen: p03,
  }),
  makePatternSpec({
    num: 4,
    id: 'pat-04-row-num-triangle',
    title: 'Right-Angled Repeated Number Pyramid',
    difficulty: 'Easy',
    statement: 'Given n, print n rows where row i repeats the row number i exactly i times separated by spaces.',
    hint: 'Row i prints i repeated i times separated by spaces.',
    gen: p04,
  }),
  makePatternSpec({
    num: 5,
    id: 'pat-05-inv-star-triangle',
    title: 'Inverted Right Star Pyramid',
    difficulty: 'Easy',
    statement: 'Given n, print an upside-down right-angled triangle starting with n stars on row 1 down to 1 star on row n.',
    hint: 'Row i (0-indexed) prints (n - i) stars.',
    gen: p05,
  }),
  makePatternSpec({
    num: 6,
    id: 'pat-06-inv-num-triangle',
    title: 'Inverted Numbered Right Pyramid',
    difficulty: 'Easy',
    statement: 'Given n, print an inverted number triangle starting with 1..n on row 1 down to 1 on row n (space-separated).',
    hint: 'Row i (0-indexed) prints numbers 1..(n - i) separated by spaces.',
    gen: p06,
  }),
  makePatternSpec({
    num: 7,
    id: 'pat-07-star-pyramid',
    title: 'Centered Star Pyramid',
    difficulty: 'Easy',
    statement: 'Given n, print a centered upright pyramid of n rows where row i (0-indexed) has (n - 1 - i) leading spaces followed by (2*i + 1) stars.',
    hint: 'Print (n - 1 - i) spaces, then (2*i + 1) stars.',
    gen: p07,
  }),
  makePatternSpec({
    num: 8,
    id: 'pat-08-inv-star-pyramid',
    title: 'Inverted Star Pyramid',
    difficulty: 'Easy',
    statement: 'Given n, print a centered upside-down star pyramid of n rows where row i (0-indexed) has i leading spaces followed by (2*(n - i) - 1) stars.',
    hint: 'Print i spaces, then (2*(n - i) - 1) stars.',
    gen: p08,
  }),
  makePatternSpec({
    num: 9,
    id: 'pat-09-diamond-star',
    title: 'Diamond Star Pattern',
    difficulty: 'Medium',
    statement: 'Given n, combine Pattern 7 (upright star pyramid) and Pattern 8 (inverted star pyramid) into a 2n-row symmetric star diamond.',
    hint: 'First print the upright pyramid (n rows), then the inverted pyramid (n rows).',
    gen: p09,
  }),
  makePatternSpec({
    num: 10,
    id: 'pat-10-half-diamond',
    title: 'Half Diamond Star Pattern',
    difficulty: 'Easy',
    statement: 'Given n, print a (2n - 1)-row half-diamond growing from 1 star up to n stars and shrinking back down to 1 star.',
    hint: 'Rows 1..n grow to n stars; rows n+1..2n-1 shrink back to 1 star.',
    gen: p10,
  }),
  makePatternSpec({
    num: 11,
    id: 'pat-11-binary-triangle',
    title: 'Binary Number Triangle',
    difficulty: 'Easy',
    statement: 'Given n, print an n-row alternating 1/0 triangle (space-separated). Even 0-based rows start with 1; odd rows start with 0.',
    hint: 'Start bit = (i % 2 == 0 ? 1 : 0) and flip bit = 1 - bit each column.',
    gen: p11,
  }),
  makePatternSpec({
    num: 12,
    id: 'pat-12-number-crown',
    title: 'Number Crown Pattern',
    difficulty: 'Medium',
    statement: 'Given n, print an n-row number crown: row r (1..n) prints digits 1..r, then 2*(n - r) spaces, then digits r..1 (no spaces between digits).',
    hint: 'Three inner loops per row: 1..r, 2*(n-r) spaces, r..1.',
    gen: p12,
    sampleNs: [3, 4],
    hiddenNs: [1, 2, 5],
  }),
  makePatternSpec({
    num: 13,
    id: 'pat-13-inc-num-triangle',
    title: 'Increasing Number Triangle (Floyd)',
    difficulty: 'Easy',
    statement: 'Given n, print n rows of continuously increasing numbers starting from 1, where row i has i space-separated numbers.',
    hint: 'Keep a running counter num = 1 outside both loops and increment on each print.',
    gen: p13,
  }),
  makePatternSpec({
    num: 14,
    id: 'pat-14-inc-letter-triangle',
    title: 'Increasing Letter Triangle',
    difficulty: 'Easy',
    statement: 'Given n, print n rows where row i prints space-separated uppercase letters starting from A up to the i-th letter.',
    hint: 'Use character codes: "A" + j for j = 0..i.',
    gen: p14,
  }),
  makePatternSpec({
    num: 15,
    id: 'pat-15-rev-letter-triangle',
    title: 'Reverse Letter Triangle',
    difficulty: 'Easy',
    statement: 'Given n, print an inverted letter triangle starting with A..(n-th letter) on row 1 down to A on row n (space-separated).',
    hint: 'Row i (0-indexed) prints "A" + j for j = 0..(n - i - 1).',
    gen: p15,
  }),
  makePatternSpec({
    num: 16,
    id: 'pat-16-alpha-ramp',
    title: 'Alpha-Ramp Pattern',
    difficulty: 'Easy',
    statement: 'Given n, print n rows where row i (0-indexed) repeats the letter ("A" + i) exactly (i + 1) times separated by spaces.',
    hint: 'Compute ch = "A" + i once per row, then print it (i + 1) times.',
    gen: p16,
  }),
  makePatternSpec({
    num: 17,
    id: 'pat-17-alpha-hill',
    title: 'Alpha-Hill Pattern',
    difficulty: 'Medium',
    statement: 'Given n, print a centered letter pyramid where row i (0-indexed) has (n - 1 - i) leading spaces followed by letters ascending A..("A"+i) and descending back to A.',
    hint: 'Leading spaces (n-1-i), climb A..("A"+i), descend ("A"+i-1)..A.',
    gen: p17,
  }),
  makePatternSpec({
    num: 18,
    id: 'pat-18-alpha-triangle',
    title: 'Alpha-Triangle Pattern',
    difficulty: 'Medium',
    statement: 'Given n, print n rows where row i (0-indexed) prints space-separated uppercase letters starting from ("A" + n - 1 - i) up to ("A" + n - 1). For n = 5, row 1 is "E", row 2 is "D E", ..., row 5 is "A B C D E".',
    hint: 'Start at ("A" + n - 1 - i) and loop up to ("A" + n - 1).',
    gen: p18,
  }),
  makePatternSpec({
    num: 19,
    id: 'pat-19-symmetric-void',
    title: 'Symmetric-Void Diamond',
    difficulty: 'Medium',
    statement: 'Given n, print a 2n-row hollow diamond void framed by stars: top n rows shrink stars (n - i) with expanding center gap (2*i spaces); bottom n rows mirror back to full width.',
    hint: 'Top half: (n-i) stars + (2*i) spaces + (n-i) stars. Bottom half mirrors it.',
    gen: p19,
  }),
  makePatternSpec({
    num: 20,
    id: 'pat-20-symmetric-butterfly',
    title: 'Symmetric-Butterfly Pattern',
    difficulty: 'Medium',
    statement: 'Given n, print a (2n - 1)-row star butterfly: wings grow from 1 to n stars separated by 2*(n - i) spaces, then mirror back down from n - 1 to 1.',
    hint: 'Row r has r stars + 2*(n-r) spaces + r stars; grow 1..n then shrink n-1..1.',
    gen: p20,
  }),
  makePatternSpec({
    num: 21,
    id: 'pat-21-hollow-rect',
    title: 'Hollow Rectangle Star Pattern',
    difficulty: 'Easy',
    statement: 'Given n, print an n × n hollow square border of stars (*) where only the outer perimeter cells (first/last row or first/last column) print "*" and interior cells print a space.',
    hint: 'Print "*" if r == 0 || r == n-1 || c == 0 || c == n-1 else " ".',
    gen: p21,
    sampleNs: [4, 5],
    hiddenNs: [1, 2, 6],
  }),
  makePatternSpec({
    num: 22,
    id: 'pat-22-number-matrix',
    title: 'Concentric Number Matrix',
    difficulty: 'Medium',
    statement: 'Given n, print a (2n - 1) × (2n - 1) space-separated number matrix with n on the outermost ring, decreasing inward down to 1 at the exact center.',
    hint: 'Cell (r, c) = n - min(r, c, size - 1 - r, size - 1 - c) where size = 2*n - 1.',
    gen: p22,
    sampleNs: [3, 4],
    hiddenNs: [1, 2, 5],
  }),
];
