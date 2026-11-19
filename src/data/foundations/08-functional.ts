import { DsaProblem } from '../../types/curriculum';

export const FUNCTIONAL_PROBLEMS: DsaProblem[] = [
  {
    id: 'pf-functional-intro',
    patternId: 'pf-functional',
    title: 'Functional Tools & Scope Modifiers',
    subtitle: 'lambda, map, filter, sorted(key=...), any, all, global & nonlocal',
    kind: 'concept',
    difficulty: 'Intro',
    statement:
      'Python provides concise functional helpers: anonymous `lambda` functions, lazy `map` / `filter` iterators, custom sort `key` callbacks, short-circuiting predicates `any` / `all`, and scope declarations `global` (module scope) and `nonlocal` (enclosing closure scope).',
    input: ['lambda', 'map', 'filter', 'sorted(key)', 'any/all', 'nonlocal/global'],
    inputDisplay: 'nums = [-2, 3, 5, 10]',
    render: 'cells',
    approaches: [
      {
        label: 'Concept',
        complexity: { time: 'O(n log n)', space: 'O(n)' },
        pseudocode: [
          'nums = [-2, 3, 5, 10]',
          'positives = list(filter(lambda x: x > 0, nums))  # [3, 5, 10]',
          'doubled = list(map(lambda x: x * 2, positives)) # [6, 10, 20]',
          'has_big = any(x > 15 for x in doubled)          # True',
          'all_even = all(x % 2 == 0 for x in doubled)     # True',
          'def make_counter():',
          '    n = 0',
          '    def inc(): nonlocal n; n += 1; return n',
          '    return inc',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Start with input list `nums = [-2, 3, 5, 10]` to transform with functional pipelines.',
            vars: [['nums', '[-2, 3, 5, 10]']],
          },
          {
            codeLine: 2,
            narration: '`filter(lambda x: x > 0, nums)` keeps items where the predicate is True -> `[3, 5, 10]`.',
            pointers: [{ name: 'filter', index: 2, color: 'accent' }],
            highlights: [2],
            vars: [['positives', '[3, 5, 10]']],
            aux: { label: 'positives', values: [3, 5, 10] },
          },
          {
            codeLine: 3,
            narration: '`map(lambda x: x * 2, positives)` transforms each element lazily; `list(...)` materializes `[6, 10, 20]`.',
            pointers: [{ name: 'map', index: 1, color: 'accent' }],
            highlights: [1],
            doneIndices: [2],
            vars: [['doubled', '[6, 10, 20]']],
            aux: { label: 'doubled', values: [6, 10, 20] },
          },
          {
            codeLine: 4,
            narration: '`any(...)` short-circuits on the first True value (`20 > 15`) and returns `True`. `all(...)` returns `True` only if every item passes.',
            pointers: [{ name: 'any/all', index: 4, color: 'accent2' }],
            highlights: [4],
            doneIndices: [1, 2],
            vars: [
              ['has_big', 'True'],
              ['all_even', 'True'],
            ],
          },
          {
            codeLine: 8,
            narration: 'Inside `inc()`, `nonlocal n` modifies `make_counter`’s enclosing variable `n` (whereas `global` targets module-level names).',
            pointers: [{ name: 'scope', index: 5, color: 'accent' }],
            best: { indices: [5], label: 'nonlocal n = 1, 2, ...' },
            doneIndices: [0, 1, 2, 3, 4],
            vars: [
              ['1st call inc()', 1],
              ['2nd call inc()', 2],
            ],
            callStack: ['make_counter() [n=1]', 'inc() [nonlocal n]'],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Demonstrate `map`, `filter`, `any`/`all`, and `nonlocal` (or `global`) scope binding.',
      starterHint: 'nums = [-2, 3, 5, 10]\npositives = list(filter(lambda x: x > 0, nums))\n',
      requiredGroups: [
        { concept: 'map/filter/lambda', keywords: ['lambda', 'map(', 'filter('], missingHint: 'Use `lambda` with `map()` or `filter()`.' },
        { concept: 'Short-circuit & scope', keywords: ['any(', 'all(', 'nonlocal', 'global'], missingHint: 'Check conditions with `any`/`all` and include a `nonlocal` or `global` binding.' },
      ],
    },
  },
  {
    id: 'pf-functional-map-strings',
    patternId: 'pf-functional',
    title: 'Convert Numeric Strings Using map()',
    subtitle: 'Strip whitespace and cast string tokens to int with map()',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Given a list of numeric strings with messy spacing (e.g. `[" 12", "7 ", "42", "-3"]`), convert all of them to integers using `map()`.',
    input: ['" 12"', '"7 "', '"42"', '"-3"'],
    inputDisplay: 'raw = [" 12", "7 ", "42", "-3"]',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(n)', space: 'O(n)' },
        pseudocode: [
          'def parse_ints(raw):',
          '    # int() automatically ignores surrounding spaces',
          '    return list(map(int, raw))',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Input `raw` holds 4 string elements. We want `[12, 7, 42, -3]`.',
            vars: [['raw', '[" 12", "7 ", "42", "-3"]']],
          },
          {
            codeLine: 3,
            narration: '`map(int, raw)` creates a lazy iterator applying `int` to each item without writing a `for` loop.',
            pointers: [{ name: 'map[0]', index: 0, color: 'accent' }],
            highlights: [0],
            vars: [['int(" 12")', 12]],
            aux: { label: 'converted', values: [12] },
          },
          {
            codeLine: 3,
            narration: '`int("7 ") -> 7` (index 1) and `int("42") -> 42` (index 2).',
            pointers: [{ name: 'map[2]', index: 2, color: 'accent' }],
            highlights: [1, 2],
            doneIndices: [0],
            vars: [['int("42")', 42]],
            aux: { label: 'converted', values: [12, 7, 42] },
          },
          {
            codeLine: 3,
            narration: 'Final element `int("-3") -> -3` (index 3) finishes the lazy `map` stream.',
            pointers: [{ name: 'map[3]', index: 3, color: 'accent' }],
            highlights: [3],
            doneIndices: [0, 1, 2],
            vars: [['int("-3")', -3]],
            aux: { label: 'converted', values: [12, 7, 42, -3] },
          },
          {
            codeLine: 3,
            narration: '`list(...)` consumes the iterator and returns `[12, 7, 42, -3]`.',
            arrValues: [12, 7, 42, -3],
            best: { indices: [0, 1, 2, 3], label: '[12, 7, 42, -3]' },
            vars: [['result', '[12, 7, 42, -3]']],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Convert a list of numeric strings to integers using `map`.',
      starterHint: 'def parse_ints(raw):\n    return list(map(int, raw))\n',
      requiredGroups: [
        { concept: 'map with int', keywords: ['map(', 'int'], missingHint: 'Pass `int` (or `lambda s: int(s.strip())`) into `map(...)`.' },
        { concept: 'List conversion', keywords: ['list('], missingHint: 'Wrap the lazy `map` iterator in `list(...)`.' },
      ],
    },
  },
  {
    id: 'pf-functional-filter-primes',
    patternId: 'pf-functional',
    title: 'Filter Primes from a List',
    subtitle: 'Pass a predicate function is_prime to filter()',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Given a list of integers `nums`, keep only the prime numbers using `filter(is_prime, nums)`.',
    input: [1, 2, 4, 7, 9, 11],
    inputDisplay: 'nums = [1, 2, 4, 7, 9, 11]',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(n √M)', space: 'O(n)' },
        pseudocode: [
          'def is_prime(n):',
          '    if n < 2: return False',
          '    return all(n % d != 0 for d in range(2, int(n ** 0.5) + 1))',
          'def filter_primes(nums):',
          '    return list(filter(is_prime, nums))',
        ],
        steps: [
          {
            codeLine: 5,
            narration: '`filter(is_prime, nums)` tests each number against `is_prime(n)`.',
            vars: [['nums', '[1, 2, 4, 7, 9, 11]']],
          },
          {
            codeLine: 2,
            narration: '`1 < 2` -> `False` (dropped); `2` -> `True` (kept).',
            pointers: [{ name: 'n', index: 1, color: 'accent' }],
            highlights: [1],
            dimmed: [0],
            vars: [
              ['is_prime(1)', 'False'],
              ['is_prime(2)', 'True'],
            ],
            aux: { label: 'primes', values: [2] },
          },
          {
            codeLine: 3,
            narration: '`4` fails at `d = 2` -> dropped; `7` passes `d = 2` -> kept.',
            pointers: [{ name: 'n', index: 3, color: 'accent' }],
            highlights: [3],
            doneIndices: [1],
            dimmed: [0, 2],
            vars: [
              ['is_prime(4)', 'False'],
              ['is_prime(7)', 'True'],
            ],
            aux: { label: 'primes', values: [2, 7] },
          },
          {
            codeLine: 3,
            narration: '`9` fails at `d = 3` -> dropped; `11` passes `d = 2, 3` -> kept.',
            pointers: [{ name: 'n', index: 5, color: 'accent' }],
            highlights: [5],
            doneIndices: [1, 3],
            dimmed: [0, 2, 4],
            vars: [
              ['is_prime(9)', 'False'],
              ['is_prime(11)', 'True'],
            ],
            aux: { label: 'primes', values: [2, 7, 11] },
          },
          {
            codeLine: 5,
            narration: 'Return `[2, 7, 11]`.',
            best: { indices: [1, 3, 5], label: '[2, 7, 11]' },
            dimmed: [0, 2, 4],
            vars: [['result', '[2, 7, 11]']],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Filter prime numbers out of `nums` using `filter()` and a prime predicate.',
      starterHint: 'def is_prime(n):\n    ...\ndef filter_primes(nums):\n    return list(filter(is_prime, nums))\n',
      requiredGroups: [
        { concept: 'filter usage', keywords: ['filter('], missingHint: 'Use `list(filter(is_prime, nums))`.' },
        { concept: 'Prime check', keywords: ['% d', 'n < 2', 'is_prime'], missingHint: 'Implement prime checking (`n >= 2` and no divisor up to `sqrt(n)`).' },
      ],
    },
  },
  {
    id: 'pf-functional-sort-dicts',
    patternId: 'pf-functional',
    title: 'Sort Dictionaries by Age, Then Name',
    subtitle: 'Use a multi-field tuple key lambda p: (p["age"], p["name"])',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Given a list of user dictionaries `[{"name": ..., "age": ...}, ...]`, sort them by `age` ascending, breaking ties alphabetically by `name`.',
    input: ['{Zoe, 24}', '{Ada, 20}', '{Bob, 20}'],
    inputDisplay: 'users = [{"name":"Zoe","age":24}, {"name":"Ada","age":20}, {"name":"Bob","age":20}]',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(n log n)', space: 'O(n)' },
        pseudocode: [
          'def sort_users(users):',
          '    return sorted(users, key=lambda u: (u["age"], u["name"]))',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Call `sort_users(users)` with 3 user dictionaries unsorted by age and name.',
            vars: [['len(users)', 3]],
          },
          {
            codeLine: 2,
            narration: 'Compute sort key tuple `(u["age"], u["name"])` for each dict: `(24, "Zoe")`, `(20, "Ada")`, `(20, "Bob")`.',
            highlights: [0, 1, 2],
            vars: [
              ['key[0]', '(24, "Zoe")'],
              ['key[1]', '(20, "Ada")'],
              ['key[2]', '(20, "Bob")'],
            ],
            aux: { label: 'sort keys', values: ['(24,Zoe)', '(20,Ada)', '(20,Bob)'] },
          },
          {
            codeLine: 2,
            narration: 'Primary comparison by `age`: `20 < 24`, so `"Ada"` and `"Bob"` move ahead of `"Zoe"`.',
            arrValues: ['{Ada, 20}', '{Bob, 20}', '{Zoe, 24}'],
            highlights: [0, 1],
            vars: [['tie at age=20', 'compare u["name"]']],
          },
          {
            codeLine: 2,
            narration: 'Secondary tie-breaker by `name`: `"Ada" < "Bob"` -> `{Ada, 20}` precedes `{Bob, 20}`.',
            arrValues: ['{Ada, 20}', '{Bob, 20}', '{Zoe, 24}'],
            doneIndices: [0, 1, 2],
            vars: [['order', 'Ada (20), Bob (20), Zoe (24)']],
          },
          {
            codeLine: 2,
            narration: 'Return sorted list without mutating original `users`.',
            arrValues: ['{Ada, 20}', '{Bob, 20}', '{Zoe, 24}'],
            best: { indices: [0, 1, 2], label: 'Sorted by (age, name)' },
            vars: [['result', '[{Ada,20}, {Bob,20}, {Zoe,24}]']],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Sort dictionaries by `age` then `name` using a tuple `key` lambda.',
      starterHint: 'def sort_users(users):\n    return sorted(users, key=lambda u: ...)\n',
      requiredGroups: [
        { concept: 'Tuple sort key', keywords: ['u["age"]', "u['age']", 'u["name"]', "u['name']"], missingHint: 'Return `(u["age"], u["name"])` from the `key` lambda.' },
        { concept: 'sorted() call', keywords: ['sorted('], missingHint: 'Call `sorted(users, key=...)`.' },
      ],
    },
  },
  {
    id: 'pf-functional-validate-marks',
    patternId: 'pf-functional',
    title: 'Validate Marks with any() & all()',
    subtitle: 'Verify all marks are within 0..100 and flag if any score >= 90',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Given a list of student marks, use `all()` to verify every mark is valid (`0 <= m <= 100`), `all()` to check if all students passed (`m >= 40`), and `any()` to check if any student achieved distinction (`m >= 90`).',
    input: [72, 95, 58, 41],
    inputDisplay: 'marks = [72, 95, 58, 41]',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(n)', space: 'O(1)' },
        pseudocode: [
          'def evaluate_marks(marks):',
          '    valid = all(0 <= m <= 100 for m in marks)',
          '    all_passed = valid and all(m >= 40 for m in marks)',
          '    has_distinction = valid and any(m >= 90 for m in marks)',
          '    return valid, all_passed, has_distinction',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Call `evaluate_marks([72, 95, 58, 41])` to validate range and pass/distinction flags.',
            vars: [['marks', '[72, 95, 58, 41]']],
          },
          {
            codeLine: 2,
            narration: '`all(0 <= m <= 100 for m in marks)` checks 72, 95, 58, 41 -> all in range, so `valid = True`.',
            highlights: [0, 1, 2, 3],
            vars: [['valid', 'True']],
          },
          {
            codeLine: 3,
            narration: '`all(m >= 40 ...)`: `72>=40, 95>=40, 58>=40, 41>=40` -> `all_passed = True`.',
            doneIndices: [0, 1, 2, 3],
            vars: [
              ['valid', 'True'],
              ['all_passed', 'True'],
            ],
          },
          {
            codeLine: 4,
            narration: '`any(m >= 90 ...)`: `72 >= 90` False, `95 >= 90` True -> short-circuits immediately on index 1 without even checking 58 or 41!',
            pointers: [{ name: 'short-circuit', index: 1, color: 'accent2' }],
            highlights: [1],
            vars: [
              ['m', 95],
              ['has_distinction', 'True'],
            ],
          },
          {
            codeLine: 5,
            narration: 'Return `(valid=True, all_passed=True, has_distinction=True)`.',
            best: { indices: [1], label: '(True, True, True)' },
            vars: [['return', '(True, True, True)']],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Validate marks in `0..100` and check pass/distinction flags using `all()` and `any()`.',
      starterHint: 'def evaluate_marks(marks):\n    valid = all(0 <= m <= 100 for m in marks)\n',
      requiredGroups: [
        { concept: 'all() predicate', keywords: ['all('], missingHint: 'Use `all(...)` to verify all marks are valid / passing.' },
        { concept: 'any() predicate', keywords: ['any('], missingHint: 'Use `any(...)` to check if at least one mark meets a threshold.' },
      ],
    },
  },
  {
    id: 'pf-functional-lambda-vs-def',
    patternId: 'pf-functional',
    title: 'Compare Lambda with Named Functions',
    subtitle: 'Understand single-expression constraints, __name__, and readability',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Compare an inline `lambda` expression (`lambda x: x * x`) with a named `def square(x):` function side-by-side: both produce callable objects, but `def` supports docstrings, multiple statements, and descriptive tracebacks (`__name__`).',
    input: ['lambda x: x*x', 'def square(x)', '__name__="<lambda>"', '__name__="square"'],
    inputDisplay: 'x = 5  →  fn(5) == 25',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(1)', space: 'O(1)' },
        pseudocode: [
          'def square(x):',
          '    """Return x squared."""',
          '    return x * x',
          'sq_lambda = lambda x: x * x',
          '# Same result: square(5) == sq_lambda(5) == 25',
          '# Different metadata: square.__name__ == "square"',
          '# sq_lambda.__name__ == "<lambda>", __doc__ is None',
          'return square(5), sq_lambda(5), square.__name__, sq_lambda.__name__',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Define named function `square(x)` with a multi-line body and docstring.',
            pointers: [{ name: 'def', index: 1, color: 'accent2' }],
            highlights: [1],
            vars: [
              ['square.__doc__', '"Return x squared."'],
              ['statements', 'multi-line allowed'],
            ],
          },
          {
            codeLine: 4,
            narration: 'Define inline `sq_lambda = lambda x: x * x` (single expression only; no `return` or docstring).',
            pointers: [{ name: 'lambda', index: 0, color: 'accent' }],
            highlights: [0],
            vars: [
              ['sq_lambda.__doc__', 'None'],
              ['body', 'single expression only'],
            ],
          },
          {
            codeLine: 5,
            narration: 'Calling `square(5)` and `sq_lambda(5)` both return `25` identically.',
            doneIndices: [0, 1],
            vars: [
              ['square(5)', 25],
              ['sq_lambda(5)', 25],
            ],
          },
          {
            codeLine: 6,
            narration: 'Inspect `__name__` metadata: `square.__name__` is `"square"` while `sq_lambda.__name__` is `"<lambda>"`.',
            highlights: [2, 3],
            doneIndices: [0, 1],
            vars: [
              ['square.__name__', '"square"'],
              ['sq_lambda.__name__', '"<lambda>"'],
            ],
          },
          {
            codeLine: 8,
            narration: 'Best practice: use `def` for named functions (clearer tracebacks) and `lambda` for short inline callbacks like `sorted(..., key=...)`.',
            best: { indices: [1, 3], label: 'Prefer def for named functions; lambda for inline callbacks' },
            doneIndices: [0, 2],
            vars: [
              ['return', '(25, 25, "square", "<lambda>")'],
            ],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Define both a named `def` function and an equivalent `lambda`, comparing their outputs and `__name__`.',
      starterHint: 'def square(x):\n    return x * x\nsq_lambda = lambda x: x * x\n',
      requiredGroups: [
        { concept: 'Named function', keywords: ['def '], missingHint: 'Define a named function with `def`.' },
        { concept: 'Lambda & comparison', keywords: ['lambda ', '__name__'], missingHint: 'Include an equivalent `lambda` and inspect `.__name__` (or compare calls).' },
      ],
    },
  },
];
