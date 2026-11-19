import { DsaProblem } from '../../types/curriculum';

export const SETS_PROBLEMS: DsaProblem[] = [
  {
    id: 'pf-sets-intro',
    patternId: 'pf-sets',
    title: 'Sets & Algebraic Operations',
    subtitle: 'Uniqueness, add/remove/discard, union (|), intersection (&), difference (-), symmetric diff (^)',
    kind: 'concept',
    difficulty: 'Intro',
    statement:
      'Python sets store unordered, unique hashable elements with O(1) average membership checks. Master `add()`, safe `discard()` vs strict `remove()`, and the four set algebra operators: union (`|`), intersection (`&`), difference (`-`), and symmetric difference (`^`).',
    input: ['A | B', 'A & B', 'A - B', 'A ^ B'],
    inputDisplay: 'A = {1, 2, 3}, B = {3, 4, 5}',
    render: 'cells',
    approaches: [
      {
        label: 'Concept',
        complexity: { time: 'O(len(A) + len(B))', space: 'O(len(A) + len(B))' },
        pseudocode: [
          'A, B = {1, 2, 3}, {3, 4, 5}',
          'A.add(2)                 # duplicate ignored',
          'A.discard(99)            # safe (remove(99) raises KeyError)',
          'u = A | B                # union: {1, 2, 3, 4, 5}',
          'inter = A & B            # intersection: {3}',
          'diff = A - B             # only in A: {1, 2}',
          'sym = A ^ B              # in A or B, not both: {1, 2, 4, 5}',
        ],
        steps: [
          {
            codeLine: 2,
            narration: 'Sets automatically enforce uniqueness: `A.add(2)` leaves `{1, 2, 3}` unchanged.',
            vars: [
              ['A', '{1, 2, 3}'],
              ['B', '{3, 4, 5}'],
            ],
            aux: { label: 'A', values: [1, 2, 3] },
          },
          {
            codeLine: 3,
            narration: '`A.discard(99)` is a no-op if `99` is absent, whereas `A.remove(99)` raises `KeyError`.',
            vars: [
              ['discard(99)', 'safe no-op'],
              ['remove(99)', 'KeyError'],
            ],
          },
          {
            codeLine: 4,
            narration: 'Union (`A | B`): every distinct element appearing in either set -> `{1, 2, 3, 4, 5}`.',
            pointers: [{ name: 'op', index: 0, color: 'accent' }],
            highlights: [0],
            vars: [['A | B', '{1, 2, 3, 4, 5}']],
            aux: { label: 'A | B', values: [1, 2, 3, 4, 5] },
          },
          {
            codeLine: 5,
            narration: 'Intersection (`A & B`): elements present in BOTH sets -> `{3}`.',
            pointers: [{ name: 'op', index: 1, color: 'accent' }],
            highlights: [1],
            doneIndices: [0],
            vars: [['A & B', '{3}']],
            aux: { label: 'A & B', values: [3] },
          },
          {
            codeLine: 6,
            narration: 'Difference (`A - B`): elements in `A` that are NOT in `B` -> `{1, 2}`.',
            pointers: [{ name: 'op', index: 2, color: 'accent' }],
            highlights: [2],
            doneIndices: [0, 1],
            vars: [['A - B', '{1, 2}']],
            aux: { label: 'A - B', values: [1, 2] },
          },
          {
            codeLine: 7,
            narration: 'Symmetric Difference (`A ^ B`): elements in exactly ONE of `A` or `B` -> `{1, 2, 4, 5}`.',
            pointers: [{ name: 'op', index: 3, color: 'accent2' }],
            best: { indices: [3], label: 'A ^ B = {1, 2, 4, 5}' },
            doneIndices: [0, 1, 2],
            vars: [['A ^ B', '{1, 2, 4, 5}']],
            aux: { label: 'A ^ B', values: [1, 2, 4, 5] },
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Demonstrate `add`/`discard` plus set union (`|`), intersection (`&`), difference (`-`), and symmetric difference (`^`).',
      starterHint: 'A, B = {1, 2, 3}, {3, 4, 5}\n',
      requiredGroups: [
        { concept: 'Safe mutation', keywords: ['.add(', '.discard('], missingHint: 'Use `.add()` and `.discard()`.' },
        { concept: 'Set algebra', keywords: ['|', '&', '^'], missingHint: 'Use set operators (`|`, `&`, `-`, `^`) or methods.' },
      ],
    },
  },
  {
    id: 'pf-sets-common-students',
    patternId: 'pf-sets',
    title: 'Find Common Students in Two Courses',
    subtitle: 'Convert rosters to sets and compute intersection (&)',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Given two course enrollment lists `course_a` and `course_b`, find the students enrolled in both courses using set intersection.',
    input: ['Ada', 'Bob', 'Mia', 'Raj'],
    inputDisplay: 'course_a = ["Ada","Bob","Mia","Raj"], course_b = ["Mia","Zoe","Ada"]',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(m + n)', space: 'O(m + n)' },
        pseudocode: [
          'def common_students(course_a, course_b):',
          '    set_a = set(course_a)',
          '    set_b = set(course_b)',
          '    return sorted(set_a & set_b)',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Call `common_students(course_a, course_b)` with two enrollment lists.',
            vars: [
              ['len(course_a)', 4],
              ['len(course_b)', 3],
            ],
          },
          {
            codeLine: 2,
            narration: 'Convert `course_a` into a hash set `set_a = {"Ada", "Bob", "Mia", "Raj"}` for O(1) membership lookups.',
            highlights: [0, 1, 2, 3],
            vars: [['set_a', '{"Ada", "Bob", "Mia", "Raj"}']],
            aux: { label: 'course_b', values: ['Mia', 'Zoe', 'Ada'] },
          },
          {
            codeLine: 3,
            narration: 'Convert `course_b` into `set_b = {"Mia", "Zoe", "Ada"}`.',
            vars: [['set_b', '{"Mia", "Zoe", "Ada"}']],
            aux: { label: 'set_b', values: ['Mia', 'Zoe', 'Ada'] },
          },
          {
            codeLine: 4,
            narration: '`set_a & set_b` checks which elements of `set_a` exist in `set_b`: `"Ada"` matches, `"Bob"` does not, `"Mia"` matches, `"Raj"` does not.',
            highlights: [0, 2],
            dimmed: [1, 3],
            vars: [['set_a & set_b', '{"Ada", "Mia"}']],
            aux: { label: 'intersection', values: ['Ada', 'Mia'] },
          },
          {
            codeLine: 4,
            narration: '`sorted(...)` gives deterministic alphabetical order: `["Ada", "Mia"]`.',
            best: { indices: [0, 2], label: '["Ada", "Mia"]' },
            dimmed: [1, 3],
            vars: [['common', '["Ada", "Mia"]']],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Find common students between `course_a` and `course_b` using set intersection.',
      starterHint: 'def common_students(course_a, course_b):\n    return sorted(set(course_a) & set(course_b))\n',
      requiredGroups: [
        { concept: 'Set intersection', keywords: ['&', '.intersection('], missingHint: 'Use `&` or `.intersection()` between `set(course_a)` and `set(course_b)`.' },
      ],
    },
  },
  {
    id: 'pf-sets-unique-to-each',
    patternId: 'pf-sets',
    title: 'Find Values Unique to Each List',
    subtitle: 'Separate only_a (A - B), only_b (B - A), and either-but-not-both (A ^ B)',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Given two lists `a` and `b`, compute values only in `a` (`A - B`), values only in `b` (`B - A`), and all values unique to either list (`A ^ B`).',
    input: [1, 2, 3, 4],
    inputDisplay: 'a = [1, 2, 3, 4], b = [3, 4, 5, 6]',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(m + n)', space: 'O(m + n)' },
        pseudocode: [
          'def unique_per_list(a, b):',
          '    sa, sb = set(a), set(b)',
          '    only_a = sorted(sa - sb)',
          '    only_b = sorted(sb - sa)',
          '    either_unique = sorted(sa ^ sb)',
          '    return only_a, only_b, either_unique',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Receive two input lists `a = [1, 2, 3, 4]` and `b = [3, 4, 5, 6]`.',
            vars: [
              ['a', '[1, 2, 3, 4]'],
              ['b', '[3, 4, 5, 6]'],
            ],
          },
          {
            codeLine: 2,
            narration: 'Build sets `sa = {1, 2, 3, 4}` and `sb = {3, 4, 5, 6}`.',
            vars: [
              ['sa', '{1, 2, 3, 4}'],
              ['sb', '{3, 4, 5, 6}'],
            ],
            aux: { label: 'sb', values: [3, 4, 5, 6] },
          },
          {
            codeLine: 3,
            narration: 'Set difference `sa - sb`: drops `{3, 4}` (shared) -> `only_a = [1, 2]`.',
            highlights: [0, 1],
            dimmed: [2, 3],
            vars: [['only_a', '[1, 2]']],
            aux: { label: 'sb', values: [3, 4, 5, 6] },
          },
          {
            codeLine: 4,
            narration: 'Reverse difference `sb - sa`: drops `{3, 4}` -> `only_b = [5, 6]`.',
            arrValues: [3, 4, 5, 6],
            highlights: [2, 3],
            dimmed: [0, 1],
            vars: [
              ['only_a', '[1, 2]'],
              ['only_b', '[5, 6]'],
            ],
            aux: { label: 'only_a', values: [1, 2] },
          },
          {
            codeLine: 6,
            narration: 'Symmetric difference `sa ^ sb` combines elements not shared -> `[1, 2, 5, 6]`.',
            arrValues: [1, 2, 5, 6],
            best: { indices: [0, 1, 2, 3], label: 'Unique to either: [1, 2, 5, 6]' },
            vars: [['either_unique', '[1, 2, 5, 6]']],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Find elements unique to `a`, unique to `b`, and unique across both using `-` and `^`.',
      starterHint: 'def unique_per_list(a, b):\n    sa, sb = set(a), set(b)\n',
      requiredGroups: [
        { concept: 'Set difference', keywords: ['sa - sb', 'sb - sa', '.difference('], missingHint: 'Use `sa - sb` and `sb - sa` for elements exclusive to each list.' },
        { concept: 'Symmetric difference', keywords: ['^', '.symmetric_difference('], missingHint: 'Use `sa ^ sb` for values in one list but not both.' },
      ],
    },
  },
  {
    id: 'pf-sets-subset-superset',
    patternId: 'pf-sets',
    title: 'Check Subset & Superset',
    subtitle: 'Verify permissions using <= (issubset) and >= (issuperset)',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Given `required` permissions and `user_perms`, check whether `required` is a subset of `user_perms` (`required <= user_perms`) and whether `user_perms` is a superset of `required` (`user_perms >= required`).',
    input: ['read', 'write', 'export'],
    inputDisplay: 'required = {"read", "write"}, user_perms = {"read", "write", "export"}',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(len(required))', space: 'O(1)' },
        pseudocode: [
          'def check_access(required, user_perms):',
          '    req = set(required)',
          '    usr = set(user_perms)',
          '    is_sub = req.issubset(usr)      # same as req <= usr',
          '    is_sup = usr.issuperset(req)    # same as usr >= req',
          '    is_proper = req < usr           # strict subset',
          '    return is_sub, is_sup, is_proper',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Call `check_access(required, user_perms)` to verify role permissions.',
            vars: [
              ['required', '["read", "write"]'],
              ['user_perms', '["read", "write", "export"]'],
            ],
          },
          {
            codeLine: 3,
            narration: 'Convert inputs to `req = {"read", "write"}` and `usr = {"read", "write", "export"}`.',
            vars: [
              ['req', '{"read", "write"}'],
              ['usr', '{"read", "write", "export"}'],
            ],
          },
          {
            codeLine: 4,
            narration: 'Check `req <= usr`: `"read"` in `usr` (True), `"write"` in `usr` (True) -> `is_sub = True`.',
            highlights: [0, 1],
            vars: [['is_sub', 'True']],
          },
          {
            codeLine: 5,
            narration: '`usr >= req` checks the converse (whether `usr` contains every permission in `req`) -> `is_sup = True`.',
            doneIndices: [0, 1],
            highlights: [2],
            vars: [['is_sup', 'True']],
          },
          {
            codeLine: 7,
            narration: 'Since `usr` also has `"export"`, `req != usr`, so strict subset `req < usr` is also `True`. Return `(True, True, True)`.',
            best: { indices: [0, 1, 2], label: 'Access granted (subset & proper)' },
            vars: [
              ['is_sub', 'True'],
              ['is_sup', 'True'],
              ['is_proper', 'True'],
            ],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Check subset and superset relationships between `required` and `user_perms`.',
      starterHint: 'def check_access(required, user_perms):\n    req, usr = set(required), set(user_perms)\n',
      requiredGroups: [
        { concept: 'Subset check', keywords: ['issubset(', '<='], missingHint: 'Check subset using `req.issubset(usr)` or `req <= usr`.' },
        { concept: 'Superset check', keywords: ['issuperset(', '>='], missingHint: 'Check superset using `usr.issuperset(req)` or `usr >= req`.' },
      ],
    },
  },
  {
    id: 'pf-sets-common-chars',
    patternId: 'pf-sets',
    title: 'Common Characters in Two Words',
    subtitle: 'Intersect character sets set(w1) & set(w2) in O(m + n)',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Given two words `w1` and `w2` (for example `"programming"` and `"gaming"`), return a sorted list of unique characters shared by both words.',
    input: ['p', 'r', 'o', 'g', 'r', 'a', 'm', 'm', 'i', 'n', 'g'],
    inputDisplay: 'w1 = "programming", w2 = "gaming"',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(m + n)', space: 'O(k)' },
        pseudocode: [
          'def common_chars(w1, w2):',
          '    s1 = set(w1.lower())',
          '    s2 = set(w2.lower())',
          '    return sorted(s1 & s2)',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Call `common_chars("programming", "gaming")` to find shared unique letters.',
            vars: [
              ['w1', '"programming"'],
              ['w2', '"gaming"'],
            ],
          },
          {
            codeLine: 2,
            narration: '`set("programming")` deduplicates into `{p, r, o, g, a, m, i, n}`.',
            highlights: [0, 1, 2, 3, 5, 6, 8, 9],
            dimmed: [4, 7, 10],
            vars: [['s1', '{a,g,i,m,n,o,p,r}']],
            aux: { label: 'w2', values: ['g', 'a', 'm', 'i', 'n', 'g'] },
          },
          {
            codeLine: 3,
            narration: '`set("gaming")` deduplicates into `{g, a, m, i, n}`.',
            vars: [['s2', '{a,g,i,m,n}']],
            aux: { label: 's2', values: ['a', 'g', 'i', 'm', 'n'] },
          },
          {
            codeLine: 4,
            narration: 'Intersect `s1 & s2`: keeps only `{a, g, i, m, n}` (`p, r, o` are excluded).',
            highlights: [3, 5, 6, 8, 9],
            dimmed: [0, 1, 2, 4, 7, 10],
            vars: [['s1 & s2', "{'a', 'g', 'i', 'm', 'n'}"]],
          },
          {
            codeLine: 4,
            narration: '`sorted(...)` returns `["a", "g", "i", "m", "n"]`.',
            arrValues: ['a', 'g', 'i', 'm', 'n'],
            best: { indices: [0, 1, 2, 3, 4], label: '["a", "g", "i", "m", "n"]' },
            vars: [['result', "['a', 'g', 'i', 'm', 'n']"]],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Return the sorted unique characters common to `w1` and `w2`.',
      starterHint: 'def common_chars(w1, w2):\n    return sorted(set(w1) & set(w2))\n',
      requiredGroups: [
        { concept: 'Character set intersection', keywords: ['set(', '&', '.intersection('], missingHint: 'Convert both words to sets and intersect with `&`.' },
      ],
    },
  },
  {
    id: 'pf-sets-dedup-preserve-order',
    patternId: 'pf-sets',
    title: 'Deduplicate Data & Preserve Order',
    subtitle: 'Why plain list(set(data)) scrambles order, and how seen + list fixes it',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Converting a list directly via `list(set(data))` loses insertion order because sets are unordered. Deduplicate `data` in O(n) time while strictly preserving original order.',
    input: ['api', 'db', 'api', 'cache', 'db', 'auth'],
    inputDisplay: 'data = ["api", "db", "api", "cache", "db", "auth"]',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(n)', space: 'O(n)' },
        pseudocode: [
          'def dedup_preserve(data):',
          '    seen = set()',
          '    ordered = []',
          '    for item in data:',
          '        if item not in seen:',
          '            seen.add(item)',
          '            ordered.append(item)',
          '    return ordered',
        ],
        steps: [
          {
            codeLine: 2,
            narration: 'Avoid `list(set(data))` (scrambled order). Instead pair `seen = set()` (O(1) check) with `ordered = []` (order).',
            vars: [
              ['seen', '{}'],
              ['ordered', '[]'],
            ],
            aux: { label: 'ordered', values: [] },
          },
          {
            codeLine: 7,
            narration: '`"api"` and `"db"` are unseen -> added to `seen` and appended in order.',
            pointers: [{ name: 'item', index: 1, color: 'accent' }],
            highlights: [0, 1],
            vars: [['ordered', '["api", "db"]']],
            aux: { label: 'ordered', values: ['api', 'db'] },
          },
          {
            codeLine: 5,
            narration: 'Index 2 (`"api"`): `"api" in seen` is True -> skipped so first position is preserved.',
            pointers: [{ name: 'dup', index: 2, color: 'accent2' }],
            dimmed: [2],
            doneIndices: [0, 1],
            vars: [
              ['item', '"api"'],
              ['action', 'skip duplicate'],
            ],
            aux: { label: 'ordered', values: ['api', 'db'] },
          },
          {
            codeLine: 7,
            narration: 'Index 3 (`"cache"`) added; Index 4 (`"db"`) skipped; Index 5 (`"auth"`) added.',
            pointers: [{ name: 'item', index: 5, color: 'accent' }],
            highlights: [3, 5],
            dimmed: [2, 4],
            doneIndices: [0, 1],
            vars: [['ordered', '["api", "db", "cache", "auth"]']],
            aux: { label: 'ordered', values: ['api', 'db', 'cache', 'auth'] },
          },
          {
            codeLine: 8,
            narration: 'Return `["api", "db", "cache", "auth"]` in exact original encounter order.',
            best: { indices: [0, 1, 3, 5], label: '["api", "db", "cache", "auth"]' },
            dimmed: [2, 4],
            vars: [['ordered', '["api", "db", "cache", "auth"]']],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Deduplicate `data` using a `seen` set while preserving first-seen order in a result list.',
      starterHint: 'def dedup_preserve(data):\n    seen = set()\n    ordered = []\n',
      requiredGroups: [
        { concept: 'Seen set membership', keywords: ['seen = set()', 'not in seen', 'dict.fromkeys('], missingHint: 'Use a `seen = set()` (or `list(dict.fromkeys(data))`) to retain order.' },
        { concept: 'Ordered append', keywords: ['append(', 'dict.fromkeys('], missingHint: 'Append unseen items to `ordered` as encountered.' },
      ],
    },
  },
];
