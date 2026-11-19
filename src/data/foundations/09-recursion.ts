import { DsaProblem } from '../../types/curriculum';

export const RECURSION_PROBLEMS: DsaProblem[] = [
  {
    id: 'pf-recursion-intro',
    patternId: 'pf-recursion',
    title: 'Recursion, Base Cases & Call Stack',
    subtitle: 'Base case, recursive step, stack frames, sys.getrecursionlimit & iteration',
    kind: 'concept',
    difficulty: 'Intro',
    statement:
      'Recursion solves a problem by reducing it toward a **base case** (stopping condition). Each call pushes a frame onto the Python call stack (default limit ~1000 via `sys.getrecursionlimit()`), and unwinds once the base case returns.',
    inputDisplay: 'countdown_sum(3)  →  3 + 2 + 1 + 0',
    render: 'tree',
    approaches: [
      {
        label: 'Concept',
        complexity: { time: 'O(n)', space: 'O(n) stack' },
        pseudocode: [
          'def rec_sum(n):',
          '    if n <= 0:          # base case',
          '        return 0',
          '    return n + rec_sum(n - 1)  # recursive case',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Call `rec_sum(3)` pushes frame `rec_sum(3)` onto the call stack.',
            vars: [
              ['n', 3],
              ['depth', 1],
            ],
            callStack: ['rec_sum(3)'],
            treeNodes: [
              { id: '3', val: 'sum(3)', x: 50, y: 20, state: 'active', badge: 'depth 1' },
            ],
          },
          {
            codeLine: 4,
            narration: '`3 > 0`, so `rec_sum(3)` suspends at `3 + ?` and calls `rec_sum(2)`.',
            vars: [
              ['n', 2],
              ['depth', 2],
            ],
            callStack: ['rec_sum(3)', 'rec_sum(2)'],
            treeNodes: [
              { id: '3', val: 'sum(3)', x: 50, y: 20, leftId: '2', state: 'idle' },
              { id: '2', val: 'sum(2)', x: 50, y: 45, state: 'active', badge: 'depth 2' },
            ],
          },
          {
            codeLine: 4,
            narration: '`rec_sum(2)` calls `rec_sum(1)`, which calls `rec_sum(0)`.',
            vars: [
              ['n', 0],
              ['depth', 4],
            ],
            callStack: ['rec_sum(3)', 'rec_sum(2)', 'rec_sum(1)', 'rec_sum(0)'],
            treeNodes: [
              { id: '3', val: 'sum(3)', x: 50, y: 18, leftId: '2', state: 'idle' },
              { id: '2', val: 'sum(2)', x: 50, y: 40, leftId: '1', state: 'idle' },
              { id: '1', val: 'sum(1)', x: 50, y: 62, leftId: '0', state: 'idle' },
              { id: '0', val: 'sum(0)', x: 50, y: 84, state: 'gold', badge: 'base=0' },
            ],
          },
          {
            codeLine: 3,
            narration: 'Base case hits at `n = 0`: returns `0`! Missing a base case causes `RecursionError` at `sys.getrecursionlimit()`.',
            vars: [
              ['base return', 0],
              ['unwinding', 'yes'],
            ],
            callStack: ['rec_sum(3)', 'rec_sum(2)', 'rec_sum(1) <- 0'],
            treeNodes: [
              { id: '3', val: 'sum(3)', x: 50, y: 18, leftId: '2', state: 'idle' },
              { id: '2', val: 'sum(2)', x: 50, y: 40, leftId: '1', state: 'idle' },
              { id: '1', val: '1+0=1', x: 50, y: 62, leftId: '0', state: 'active' },
              { id: '0', val: '0', x: 50, y: 84, state: 'done' },
            ],
          },
          {
            codeLine: 4,
            narration: 'Stack unwinds: `1+0=1` -> `2+1=3` -> `3+3=6`. Iterative `for` loops do the same in O(1) space without stack frames.',
            vars: [['final return', 6]],
            callStack: ['<module> <- 6'],
            treeNodes: [
              { id: '3', val: '6', x: 50, y: 18, leftId: '2', state: 'gold', badge: 'ans=6' },
              { id: '2', val: '3', x: 50, y: 40, leftId: '1', state: 'done' },
              { id: '1', val: '1', x: 50, y: 62, leftId: '0', state: 'done' },
              { id: '0', val: '0', x: 50, y: 84, state: 'done' },
            ],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Write a recursive function with an explicit base case and recursive reduction.',
      starterHint: 'def rec_sum(n):\n    if n <= 0: return 0\n',
      requiredGroups: [
        { concept: 'Base case', keywords: ['if n <= 0', 'if n == 0', 'return 0'], missingHint: 'Always include a base case (`if n <= 0: return 0`) to stop recursion.' },
        { concept: 'Recursive call', keywords: ['rec_sum(n - 1)', 'n - 1'], missingHint: 'Recurse toward the base case with `(n - 1)`.' },
      ],
    },
  },
  {
    id: 'pf-recursion-factorial',
    patternId: 'pf-recursion',
    title: 'Recursive Factorial',
    subtitle: 'Compute n * factorial(n - 1) down to base case n <= 1 -> 1',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Implement `factorial(n)` recursively using the recurrence `n! = n * (n - 1)!` with base case `n <= 1 -> 1`.',
    inputDisplay: 'factorial(4) = 24',
    render: 'tree',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(n)', space: 'O(n) stack' },
        pseudocode: [
          'def factorial(n):',
          '    if n <= 1:',
          '        return 1',
          '    return n * factorial(n - 1)',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Call `factorial(4)` (`4 > 1`, needs `factorial(3)`).',
            vars: [['n', 4]],
            callStack: ['fact(4)'],
            treeNodes: [{ id: '4', val: 'fact(4)', x: 50, y: 20, state: 'active' }],
          },
          {
            codeLine: 4,
            narration: 'Recurse down: `fact(4)` -> `fact(3)` -> `fact(2)` -> `fact(1)`.',
            vars: [['n', 1]],
            callStack: ['fact(4)', 'fact(3)', 'fact(2)', 'fact(1)'],
            treeNodes: [
              { id: '4', val: '4*?', x: 50, y: 18, leftId: '3', state: 'idle' },
              { id: '3', val: '3*?', x: 50, y: 40, leftId: '2', state: 'idle' },
              { id: '2', val: '2*?', x: 50, y: 62, leftId: '1', state: 'idle' },
              { id: '1', val: 'fact(1)', x: 50, y: 84, state: 'gold', badge: 'base=1' },
            ],
          },
          {
            codeLine: 3,
            narration: 'Base case `n <= 1` returns `1` to `fact(2)`: `2 * 1 = 2`.',
            vars: [['fact(2)', 2]],
            callStack: ['fact(4)', 'fact(3)', 'fact(2) -> 2'],
            treeNodes: [
              { id: '4', val: '4*?', x: 50, y: 18, leftId: '3', state: 'idle' },
              { id: '3', val: '3*?', x: 50, y: 40, leftId: '2', state: 'idle' },
              { id: '2', val: '2*1=2', x: 50, y: 62, leftId: '1', state: 'active' },
              { id: '1', val: '1', x: 50, y: 84, state: 'done' },
            ],
          },
          {
            codeLine: 4,
            narration: '`fact(3)` computes `3 * 2 = 6` and returns to `fact(4)`.',
            vars: [['fact(3)', 6]],
            callStack: ['fact(4)', 'fact(3) -> 6'],
            treeNodes: [
              { id: '4', val: '4*?', x: 50, y: 18, leftId: '3', state: 'idle' },
              { id: '3', val: '3*2=6', x: 50, y: 40, leftId: '2', state: 'active' },
              { id: '2', val: '2', x: 50, y: 62, leftId: '1', state: 'done' },
              { id: '1', val: '1', x: 50, y: 84, state: 'done' },
            ],
          },
          {
            codeLine: 4,
            narration: '`fact(4)` computes `4 * 6 = 24` and returns `24`.',
            vars: [['factorial(4)', 24]],
            callStack: ['<module> <- 24'],
            treeNodes: [
              { id: '4', val: '24', x: 50, y: 18, leftId: '3', state: 'gold', badge: 'ans=24' },
              { id: '3', val: '6', x: 50, y: 40, leftId: '2', state: 'done' },
              { id: '2', val: '2', x: 50, y: 62, leftId: '1', state: 'done' },
              { id: '1', val: '1', x: 50, y: 84, state: 'done' },
            ],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Implement `factorial(n)` recursively with base case `n <= 1`.',
      starterHint: 'def factorial(n):\n    if n <= 1:\n        return 1\n',
      requiredGroups: [
        { concept: 'Base case', keywords: ['n <= 1', 'n == 0', 'return 1'], missingHint: 'Return `1` when `n <= 1`.' },
        { concept: 'Recursive multiplication', keywords: ['factorial(n - 1)', 'factorial(n-1)'], missingHint: 'Return `n * factorial(n - 1)`.' },
      ],
    },
  },
  {
    id: 'pf-recursion-fib-compare',
    patternId: 'pf-recursion',
    title: 'Recursive vs Iterative Fibonacci Comparison',
    subtitle: 'See why naive tree recursion repeats subproblems O(2ⁿ) vs O(n) iteration',
    kind: 'problem',
    difficulty: 'Medium',
    statement:
      'Compare naive recursive `fib_rec(n)` against iterative `fib_iter(n)` in a single view: `fib_rec(4)` branches into 9 calls (recomputing `fib(2)` twice!), whereas `fib_iter(4)` takes only 4 O(1)-space loop steps.',
    inputDisplay: 'n = 4  →  fib(4) = 3',
    render: 'tree',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(2ⁿ) rec vs O(n) iter', space: 'O(n) vs O(1)' },
        pseudocode: [
          'def fib_rec(n):',
          '    if n <= 1: return n',
          '    return fib_rec(n - 1) + fib_rec(n - 2)',
          'def fib_iter(n):',
          '    a, b = 0, 1',
          '    for _ in range(n): a, b = b, a + b',
          '    return a',
        ],
        steps: [
          {
            codeLine: 3,
            narration: '`fib_rec(4)` splits into two branches: `fib(3)` and `fib(2)`.',
            vars: [
              ['rec_calls', 3],
              ['iter_steps', 0],
            ],
            callStack: ['fib_rec(4)', 'fib_rec(3)'],
            treeNodes: [
              { id: '4', val: 'f(4)', x: 50, y: 20, leftId: '3', rightId: '2b', state: 'active' },
              { id: '3', val: 'f(3)', x: 30, y: 48, state: 'active' },
              { id: '2b', val: 'f(2)', x: 72, y: 48, state: 'idle' },
            ],
          },
          {
            codeLine: 3,
            narration: 'Notice `f(2)` on the left AND `f(2)` on the right! Naive recursion recomputes overlapping subproblems exponentially.',
            vars: [
              ['rec_calls', 9],
              ['duplicate', 'f(2) computed twice'],
            ],
            callStack: ['fib_rec(4)', 'fib_rec(3)', 'fib_rec(2)'],
            treeNodes: [
              { id: '4', val: 'f(4)', x: 50, y: 18, leftId: '3', rightId: '2b', state: 'idle' },
              { id: '3', val: 'f(3)', x: 28, y: 45, leftId: '2a', rightId: '1b', state: 'idle' },
              { id: '2a', val: 'f(2)', x: 16, y: 74, state: 'gold', badge: 'DUP!' },
              { id: '1b', val: 'f(1)=1', x: 40, y: 74, state: 'done' },
              { id: '2b', val: 'f(2)', x: 74, y: 45, leftId: '1c', rightId: '0c', state: 'gold', badge: 'DUP!' },
              { id: '1c', val: '1', x: 64, y: 74, state: 'done' },
              { id: '0c', val: '0', x: 84, y: 74, state: 'done' },
            ],
          },
          {
            codeLine: 2,
            narration: 'Recursive tree finishes: `f(2)=1`, `f(3)=2`, `f(4)=2+1=3` using 9 calls and stack depth 4.',
            vars: [
              ['fib_rec(4)', 3],
              ['total_rec_calls', 9],
            ],
            callStack: ['fib_rec(4) -> 3'],
            treeNodes: [
              { id: '4', val: '3', x: 50, y: 18, leftId: '3', rightId: '2b', state: 'done', badge: '9 calls' },
              { id: '3', val: '2', x: 28, y: 45, leftId: '2a', rightId: '1b', state: 'done' },
              { id: '2a', val: '1', x: 16, y: 74, state: 'done' },
              { id: '1b', val: '1', x: 40, y: 74, state: 'done' },
              { id: '2b', val: '1', x: 74, y: 45, leftId: '1c', rightId: '0c', state: 'done' },
              { id: '1c', val: '1', x: 64, y: 74, state: 'done' },
              { id: '0c', val: '0', x: 84, y: 74, state: 'done' },
            ],
          },
          {
            codeLine: 6,
            narration: 'Now run `fib_iter(4)`: `a, b = 0, 1` advances 4 linear steps (`(1,1) -> (1,2) -> (2,3) -> (3,5)`) in O(n) time, O(1) space.',
            vars: [
              ['fib_iter(4)', 3],
              ['iter_steps', 4],
              ['stack_frames', 1],
            ],
            callStack: ['fib_iter(4) [a=3, b=5]'],
            treeNodes: [
              { id: 'i0', val: 'a=0', x: 16, y: 50, rightId: 'i1', state: 'done' },
              { id: 'i1', val: 'a=1', x: 33, y: 50, rightId: 'i2', state: 'done' },
              { id: 'i2', val: 'a=1', x: 50, y: 50, rightId: 'i3', state: 'done' },
              { id: 'i3', val: 'a=2', x: 67, y: 50, rightId: 'i4', state: 'done' },
              { id: 'i4', val: 'a=3', x: 84, y: 50, state: 'gold', badge: '4 steps' },
            ],
          },
          {
            codeLine: 7,
            narration: 'Comparison summary for `n=4` (and `n=40`): recursion = 9 calls (331M for n=40) vs iteration = 4 steps (40 for n=40). Both return `3`.',
            vars: [
              ['fib_rec(4)', '3 (O(2^n))'],
              ['fib_iter(4)', '3 (O(n))'],
            ],
            callStack: ['<module>'],
            treeNodes: [
              { id: 'rec', val: 'Rec: O(2^n)', x: 30, y: 45, state: 'dead', badge: '9 calls' },
              { id: 'iter', val: 'Iter: O(n)', x: 70, y: 45, state: 'gold', badge: '4 steps' },
            ],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Write both `fib_rec(n)` and `fib_iter(n)` to compare exponential recursion against linear iteration.',
      starterHint: 'def fib_rec(n):\n    ...\ndef fib_iter(n):\n    ...\n',
      requiredGroups: [
        { concept: 'Recursive Fibonacci', keywords: ['fib_rec(n - 1)', 'fib_rec(n - 2)'], missingHint: 'Include `fib_rec(n - 1) + fib_rec(n - 2)`.' },
        { concept: 'Iterative Fibonacci', keywords: ['a, b = 0, 1', 'a + b'], missingHint: 'Include the O(n) iterative version with `a, b = b, a + b`.' },
      ],
    },
  },
  {
    id: 'pf-recursion-digit-sum',
    patternId: 'pf-recursion',
    title: 'Recursive Digit Sum',
    subtitle: 'Sum (n % 10) + digit_sum(n // 10) down to single-digit base case',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Compute the sum of the digits of a non-negative integer `n` recursively by peeling the last digit `n % 10` and recursing on `n // 10`.',
    inputDisplay: 'digit_sum(472)  →  4 + 7 + 2 = 13',
    render: 'tree',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(log₁₀ n)', space: 'O(log₁₀ n)' },
        pseudocode: [
          'def digit_sum(n):',
          '    n = abs(n)',
          '    if n < 10:',
          '        return n',
          '    return (n % 10) + digit_sum(n // 10)',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Call `digit_sum(472)` (`472 >= 10`).',
            vars: [['n', 472]],
            callStack: ['digit_sum(472)'],
            treeNodes: [{ id: '472', val: '472', x: 50, y: 22, state: 'active' }],
          },
          {
            codeLine: 5,
            narration: '`472 % 10 = 2`: defer `2 + digit_sum(47)` and call `digit_sum(47)`.',
            vars: [
              ['last_digit', 2],
              ['next_n', 47],
            ],
            callStack: ['digit_sum(472)', 'digit_sum(47)'],
            treeNodes: [
              { id: '472', val: '2 + ?', x: 50, y: 22, leftId: '47', state: 'idle' },
              { id: '47', val: '47', x: 50, y: 50, state: 'active' },
            ],
          },
          {
            codeLine: 5,
            narration: '`47 % 10 = 7`: defer `7 + digit_sum(4)` and hit base case `4 < 10 -> 4`.',
            vars: [
              ['last_digit', 7],
              ['base_n', 4],
            ],
            callStack: ['digit_sum(472)', 'digit_sum(47)', 'digit_sum(4)'],
            treeNodes: [
              { id: '472', val: '2 + ?', x: 50, y: 20, leftId: '47', state: 'idle' },
              { id: '47', val: '7 + ?', x: 50, y: 50, leftId: '4', state: 'idle' },
              { id: '4', val: '4', x: 50, y: 80, state: 'gold', badge: 'base < 10' },
            ],
          },
          {
            codeLine: 5,
            narration: 'Unwind `47`: `7 + 4 = 11` returns up to `472`.',
            vars: [['digit_sum(47)', 11]],
            callStack: ['digit_sum(472)', 'digit_sum(47) -> 11'],
            treeNodes: [
              { id: '472', val: '2 + ?', x: 50, y: 20, leftId: '47', state: 'idle' },
              { id: '47', val: '11', x: 50, y: 50, leftId: '4', state: 'active' },
              { id: '4', val: '4', x: 50, y: 80, state: 'done' },
            ],
          },
          {
            codeLine: 5,
            narration: 'Unwind `472`: `2 + 11 = 13`. Return `13`.',
            vars: [['digit_sum(472)', 13]],
            callStack: ['<module> <- 13'],
            treeNodes: [
              { id: '472', val: '13', x: 50, y: 20, leftId: '47', state: 'gold', badge: 'ans=13' },
              { id: '47', val: '11', x: 50, y: 50, leftId: '4', state: 'done' },
              { id: '4', val: '4', x: 50, y: 80, state: 'done' },
            ],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Recursively sum digits using `n % 10` and `digit_sum(n // 10)`.',
      starterHint: 'def digit_sum(n):\n    if n < 10: return n\n',
      requiredGroups: [
        { concept: 'Single-digit base case', keywords: ['n < 10', 'n == 0'], missingHint: 'Stop recursion when `n < 10` (or `n == 0`).' },
        { concept: 'Recursive peel', keywords: ['% 10', '// 10'], missingHint: 'Add `(n % 10) + digit_sum(n // 10)`.' },
      ],
    },
  },
  {
    id: 'pf-recursion-reverse-str',
    patternId: 'pf-recursion',
    title: 'Recursive String Reversal',
    subtitle: 'Move head character s[0] behind reversed tail rev(s[1:])',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Reverse a string `s` recursively using the base case `len(s) <= 1 -> s` and recursive step `reverse_rec(s[1:]) + s[0]`.',
    inputDisplay: 'reverse_rec("cat")  →  "tac"',
    render: 'tree',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(n²)', space: 'O(n) stack' },
        pseudocode: [
          'def reverse_rec(s):',
          '    if len(s) <= 1:',
          '        return s',
          '    return reverse_rec(s[1:]) + s[0]',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Call `reverse_rec("cat")`: `len("cat") = 3 > 1`.',
            vars: [['s', '"cat"']],
            callStack: ['rev("cat")'],
            treeNodes: [{ id: 'cat', val: '"cat"', x: 50, y: 20, state: 'active' }],
          },
          {
            codeLine: 4,
            narration: 'Recurse on `s[1:] = "at"`, holding `"c"` to append after.',
            vars: [
              ['s[1:]', '"at"'],
              ['held', '"c"'],
            ],
            callStack: ['rev("cat")', 'rev("at")'],
            treeNodes: [
              { id: 'cat', val: '?"+c', x: 50, y: 20, leftId: 'at', state: 'idle' },
              { id: 'at', val: '"at"', x: 50, y: 50, state: 'active' },
            ],
          },
          {
            codeLine: 3,
            narration: '`rev("at")` calls `rev("t")`. Base case `len("t") <= 1` returns `"t"`.',
            vars: [['base', '"t"']],
            callStack: ['rev("cat")', 'rev("at")', 'rev("t")'],
            treeNodes: [
              { id: 'cat', val: '?"+c', x: 50, y: 20, leftId: 'at', state: 'idle' },
              { id: 'at', val: '?"+a', x: 50, y: 50, leftId: 't', state: 'idle' },
              { id: 't', val: '"t"', x: 50, y: 80, state: 'gold', badge: 'base' },
            ],
          },
          {
            codeLine: 4,
            narration: '`rev("at")` unwinds `"t" + "a" = "ta"`.',
            vars: [['rev("at")', '"ta"']],
            callStack: ['rev("cat")', 'rev("at") -> "ta"'],
            treeNodes: [
              { id: 'cat', val: '?"+c', x: 50, y: 20, leftId: 'at', state: 'idle' },
              { id: 'at', val: '"ta"', x: 50, y: 50, leftId: 't', state: 'active' },
              { id: 't', val: '"t"', x: 50, y: 80, state: 'done' },
            ],
          },
          {
            codeLine: 4,
            narration: '`rev("cat")` unwinds `"ta" + "c" = "tac"` and returns `"tac"`.',
            vars: [['return', '"tac"']],
            callStack: ['<module> <- "tac"'],
            treeNodes: [
              { id: 'cat', val: '"tac"', x: 50, y: 20, leftId: 'at', state: 'gold', badge: 'ans="tac"' },
              { id: 'at', val: '"ta"', x: 50, y: 50, leftId: 't', state: 'done' },
              { id: 't', val: '"t"', x: 50, y: 80, state: 'done' },
            ],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Reverse string `s` recursively using `s[1:]` and `s[0]`.',
      starterHint: 'def reverse_rec(s):\n    if len(s) <= 1:\n        return s\n',
      requiredGroups: [
        { concept: 'Base case', keywords: ['len(s) <= 1', 'not s', 'return s'], missingHint: 'Stop when `len(s) <= 1` and return `s`.' },
        { concept: 'Recursive append', keywords: ['s[1:]', 's[0]'], missingHint: 'Return `reverse_rec(s[1:]) + s[0]`.' },
      ],
    },
  },
  {
    id: 'pf-recursion-hanoi',
    patternId: 'pf-recursion',
    title: 'Tower of Hanoi (3 Disks)',
    subtitle: 'Move n-1 disks to aux, largest to dst, then n-1 from aux to dst (7 moves)',
    kind: 'problem',
    difficulty: 'Medium',
    statement:
      'Solve Tower of Hanoi for `n = 3` disks (`1`=smallest, `3`=largest) from source peg `A` to destination peg `C` using auxiliary peg `B`, never placing a larger disk atop a smaller one.',
    inputDisplay: 'n = 3 disks  (2³ - 1 = 7 moves from A to C)',
    render: 'matrix',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(2ⁿ)', space: 'O(n) stack' },
        pseudocode: [
          'def hanoi(n, src, aux, dst):',
          '    if n == 0:',
          '        return',
          '    hanoi(n - 1, src, dst, aux)',
          '    print(f"Move disk {n}: {src} -> {dst}")',
          '    hanoi(n - 1, aux, src, dst)',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Initial state: disks `1, 2, 3` stacked on peg `A`. Call `hanoi(3, A, B, C)`.',
            vars: [
              ['moves', 0],
              ['call', 'hanoi(3, A, B, C)'],
            ],
            callStack: ['hanoi(3, A->C)'],
            matrix: {
              rowLabels: ['top', 'mid', 'bot'],
              colLabels: ['Peg A', 'Peg B', 'Peg C'],
              grid: [
                [1, '·', '·'],
                [2, '·', '·'],
                [3, '·', '·'],
              ],
              activeCells: [[0, 0], [1, 0], [2, 0]],
            },
          },
          {
            codeLine: 5,
            narration: 'Move 1: `hanoi(1, A->C)` moves disk `1: A -> C`.',
            vars: [
              ['move #1', 'disk 1: A -> C'],
              ['total_moves', 1],
            ],
            callStack: ['hanoi(3,A->C)', 'hanoi(2,A->B)', 'hanoi(1,A->C)'],
            matrix: {
              rowLabels: ['top', 'mid', 'bot'],
              colLabels: ['Peg A', 'Peg B', 'Peg C'],
              grid: [
                ['·', '·', '·'],
                [2, '·', '·'],
                [3, '·', 1],
              ],
              activeCells: [[2, 2]],
            },
          },
          {
            codeLine: 5,
            narration: 'Move 2: `hanoi(2, A->B)` unwinds and moves disk `2: A -> B`.',
            vars: [
              ['move #2', 'disk 2: A -> B'],
              ['total_moves', 2],
            ],
            callStack: ['hanoi(3,A->C)', 'hanoi(2,A->B)'],
            matrix: {
              rowLabels: ['top', 'mid', 'bot'],
              colLabels: ['Peg A', 'Peg B', 'Peg C'],
              grid: [
                ['·', '·', '·'],
                ['·', '·', '·'],
                [3, 2, 1],
              ],
              activeCells: [[2, 1]],
            },
          },
          {
            codeLine: 5,
            narration: 'Move 3: move disk `1: C -> B` atop disk `2`. Top 2 disks are now cleared off `A` onto `B`!',
            vars: [
              ['move #3', 'disk 1: C -> B'],
              ['total_moves', 3],
            ],
            callStack: ['hanoi(3,A->C)', 'hanoi(2,A->B)', 'hanoi(1,C->B)'],
            matrix: {
              rowLabels: ['top', 'mid', 'bot'],
              colLabels: ['Peg A', 'Peg B', 'Peg C'],
              grid: [
                ['·', '·', '·'],
                ['·', 1, '·'],
                [3, 2, '·'],
              ],
              activeCells: [[1, 1]],
              readCells: [[2, 1]],
            },
          },
          {
            codeLine: 5,
            narration: 'Move 4: largest disk `3: A -> C` moves directly to its final resting spot on `C`!',
            vars: [
              ['move #4', 'disk 3: A -> C'],
              ['total_moves', 4],
            ],
            callStack: ['hanoi(3, A->C) [disk 3 moved!]'],
            matrix: {
              rowLabels: ['top', 'mid', 'bot'],
              colLabels: ['Peg A', 'Peg B', 'Peg C'],
              grid: [
                ['·', '·', '·'],
                ['·', 1, '·'],
                ['·', 2, 3],
              ],
              bestCells: [[2, 2]],
            },
          },
          {
            codeLine: 5,
            narration: 'Move 5: `hanoi(2, B->C)` begins shifting the 2-disk tower from `B` to `C`: move disk `1: B -> A`.',
            vars: [
              ['move #5', 'disk 1: B -> A'],
              ['total_moves', 5],
            ],
            callStack: ['hanoi(3,A->C)', 'hanoi(2,B->C)', 'hanoi(1,B->A)'],
            matrix: {
              rowLabels: ['top', 'mid', 'bot'],
              colLabels: ['Peg A', 'Peg B', 'Peg C'],
              grid: [
                ['·', '·', '·'],
                ['·', '·', '·'],
                [1, 2, 3],
              ],
              activeCells: [[2, 0]],
              doneCells: [[2, 2]],
            },
          },
          {
            codeLine: 5,
            narration: 'Move 6: move disk `2: B -> C` onto disk `3`.',
            vars: [
              ['move #6', 'disk 2: B -> C'],
              ['total_moves', 6],
            ],
            callStack: ['hanoi(3,A->C)', 'hanoi(2,B->C)'],
            matrix: {
              rowLabels: ['top', 'mid', 'bot'],
              colLabels: ['Peg A', 'Peg B', 'Peg C'],
              grid: [
                ['·', '·', '·'],
                ['·', '·', 2],
                [1, '·', 3],
              ],
              activeCells: [[1, 2]],
              doneCells: [[2, 2]],
            },
          },
          {
            codeLine: 6,
            narration: 'Move 7: move disk `1: A -> C` onto disk `2`. All 3 disks transferred to Peg C in `2³ - 1 = 7` moves!',
            vars: [
              ['move #7', 'disk 1: A -> C'],
              ['total_moves', 7],
            ],
            callStack: ['<module> <- Done (7 moves)'],
            matrix: {
              rowLabels: ['top', 'mid', 'bot'],
              colLabels: ['Peg A', 'Peg B', 'Peg C'],
              grid: [
                ['·', '·', 1],
                ['·', '·', 2],
                ['·', '·', 3],
              ],
              bestCells: [[0, 2], [1, 2], [2, 2]],
            },
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Solve Tower of Hanoi recursively by moving `n - 1` to `aux`, disk `n` to `dst`, and `n - 1` from `aux` to `dst`.',
      starterHint: 'def hanoi(n, src, aux, dst):\n    if n == 0: return\n',
      requiredGroups: [
        { concept: 'Base case', keywords: ['n == 0', 'n == 1'], missingHint: 'Stop when `n == 0` (or move directly at `n == 1`).' },
        { concept: 'Two recursive halves', keywords: ['hanoi(n - 1', 'src, dst, aux', 'aux, src, dst'], missingHint: 'Call `hanoi(n - 1, src, dst, aux)`, move disk `n`, then `hanoi(n - 1, aux, src, dst)`.' },
      ],
    },
  },
  {
    id: 'pf-recursion-trace-stack',
    patternId: 'pf-recursion',
    title: 'Trace a Recursive Call Stack',
    subtitle: 'Distinguish pre-call work (going down) from post-call work (unwinding up)',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Trace what happens before and after the recursive call in `trace(n)`: lines BEFORE `trace(n - 1)` run while pushing frames down (`3, 2, 1`), while lines AFTER `trace(n - 1)` run while popping frames back up (`1, 2, 3`).',
    inputDisplay: 'trace(3)  →  down: 3 2 1 | up: 1 2 3',
    render: 'tree',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(n)', space: 'O(n) stack' },
        pseudocode: [
          'def trace(n, log):',
          '    if n == 0: return',
          '    log.append(f"down:{n}")',
          '    trace(n - 1, log)',
          '    log.append(f"up:{n}")',
        ],
        steps: [
          {
            codeLine: 3,
            narration: 'Frame `trace(3)` logs `"down:3"` BEFORE pausing on `trace(2)`.',
            vars: [['log', '["down:3"]']],
            callStack: ['trace(3) [paused line 4]'],
            treeNodes: [{ id: '3', val: 'down:3', x: 50, y: 20, state: 'active' }],
          },
          {
            codeLine: 3,
            narration: 'Frame `trace(2)` logs `"down:2"` and pushes `trace(1)` -> logs `"down:1"`.',
            vars: [['log', '["down:3","down:2","down:1"]']],
            callStack: ['trace(3)', 'trace(2)', 'trace(1)'],
            treeNodes: [
              { id: '3', val: 'down:3', x: 50, y: 18, leftId: '2', state: 'idle' },
              { id: '2', val: 'down:2', x: 50, y: 40, leftId: '1', state: 'idle' },
              { id: '1', val: 'down:1', x: 50, y: 62, state: 'active' },
            ],
          },
          {
            codeLine: 2,
            narration: '`trace(0)` hits base case `n == 0` and immediately returns.',
            vars: [['log', '["down:3","down:2","down:1"]']],
            callStack: ['trace(3)', 'trace(2)', 'trace(1)', 'trace(0)->ret'],
            treeNodes: [
              { id: '3', val: 'down:3', x: 50, y: 18, leftId: '2', state: 'idle' },
              { id: '2', val: 'down:2', x: 50, y: 40, leftId: '1', state: 'idle' },
              { id: '1', val: 'down:1', x: 50, y: 62, leftId: '0', state: 'idle' },
              { id: '0', val: 'base', x: 50, y: 84, state: 'gold', badge: 'n==0' },
            ],
          },
          {
            codeLine: 5,
            narration: 'Resume `trace(1)` at line 5: logs `"up:1"` and pops off the stack.',
            vars: [['log', '["down:3","down:2","down:1","up:1"]']],
            callStack: ['trace(3)', 'trace(2)', 'trace(1) -> up:1'],
            treeNodes: [
              { id: '3', val: 'down:3', x: 50, y: 18, leftId: '2', state: 'idle' },
              { id: '2', val: 'down:2', x: 50, y: 40, leftId: '1', state: 'idle' },
              { id: '1', val: 'up:1', x: 50, y: 62, leftId: '0', state: 'active' },
              { id: '0', val: 'base', x: 50, y: 84, state: 'done' },
            ],
          },
          {
            codeLine: 5,
            narration: '`trace(2)` logs `"up:2"`, then `trace(3)` logs `"up:3"` -> complete log mirrors down/up LIFO order!',
            vars: [['log', '["down:3","down:2","down:1","up:1","up:2","up:3"]']],
            callStack: ['<module> (stack empty)'],
            treeNodes: [
              { id: '3', val: 'up:3', x: 50, y: 18, leftId: '2', state: 'gold', badge: 'LIFO' },
              { id: '2', val: 'up:2', x: 50, y: 40, leftId: '1', state: 'done' },
              { id: '1', val: 'up:1', x: 50, y: 62, leftId: '0', state: 'done' },
              { id: '0', val: 'base', x: 50, y: 84, state: 'done' },
            ],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Trace pre-call and post-call actions in a recursive function `trace(n)`.',
      starterHint: 'def trace(n, log):\n    if n == 0: return\n    log.append(f"down:{n}")\n',
      requiredGroups: [
        { concept: 'Base stop', keywords: ['n == 0', 'n <= 0'], missingHint: 'Stop at base case `n == 0`.' },
        { concept: 'Pre & post recursion', keywords: ['trace(n - 1', 'log.append'], missingHint: 'Record work both before and after the `trace(n - 1, log)` call.' },
      ],
    },
  },
];
