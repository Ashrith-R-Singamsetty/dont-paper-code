export interface FoundationMentalModel {
  title: string;
  badge: string;
  description: string;
}

export interface FoundationQuizItem {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface FoundationDsaLink {
  label: string;
  dsaId: string;
  reason: string;
}

export type FoundationUnitId = 'core-logic' | 'data-structures' | 'complete-oop' | 'algorithms-runtime';

export interface FoundationUnit {
  id: FoundationUnitId;
  title: string;
  subtitle: string;
}

export const FOUNDATION_UNITS: FoundationUnit[] = [
  {
    id: 'core-logic',
    title: 'Unit 1 · Core Language Logic',
    subtitle: 'Memory, operators, branching, loops, functions & error safety',
  },
  {
    id: 'data-structures',
    title: 'Unit 2 · Fundamental Data Structures',
    subtitle: 'Arrays, strings, linked lists, stacks, queues, maps & sets',
  },
  {
    id: 'complete-oop',
    title: 'Unit 3 · Complete OOP Mastery',
    subtitle: 'Classes, encapsulation, inheritance, polymorphism & abstraction',
  },
  {
    id: 'algorithms-runtime',
    title: 'Unit 4 · Scaling, Networks & Runtime',
    subtitle: 'Sorting, recursion, trees & graphs, memory/async & Big-O bridge',
  },
];

export type FoundationIconName =
  | 'Box'
  | 'Calculator'
  | 'GitBranch'
  | 'Repeat'
  | 'Cog'
  | 'ShieldAlert'
  | 'LayoutGrid'
  | 'Type'
  | 'Link2'
  | 'Layers'
  | 'ArrowLeftRight'
  | 'KeyRound'
  | 'Blocks'
  | 'Lock'
  | 'GitFork'
  | 'Sparkles'
  | 'Eye'
  | 'BarChart2'
  | 'Copy'
  | 'Network'
  | 'Cpu'
  | 'TrendingUp';

export interface FoundationChapter {
  id: string;
  unitId: FoundationUnitId;
  number: string;
  title: string;
  shortTitle: string;
  metaphor: string;
  tagline: string;
  overview: string;
  iconName: FoundationIconName;
  mentalModels: FoundationMentalModel[];
  quiz: FoundationQuizItem;
  dsaBridges: FoundationDsaLink[];
}

export const FOUNDATION_CHAPTER_ALIASES: Record<string, string> = {
  'arrays-strings': 'arrays',
  oops: 'oop-classes-objects',
};

export const FOUNDATION_CHAPTERS: FoundationChapter[] = [
  // =========================================================================
  // UNIT 1: CORE LANGUAGE LOGIC
  // =========================================================================
  {
    id: 'variables-memory',
    unitId: 'core-logic',
    number: '01',
    title: 'Variables, Types & Memory',
    shortTitle: 'Variables & Memory',
    metaphor: 'Labeled Memory Lockers',
    tagline: 'How computers store values in named slots, distinguish shapes of data, and separate copying from sharing.',
    overview:
      'Before writing a single algorithm, picture computer memory as a wall of numbered lockers. A variable is simply a sticky note pointing to a locker. Knowing whether two labels own separate lockers (Copy) or point to the exact same locker (Reference Alias) prevents the most common beginner bugs.',
    iconName: 'Box',
    mentalModels: [
      {
        title: 'Name → Locker → Value',
        badge: 'Storage',
        description: 'Every value lives at an address in memory. Reassigning a variable swaps what is inside its locker or moves its sticky note.',
      },
      {
        title: 'Data Types = Value Shapes',
        badge: 'Types',
        description: 'Numbers allow math, Text holds sequences of characters, and Booleans hold pure ON / OFF truth switches.',
      },
      {
        title: 'Copy vs. Shared Alias',
        badge: 'Pitfall',
        description: 'Copying duplicates the contents into a new locker. Aliasing puts two labels on one locker — editing through one changes both!',
      },
    ],
    quiz: {
      question: 'Labels A and B both point to the SAME shared container locker (aliasing). If you change the item through label B, what does label A see?',
      options: [
        'Label A still sees the old value because it has its own hidden copy',
        'Label A immediately sees the updated value because both point to one locker',
        'The locker automatically clears itself to empty',
      ],
      correctIndex: 1,
      explanation: 'With reference aliasing, both names point to the exact same memory location — there is only one underlying container.',
    },
    dsaBridges: [
      { label: 'Two Pointers Intro', dsaId: 'intro', reason: 'Track index variables moving across memory' },
      { label: 'Reverse Linked List', dsaId: 'reverse-linked-list', reason: 'Rewire references between objects in memory' },
    ],
  },
  {
    id: 'operators-expressions',
    unitId: 'core-logic',
    number: '02',
    title: 'Operators, Modulo & Precedence',
    shortTitle: 'Operators & Math',
    metaphor: 'Clock Wrap-Around & Evaluation Tree',
    tagline: 'Master remainder/modulo wrap-around, order of operations, comparisons, and why data types change "+" behavior.',
    overview:
      'Every programming language evaluates expressions using strict rules. Two concepts unlock half of algorithmic thinking immediately: Modulo (the remainder left after division, just like a 12-hour clock wrapping around) and Operator Precedence (which operations collapse first inside an expression tree).',
    iconName: 'Calculator',
    mentalModels: [
      {
        title: 'Modulo = Clock Remainder',
        badge: 'Wrap-Around',
        description: 'Modulo finds what is left over after full groups fit. It powers circular queues, even/odd checks, hash drawers, and rotating arrays.',
      },
      {
        title: 'Parentheses Always Win',
        badge: 'Precedence',
        description: 'Computers evaluate Parentheses → Multiply/Divide → Add/Subtract → Comparisons. When in doubt, wrap groups clearly.',
      },
      {
        title: 'Type Shapes Change Operations',
        badge: 'Coercion Trap',
        description: 'Combining Number 5 + Number 3 yields 8, whereas combining Text "5" + Text "3" glues tiles together into "53"!',
      },
    ],
    quiz: {
      question: 'A circular track has 5 positions labeled 0 to 4. Starting at 0, you take 13 steps forward. Which position do you land on (13 mod 5)?',
      options: ['Position 2', 'Position 3', 'Position 4'],
      correctIndex: 1,
      explanation: '13 splits into two full laps of 5 (10 steps) with 3 steps remaining, landing cleanly on position 3.',
    },
    dsaBridges: [
      { label: 'Rotate Array', dsaId: 'rotate-array', reason: 'Wrap indices around array ends with modulo' },
      { label: 'Counting Bits', dsaId: 'counting-bits', reason: 'Inspect binary remainders and bit shifts' },
    ],
  },
  {
    id: 'conditionals',
    unitId: 'core-logic',
    number: '03',
    title: 'Conditionals & Logic Gates',
    shortTitle: 'Conditionals',
    metaphor: 'Railroad Track Switches',
    tagline: 'Direct program flow down exactly one path using IF / ELSE IF / ELSE branches and AND / OR / NOT logic.',
    overview:
      'Programs make decisions by testing yes/no conditions at forks in the road. In a chained ladder (IF → ELSE IF → ELSE), conditions are checked strictly from top to bottom and ONLY the first matching track runs. Combining rules with AND, OR, and NOT lets you build precise decision gates.',
    iconName: 'GitBranch',
    mentalModels: [
      {
        title: 'Top-Down First Match',
        badge: 'Order Matters',
        description: 'In an IF / ELSE IF / ELSE ladder, the moment one gate opens, every gate below it is skipped — put stricter checks first.',
      },
      {
        title: 'AND / OR / NOT Gates',
        badge: 'Boolean Algebra',
        description: 'AND requires every switch ON. OR needs at least one switch ON. NOT flips ON to OFF and OFF to ON.',
      },
      {
        title: 'Short-Circuit Stopping',
        badge: 'Efficiency',
        description: 'In (A AND B), if A is already False the computer never even checks B. In (A OR B), if A is True it stops right away.',
      },
    ],
    quiz: {
      question: 'A score ladder checks: (1) IF score ≥ 60 → Pass, (2) ELSE IF score ≥ 90 → Gold. What happens for score = 95?',
      options: [
        'It reaches Gold because 95 ≥ 90 is a better match',
        'It takes Pass and NEVER checks the Gold gate because 95 ≥ 60 matched first',
        'It runs both Pass and Gold together',
      ],
      correctIndex: 1,
      explanation: 'A decision ladder always takes the FIRST true branch from top to bottom. Put the strictest threshold (≥ 90) at the top!',
    },
    dsaBridges: [
      { label: 'Binary Search', dsaId: 'binary-search', reason: 'Split search ranges with left/right decision forks' },
      { label: 'Valid Parentheses', dsaId: 'valid-parentheses', reason: 'Guard matching brackets with crisp branch rules' },
    ],
  },
  {
    id: 'loops',
    unitId: 'core-logic',
    number: '04',
    title: 'Loops & Iteration Patterns',
    shortTitle: 'Loops',
    metaphor: 'Conveyor Belt & Clock Gears',
    tagline: 'Automate repetition with counted loops, condition loops, skip/stop controls, and nested grid scans.',
    overview:
      'Instead of repeating the same instruction a thousand times, a loop sends a cursor around a track until a stopping rule triggers. Master counted walks, condition-controlled while loops, skipping one turn (Continue), exiting early (Break), and nested outer × inner grid scans.',
    iconName: 'Repeat',
    mentalModels: [
      {
        title: 'Accumulator & Counter',
        badge: 'Running State',
        description: 'Most loops keep a small memory box outside the track (like a running sum or count) that updates one step at a time.',
      },
      {
        title: 'Skip vs. Emergency Exit',
        badge: 'Control',
        description: 'Continue skips only the current item and keeps looping. Break pulls the emergency brake and exits the entire loop immediately.',
      },
      {
        title: 'Nested Clock Gears',
        badge: 'R × C Work',
        description: 'For every single click of an outer loop (rows), the inner loop completes a full lap (columns), multiplying work to R × C steps.',
      },
    ],
    quiz: {
      question: 'An outer loop runs 4 times (rows), and for each row an inner loop runs 5 times (columns). How many total inner steps happen?',
      options: ['9 steps (4 + 5)', '20 steps (4 × 5)', '5 steps (only the inner loop counts)'],
      correctIndex: 1,
      explanation: 'Every single step of the outer loop spins the inner loop through all 5 columns, giving 4 × 5 = 20 total steps.',
    },
    dsaBridges: [
      { label: 'Sliding Window', dsaId: 'best-time-buy-sell-stock', reason: 'Replace nested loops with one moving window' },
      { label: 'Spiral Matrix', dsaId: 'spiral-matrix', reason: 'Coordinate row/column boundary loops' },
    ],
  },
  {
    id: 'functions',
    unitId: 'core-logic',
    number: '05',
    title: 'Functions, Scope & Call Stack',
    shortTitle: 'Functions',
    metaphor: 'Reusable Factory Machines',
    tagline: 'Package work into named machines with inputs, private workspaces, return trays, and a stacked call tower.',
    overview:
      'A function turns a complex recipe into a reusable visual machine: drop inputs into the top chute, let the internal gears transform them inside a private workspace (Local Scope), and catch the output on the return tray. When one machine calls another, active tasks pile up on a Last-In-First-Out Call Stack.',
    iconName: 'Cog',
    mentalModels: [
      {
        title: 'Inputs → Transform → Return',
        badge: 'Contract',
        description: 'Good functions take clear inputs and hand back a clean return value instead of secretly scrambling unrelated variables.',
      },
      {
        title: 'Private Workspace (Scope)',
        badge: 'Isolation',
        description: 'Scratch notes created inside a machine stay private to that run and disappear the moment the machine finishes.',
      },
      {
        title: 'Call Stack = Tray Tower',
        badge: 'LIFO Order',
        description: 'If Machine A calls Machine B, A pauses while B sits on top of the stack. B must finish and pop off before A resumes.',
      },
    ],
    quiz: {
      question: 'Machine A calls Machine B, and Machine B calls Machine C. Which machine MUST finish and return first?',
      options: ['Machine A (it started first)', 'Machine C (it sits at the top of the Call Stack)', 'All three finish simultaneously'],
      correctIndex: 1,
      explanation: 'The Call Stack is Last-In, First-Out (LIFO). Machine C is on top, so it must finish before B can resume, and B must finish before A resumes.',
    },
    dsaBridges: [
      { label: 'Valid Parentheses (Stack)', dsaId: 'valid-parentheses', reason: 'See LIFO stack behavior in action' },
      { label: 'Invert Binary Tree', dsaId: 'invert-tree', reason: 'Watch helper calls stack and unwind cleanly' },
    ],
  },
  {
    id: 'error-handling',
    unitId: 'core-logic',
    number: '06',
    title: 'Error Handling & Safety Nets',
    shortTitle: 'Error Handling',
    metaphor: 'Trapeze Safety Net (Try / Catch / Finally)',
    tagline: 'Prevent sudden crashes using Try/Catch nets, guaranteed Finally cleanup, and defensive edge-case guards.',
    overview:
      'Real-world inputs are messy: users divide by zero, files vanish, and networks drop. Instead of letting one bad event crash the whole program, every modern language gives you a Try/Catch safety net — plus a Finally cleanup gate that ALWAYS runs whether work succeeded or failed.',
    iconName: 'ShieldAlert',
    mentalModels: [
      {
        title: 'Try = Risky Tightrope',
        badge: 'Protected Zone',
        description: 'Wrap risky operations inside a protected zone so any unexpected failure jumps cleanly to recovery instead of crashing.',
      },
      {
        title: 'Catch = Recovery Cushion',
        badge: 'Graceful Handling',
        description: 'Catch runs ONLY when an error happens — letting you show a helpful message, retry, or fall back to a safe default.',
      },
      {
        title: 'Finally = Always-Run Cleanup',
        badge: 'Guaranteed',
        description: 'Whether the task succeeded or threw an error, Finally ALWAYS runs to close open files, release locks, or tidy resources.',
      },
    ],
    quiz: {
      question: 'An operation inside a Try block succeeds cleanly with ZERO errors. Which blocks execute?',
      options: [
        'Try → Catch → Finally',
        'Try → Finally (Catch is skipped because nothing failed)',
        'Only Try (Finally only runs on errors)',
      ],
      correctIndex: 1,
      explanation: 'Catch triggers only on failure, while Finally is guaranteed to run in BOTH success and failure paths.',
    },
    dsaBridges: [
      { label: 'Search Insert Position', dsaId: 'search-insert-position', reason: 'Guard empty arrays and out-of-bounds edges' },
      { label: 'Valid Parentheses', dsaId: 'valid-parentheses', reason: 'Prevent popping from an empty stack safely' },
    ],
  },

  // =========================================================================
  // UNIT 2: FUNDAMENTAL DATA STRUCTURES
  // =========================================================================
  {
    id: 'arrays',
    unitId: 'data-structures',
    number: '07',
    title: 'Arrays, Dynamic Resizing & 2D Grids',
    shortTitle: 'Arrays',
    metaphor: 'Numbered Parking Row & Apartment Grid',
    tagline: 'Understand O(1) direct index jumps, O(N) middle shifts, automatic capacity doubling, and 2D matrix grids.',
    overview:
      'An array stores items side-by-side in consecutive numbered slots starting at index 0. That tight neighborhood makes jumping directly to any slot instant — while inserting in the middle causes domino shifts. Discover how dynamic arrays double their parking lot when full, and how 2D matrices map rows and columns.',
    iconName: 'LayoutGrid',
    mentalModels: [
      {
        title: 'Instant Direct Jump',
        badge: 'O(1) Access',
        description: 'Because every slot sits back-to-back with equal width, jumping straight to slot [i] takes 1 math calculation regardless of array length.',
      },
      {
        title: 'Middle Insert = Domino Shift',
        badge: 'O(N) Shift',
        description: 'Squeezing a new item near the front forces every trailing element right by one slot; appending at the back usually needs 0 shifts.',
      },
      {
        title: 'Dynamic Capacity Doubling',
        badge: 'Amortized O(1)',
        description: 'When a growable array runs out of room, memory allocates a row TWICE as big and copies items over — keeping average appends blazing fast.',
      },
    ],
    quiz: {
      question: 'You have an array of 1,000 items. Which operation forces almost every item to shift one slot in memory?',
      options: [
        'Reading the value at index 750',
        'Appending a new item at the very end (index 1000)',
        'Inserting a new item at the very front (index 0)',
      ],
      correctIndex: 2,
      explanation: 'Inserting at index 0 leaves no gap at the front, so all 1,000 existing elements must shift right by one slot.',
    },
    dsaBridges: [
      { label: 'Move Zeroes', dsaId: 'move-zeroes', reason: 'Compact array items in-place without extra shifts' },
      { label: 'Merge Sorted Array', dsaId: 'merge-sorted-array', reason: 'Fill contiguous slots from the back safely' },
    ],
  },
  {
    id: 'strings',
    unitId: 'data-structures',
    number: '08',
    title: 'Strings, Encoding & Slicing',
    shortTitle: 'Strings',
    metaphor: 'Sealed Character Tile Strip',
    tagline: 'See how letters map to numeric codes, how slicing carves sub-windows, and why strings are immutable copies.',
    overview:
      'Computers only understand numbers — so every letter, emoji, and space in a String is actually a numbered character tile stored in sequence. Explore secret character codes (ASCII/Unicode), drag live slice windows to extract substrings, and see why editing a sealed string mints a brand-new copy.',
    iconName: 'Type',
    mentalModels: [
      {
        title: 'Characters Are Secret Numbers',
        badge: 'ASCII / Unicode',
        description: 'Every letter maps to a fixed code ("A"=65, "B"=66, "a"=97). That is how computers sort text alphabetically and convert uppercase to lowercase!',
      },
      {
        title: 'Slicing = Window Extraction',
        badge: '[Start : End)',
        description: 'A slice selects every tile starting at Start up to (but not including) End — extracting clean pieces without touching the original text.',
      },
      {
        title: 'Immutability Lock',
        badge: 'Copy-on-Edit',
        description: 'In most languages, strings are sealed read-only tiles. Changing one letter creates a fresh string copy rather than mutating the original.',
      },
    ],
    quiz: {
      question: 'Why does building a long string by gluing one letter at a time inside a loop often become slow when strings are immutable?',
      options: [
        'Because computers can only store 10 characters per string',
        'Because every single glue step copies all existing characters into a brand-new string',
        'Because strings cannot contain numbers',
      ],
      correctIndex: 1,
      explanation: 'Since immutable strings cannot grow in place, gluing 1 letter onto a 1,000-letter string copies all 1,001 letters into fresh memory.',
    },
    dsaBridges: [
      { label: 'Valid Palindrome', dsaId: 'valid-palindrome', reason: 'Compare mirrored front & back character tiles' },
      { label: 'Valid Anagram', dsaId: 'valid-anagram', reason: 'Count letter frequencies across two strings' },
    ],
  },
  {
    id: 'linked-lists',
    unitId: 'data-structures',
    number: '09',
    title: 'Linked Lists & Pointer Chains',
    shortTitle: 'Linked Lists',
    metaphor: 'Treasure Hunt Clues Across Memory',
    tagline: 'Discover scattered nodes connected by address arrows — O(1) pointer rewiring without shifting neighbors.',
    overview:
      'Unlike an array’s side-by-side parking row, a Linked List scatters nodes anywhere in memory like a treasure hunt: each node holds its value PLUS an arrow pointing to the address of the next node. Inserting at the head takes just 1 arrow rewire — no domino shifts ever!',
    iconName: 'Link2',
    mentalModels: [
      {
        title: 'Scattered Nodes + Next Arrow',
        badge: 'Non-Contiguous',
        description: 'Nodes do not sit next to each other in memory. Each node only knows the address of its immediate neighbor, ending at NULL.',
      },
      {
        title: 'Instant Front Insert, Linear Jump',
        badge: 'Trade-off',
        description: 'Adding or removing at the front is O(1) with zero shifting, but reaching the 5th node requires hopping link-by-link from HEAD.',
      },
      {
        title: 'Singly vs. Doubly Linked',
        badge: 'Two-Way Arrows',
        description: 'A Singly Linked List only walks forward (Next). Adding a backward arrow (Prev) creates a Doubly Linked List for instant two-way movement.',
      },
    ],
    quiz: {
      question: 'Compared to an Array, what is the biggest superpower of a Linked List when inserting a new item at the very front?',
      options: [
        'It can jump straight to slot #500 in 1 step',
        'It only rewires 1 arrow (New Node → Old Head) with ZERO items needing to shift',
        'It uses zero memory for pointers',
      ],
      correctIndex: 1,
      explanation: 'Pointing the new node to the old head and updating HEAD takes O(1) constant time regardless of list length.',
    },
    dsaBridges: [
      { label: 'Linked List Overview', dsaId: 'linked-list-intro', reason: 'Visualize pointer rewiring step by step' },
      { label: 'Reverse Linked List', dsaId: 'reverse-linked-list', reason: 'Flip every next arrow backward in one pass' },
      { label: 'Linked List Cycle', dsaId: 'linked-list-cycle', reason: 'Detect looping arrows with fast & slow walkers' },
    ],
  },
  {
    id: 'stacks',
    unitId: 'data-structures',
    number: '10',
    title: 'Stacks (Last-In, First-Out)',
    shortTitle: 'Stacks',
    metaphor: 'Spring-Loaded Plate Dispenser',
    tagline: 'Master LIFO Push, Pop, and Peek — the hidden engine powering Undo history, browser Back, and bracket matching.',
    overview:
      'Imagine a stack of cafeteria trays: you can only drop a new tray onto the TOP (Push) or lift off the TOP tray (Pop). The most recent item added is always the very first one removed (LIFO). That simple rule powers Undo buttons, nested bracket checks, and every language’s Function Call Stack.',
    iconName: 'Layers',
    mentalModels: [
      {
        title: 'LIFO = Last-In, First-Out',
        badge: 'Core Rule',
        description: 'Every operation happens strictly at ONE end — the Top. Reaching an item buried at the bottom means popping everything above it first.',
      },
      {
        title: 'O(1) Push, Pop & Peek',
        badge: 'Instant Ops',
        description: 'Adding to the top, removing from the top, or peeking at the top plate all take 1 instant step with zero shifting.',
      },
      {
        title: 'Undo & Nested Symmetry',
        badge: 'Real-World Engine',
        description: 'Stacks naturally reverse order and match nested pairs — like closing the most recently opened parenthesis first!',
      },
    ],
    quiz: {
      question: 'You Push "A", then Push "B", then Push "C" onto an empty Stack. When you Pop twice, which items come out in order?',
      options: ['"A", then "B"', '"C", then "B"', '"C", then "A"'],
      correctIndex: 1,
      explanation: 'A Stack is Last-In, First-Out (LIFO): "C" sits on top so it pops first, exposing "B" to pop second.',
    },
    dsaBridges: [
      { label: 'Stack Overview', dsaId: 'stack-intro', reason: 'See stack patterns used across coding interviews' },
      { label: 'Valid Parentheses', dsaId: 'valid-parentheses', reason: 'Match nested brackets with a live LIFO stack' },
      { label: 'Min Stack', dsaId: 'min-stack', reason: 'Track the running minimum in O(1) alongside every Push' },
    ],
  },
  {
    id: 'queues',
    unitId: 'data-structures',
    number: '11',
    title: 'Queues & Circular Buffers (FIFO)',
    shortTitle: 'Queues',
    metaphor: 'Fair Ticket Line & Rotating Ring',
    tagline: 'Master First-In, First-Out fairness with Enqueue/Dequeue and see how Circular Rings reuse empty slots cleanly.',
    overview:
      'Unlike a Stack where the newest item goes first, a Queue enforces fair First-In, First-Out order — just like waiting in line for coffee! New arrivals join the REAR (Enqueue), and service always pulls from the FRONT (Dequeue). Circular Ring Queues wrap around cleanly so front removals never shift anyone.',
    iconName: 'ArrowLeftRight',
    mentalModels: [
      {
        title: 'FIFO = First-In, First-Out',
        badge: 'Fair Order',
        description: 'Items enter at the Rear and leave from the Front — preserving exact arrival order for print jobs, chat messages, and breadth-first searches.',
      },
      {
        title: 'Two Ends, Zero Line Jumping',
        badge: 'Front & Rear',
        description: 'Tracking both a FRONT pointer and a REAR pointer lets both Enqueue and Dequeue finish in O(1) instant time.',
      },
      {
        title: 'Circular Ring Wrap-Around',
        badge: 'No Wasted Space',
        description: 'When Rear reaches the end of a fixed buffer, modulo wraps it back to slot 0 if Front has moved forward — zero array shifts!',
      },
    ],
    quiz: {
      question: 'Three tasks enter an empty Queue in order: Task 1, Task 2, Task 3. One task is Dequeued, then Task 4 is Enqueued. Which task is now at the FRONT?',
      options: ['Task 4', 'Task 2', 'Task 3'],
      correctIndex: 1,
      explanation: 'Task 1 was served first (FIFO). Task 4 joined the Rear behind Task 3, leaving Task 2 waiting at the Front!',
    },
    dsaBridges: [
      { label: 'BFS Introduction', dsaId: 'bfs-introduction', reason: 'Queues power level-by-level breadth-first waves' },
      { label: 'LRU Cache', dsaId: 'lru-cache', reason: 'Evict the oldest untouched item cleanly' },
    ],
  },
  {
    id: 'maps-sets',
    unitId: 'data-structures',
    number: '12',
    title: 'Hash Maps & Sets',
    shortTitle: 'Maps & Sets',
    metaphor: 'Instant-Drawer Hash Machine & Venn Club',
    tagline: 'Turn keys straight into storage drawers for O(1) lookup, and use Sets to enforce uniqueness and compare groups.',
    overview:
      'Searching an unsorted list means checking items one by one. A Hash Map eliminates scanning by feeding a Key (like "Mango") through a deterministic Hash Funnel that points straight to its drawer. A Set uses the same super-fast trick to guarantee every member is unique and power instant group comparisons.',
    iconName: 'KeyRound',
    mentalModels: [
      {
        title: 'Key → Hash Funnel → Drawer',
        badge: 'O(1) Average',
        description: 'Instead of scanning every drawer, the hash formula converts any key directly into a drawer index for near-instant fetch.',
      },
      {
        title: 'Collisions Happen Gracefully',
        badge: 'Buckets',
        description: 'When two different keys land on the same drawer number, the drawer holds a small chain of entries so neither key is lost.',
      },
      {
        title: 'Sets = Uniqueness & Venn Math',
        badge: 'Group Logic',
        description: 'A Set ignores duplicates automatically and answers "in both?", "in either?", and "only in A?" in one clean pass.',
      },
    ],
    quiz: {
      question: 'Why can a Hash Map look up a student’s score by name in ~1 step even among 100,000 students?',
      options: [
        'Because it sorts all 100,000 names alphabetically every time',
        'Because the hash function converts the name directly into its storage drawer index',
        'Because it stores only the first 10 students at a time',
      ],
      correctIndex: 1,
      explanation: 'Hashing maps the key straight to a bucket index in constant time instead of scanning through all entries.',
    },
    dsaBridges: [
      { label: 'Two Sum', dsaId: 'two-sum', reason: 'Trade a nested loop for O(1) complement lookups' },
      { label: 'Contains Duplicate', dsaId: 'contains-duplicate', reason: 'Spot repeats instantly with a Set' },
    ],
  },

  // =========================================================================
  // UNIT 3: COMPLETE OOP MASTERY
  // =========================================================================
  {
    id: 'oop-classes-objects',
    unitId: 'complete-oop',
    number: '13',
    title: 'OOP 1: Classes, Objects & Constructors',
    shortTitle: 'Classes & Objects',
    metaphor: 'Blueprint Factory & Stamped Robots',
    tagline: 'Separate a Class (blueprint) from Objects (independent instances), and watch Constructors initialize fresh state.',
    overview:
      'As software grows beyond small scripts, scattering unrelated variables turns chaotic. Object-Oriented Programming bundles related Data (Attributes) and Actions (Methods) into one cohesive unit. A Class is the reusable Blueprint; a Constructor fills in starting traits each time you stamp a brand-new independent Object.',
    iconName: 'Blocks',
    mentalModels: [
      {
        title: 'Class = Blueprint · Object = Real Thing',
        badge: 'Core Distinction',
        description: 'A blueprint takes almost no space and cannot walk on its own. Each Object stamped from it occupies its own memory with its own live state.',
      },
      {
        title: 'Constructor = Birth Setup',
        badge: 'Initialization',
        description: 'Whenever a new Object is created, the Constructor runs automatically once to guarantee valid starting values (Name, Color, 100% Battery).',
      },
      {
        title: '"This / Self" = My Own Locker',
        badge: 'Identity',
        description: 'When Robot Nova runs Walk(), "Self" points specifically to Nova’s battery — leaving Robot Bolt’s battery completely untouched.',
      },
    ],
    quiz: {
      question: 'You stamp two Robot objects (Nova and Bolt) from the same Robot Class. When Nova walks and loses 20% battery, what happens to Bolt’s battery?',
      options: [
        'Bolt also loses 20% because both share the same Blueprint',
        'Bolt’s battery stays unchanged because every Object owns its own private instance state',
        'The Robot Blueprint itself loses 20% battery',
      ],
      correctIndex: 1,
      explanation: 'Objects share the blueprint’s behavior definitions, yet each stamped Object stores its own independent attribute values.',
    },
    dsaBridges: [
      { label: 'Min Stack', dsaId: 'min-stack', reason: 'Design a stateful class wrapping two internal stacks' },
      { label: 'LRU Cache', dsaId: 'lru-cache', reason: 'Manage capacity & state cleanly inside one object' },
    ],
  },
  {
    id: 'oop-encapsulation',
    unitId: 'complete-oop',
    number: '14',
    title: 'OOP 2: Encapsulation & Access Control',
    shortTitle: 'Encapsulation',
    metaphor: 'Protected Bank Vault & Guarded Teller Window',
    tagline: 'Lock sensitive state behind Private doors and allow safe updates only through validated Public methods.',
    overview:
      'If any part of a large program can reach directly into a Bank Account and set Balance = −$999, bugs become impossible to track down. Encapsulation wraps internal state inside a protective shell: Private fields stay sealed inside, while Public methods (Getters & Setters) enforce every business rule at the door.',
    iconName: 'Lock',
    mentalModels: [
      {
        title: 'Private = Locked Inside',
        badge: 'Data Hiding',
        description: 'Sensitive internals (like Account Balance or PIN) are marked Private so outside callers cannot overwrite them carelessly.',
      },
      {
        title: 'Public Gatekeepers (Validation)',
        badge: 'Invariants',
        description: 'Public Deposit() and Withdraw() doors check rules ("amount > 0", "balance sufficient") before touching the locked vault.',
      },
      {
        title: 'Safe Refactoring Freedom',
        badge: 'Maintainability',
        description: 'Because callers only talk to Public doors, you can later redesign internal storage (e.g., store cents instead of dollars) without breaking anyone!',
      },
    ],
    quiz: {
      question: 'Why do well-designed objects hide their core fields as Private and expose Public methods instead?',
      options: [
        'So the object can enforce safety rules and prevent invalid states from outside tampering',
        'Because Private variables run 10× faster on the CPU',
        'So no other part of the program can ever interact with the object at all',
      ],
      correctIndex: 0,
      explanation: 'Encapsulation protects data integrity by routing every state change through validated public doors.',
    },
    dsaBridges: [
      { label: 'Implement Trie', dsaId: 'implement-trie', reason: 'Hide internal child maps behind Insert/Search doors' },
      { label: 'Min Stack', dsaId: 'min-stack', reason: 'Keep auxiliary min-tracking safely encapsulated' },
    ],
  },
  {
    id: 'oop-inheritance',
    unitId: 'complete-oop',
    number: '15',
    title: 'OOP 3: Inheritance & Composition',
    shortTitle: 'Inheritance',
    metaphor: 'Family Trait Tree & Snap-Together Modules',
    tagline: 'Share common traits from Parent to Child, customize via Overriding, and know IS-A vs. HAS-A Composition.',
    overview:
      'Instead of copy-pasting Speed, Brake, and Steering across Car, Bus, and Bike blueprints, Inheritance lets specialized Child blueprints automatically inherit shared traits from a Parent blueprint — and override specific actions when needed. You will also learn when Composition ("has an Engine") beats deep inheritance chains.',
    iconName: 'GitFork',
    mentalModels: [
      {
        title: 'Parent → Child Reuse (IS-A)',
        badge: 'Hierarchy',
        description: 'An Electric Car IS-A Vehicle: it automatically receives Speed and Stop() from Vehicle, then adds Battery Pack and Autopilot.',
      },
      {
        title: 'Method Overriding',
        badge: 'Customization',
        description: 'A Child can replace one inherited action with its own version — e.g., Electric Car overrides Refuel() to "Plug Into Fast Charger" instead of gas!',
      },
      {
        title: 'Composition (HAS-A) Flexibility',
        badge: 'Pro Design Rule',
        description: 'Rather than rigid 6-level inheritance trees, snap reusable parts together: a Robot HAS-A Battery and HAS-A Camera you can swap freely!',
      },
    ],
    quiz: {
      question: 'A Parent "Vehicle" blueprint defines Refuel() as "Pour Gasoline". Its Child "Electric Car" replaces Refuel() with "Plug Into Charger". What is this called?',
      options: ['Memory Aliasing', 'Method Overriding', 'Stack Overflow'],
      correctIndex: 1,
      explanation: 'Method Overriding lets a Child blueprint provide its own specialized version of an inherited Parent behavior.',
    },
    dsaBridges: [
      { label: 'Implement Trie', dsaId: 'implement-trie', reason: 'Build structured node hierarchies cleanly' },
      { label: 'Copy Graph', dsaId: 'copy-graph', reason: 'Clone structured objects preserving relationships' },
    ],
  },
  {
    id: 'oop-polymorphism',
    unitId: 'complete-oop',
    number: '16',
    title: 'OOP 4: Polymorphism (Many Forms)',
    shortTitle: 'Polymorphism',
    metaphor: 'One Universal Remote, Many Reactions',
    tagline: 'Send one shared command to different objects — watch Runtime Overriding and Input Overloading in action.',
    overview:
      'Polymorphism literally means "many forms." Imagine one universal remote with a single Play() button: pointed at a Speaker it plays audio, at a TV it plays video, and at a Game Console it launches a level. Your caller writes ONE clean command without giant IF/ELSE chains checking object types!',
    iconName: 'Sparkles',
    mentalModels: [
      {
        title: 'One Command, Unique Actions',
        badge: 'Runtime Dispatch',
        description: 'Loop through [Car, Boat, Drone] and tell each one Move(). Each object automatically executes its own specialized movement.',
      },
      {
        title: 'Eliminates Giant IF/ELSE Chains',
        badge: 'Open-Closed Power',
        description: 'Adding a new "Submarine" later requires ZERO edits to the master remote — it just implements Move() and plugs right in!',
      },
      {
        title: 'Overloading = Flexible Inputs',
        badge: 'Same Name, Different Shapes',
        description: 'One action like "Pay" can accept either (Card), (UPI ID), or (Gift Code + PIN), choosing the right path based on the inputs passed.',
      },
    ],
    quiz: {
      question: 'You have a list holding a Circle, a Square, and a Triangle. You press Draw() on every shape without checking which shape it is, and each draws itself properly. Which OOP pillar makes this work?',
      options: ['Polymorphism', 'Immutability', 'Modulo Arithmetic'],
      correctIndex: 0,
      explanation: 'Polymorphism lets every object respond to the exact same Draw() contract with its own tailored behavior.',
    },
    dsaBridges: [
      { label: 'Encode & Decode Strings', dsaId: 'encode-decode', reason: 'Define a clean uniform protocol interface' },
      { label: 'LRU Cache', dsaId: 'lru-cache', reason: 'Expose uniform Get/Put contracts over custom structures' },
    ],
  },
  {
    id: 'oop-abstraction',
    unitId: 'complete-oop',
    number: '17',
    title: 'OOP 5: Abstraction & Interfaces',
    shortTitle: 'Abstraction',
    metaphor: 'Car Dashboard & Swappable Wall Socket',
    tagline: 'Hide noisy internal complexity behind clean controls, and design swappable Interface contracts.',
    overview:
      'You do not need to manually fire fuel injectors or time spark plugs just to drive to work — a car abstracts hundreds of mechanical parts into a steering wheel and two pedals. In software, Abstraction & Interfaces define WHAT a component promises to do while completely hiding HOW it works inside — letting you swap engines effortlessly!',
    iconName: 'Eye',
    mentalModels: [
      {
        title: 'Expose "What", Hide "How"',
        badge: 'Simplicity',
        description: 'A great abstraction shows only the essential buttons a user needs and keeps tangled internal gears safely out of sight.',
      },
      {
        title: 'Interfaces = Universal Sockets',
        badge: 'Plug-and-Play',
        description: 'An Interface is a pure contract (like a wall outlet): any provider (Card, Wallet, Crypto) matching that plug snaps cleanly into Checkout!',
      },
      {
        title: 'Encapsulation vs. Abstraction',
        badge: 'Key Difference',
        description: 'Abstraction is the DESIGN choice of what simple buttons to show; Encapsulation is the LOCK that protects the internal data behind them.',
      },
    ],
    quiz: {
      question: 'A Checkout screen talks only to a "Payment Gateway" contract with one button: Charge(amount). Today it plugs in Card; tomorrow you swap in Digital Wallet with zero changes to Checkout. What enabled this?',
      options: ['Abstraction via an Interface Contract', 'Nested For Loops', 'Bubble Sorting'],
      correctIndex: 0,
      explanation: 'Coding against an abstract Interface decouples Checkout from internal payment details, making providers cleanly swappable.',
    },
    dsaBridges: [
      { label: 'Heap / Priority Queue Overview', dsaId: 'heap-intro', reason: 'Expose simple Push/Pop-Min over a hidden tree array' },
      { label: 'LRU Cache', dsaId: 'lru-cache', reason: 'Hide Hash Map + Doubly Linked List behind 2 buttons' },
    ],
  },

  // =========================================================================
  // UNIT 4: ALGORITHMS, NETWORKS & RUNTIME
  // =========================================================================
  {
    id: 'sorting',
    unitId: 'algorithms-runtime',
    number: '18',
    title: 'Sorting Concepts Visually',
    shortTitle: 'Sorting',
    metaphor: 'Organizing Height Bars & Playing Cards',
    tagline: 'Compare Bubble, Selection, Insertion, and Merge Sort visually — watching swaps, scans, and divide-and-conquer.',
    overview:
      'Sorting turns chaotic data into ordered data so searching, matching duplicates, and merging intervals become effortless. Watch four classic visual strategies arrange the exact same bars and feel the difference between pairwise swapping (N² work) and divide-and-conquer merging (N log N work).',
    iconName: 'BarChart2',
    mentalModels: [
      {
        title: 'Bubble & Selection (Swap Scans)',
        badge: 'Simple · O(N²)',
        description: 'Bubble floats the tallest unsorted bar to the right via neighbor swaps; Selection spots the shortest bar and places it in front.',
      },
      {
        title: 'Insertion (Card Hand)',
        badge: 'Adaptive · O(N²)',
        description: 'Pick the next unsorted bar and slide it left past taller bars until it clicks into its sorted spot — blazing fast on nearly-sorted data!',
      },
      {
        title: 'Merge Sort (Split & Zip)',
        badge: 'Scalable · O(N log N)',
        description: 'Split the bars in half until pieces have size 1, then smoothly zip sorted halves together by always picking the smaller front bar.',
      },
    ],
    quiz: {
      question: 'Which sorting strategy feels most like organizing playing cards in your hand — taking each new card and sliding it left into place?',
      options: ['Selection Sort', 'Insertion Sort', 'Bubble Sort'],
      correctIndex: 1,
      explanation: 'Insertion Sort grows a sorted left prefix one item at a time by sliding each new card left past larger ones.',
    },
    dsaBridges: [
      { label: 'Sort Colors', dsaId: 'sort-colors', reason: 'Partition values in one pass' },
      { label: 'Merge Intervals', dsaId: 'merge-intervals', reason: 'Sort by start time first to collapse overlaps' },
    ],
  },
  {
    id: 'recursion',
    unitId: 'algorithms-runtime',
    number: '19',
    title: 'Recursion & Self-Similarity',
    shortTitle: 'Recursion',
    metaphor: 'Russian Matryoshka Dolls',
    tagline: 'Solve a big problem by unwrapping smaller identical copies down to a Base Case, then combining back out.',
    overview:
      'Recursion feels mysterious in syntax, yet completely natural visually: imagine nested Russian dolls. Every doll contains one smaller identical doll inside until you reach the tiniest solid doll (the Base Case). You unwrap inward to the core, then fold results back outward layer by layer.',
    iconName: 'Copy',
    mentalModels: [
      {
        title: 'Base Case = The Solid Core',
        badge: 'Stopping Rule',
        description: 'Every recursive chain needs a tiny problem small enough to answer directly without opening another layer — otherwise it loops forever!',
      },
      {
        title: 'Shrinking Problem Size',
        badge: 'Progress',
        description: 'Each deeper layer must move strictly closer to the Base Case (like N → N − 1 or splitting a tree into left/right subtrees).',
      },
      {
        title: 'Two Phases: Dive & Unwind',
        badge: 'Stack Flow',
        description: 'First you dive inward stacking unfinished work; once the Base Case answers, layers unwind outward combining results.',
      },
    ],
    quiz: {
      question: 'What happens if a recursive visual process forgets its Base Case (the smallest solid doll)?',
      options: [
        'It immediately returns 0 cleanly',
        'It keeps opening new layers endlessly until the Call Stack overflows',
        'It automatically converts itself into a loop',
      ],
      correctIndex: 1,
      explanation: 'Without a Base Case to stop the descent, every call spawns another frame until stack memory runs out (Stack Overflow).',
    },
    dsaBridges: [
      { label: 'Maximum Depth of Binary Tree', dsaId: 'maximum-depth', reason: 'Combine answers unwinding from child subtrees' },
      { label: 'Subsets (Backtracking)', dsaId: 'subsets', reason: 'Explore choose / un-choose decision trees' },
    ],
  },
  {
    id: 'trees-graphs',
    unitId: 'algorithms-runtime',
    number: '20',
    title: 'Trees, Graphs & Traversal Waves',
    shortTitle: 'Trees & Graphs',
    metaphor: 'Family Hierarchy vs. City Road Map',
    tagline: 'See how Trees branch hierarchically, how Graphs allow cycles, and compare BFS Ripples (Queue) vs DFS Dives (Stack).',
    overview:
      'Linear structures only move left or right — yet real data branches! A Tree models clean top-down hierarchies (folders, menus, org charts) with no loops, while a Graph models any web of connections (roads, social networks). Watch the two universal ways to explore them: Breadth-First Ripples (using a Queue) vs Depth-First Dives (using a Stack).',
    iconName: 'Network',
    mentalModels: [
      {
        title: 'Tree = Cycle-Free Hierarchy',
        badge: 'Root → Leaves',
        description: 'Starts from one Root node, branches downward to Children, and ends at Leaves — every node has exactly one parent and zero cycles.',
      },
      {
        title: 'Graph = Any Network + Visited Set',
        badge: 'Cycles Possible',
        description: 'Graphs allow roads looping back in circles — so explorers always keep a "Visited Set" checklist to avoid walking in circles forever.',
      },
      {
        title: 'BFS (Ripple) vs. DFS (Maze Dive)',
        badge: 'Queue vs Stack',
        description: 'BFS visits layer-by-layer like ripples on water (finding shortest hops!). DFS dives all the way down one branch before backtracking.',
      },
    ],
    quiz: {
      question: 'Which data structure powers a Breadth-First Search (BFS) ripple so all neighbors 1 hop away finish BEFORE visiting nodes 2 hops away?',
      options: ['A Queue (FIFO — oldest discovered frontier first)', 'A single Boolean switch', 'An unsorted random bag'],
      correctIndex: 0,
      explanation: 'Because a Queue serves items in strict First-In, First-Out order, every node at distance 1 is explored before distance 2 begins.',
    },
    dsaBridges: [
      { label: 'Invert Binary Tree', dsaId: 'invert-tree', reason: 'Transform every node in a binary tree hierarchy' },
      { label: 'Validate Binary Search Tree', dsaId: 'validate-bst', reason: 'Check strict left < root < right bounds' },
      { label: 'Graphs Overview', dsaId: 'graphs-overview', reason: 'Explore adjacency lists and graph traversals' },
    ],
  },
  {
    id: 'memory-io-async',
    unitId: 'algorithms-runtime',
    number: '21',
    title: 'Runtime: Stack vs. Heap, Files & Async',
    shortTitle: 'Memory & Async',
    metaphor: 'Workbench vs. Warehouse, Filing Cabinet & Smart Kitchen',
    tagline: 'Understand Stack vs. Heap garbage collection, RAM vs. Disk files, and Synchronous vs. Asynchronous flow.',
    overview:
      'Mastering any programming language means knowing what happens beneath the surface when your program runs. Visualize how short-lived locals live on the Stack while big objects live on the Heap, why saving to a Disk File survives power-off unlike RAM, and how Async execution avoids freezing while waiting on slow tasks.',
    iconName: 'Cpu',
    mentalModels: [
      {
        title: 'Stack (Fast Desk) vs. Heap (Big Storage)',
        badge: 'Memory Lifecycle',
        description: 'Local call frames pop off the Stack automatically when a function ends. Large Objects live on the Heap until no label points to them (Garbage Collection).',
      },
      {
        title: 'RAM Forgets · Disk Files Persist',
        badge: 'File I/O',
        description: 'Variables in RAM vanish instantly if power shuts off. Files follow a 3-step contract: Open File → Read/Write Stream → Close File safely.',
      },
      {
        title: 'Sync Waits · Async Multitasks',
        badge: 'Concurrency',
        description: 'Synchronous work freezes the line while waiting for a slow oven or server. Asynchronous work sets a timer callback and serves other tasks meanwhile!',
      },
    ],
    quiz: {
      question: 'In a restaurant kitchen analogy, what makes an Asynchronous chef handle 4 orders much faster than a Synchronous chef?',
      options: [
        'The Async chef cooks food at double temperature',
        'While Order #1 bakes in the oven, the Async chef starts Orders #2 and #3 instead of standing frozen waiting for the timer',
        'The Async chef skips cooking half the orders',
      ],
      correctIndex: 1,
      explanation: 'Non-blocking Async execution overlaps waiting time (like network or disk I/O) with productive work on other tasks.',
    },
    dsaBridges: [
      { label: 'LRU Cache', dsaId: 'lru-cache', reason: 'Manage bounded memory eviction policies cleanly' },
      { label: 'Copy Graph', dsaId: 'copy-graph', reason: 'Understand deep heap object allocation vs references' },
    ],
  },
  {
    id: 'complexity-bridge',
    unitId: 'algorithms-runtime',
    number: '22',
    title: 'Growth Thinking & Big-O (Bridge to DSA)',
    shortTitle: 'Big-O & Scaling',
    tagline: 'See why counting steps as input N grows separates instant algorithms from slow ones — your launchpad into DSA.',
    metaphor: 'Step-Count Growth Race',
    overview:
      'Two solutions can both give the right answer on 5 items — yet on 10,000 items one finishes in 14 steps while the other needs 100,000,000! Big-O isn’t scary math: it is simply watching the shape of how step counts grow as your input size N gets bigger.',
    iconName: 'TrendingUp',
    mentalModels: [
      {
        title: 'Halving Beats Scanning',
        badge: 'O(log N) vs O(N)',
        description: 'Cutting a sorted space in half each step finds a secret among 1,000,000 items in only ~20 steps instead of 1,000,000!',
      },
      {
        title: 'Watch Out for Nested Loops',
        badge: 'O(N²) Cliff',
        description: 'Comparing every item against every other item multiplies steps to N × N — doubling input quadruples work.',
      },
      {
        title: 'Time vs. Space Trade-off',
        badge: 'DSA Superpower',
        description: 'Almost every DSA pattern trades a little extra memory (like a Hash Map or Prefix Sum) to collapse slow nested loops into one fast pass.',
      },
    ],
    quiz: {
      question: 'You are searching for a name in a sorted directory of 64 entries by always checking the middle and throwing away half. At most how many checks do you need?',
      options: ['32 checks', '6 checks (64 → 32 → 16 → 8 → 4 → 2 → 1)', '64 checks'],
      correctIndex: 1,
      explanation: 'Halving 64 just 6 times reaches 1 (2⁶ = 64). That halving superpower is logarithmic growth: O(log N)!',
    },
    dsaBridges: [
      { label: 'Two Sum II (Sorted)', dsaId: 'two-sum-ii', reason: 'Drop O(N²) pairs down to one O(N) sweep' },
      { label: 'Binary Search', dsaId: 'binary-search', reason: 'Experience O(log N) halving step by step' },
    ],
  },
];
