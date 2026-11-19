import { DsaProblem } from '../../types/curriculum';

export const COMPREHENSIONS_PROBLEMS: DsaProblem[] = [
  {
    id: 'pf-comp-intro',
    patternId: 'pf-comprehensions',
    title: 'Comprehensions, Generators & Lazy Iterators',
    subtitle: 'List/set/dict comprehensions, generator expressions, yield, iter() & next()',
    kind: 'concept',
    difficulty: 'Intro',
    statement:
      'Comprehensions build lists (`[...]`), sets (`{...}`), and dicts (`{k: v ...}`) eagerly in one pass. Generator expressions (`(...)`) and `yield` functions produce values **lazily on demand** via the iterator protocol (`iter()` / `next()`), keeping memory O(1).',
    input: ['[list]', '{set}', '{k:v dict}', '(gen)', 'yield'],
    inputDisplay: 'nums = [1, 2, 2, 3]',
    render: 'cells',
    approaches: [
      {
        label: 'Concept',
        complexity: { time: 'O(n)', space: 'O(n) comp · O(1) gen' },
        pseudocode: [
          'nums = [1, 2, 2, 3]',
          'sq_list = [x * x for x in nums]         # [1, 4, 4, 9]',
          'sq_set  = {x * x for x in nums}         # {1, 4, 9}',
          'sq_dict = {x: x * x for x in nums}      # {1:1, 2:4, 3:9}',
          'def lazy_sq(seq):',
          '    for x in seq: yield x * x',
          'it = iter(lazy_sq(nums))',
          'first = next(it)                        # computes 1 only!',
        ],
        steps: [
          {
            codeLine: 2,
            narration: 'List comprehension `[x * x for x in nums]` allocates all 4 items immediately -> `[1, 4, 4, 9]`.',
            pointers: [{ name: 'eager', index: 0, color: 'accent' }],
            highlights: [0],
            vars: [['sq_list', '[1, 4, 4, 9]']],
          },
          {
            codeLine: 3,
            narration: 'Set comprehension `{x * x for x in nums}` deduplicates automatically -> `{1, 4, 9}`.',
            pointers: [{ name: 'unique', index: 1, color: 'accent' }],
            highlights: [1],
            doneIndices: [0],
            vars: [['sq_set', '{1, 4, 9}']],
          },
          {
            codeLine: 4,
            narration: 'Dict comprehension `{x: x * x for x in nums}` maps each unique key to its square -> `{1: 1, 2: 4, 3: 9}`.',
            pointers: [{ name: 'k:v', index: 2, color: 'accent' }],
            highlights: [2],
            doneIndices: [0, 1],
            vars: [['sq_dict', '{1:1, 2:4, 3:9}']],
          },
          {
            codeLine: 6,
            narration: 'Calling `lazy_sq(nums)` does NOT run the body yet; it returns a generator iterator paused before line 6.',
            pointers: [{ name: 'gen', index: 4, color: 'accent2' }],
            highlights: [3, 4],
            doneIndices: [0, 1, 2],
            vars: [['it', '<generator object lazy_sq>']],
          },
          {
            codeLine: 8,
            narration: '`next(it)` resumes until `yield 1`, returns `1`, and freezes local state until the next `next(it)` call (lazy evaluation!).',
            best: { indices: [3, 4], label: 'first = next(it) -> 1 (lazy O(1))' },
            vars: [
              ['first', 1],
              ['remaining', 'uncomputed until next()'],
            ],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Demonstrate a dict/set comprehension alongside a `yield` generator consumed with `next()`.',
      starterHint: 'sq_dict = {x: x * x for x in nums}\ndef lazy_sq(seq):\n    for x in seq:\n        yield x * x\n',
      requiredGroups: [
        { concept: 'Comprehension', keywords: ['for x in', '{'], missingHint: 'Write a list, set, or dict comprehension.' },
        { concept: 'Generator yield', keywords: ['yield ', 'next('], missingHint: 'Use `yield` in a generator function and pull values with `next(...)` or iteration.' },
      ],
    },
  },
  {
    id: 'pf-comp-dict-cubes',
    patternId: 'pf-comprehensions',
    title: 'Dictionary of Numbers and Cubes',
    subtitle: 'Build {n: n ** 3 for n in range(1, limit + 1)} cleanly',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Use a dictionary comprehension to map each integer from `1` to `limit` to its cube (`n ** 3`).',
    input: [1, 2, 3, 4, 5],
    inputDisplay: 'limit = 5  →  {1: 1, 2: 8, 3: 27, 4: 64, 5: 125}',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(n)', space: 'O(n)' },
        pseudocode: [
          'def cube_map(limit):',
          '    return {n: n ** 3 for n in range(1, limit + 1)}',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Call `cube_map(5)` to map integers `1..5` to their cubes.',
            vars: [['limit', 5]],
          },
          {
            codeLine: 2,
            narration: 'Evaluate `{n: n ** 3 for n in range(1, 6)}`: start with `n = 1` -> `1: 1`.',
            pointers: [{ name: 'n=1', index: 0, color: 'accent' }],
            highlights: [0],
            vars: [['cubes', '{1: 1}']],
            aux: { label: 'cubes dict', values: ['1:1'] },
          },
          {
            codeLine: 2,
            narration: '`n = 2`: `2 ** 3 = 8` -> `2: 8`. `n = 3`: `3 ** 3 = 27` -> `3: 27`.',
            pointers: [{ name: 'n=3', index: 2, color: 'accent' }],
            highlights: [1, 2],
            doneIndices: [0],
            vars: [['cubes', '{1: 1, 2: 8, 3: 27}']],
            aux: { label: 'cubes dict', values: ['1:1', '2:8', '3:27'] },
          },
          {
            codeLine: 2,
            narration: '`n = 4`: `64` -> `4: 64`. `n = 5`: `125` -> `5: 125`.',
            pointers: [{ name: 'n=5', index: 4, color: 'accent' }],
            highlights: [3, 4],
            doneIndices: [0, 1, 2],
            vars: [['cubes', '{1:1, 2:8, 3:27, 4:64, 5:125}']],
            aux: { label: 'cubes dict', values: ['1:1', '2:8', '3:27', '4:64', '5:125'] },
          },
          {
            codeLine: 2,
            narration: 'Return `{1: 1, 2: 8, 3: 27, 4: 64, 5: 125}`.',
            arrValues: ['1:1', '2:8', '3:27', '4:64', '5:125'],
            best: { indices: [0, 1, 2, 3, 4], label: '5 cube entries' },
            vars: [['return', '{1:1, 2:8, 3:27, 4:64, 5:125}']],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Create `{n: n ** 3}` for `1..limit` using a dictionary comprehension.',
      starterHint: 'def cube_map(limit):\n    return { ... }\n',
      requiredGroups: [
        { concept: 'Dict comprehension', keywords: ['{', 'for n in', 'range('], missingHint: 'Use `{n: n ** 3 for n in range(1, limit + 1)}`.' },
        { concept: 'Cube expression', keywords: ['** 3', '**3', 'n * n * n'], missingHint: 'Map key `n` to `n ** 3`.' },
      ],
    },
  },
  {
    id: 'pf-comp-flatten-matrix',
    patternId: 'pf-comprehensions',
    title: 'Flatten Matrix with Comprehension',
    subtitle: 'Nested comprehension order: outer loop first, inner loop second',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Flatten a 2D matrix into a 1D list using a single nested list comprehension `[val for row in matrix for val in row]` (notice loop clauses read left-to-right just like nested `for` statements).',
    inputDisplay: 'matrix = [[1, 2, 3], [4, 5, 6]]  →  [1, 2, 3, 4, 5, 6]',
    render: 'matrix',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(R · C)', space: 'O(R · C)' },
        pseudocode: [
          'def flatten_matrix(matrix):',
          '    return [val for row in matrix for val in row]',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Call `flatten_matrix([[1, 2, 3], [4, 5, 6]])`.',
            vars: [['matrix', '2x3 grid']],
            matrix: {
              rowLabels: ['row 0', 'row 1'],
              colLabels: ['c0', 'c1', 'c2'],
              grid: [
                [1, 2, 3],
                [4, 5, 6],
              ],
            },
            aux: { label: 'flat', values: [] },
          },
          {
            codeLine: 2,
            narration: 'Outer clause `for row in matrix` picks `row = [1, 2, 3]` first.',
            vars: [['row', '[1, 2, 3]']],
            matrix: {
              rowLabels: ['row 0', 'row 1'],
              colLabels: ['c0', 'c1', 'c2'],
              grid: [
                [1, 2, 3],
                [4, 5, 6],
              ],
              readCells: [[0, 0], [0, 1], [0, 2]],
            },
            aux: { label: 'flat', values: [] },
          },
          {
            codeLine: 2,
            narration: 'Inner clause `for val in row` yields `1, 2, 3` into the flat output list.',
            vars: [['flat', '[1, 2, 3]']],
            matrix: {
              rowLabels: ['row 0', 'row 1'],
              colLabels: ['c0', 'c1', 'c2'],
              grid: [
                [1, 2, 3],
                [4, 5, 6],
              ],
              activeCells: [[0, 0], [0, 1], [0, 2]],
            },
            aux: { label: 'flat', values: [1, 2, 3] },
          },
          {
            codeLine: 2,
            narration: 'Outer clause advances to `row = [4, 5, 6]`; inner clause yields `4, 5, 6`.',
            vars: [
              ['row', '[4, 5, 6]'],
              ['flat', '[1, 2, 3, 4, 5, 6]'],
            ],
            matrix: {
              rowLabels: ['row 0', 'row 1'],
              colLabels: ['c0', 'c1', 'c2'],
              grid: [
                [1, 2, 3],
                [4, 5, 6],
              ],
              doneCells: [[0, 0], [0, 1], [0, 2]],
              activeCells: [[1, 0], [1, 1], [1, 2]],
            },
            aux: { label: 'flat', values: [1, 2, 3, 4, 5, 6] },
          },
          {
            codeLine: 2,
            narration: 'Comprehension completes and returns `[1, 2, 3, 4, 5, 6]`.',
            vars: [['result', '[1, 2, 3, 4, 5, 6]']],
            matrix: {
              rowLabels: ['row 0', 'row 1'],
              colLabels: ['c0', 'c1', 'c2'],
              grid: [
                [1, 2, 3],
                [4, 5, 6],
              ],
              bestCells: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]],
            },
            aux: { label: 'flat', values: [1, 2, 3, 4, 5, 6] },
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Flatten `matrix` into 1D in one list comprehension `[val for row in matrix for val in row]`.',
      starterHint: 'def flatten_matrix(matrix):\n    return [val for row in matrix ...]\n',
      requiredGroups: [
        { concept: 'Nested comprehension', keywords: ['for row in matrix', 'for val in row'], missingHint: 'Write outer `for row in matrix` before inner `for val in row`.' },
      ],
    },
  },
  {
    id: 'pf-comp-gen-multiples',
    patternId: 'pf-comprehensions',
    title: 'Generator Yielding Multiples',
    subtitle: 'Stream multiples k, 2k, ..., count*k lazily using yield',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Write a generator function `multiples_of(base, count)` that lazily yields the first `count` multiples of `base` one at a time via `yield`.',
    input: ['step 1: 3', 'step 2: 6', 'step 3: 9', 'step 4: 12'],
    inputDisplay: 'multiples_of(base=3, count=4)',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(count)', space: 'O(1)' },
        pseudocode: [
          'def multiples_of(base, count):',
          '    for i in range(1, count + 1):',
          '        yield base * i',
          'gen = multiples_of(3, 4)',
          'print(next(gen), next(gen))   # 3 6 (lazy!)',
        ],
        steps: [
          {
            codeLine: 4,
            narration: 'Calling `multiples_of(3, 4)` returns a generator object immediately — ZERO multiples computed yet.',
            vars: [
              ['base', 3],
              ['count', 4],
              ['state', 'suspended before line 2'],
            ],
            aux: { label: 'yielded so far', values: [] },
          },
          {
            codeLine: 3,
            narration: '1st `next(gen)`: `i = 1`, yields `3 * 1 = 3` and freezes frame (`i=1`).',
            pointers: [{ name: 'next()', index: 0, color: 'accent' }],
            highlights: [0],
            vars: [
              ['i', 1],
              ['yielded', 3],
            ],
            aux: { label: 'yielded so far', values: [3] },
          },
          {
            codeLine: 3,
            narration: '2nd `next(gen)`: resumes after line 3, `i = 2`, yields `3 * 2 = 6`.',
            pointers: [{ name: 'next()', index: 1, color: 'accent' }],
            highlights: [1],
            doneIndices: [0],
            vars: [
              ['i', 2],
              ['yielded', 6],
            ],
            aux: { label: 'yielded so far', values: [3, 6] },
          },
          {
            codeLine: 3,
            narration: '3rd `next(gen)`: `i = 3`, yields `3 * 3 = 9`.',
            pointers: [{ name: 'next()', index: 2, color: 'accent' }],
            highlights: [2],
            doneIndices: [0, 1],
            vars: [
              ['i', 3],
              ['yielded', 9],
            ],
            aux: { label: 'yielded so far', values: [3, 6, 9] },
          },
          {
            codeLine: 3,
            narration: '4th `next(gen)` yields `12`; any further `next(gen)` raises `StopIteration` when `range(1, 5)` ends.',
            best: { indices: [0, 1, 2, 3], label: 'Streamed 3, 6, 9, 12 in O(1) space' },
            vars: [['all yielded', '[3, 6, 9, 12]']],
            aux: { label: 'yielded so far', values: [3, 6, 9, 12] },
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Define generator `multiples_of(base, count)` using `yield`.',
      starterHint: 'def multiples_of(base, count):\n    for i in range(1, count + 1):\n        yield ...\n',
      requiredGroups: [
        { concept: 'yield statement', keywords: ['yield '], missingHint: 'Use `yield base * i` instead of building a list and `return`ing.' },
        { concept: 'Range 1..count', keywords: ['range(1, count + 1)', 'range(1,count+1)'], missingHint: 'Iterate `i` over `range(1, count + 1)`.' },
      ],
    },
  },
  {
    id: 'pf-comp-gen-positives',
    patternId: 'pf-comprehensions',
    title: 'Generator Yielding Positive Values',
    subtitle: 'Filter stream lazily so negatives/zeros never allocate an intermediate list',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Write a generator `positive_values(nums)` (or generator expression `(x for x in nums if x > 0)`) that yields only strictly positive values (`x > 0`) from an input sequence on demand.',
    input: [-4, 0, 7, -1, 12, 5],
    inputDisplay: 'nums = [-4, 0, 7, -1, 12, 5]',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(n)', space: 'O(1)' },
        pseudocode: [
          'def positive_values(nums):',
          '    for x in nums:',
          '        if x > 0:',
          '            yield x',
          'pos = list(positive_values(nums))  # [7, 12, 5]',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Call `positive_values([-4, 0, 7, -1, 12, 5])` -> returns a lazy generator iterator immediately.',
            vars: [['state', 'ready (0 elements pulled)']],
            aux: { label: 'yielded', values: [] },
          },
          {
            codeLine: 2,
            narration: '`x = -4` (`-4 > 0` False) and `x = 0` (`0 > 0` False) -> skipped lazily without yielding.',
            pointers: [{ name: 'x', index: 1, color: 'accent' }],
            dimmed: [0, 1],
            vars: [
              ['x', 0],
              ['x > 0', 'False'],
            ],
            aux: { label: 'yielded', values: [] },
          },
          {
            codeLine: 4,
            narration: '`x = 7` (`7 > 0` True) -> pauses and yields `7`!',
            pointers: [{ name: 'yield', index: 2, color: 'accent2' }],
            highlights: [2],
            dimmed: [0, 1],
            vars: [['yielded', 7]],
            aux: { label: 'yielded', values: [7] },
          },
          {
            codeLine: 4,
            narration: '`x = -1` skipped; `x = 12` yields `12`.',
            pointers: [{ name: 'yield', index: 4, color: 'accent2' }],
            highlights: [4],
            doneIndices: [2],
            dimmed: [0, 1, 3],
            vars: [['yielded', 12]],
            aux: { label: 'yielded', values: [7, 12] },
          },
          {
            codeLine: 5,
            narration: '`x = 5` yields `5`. Consuming the generator gives `[7, 12, 5]` with O(1) memory overhead.',
            best: { indices: [2, 4, 5], label: 'Yielded positives: [7, 12, 5]' },
            dimmed: [0, 1, 3],
            vars: [['pos', '[7, 12, 5]']],
            aux: { label: 'yielded', values: [7, 12, 5] },
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Write a generator `positive_values(nums)` that yields only values where `x > 0`.',
      starterHint: 'def positive_values(nums):\n    for x in nums:\n',
      requiredGroups: [
        { concept: 'Positive condition', keywords: ['x > 0', '> 0'], missingHint: 'Check `if x > 0:` before yielding.' },
        { concept: 'Lazy yield', keywords: ['yield '], missingHint: 'Use `yield x` so values are produced lazily.' },
      ],
    },
  },
  {
    id: 'pf-comp-memory-compare',
    patternId: 'pf-comprehensions',
    title: 'List vs Generator Memory Behaviour',
    subtitle: 'Compare eager O(n) list allocation against O(1) lazy generator state',
    kind: 'problem',
    difficulty: 'Medium',
    statement:
      'Compare `[x * x for x in range(1_000_000)]` (list comprehension) against `(x * x for x in range(1_000_000))` (generator expression) using `sys.getsizeof()` in a single trace.',
    input: ['[list comp]: 8.4 MB', '(gen expr): 200 B', 'next(gen): 1st item', 'sum(gen): O(1) RAM'],
    inputDisplay: 'N = 1,000,000 items',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(n) total', space: 'O(n) list vs O(1) gen' },
        pseudocode: [
          'import sys',
          'N = 1_000_000',
          'eager = [x * x for x in range(N)]   # ~8.4 MB in RAM',
          'lazy  = (x * x for x in range(N))   # ~200 bytes!',
          'print(sys.getsizeof(eager), sys.getsizeof(lazy))',
          'total = sum(lazy)                   # single pass, O(1) RAM',
        ],
        steps: [
          {
            codeLine: 2,
            narration: 'Set `N = 1_000_000` items to highlight how eager vs lazy memory scaling behaves.',
            vars: [['N', '1,000,000']],
          },
          {
            codeLine: 3,
            narration: 'Square brackets `[...]` eagerly allocate an internal pointer array holding ALL 1,000,000 integer references (~8.4 MB via `sys.getsizeof`).',
            pointers: [{ name: 'O(n) RAM', index: 0, color: 'accent' }],
            highlights: [0],
            vars: [
              ['sys.getsizeof(eager)', '~8,448,728 bytes'],
              ['can index eager[500]?', 'Yes'],
            ],
          },
          {
            codeLine: 4,
            narration: 'Parentheses `(...)` store ONLY a tiny code frame + loop cursor (~200 bytes regardless of whether `N` is 10 or 1 billion!).',
            pointers: [{ name: 'O(1) RAM', index: 1, color: 'accent2' }],
            highlights: [1],
            doneIndices: [0],
            vars: [
              ['sys.getsizeof(lazy)', '~200 bytes'],
              ['can index lazy[500]?', 'No (TypeError)'],
            ],
          },
          {
            codeLine: 5,
            narration: 'Ratio is >40,000x smaller memory! Generators also short-circuit early if caller uses `any(...)` or `break`.',
            highlights: [2],
            doneIndices: [0, 1],
            vars: [['trade-off', 'Generators are single-pass only']],
          },
          {
            codeLine: 6,
            narration: 'Passing `lazy` directly to `sum(lazy)` (or `sum(x*x for x in range(N))`) streams each item in O(1) extra memory, then exhausts the iterator.',
            best: { indices: [1, 3], label: 'Use (...) for single-pass pipelines; [...] when indexing/reusing' },
            doneIndices: [0, 2],
            vars: [
              ['eager', 'O(n) space, reusable & indexable'],
              ['lazy', 'O(1) space, single-pass'],
            ],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Construct both a list comprehension `[...]` and a generator expression `(...)` and inspect sizes with `sys.getsizeof`.',
      starterHint: 'import sys\neager = [x * x for x in range(1000)]\nlazy = (x * x for x in range(1000))\n',
      requiredGroups: [
        { concept: 'Eager vs lazy', keywords: ['[', '(', 'for x in'], missingHint: 'Include both a `[...]` list comprehension and a `(...)` generator expression.' },
        { concept: 'Memory comparison', keywords: ['getsizeof'], missingHint: 'Compare their memory footprint using `sys.getsizeof(...)`.' },
      ],
    },
  },
];
