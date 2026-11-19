import { DsaProblem } from '../../types/curriculum';

export const FILES_PROBLEMS: DsaProblem[] = [
  {
    id: 'pf-files-intro',
    patternId: 'pf-files',
    title: 'Files, Context Managers, pathlib & CSV',
    subtitle: 'open modes (r/w/a), with statement, UTF-8 encoding, pathlib.Path, paths & csv module',
    kind: 'concept',
    difficulty: 'Intro',
    statement:
      'Use `with open(path, mode, encoding="utf-8") as f:` so Python closes file descriptors automatically even on errors. Prefer `pathlib.Path` for cross-platform relative/absolute paths and directory traversal, and use the stdlib `csv` module for structured tabular files.',
    input: ['Path("data/notes.txt")', 'open(..., "r/w/a")', 'with ... as f:', 'encoding="utf-8"', 'csv'],
    inputDisplay: 'pathlib.Path + with open(..., encoding="utf-8")',
    render: 'cells',
    approaches: [
      {
        label: 'Concept',
        complexity: { time: 'O(file bytes)', space: 'O(line)' },
        pseudocode: [
          'from pathlib import Path',
          'import csv',
          'rel = Path("data") / "notes.txt"     # relative path',
          'abs_p = rel.resolve()                # absolute OS path',
          'with open(rel, "w", encoding="utf-8") as f:',
          '    f.write("Hello UTF-8 ✓\\n")',
          '# exiting `with` closes f automatically',
          'with open(rel, "r", encoding="utf-8") as f:',
          '    text = f.read()',
        ],
        steps: [
          {
            codeLine: 3,
            narration: '`Path("data") / "notes.txt"` joins path segments cleanly across Windows (`\\`) and POSIX (`/`) without manual string concatenation.',
            pointers: [{ name: 'pathlib', index: 0, color: 'accent' }],
            highlights: [0],
            vars: [['rel', '"data/notes.txt"']],
          },
          {
            codeLine: 4,
            narration: '`.resolve()` converts a relative path (from current working directory) into a full canonical absolute path.',
            doneIndices: [0],
            vars: [['abs_p', '"/workspace/data/notes.txt"']],
          },
          {
            codeLine: 6,
            narration: '`open(rel, "w", encoding="utf-8")` creates/truncates the file using explicit UTF-8 encoding (avoiding OS locale bugs on Windows/macOS/Linux).',
            pointers: [{ name: 'context', index: 2, color: 'accent' }],
            highlights: [1, 2, 3],
            vars: [
              ['mode', '"w" (write/overwrite)'],
              ['encoding', '"utf-8"'],
            ],
          },
          {
            codeLine: 7,
            narration: 'Leaving the `with` block automatically calls `f.close()` and flushes buffers — even if an exception occurred inside.',
            doneIndices: [1, 2, 3],
            vars: [['f.closed', 'True']],
          },
          {
            codeLine: 9,
            narration: 'Re-open with mode `"r"` to read (`"a"` appends without overwriting; `csv.DictReader` parses rows cleanly).',
            best: { indices: [0, 1, 2, 3, 4], label: 'Safe UTF-8 File I/O' },
            vars: [['text', '"Hello UTF-8 ✓\\n"']],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Use `pathlib.Path` and a `with open(..., encoding="utf-8") as f:` block to write and read a file.',
      starterHint: 'from pathlib import Path\np = Path("notes.txt")\nwith open(p, "w", encoding="utf-8") as f:\n',
      requiredGroups: [
        { concept: 'Context manager open', keywords: ['with open(', 'encoding='], missingHint: 'Open the file with `with open(..., encoding="utf-8") as f:`.' },
        { concept: 'Path object', keywords: ['path(', 'pathlib'], missingHint: 'Construct the path using `pathlib.Path`.' },
      ],
    },
  },
  {
    id: 'pf-files-write-notes',
    patternId: 'pf-files',
    title: 'Write Notes to a Text File',
    subtitle: 'Write lines safely using mode "w" and UTF-8 context manager',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Given a destination filename and a list of note strings, write each note on its own line into a UTF-8 text file using `with open(path, "w", encoding="utf-8")`.',
    input: ['Buy milk\\n', 'Review loops\\n', 'Practice DSA\\n'],
    inputDisplay: 'path = "notes.txt", notes = ["Buy milk", "Review loops", "Practice DSA"]',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(bytes)', space: 'O(1)' },
        pseudocode: [
          'def write_notes(path, notes):',
          '    with open(path, "w", encoding="utf-8") as f:',
          '        for line in notes:',
          '            f.write(line + "\\n")',
          '    return len(notes)',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Call `write_notes("notes.txt", ["Buy milk", "Review loops", "Practice DSA"])`.',
            vars: [
              ['path', '"notes.txt"'],
              ['num_notes', 3],
            ],
          },
          {
            codeLine: 2,
            narration: 'Open `"notes.txt"` in `"w"` mode with `encoding="utf-8"` (creates file if missing, truncates if present).',
            vars: [
              ['path', '"notes.txt"'],
              ['mode', '"w"'],
            ],
          },
          {
            codeLine: 4,
            narration: '`f.write()` does NOT append newlines automatically, so write `"Buy milk\\n"`.',
            pointers: [{ name: 'line 1', index: 0, color: 'accent' }],
            highlights: [0],
            vars: [['written', '"Buy milk\\n"']],
          },
          {
            codeLine: 4,
            narration: 'Write `"Review loops\\n"` and `"Practice DSA\\n"` sequentially into buffered stream `f`.',
            pointers: [{ name: 'line 3', index: 2, color: 'accent' }],
            highlights: [1, 2],
            doneIndices: [0],
            vars: [['lines_written', 3]],
          },
          {
            codeLine: 5,
            narration: 'Exiting `with` flushes buffer to disk and closes `notes.txt`. Return `3`.',
            best: { indices: [0, 1, 2], label: 'notes.txt written (3 lines)' },
            vars: [
              ['f.closed', 'True'],
              ['return', 3],
            ],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Write a list of `notes` line-by-line to `path` using `with open(path, "w", encoding="utf-8")`.',
      starterHint: 'def write_notes(path, notes):\n    with open(path, "w", encoding="utf-8") as f:\n',
      requiredGroups: [
        { concept: 'Write context manager', keywords: ['with open(', '"w"', "'w'"], missingHint: 'Open `path` in `"w"` mode inside a `with` statement.' },
        { concept: 'Line-by-line write', keywords: ['.write(', '.writelines('], missingHint: 'Call `f.write(line + "\\n")` for each note.' },
      ],
    },
  },
  {
    id: 'pf-files-count-lwc',
    patternId: 'pf-files',
    title: 'Count Lines, Words & Characters',
    subtitle: 'Stream a file line-by-line in O(1) memory like Unix wc',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Read a text file line-by-line (so even large files fit in O(1) memory) and compute total `(lines, words, chars)`.',
    input: ['L1: "Hello world\\n"', 'L2: "Python files\\n"', 'L3: "Done"'],
    inputDisplay: 'file = "Hello world\\nPython files\\nDone"',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(bytes)', space: 'O(max line)' },
        pseudocode: [
          'def file_stats(path):',
          '    lines = words = chars = 0',
          '    with open(path, "r", encoding="utf-8") as f:',
          '        for line in f:',
          '            lines += 1',
          '            words += len(line.split())',
          '            chars += len(line)',
          '    return lines, words, chars',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Call `file_stats(path)` to stream a file without loading all bytes into RAM.',
            vars: [['path', '"sample.txt"']],
          },
          {
            codeLine: 2,
            narration: 'Initialize `lines = words = chars = 0`. Iterating `for line in f:` streams one line at a time without loading the whole file.',
            vars: [
              ['lines', 0],
              ['words', 0],
              ['chars', 0],
            ],
          },
          {
            codeLine: 7,
            narration: 'Line 1 (`"Hello world\\n"`): `lines = 1`, `words += 2` -> `2`, `chars += 12` -> `12`.',
            pointers: [{ name: 'line', index: 0, color: 'accent' }],
            highlights: [0],
            vars: [
              ['lines', 1],
              ['words', 2],
              ['chars', 12],
            ],
          },
          {
            codeLine: 7,
            narration: 'Line 2 (`"Python files\\n"`): `lines = 2`, `words += 2` -> `4`, `chars += 13` -> `25`.',
            pointers: [{ name: 'line', index: 1, color: 'accent' }],
            highlights: [1],
            doneIndices: [0],
            vars: [
              ['lines', 2],
              ['words', 4],
              ['chars', 25],
            ],
          },
          {
            codeLine: 8,
            narration: 'Line 3 (`"Done"`): `lines = 3`, `words = 5`, `chars = 29`. Return `(3, 5, 29)`.',
            pointers: [{ name: 'line', index: 2, color: 'accent2' }],
            best: { indices: [0, 1, 2], label: '3 lines · 5 words · 29 chars' },
            vars: [
              ['lines', 3],
              ['words', 5],
              ['chars', 29],
            ],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Stream `path` line-by-line to count `(lines, words, chars)`.',
      starterHint: 'def file_stats(path):\n    lines = words = chars = 0\n    with open(path, "r", encoding="utf-8") as f:\n',
      requiredGroups: [
        { concept: 'Line streaming', keywords: ['for line in f', 'with open('], missingHint: 'Iterate `for line in f:` inside a `with open(...)` block.' },
        { concept: 'Word & char counts', keywords: ['.split()', 'len(line)'], missingHint: 'Add `len(line.split())` to `words` and `len(line)` to `chars`.' },
      ],
    },
  },
  {
    id: 'pf-files-copy-file',
    patternId: 'pf-files',
    title: 'Copy One Text File to Another',
    subtitle: 'Open source ("r") and destination ("w") simultaneously and stream lines',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Copy the contents of `src_path` into `dst_path` using paired `with open(...)` context managers and UTF-8 encoding.',
    input: ['src: line 1', 'src: line 2', '-> dst: copied!'],
    inputDisplay: 'copy_text("a.txt", "b.txt")',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(bytes)', space: 'O(line)' },
        pseudocode: [
          'def copy_text(src_path, dst_path):',
          '    with (',
          '        open(src_path, "r", encoding="utf-8") as src,',
          '        open(dst_path, "w", encoding="utf-8") as dst,',
          '    ):',
          '        for line in src:',
          '            dst.write(line)',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Call `copy_text("a.txt", "b.txt")` to copy file contents line by line.',
            vars: [
              ['src_path', '"a.txt"'],
              ['dst_path', '"b.txt"'],
            ],
          },
          {
            codeLine: 3,
            narration: 'Open `src_path` in `"r"` mode and `dst_path` in `"w"` mode inside a single parenthesized `with` block.',
            highlights: [0, 1],
            vars: [
              ['src', 'open("r")'],
              ['dst', 'open("w")'],
            ],
          },
          {
            codeLine: 7,
            narration: 'Stream `line 1` from `src` and write verbatim (preserving original `\\n`) to `dst`.',
            pointers: [{ name: 'stream', index: 0, color: 'accent' }],
            highlights: [0],
            vars: [['copied', 'line 1']],
          },
          {
            codeLine: 7,
            narration: 'Stream `line 2` from `src` to `dst`. Streaming handles multi-GB files without high RAM usage.',
            pointers: [{ name: 'stream', index: 1, color: 'accent' }],
            highlights: [1],
            doneIndices: [0],
            vars: [['copied', 'line 2']],
          },
          {
            codeLine: 7,
            narration: 'EOF reached on `src`; exiting `with` closes both `dst` and `src` cleanly.',
            best: { indices: [0, 1, 2], label: 'Both files closed & copied' },
            vars: [
              ['src.closed', 'True'],
              ['dst.closed', 'True'],
            ],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Copy `src_path` to `dst_path` by opening both in a `with` statement and streaming lines.',
      starterHint: 'def copy_text(src_path, dst_path):\n    with open(src_path, "r", encoding="utf-8") as src, open(dst_path, "w", encoding="utf-8") as dst:\n',
      requiredGroups: [
        { concept: 'Dual read/write open', keywords: ['"r"', '"w"', 'open('], missingHint: 'Open source in `"r"` mode and destination in `"w"` mode.' },
        { concept: 'Copy transfer', keywords: ['.write(', '.read('], missingHint: 'Write lines/content from `src` into `dst`.' },
      ],
    },
  },
  {
    id: 'pf-files-append-journal',
    patternId: 'pf-files',
    title: 'Append Journal Entries',
    subtitle: 'Preserve existing content using file mode "a" (append)',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Add a new dated journal entry to `"journal.txt"` without erasing previous entries by opening the file in append mode `"a"`.',
    input: ['[2026-11-18] Loops', '[2026-11-19] Files (NEW)'],
    inputDisplay: 'append_entry("journal.txt", "2026-11-19", "Files")',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(entry len)', space: 'O(1)' },
        pseudocode: [
          'def append_entry(path, date_str, entry):',
          '    with open(path, "a", encoding="utf-8") as f:',
          '        f.write(f"[{date_str}] {entry}\\n")',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Existing `"journal.txt"` already holds `[2026-11-18] Loops`. Using `"w"` would wipe it!',
            doneIndices: [0],
            vars: [['existing', '[2026-11-18] Loops']],
          },
          {
            codeLine: 2,
            narration: 'Open with mode `"a"` (append): OS positions the file cursor directly at EOF without truncating.',
            pointers: [{ name: 'cursor@EOF', index: 1, color: 'accent' }],
            doneIndices: [0],
            vars: [
              ['mode', '"a"'],
              ['cursor', 'EOF'],
            ],
          },
          {
            codeLine: 3,
            narration: 'Format entry string `"[2026-11-19] Files\\n"` including trailing newline so subsequent appends start on a fresh line.',
            highlights: [1],
            doneIndices: [0],
            vars: [['formatted', '"[2026-11-19] Files\\n"']],
          },
          {
            codeLine: 3,
            narration: 'Write formatted entry at EOF; buffer still preserves line 1 intact.',
            pointers: [{ name: 'write', index: 1, color: 'accent2' }],
            doneIndices: [0, 1],
            vars: [['lines_in_file', 2]],
          },
          {
            codeLine: 3,
            narration: 'Exit `with` block: Python flushes and closes `journal.txt` with both entries intact.',
            best: { indices: [0, 1], label: 'Appended without overwriting' },
            vars: [['f.closed', 'True']],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Append a new formatted entry to `path` using mode `"a"`.',
      starterHint: 'def append_entry(path, date_str, entry):\n    with open(path, "a", encoding="utf-8") as f:\n',
      requiredGroups: [
        { concept: 'Append mode "a"', keywords: ['"a"', "'a'"], missingHint: 'Use mode `"a"` instead of `"w"` so existing entries are kept.' },
        { concept: 'Write entry', keywords: ['.write('], missingHint: 'Write the formatted entry with `f.write(...)`.' },
      ],
    },
  },
  {
    id: 'pf-files-search-word',
    patternId: 'pf-files',
    title: 'Search File for Word & Line Numbers',
    subtitle: 'Combine enumerate(f, start=1) with case-insensitive matching',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Search a text file for `target` (case-insensitive) and return a list of `(line_number, line_text)` tuples using 1-based line numbers via `enumerate(f, start=1)`.',
    input: ['1: import sys', '2: ERROR: disk full', '3: retry ok', '4: error: timeout'],
    inputDisplay: 'target = "error"',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(bytes)', space: 'O(matches)' },
        pseudocode: [
          'def search_word(path, target):',
          '    needle = target.lower()',
          '    hits = []',
          '    with open(path, "r", encoding="utf-8") as f:',
          '        for lineno, line in enumerate(f, start=1):',
          '            if needle in line.lower():',
          '                hits.append((lineno, line.rstrip()))',
          '    return hits',
        ],
        steps: [
          {
            codeLine: 3,
            narration: 'Lowercase `needle = "error"` once before looping, and start `hits = []`.',
            vars: [
              ['needle', '"error"'],
              ['hits', '[]'],
            ],
            aux: { label: 'hits', values: [] },
          },
          {
            codeLine: 6,
            narration: 'Line 1 (`"import sys"`): `"error"` not found -> skip.',
            pointers: [{ name: 'lineno=1', index: 0, color: 'accent' }],
            dimmed: [0],
            vars: [['lineno', 1]],
          },
          {
            codeLine: 7,
            narration: 'Line 2 (`"ERROR: disk full"`): matches case-insensitively! Append `(2, "ERROR: disk full")`.',
            pointers: [{ name: 'hit!', index: 1, color: 'accent2' }],
            highlights: [1],
            dimmed: [0],
            vars: [
              ['lineno', 2],
              ['hits', '[(2, "ERROR: disk full")]'],
            ],
            aux: { label: 'hits', values: ['L2: ERROR: disk full'] },
          },
          {
            codeLine: 7,
            narration: 'Line 3 skipped; Line 4 (`"error: timeout"`) matches! Append `(4, "error: timeout")`.',
            pointers: [{ name: 'hit!', index: 3, color: 'accent2' }],
            highlights: [3],
            doneIndices: [1],
            dimmed: [0, 2],
            vars: [['hits', '2 matches (lines 2 & 4)']],
            aux: { label: 'hits', values: ['L2: ERROR: disk full', 'L4: error: timeout'] },
          },
          {
            codeLine: 8,
            narration: 'Return `[(2, "ERROR: disk full"), (4, "error: timeout")]`.',
            best: { indices: [1, 3], label: 'Found on lines 2 & 4' },
            dimmed: [0, 2],
            vars: [['return', '2 hits']],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Search `path` for `target` and return matching 1-based `(line_number, text)` pairs.',
      starterHint: 'def search_word(path, target):\n    hits = []\n    with open(path, "r", encoding="utf-8") as f:\n',
      requiredGroups: [
        { concept: '1-based line enumeration', keywords: ['enumerate(', 'start=1'], missingHint: 'Use `enumerate(f, start=1)` to track 1-based line numbers.' },
        { concept: 'Case-insensitive match', keywords: ['.lower()', 'in line'], missingHint: 'Check `target.lower() in line.lower()` and record matches.' },
      ],
    },
  },
  {
    id: 'pf-files-list-txt',
    patternId: 'pf-files',
    title: 'List .txt Files in a Folder',
    subtitle: 'Filter directory entries cleanly with pathlib Path.glob("*.txt")',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Use `pathlib.Path(folder)` to find and sort all `.txt` files inside `folder`, excluding directories that happen to end with `.txt`.',
    input: ['notes.txt', 'data.csv', 'todo.txt', 'backup.txt/ (dir)', 'readme.md'],
    inputDisplay: 'folder = Path("./docs")',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(E log E)', space: 'O(E)' },
        pseudocode: [
          'from pathlib import Path',
          'def list_txt_files(folder):',
          '    root = Path(folder)',
          '    return sorted(p.name for p in root.glob("*.txt") if p.is_file())',
        ],
        steps: [
          {
            codeLine: 2,
            narration: 'Call `list_txt_files("./docs")` to inspect directory entries cleanly.',
            vars: [['folder', '"./docs"']],
          },
          {
            codeLine: 3,
            narration: 'Wrap string path in `Path(folder)` to unlock portable `.glob()` and `.is_file()` methods.',
            vars: [['root', 'Path("./docs")']],
          },
          {
            codeLine: 4,
            narration: '`root.glob("*.txt")` filters out `"data.csv"` and `"readme.md"`, keeping `"notes.txt"`, `"todo.txt"`, `"backup.txt/"`.',
            highlights: [0, 2, 3],
            dimmed: [1, 4],
            vars: [['glob("*.txt")', '["notes.txt","todo.txt","backup.txt/"]']],
          },
          {
            codeLine: 4,
            narration: 'Guard `if p.is_file()` excludes directory `"backup.txt/"` so only actual files remain.',
            highlights: [0, 2],
            dimmed: [1, 3, 4],
            vars: [['files_only', '["notes.txt", "todo.txt"]']],
          },
          {
            codeLine: 4,
            narration: '`sorted(...)` returns deterministic alphabetical list `["notes.txt", "todo.txt"]`.',
            best: { indices: [0, 2], label: '["notes.txt", "todo.txt"]' },
            dimmed: [1, 3, 4],
            vars: [['return', '["notes.txt", "todo.txt"]']],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'List sorted `.txt` filenames inside `folder` using `pathlib.Path`.',
      starterHint: 'from pathlib import Path\ndef list_txt_files(folder):\n',
      requiredGroups: [
        { concept: 'Path glob or iterdir', keywords: ['.glob(', '.iterdir(', '.endswith(".txt")'], missingHint: 'Use `Path(folder).glob("*.txt")` or check `.suffix == ".txt"`.' },
        { concept: 'File guard', keywords: ['.is_file()', 'isfile('], missingHint: 'Verify `p.is_file()` so folders are excluded.' },
      ],
    },
  },
  {
    id: 'pf-files-create-folders',
    patternId: 'pf-files',
    title: 'Create Folders If Absent',
    subtitle: 'Idempotent directory creation with Path.mkdir(parents=True, exist_ok=True)',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Safely ensure a nested directory hierarchy (e.g. `"exports/2026/reports"`) exists on disk without crashing if parent folders are missing or if the folder already exists.',
    input: ['exports/', '2026/', 'reports/'],
    inputDisplay: 'target = Path("exports/2026/reports")',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(depth)', space: 'O(1)' },
        pseudocode: [
          'from pathlib import Path',
          'def ensure_dir(folder):',
          '    target = Path(folder)',
          '    target.mkdir(parents=True, exist_ok=True)',
          '    return target',
        ],
        steps: [
          {
            codeLine: 2,
            narration: 'Call `ensure_dir("exports/2026/reports")` when directory tree does not yet exist.',
            vars: [['folder', '"exports/2026/reports"']],
          },
          {
            codeLine: 3,
            narration: 'Create `target = Path("exports/2026/reports")` (nested 3 levels deep).',
            vars: [['target', '"exports/2026/reports"']],
          },
          {
            codeLine: 4,
            narration: '`parents=True` creates missing intermediate directories (`exports/` then `exports/2026/`), instead of raising `FileNotFoundError`.',
            highlights: [0, 1],
            vars: [
              ['parents', 'True'],
              ['created', 'exports/2026/'],
            ],
          },
          {
            codeLine: 4,
            narration: '`exist_ok=True` makes the call idempotent: if `"reports/"` already exists, NO `FileExistsError` is raised!',
            highlights: [2],
            doneIndices: [0, 1],
            vars: [
              ['exist_ok', 'True'],
              ['target.exists()', 'True'],
            ],
          },
          {
            codeLine: 5,
            narration: 'Return ready-to-use `Path` object `target`.',
            best: { indices: [0, 1, 2], label: 'Directory ready (idempotent)' },
            vars: [['return', 'Path("exports/2026/reports")']],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Create a possibly nested directory safely if absent using `Path.mkdir(parents=True, exist_ok=True)`.',
      starterHint: 'from pathlib import Path\ndef ensure_dir(folder):\n',
      requiredGroups: [
        { concept: 'mkdir with parents & exist_ok', keywords: ['.mkdir(', 'parents=true', 'exist_ok=true'], missingHint: 'Call `target.mkdir(parents=True, exist_ok=True)` (or `os.makedirs(..., exist_ok=True)`).' },
      ],
    },
  },
  {
    id: 'pf-files-read-csv-avg',
    patternId: 'pf-files',
    title: 'Read CSV & Calculate Class Average',
    subtitle: 'Parse rows by column header using csv.DictReader with newline=""',
    kind: 'problem',
    difficulty: 'Medium',
    statement:
      'Read a CSV file containing `name,score` headers using `csv.DictReader`, parse each `score` to `float`, and return the class average.',
    inputDisplay: 'students.csv: Ada(92), Bob(78), Mia(85)',
    render: 'matrix',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(rows)', space: 'O(1)' },
        pseudocode: [
          'import csv',
          'def class_average(csv_path):',
          '    total, count = 0.0, 0',
          '    with open(csv_path, "r", newline="", encoding="utf-8") as f:',
          '        for row in csv.DictReader(f):',
          '            total += float(row["score"])',
          '            count += 1',
          '    return round(total / count, 2) if count else 0.0',
        ],
        steps: [
          {
            codeLine: 4,
            narration: 'Open `csv_path` with `newline=""` (required by Python’s `csv` module) and wrap in `csv.DictReader(f)`, which consumes header row `name, score`.',
            vars: [
              ['total', 0.0],
              ['count', 0],
            ],
            matrix: {
              rowLabels: ['row 1', 'row 2', 'row 3'],
              colLabels: ['name', 'score'],
              grid: [
                ['Ada', '92'],
                ['Bob', '78'],
                ['Mia', '85'],
              ],
            },
          },
          {
            codeLine: 6,
            narration: 'Row 1: `row = {"name": "Ada", "score": "92"}` -> cast `float("92") = 92.0`, `total = 92.0, count = 1`.',
            vars: [
              ['row["name"]', '"Ada"'],
              ['total', 92.0],
              ['count', 1],
            ],
            matrix: {
              rowLabels: ['row 1', 'row 2', 'row 3'],
              colLabels: ['name', 'score'],
              grid: [
                ['Ada', '92'],
                ['Bob', '78'],
                ['Mia', '85'],
              ],
              activeCells: [[0, 0], [0, 1]],
            },
          },
          {
            codeLine: 6,
            narration: 'Row 2 (`"Bob"`, `78.0`): `total = 170.0, count = 2`.',
            vars: [
              ['row["name"]', '"Bob"'],
              ['total', 170.0],
              ['count', 2],
            ],
            matrix: {
              rowLabels: ['row 1', 'row 2', 'row 3'],
              colLabels: ['name', 'score'],
              grid: [
                ['Ada', '92'],
                ['Bob', '78'],
                ['Mia', '85'],
              ],
              doneCells: [[0, 0], [0, 1]],
              activeCells: [[1, 0], [1, 1]],
            },
          },
          {
            codeLine: 7,
            narration: 'Row 3 (`"Mia"`, `85.0`): `total = 255.0, count = 3`.',
            vars: [
              ['row["name"]', '"Mia"'],
              ['total', 255.0],
              ['count', 3],
            ],
            matrix: {
              rowLabels: ['row 1', 'row 2', 'row 3'],
              colLabels: ['name', 'score'],
              grid: [
                ['Ada', '92'],
                ['Bob', '78'],
                ['Mia', '85'],
              ],
              doneCells: [[0, 0], [0, 1], [1, 0], [1, 1]],
              activeCells: [[2, 0], [2, 1]],
            },
          },
          {
            codeLine: 8,
            narration: '`255.0 / 3 = 85.0`. Return `85.0`.',
            vars: [['class_average', 85.0]],
            matrix: {
              rowLabels: ['row 1', 'row 2', 'row 3'],
              colLabels: ['name', 'score'],
              grid: [
                ['Ada', '92'],
                ['Bob', '78'],
                ['Mia', '85'],
              ],
              bestCells: [[0, 1], [1, 1], [2, 1]],
            },
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Read a CSV using `csv.DictReader` (or `csv.reader`) and compute the average `score`.',
      starterHint: 'import csv\ndef class_average(csv_path):\n    with open(csv_path, "r", newline="", encoding="utf-8") as f:\n',
      requiredGroups: [
        { concept: 'CSV reader & newline', keywords: ['csv.dictreader', 'csv.reader', 'newline=""'], missingHint: 'Use `csv.DictReader(f)` (and `newline=""` in `open`).' },
        { concept: 'Numeric cast & average', keywords: ['float(', 'int(', 'count'], missingHint: 'Cast CSV string scores to `float`/`int` and divide `total / count`.' },
      ],
    },
  },
  {
    id: 'pf-files-write-dicts-csv',
    patternId: 'pf-files',
    title: 'Write Dictionaries to CSV',
    subtitle: 'Serialize records with csv.DictWriter, writeheader() & writerows()',
    kind: 'problem',
    difficulty: 'Medium',
    statement:
      'Given a list of uniform dictionaries `rows` and column `fieldnames`, write them cleanly to a CSV file (automatically escaping commas/quotes) using `csv.DictWriter`.',
    inputDisplay: 'rows = [{"name":"Ada","score":92}, {"name":"Bob","score":78}]',
    render: 'matrix',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(rows)', space: 'O(1)' },
        pseudocode: [
          'import csv',
          'def write_csv(path, rows, fieldnames):',
          '    with open(path, "w", newline="", encoding="utf-8") as f:',
          '        writer = csv.DictWriter(f, fieldnames=fieldnames)',
          '        writer.writeheader()',
          '        writer.writerows(rows)',
        ],
        steps: [
          {
            codeLine: 2,
            narration: 'Call `write_csv("grades.csv", rows, ["name", "score"])`.',
            vars: [
              ['path', '"grades.csv"'],
              ['row_count', 2],
            ],
            matrix: {
              rowLabels: ['hdr', 'r1', 'r2'],
              colLabels: ['col 0', 'col 1'],
              grid: [
                ['_', '_'],
                ['_', '_'],
                ['_', '_'],
              ],
            },
          },
          {
            codeLine: 4,
            narration: 'Open `path` with `newline=""` (prevents blank lines on Windows) and instantiate `csv.DictWriter` with `fieldnames = ["name", "score"]`.',
            vars: [['fieldnames', '["name", "score"]']],
            matrix: {
              rowLabels: ['hdr', 'r1', 'r2'],
              colLabels: ['col 0', 'col 1'],
              grid: [
                ['_', '_'],
                ['_', '_'],
                ['_', '_'],
              ],
            },
          },
          {
            codeLine: 5,
            narration: '`writer.writeheader()` emits the header row `name,score`.',
            vars: [['header', 'name,score']],
            matrix: {
              rowLabels: ['hdr', 'r1', 'r2'],
              colLabels: ['col 0', 'col 1'],
              grid: [
                ['name', 'score'],
                ['_', '_'],
                ['_', '_'],
              ],
              activeCells: [[0, 0], [0, 1]],
            },
          },
          {
            codeLine: 6,
            narration: '`writer.writerows(rows)` serializes each dict in `fieldnames` column order: `Ada,92` then `Bob,78`.',
            vars: [['rows_written', 2]],
            matrix: {
              rowLabels: ['hdr', 'r1', 'r2'],
              colLabels: ['col 0', 'col 1'],
              grid: [
                ['name', 'score'],
                ['Ada', '92'],
                ['Bob', '78'],
              ],
              doneCells: [[0, 0], [0, 1]],
              activeCells: [[1, 0], [1, 1], [2, 0], [2, 1]],
            },
          },
          {
            codeLine: 6,
            narration: 'Context manager closes file. CSV safely serialized without manual comma joining.',
            vars: [['status', 'CSV saved']],
            matrix: {
              rowLabels: ['hdr', 'r1', 'r2'],
              colLabels: ['col 0', 'col 1'],
              grid: [
                ['name', 'score'],
                ['Ada', '92'],
                ['Bob', '78'],
              ],
              bestCells: [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1]],
            },
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Write a list of dicts to CSV using `csv.DictWriter`, `writeheader()`, and `writerows()`.',
      starterHint: 'import csv\ndef write_csv(path, rows, fieldnames):\n',
      requiredGroups: [
        { concept: 'DictWriter setup', keywords: ['csv.dictwriter', 'fieldnames'], missingHint: 'Create `csv.DictWriter(f, fieldnames=fieldnames)`.' },
        { concept: 'Header & rows output', keywords: ['writeheader(', 'writerows('], missingHint: 'Call both `writer.writeheader()` and `writer.writerows(rows)`.' },
      ],
    },
  },
  {
    id: 'pf-files-missing-input',
    patternId: 'pf-files',
    title: 'Handle Missing Input Files',
    subtitle: 'Prevent TOCTOU races (EAFP) with try/except FileNotFoundError',
    kind: 'problem',
    difficulty: 'Easy',
    statement:
      'Attempt to read a configuration file safely: rather than checking `exists()` first (which can race), follow Python EAFP ("Easier to Ask for Forgiveness than Permission") with `try / except FileNotFoundError` and fall back to a default string.',
    input: ['open("config.txt")', 'FileNotFoundError!', 'except -> fallback'],
    inputDisplay: 'path = "missing_config.txt", default = "mode=dev"',
    render: 'cells',
    approaches: [
      {
        label: 'Solution',
        complexity: { time: 'O(bytes)', space: 'O(bytes)' },
        pseudocode: [
          'def read_or_default(path, default=""):',
          '    try:',
          '        with open(path, "r", encoding="utf-8") as f:',
          '            return f.read()',
          '    except FileNotFoundError:',
          '        return default',
        ],
        steps: [
          {
            codeLine: 1,
            narration: 'Call `read_or_default("missing_config.txt", default="mode=dev")` using Python EAFP style.',
            vars: [
              ['path', '"missing_config.txt"'],
              ['default', '"mode=dev"'],
            ],
          },
          {
            codeLine: 2,
            narration: 'Enter `try:` block and attempt `open("missing_config.txt", "r", encoding="utf-8")`.',
            pointers: [{ name: 'try', index: 0, color: 'accent' }],
            highlights: [0],
            vars: [['path', '"missing_config.txt"']],
          },
          {
            codeLine: 3,
            narration: 'OS reports file does not exist -> Python raises `FileNotFoundError` immediately.',
            pointers: [{ name: 'raised', index: 1, color: 'red' }],
            highlights: [1],
            vars: [['exception', 'FileNotFoundError']],
          },
          {
            codeLine: 5,
            narration: 'Control jumps directly to `except FileNotFoundError:` (other unrelated errors like `PermissionError` are NOT swallowed silently!).',
            pointers: [{ name: 'caught', index: 2, color: 'accent2' }],
            highlights: [2],
            vars: [['caught', 'FileNotFoundError']],
          },
          {
            codeLine: 6,
            narration: 'Return fallback `default = "mode=dev"` cleanly without crashing.',
            best: { indices: [2], label: 'Returned safe default "mode=dev"' },
            vars: [['return', '"mode=dev"']],
          },
        ],
      },
    ],
    rubric: {
      prompt: 'Read `path` inside `try` and return `default` in `except FileNotFoundError`.',
      starterHint: 'def read_or_default(path, default=""):\n    try:\n',
      requiredGroups: [
        { concept: 'try / except FileNotFoundError', keywords: ['try:', 'filenotfounderror'], missingHint: 'Catch `FileNotFoundError` specifically in an `except` block.' },
        { concept: 'Fallback return', keywords: ['return default', 'return '], missingHint: 'Return the fallback `default` value when the file is missing.' },
      ],
    },
  },
];
