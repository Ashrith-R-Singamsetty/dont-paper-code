import { DsaProblem } from '../../types/curriculum';

export const TUPLES_PROBLEMS: DsaProblem[] = [
  {
    id: 'pf-tuples-intro',
    patternId: 'pf-tuples',
    title: 'Tuples, Unpacking & Immutability',
    subtitle: 'Packing, unpacking, starred targets, immutability & lexicographical sequence comparison',
    kind: 'concept',
    difficulty: 'Intro',
    statement:
      'Python tuples are immutable ordered sequences (`(x, y)` or comma-separated `x, y`). Master tuple packing, exact & starred unpacking, why item assignment raises `TypeError`, and element-by-element sequence comparisons (`(1, 20) < (2, 0)`).',
    input: ['Ada', 98, 'Python', 'DSA'],
    inputDisplay: 'record = ("Ada", 98, "Python", "DSA")',
    render: 'cells',
    approaches: [
      {
        label: 'Concept',
        complexity: { time: 'O(n)', space: 'O(n)' },
        pseudocode: [
          'record = ("Ada", 98, "Python", "DSA")  # packing',
          'name, score, *tracks = record          # starred unpack',
          'singleton = ("only",)                  # trailing comma!',
          '# record[1] = 100 -> TypeError: immutable',
          'is_earlier = (2025, 3, 15) < (2025, 4, 1)',
          'return name, score, tracks, is_earlier',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Packing wraps comma-separated values into a fixed, immutable tuple `record`.',
            highlights: [0, 1, 2, 3],
            vars: [['record', '("Ada", 98, "Python", "DSA")']],
          },
          {
            codeLine: 2,
            narration: 'Starred unpacking binds `name = "Ada"`, `score = 98`, and collects the remainder as a list `tracks = ["Python", "DSA"]`.',
            pointers: [
              { name: 'name', index: 0, color: 'accent' },
              { name: 'score', index: 1, color: 'accent2' },
            ],
            regions: [{ start: 2, end: 3, label: '*tracks -> list' }],
            vars: [
              ['name', '"Ada"'],
              ['score', 98],
              ['tracks', '["Python", "DSA"]'],
            ],
          },
          {
            codeLine: 3,
            narration: 'A 1-element tuple requires a trailing comma `("only",)` — `("only")` without a comma is just a grouped string!',
            doneIndices: [0, 1, 2, 3],
            vars: [['type(("only",))', 'tuple']],
            aux: { label: 'singleton', values: ['only'] },
          },
          {
            codeLine: 4,
            narration: 'Tuples are immutable: attempting `record[1] = 100` raises `TypeError` (which also makes tuples hashable for dict keys / sets).',
            highlights: [1],
            vars: [['mutation', 'TypeError (immutable)']],
          },
          {
            codeLine: 6,
            narration: 'Sequence comparison compares left-to-right: `2025 == 2025`, then `3 < 4` -> `(2025, 3, 15) < (2025, 4, 1)` is `True`!',
            best: { indices: [0, 1, 2, 3], label: 'is_earlier = True' },
            vars: [
              ['is_earlier', 'True'],
              ['reason', 'index 1: 3 < 4'],
            ],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Pack a tuple, unpack with a starred variable, and compare two tuples lexicographically.',
      starterHint: 'record = ("Ada", 98, "Python", "DSA")\nname, score, *tracks = record\n',
      requiredGroups: [
        { concept: 'Starred unpacking', keywords: ['*'], missingHint: 'Use starred unpacking such as `first, *rest = record`.' },
        { concept: 'Tuple comparison', keywords: ['<', '>'], missingHint: 'Compare two tuples element-by-element (e.g. `(2025, 3) < (2025, 4)`).' },
      ],
    },
  },
  {
    id: 'pf-tuples-swap-unpacking',
    patternId: 'pf-tuples',
    title: 'Swap Variables Using Unpacking',
    subtitle: 'Tuple packing on the RHS and simultaneous unpacking on the LHS',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Swap two variables `a` and `b` in one statement without a temporary `temp` variable using Python tuple packing and unpacking (`a, b = b, a`).',
    input: ['a = 10', 'b = 25'],
    inputDisplay: 'a = 10, b = 25',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(1)', space: 'O(1)' },
        pseudocode: [
          'def swap_pair(a, b):',
          '    # RHS packs (b, a) BEFORE either target is overwritten',
          '    a, b = b, a',
          '    return a, b',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Initially `a = 10` (slot 0) and `b = 25` (slot 1).',
            pointers: [
              { name: 'a', index: 0, color: 'accent' },
              { name: 'b', index: 1, color: 'accent2' },
            ],
            vars: [
              ['a', 10],
              ['b', 25],
            ],
          },
          {
            codeLine: 3,
            narration: 'Python evaluates the RHS `b, a` first, packing a temporary tuple `(25, 10)` in memory.',
            highlights: [0, 1],
            vars: [
              ['rhs_tuple', '(25, 10)'],
              ['a', 10],
              ['b', 25],
            ],
            aux: { label: 'RHS packed tuple', values: [25, 10] },
          },
          {
            codeLine: 3,
            narration: 'Then Python unpacks `(25, 10)` into `a` and `b` simultaneously, completing the swap!',
            arrValues: ['a = 25', 'b = 10'],
            swapPair: [0, 1],
            vars: [
              ['a', 25],
              ['b', 10],
            ],
          },
          {
            codeLine: 3,
            narration: 'Verify no values were lost (unlike sequential `a = b; b = a`, which loses `10`).',
            arrValues: ['a = 25', 'b = 10'],
            doneIndices: [0, 1],
            vars: [
              ['a', 25],
              ['b', 10],
            ],
          },
          {
            codeLine: 4,
            narration: 'Return swapped tuple `(25, 10)`.',
            arrValues: ['a = 25', 'b = 10'],
            best: { indices: [0, 1], label: 'Swapped: (25, 10)' },
            vars: [['return', '(25, 10)']],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Swap `a` and `b` in one line using Python tuple unpacking.',
      starterHint: 'def swap_pair(a, b):\n    # swap without temp variable\n    return a, b\n',
      requiredGroups: [
        { concept: 'Simultaneous unpacking', keywords: ['a, b = b, a', 'a,b = b,a'], missingHint: 'Use `a, b = b, a`.' },
      ],
    },
  },
  {
    id: 'pf-tuples-starred-unpack',
    patternId: 'pf-tuples',
    title: 'Unpack First, Middle & Last Values',
    subtitle: 'Capture arbitrary-length interior elements with *middle',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Given a tuple (or sequence) with at least 2 items, unpack the first element into `first`, the last element into `last`, and everything in between into `middle` using `first, *middle, last = items`.',
    input: [10, 20, 30, 40, 50],
    inputDisplay: 'items = (10, 20, 30, 40, 50)',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(n)', space: 'O(n)' },
        pseudocode: [
          'def split_ends(items):',
          '    first, *middle, last = items',
          '    return first, middle, last',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Input tuple `items = (10, 20, 30, 40, 50)` has 5 elements.',
            vars: [['items', '(10, 20, 30, 40, 50)']],
          },
          {
            codeLine: 2,
            narration: 'Bind `first = 10` from index `0`.',
            pointers: [{ name: 'first', index: 0, color: 'accent' }],
            highlights: [0],
            vars: [['first', 10]],
          },
          {
            codeLine: 2,
            narration: 'Bind `last = 50` from the final index `-1`.',
            pointers: [
              { name: 'first', index: 0, color: 'accent' },
              { name: 'last', index: 4, color: 'accent2' },
            ],
            highlights: [4],
            doneIndices: [0],
            vars: [
              ['first', 10],
              ['last', 50],
            ],
          },
          {
            codeLine: 2,
            narration: 'All remaining elements `[1..3]` are collected into a `list`: `middle = [20, 30, 40]` (even if only 0 or 1 item sits between).',
            pointers: [
              { name: 'first', index: 0, color: 'accent' },
              { name: 'last', index: 4, color: 'accent2' },
            ],
            regions: [{ start: 1, end: 3, label: '*middle = [20, 30, 40]' }],
            doneIndices: [0, 4],
            vars: [
              ['first', 10],
              ['middle', '[20, 30, 40]'],
              ['last', 50],
            ],
            aux: { label: 'middle', values: [20, 30, 40] },
          },
          {
            codeLine: 3,
            narration: 'Return `(10, [20, 30, 40], 50)`.',
            best: { indices: [0, 4], label: 'first=10, *middle=[20,30,40], last=50' },
            vars: [['return', '(10, [20, 30, 40], 50)']],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Unpack `first`, `*middle`, and `last` from `items` in one unpacking assignment.',
      starterHint: 'def split_ends(items):\n    # starred unpacking\n',
      requiredGroups: [
        { concept: 'Starred middle target', keywords: ['*middle', '*'], missingHint: 'Use `first, *middle, last = items`.' },
      ],
    },
  },
  {
    id: 'pf-tuples-sort-by-second',
    patternId: 'pf-tuples',
    title: 'Sort Tuples by Second Item',
    subtitle: 'Pass key=lambda item: item[1] to sorted() without mutating input',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Given a list of `(name, score)` tuples, return a new list sorted in ascending order by the second element (`item[1]`), preserving relative order on ties (Timsort stability).',
    input: ['("Ada", 92)', '("Bob", 75)', '("Mia", 88)', '("Zoe", 75)'],
    inputDisplay: 'pairs = [("Ada", 92), ("Bob", 75), ("Mia", 88), ("Zoe", 75)]',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(n log n)', space: 'O(n)' },
        pseudocode: [
          'def sort_by_second(pairs):',
          '    return sorted(pairs, key=lambda item: item[1])',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Default `sorted(pairs)` would compare index `0` (`"Ada"` < `"Bob"`). We want to sort by index `1` (the scores).',
            vars: [['keys[1]', '[92, 75, 88, 75]']],
          },
          {
            codeLine: 2,
            narration: 'Evaluate key function `item[1]` on each tuple: `92, 75, 88, 75`.',
            highlights: [0, 1, 2, 3],
            vars: [
              ['("Ada",92)', 92],
              ['("Bob",75)', 75],
              ['("Mia",88)', 88],
              ['("Zoe",75)', 75],
            ],
            aux: { label: 'sort keys (item[1])', values: [92, 75, 88, 75] },
          },
          {
            codeLine: 2,
            narration: 'Both `("Bob", 75)` and `("Zoe", 75)` share key `75`. Python’s Timsort is stable, keeping `"Bob"` before `"Zoe"`.',
            arrValues: ['("Bob", 75)', '("Zoe", 75)', '("Ada", 92)', '("Mia", 88)'],
            highlights: [0, 1],
            vars: [['ties (75)', 'Bob stays before Zoe']],
          },
          {
            codeLine: 2,
            narration: 'Next smallest key is `88` (`"Mia"`), then `92` (`"Ada"`).',
            arrValues: ['("Bob", 75)', '("Zoe", 75)', '("Mia", 88)', '("Ada", 92)'],
            doneIndices: [0, 1, 2, 3],
            vars: [['sorted_keys', '[75, 75, 88, 92]']],
          },
          {
            codeLine: 2,
            narration: 'Return `[("Bob", 75), ("Zoe", 75), ("Mia", 88), ("Ada", 92)]`.',
            arrValues: ['("Bob", 75)', '("Zoe", 75)', '("Mia", 88)', '("Ada", 92)'],
            best: { indices: [0, 1, 2, 3], label: 'Sorted by item[1]' },
            vars: [['result', '[("Bob",75), ("Zoe",75), ("Mia",88), ("Ada",92)]']],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Sort a list of tuples by their second item (`item[1]`).',
      starterHint: 'def sort_by_second(pairs):\n    return sorted(pairs, key=...)\n',
      requiredGroups: [
        { concept: 'Key selector on index 1', keywords: ['[1]'], missingHint: 'Extract the second item `item[1]` inside the sort `key`.' },
        { concept: 'Sorted call', keywords: ['sorted(', '.sort('], missingHint: 'Pass `key=...` to `sorted(pairs, ...)` or `.sort(...)`.' },
      ],
    },
  },
  {
    id: 'pf-tuples-min-max-avg',
    patternId: 'pf-tuples',
    title: 'Return Min, Max & Average as a Tuple',
    subtitle: 'Compute summary statistics in one pass and pack as a 3-tuple',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Given a non-empty list of numbers `nums`, compute the minimum, maximum, and average in a single pass and return `(low, high, avg)` as a tuple.',
    input: [14, 6, 22, 10, 8],
    inputDisplay: 'nums = [14, 6, 22, 10, 8]',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(n)', space: 'O(1)' },
        pseudocode: [
          'def min_max_avg(nums):',
          '    low = high = nums[0]',
          '    total = 0',
          '    for x in nums:',
          '        if x < low: low = x',
          '        if x > high: high = x',
          '        total += x',
          '    return (low, high, total / len(nums))',
        ],
        steps: [
          {
            codeLine: 3,
            narration: 'Seed `low = high = nums[0] = 14` and `total = 0`.',
            pointers: [{ name: 'seed', index: 0, color: 'accent2' }],
            vars: [
              ['low', 14],
              ['high', 14],
              ['total', 0],
            ],
          },
          {
            codeLine: 7,
            narration: '`x = 14`: `total = 14`. Next `x = 6`: `6 < 14` -> `low = 6`, `total = 20`.',
            pointers: [{ name: 'x', index: 1, color: 'accent' }],
            highlights: [1],
            doneIndices: [0],
            vars: [
              ['low', 6],
              ['high', 14],
              ['total', 20],
            ],
          },
          {
            codeLine: 7,
            narration: '`x = 22`: `22 > 14` -> `high = 22`, `total = 42`.',
            pointers: [{ name: 'x', index: 2, color: 'accent' }],
            highlights: [2],
            doneIndices: [0, 1],
            vars: [
              ['low', 6],
              ['high', 22],
              ['total', 42],
            ],
          },
          {
            codeLine: 7,
            narration: '`x = 10` (`total = 52`), then `x = 8` (`total = 60`). `low = 6, high = 22`.',
            pointers: [{ name: 'x', index: 4, color: 'accent' }],
            doneIndices: [0, 1, 2, 3, 4],
            vars: [
              ['low', 6],
              ['high', 22],
              ['total', 60],
            ],
          },
          {
            codeLine: 8,
            narration: 'Compute `60 / 5 = 12.0` and return packed tuple `(6, 22, 12.0)`.',
            best: { indices: [1, 2], label: '(6, 22, 12.0)' },
            vars: [['return', '(6, 22, 12.0)']],
            aux: { label: 'returned tuple', values: [6, 22, 12.0] },
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Return `(min_val, max_val, average)` as a tuple from `nums`.',
      starterHint: 'def min_max_avg(nums):\n    low = high = nums[0]\n    total = 0\n',
      requiredGroups: [
        { concept: 'Average calculation', keywords: ['/ len(nums)', 'total /'], missingHint: 'Divide `total` by `len(nums)` for the average.' },
        { concept: 'Tuple return', keywords: ['return ', ','], missingHint: 'Return all three values as a tuple `(low, high, avg)`.' },
      ],
    },
  },
  {
    id: 'pf-tuples-coordinate-distance',
    patternId: 'pf-tuples',
    title: 'Coordinates & Euclidean Distance',
    subtitle: 'Unpack 2D point tuples (x, y) and apply math.hypot / distance formula',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Represent two 2D points as `(x, y)` tuples (`p1` and `p2`), unpack their coordinates, and compute their Euclidean distance `sqrt((x2 - x1)**2 + (y2 - y1)**2)`.',
    input: ['p1=(1, 2)', 'p2=(4, 6)', 'dx=3', 'dy=4'],
    inputDisplay: 'p1 = (1, 2), p2 = (4, 6)',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(1)', space: 'O(1)' },
        pseudocode: [
          'import math',
          'def distance(p1, p2):',
          '    x1, y1 = p1',
          '    x2, y2 = p2',
          '    dx, dy = x2 - x1, y2 - y1',
          '    return math.hypot(dx, dy)',
        ],
        steps: [
          {
            codeLine: 2,
            narration: 'Call `distance((1, 2), (4, 6))`: pass two immutable `(x, y)` coordinate tuples.',
            vars: [
              ['p1', '(1, 2)'],
              ['p2', '(4, 6)'],
            ],
          },
          {
            codeLine: 3,
            narration: 'Unpack `p1 = (1, 2)` into `x1 = 1, y1 = 2`.',
            pointers: [{ name: 'p1', index: 0, color: 'accent' }],
            highlights: [0],
            vars: [
              ['x1', 1],
              ['y1', 2],
            ],
          },
          {
            codeLine: 4,
            narration: 'Unpack `p2 = (4, 6)` into `x2 = 4, y2 = 6`.',
            pointers: [{ name: 'p2', index: 1, color: 'accent2' }],
            highlights: [1],
            doneIndices: [0],
            vars: [
              ['x2', 4],
              ['y2', 6],
            ],
          },
          {
            codeLine: 5,
            narration: 'Compute deltas: `dx = 4 - 1 = 3` and `dy = 6 - 2 = 4`.',
            highlights: [2, 3],
            doneIndices: [0, 1],
            vars: [
              ['dx', 3],
              ['dy', 4],
            ],
          },
          {
            codeLine: 6,
            narration: '`math.hypot(3, 4)` computes `sqrt(3² + 4²) = sqrt(25) = 5.0` without intermediate overflow.',
            arrValues: ['p1=(1, 2)', 'p2=(4, 6)', 'dx=3', 'dy=4', 'dist=5.0'],
            best: { indices: [4], label: 'distance = 5.0' },
            doneIndices: [0, 1, 2, 3],
            vars: [
              ['dx² + dy²', 25],
              ['distance', 5.0],
            ],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Unpack `(x, y)` coordinates from `p1` and `p2` and calculate Euclidean distance.',
      starterHint: 'import math\ndef distance(p1, p2):\n    x1, y1 = p1\n    x2, y2 = p2\n',
      requiredGroups: [
        { concept: 'Tuple coordinate unpacking', keywords: ['x1, y1', 'p1[0]'], missingHint: 'Unpack `(x1, y1) = p1` and `(x2, y2) = p2`.' },
        { concept: 'Euclidean root', keywords: ['hypot(', 'sqrt(', '** 0.5', '**0.5'], missingHint: 'Use `math.hypot(dx, dy)` or `(dx**2 + dy**2) ** 0.5`.' },
      ],
    },
  },
];
