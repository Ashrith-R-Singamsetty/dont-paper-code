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

export interface FoundationChapter {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  metaphor: string;
  tagline: string;
  overview: string;
  iconName:
    | 'Box'
    | 'GitBranch'
    | 'Repeat'
    | 'Cog'
    | 'LayoutGrid'
    | 'KeyRound'
    | 'BarChart2'
    | 'Layers'
    | 'Blocks'
    | 'TrendingUp';
  mentalModels: FoundationMentalModel[];
  quiz: FoundationQuizItem;
  dsaBridges: FoundationDsaLink[];
}

export const FOUNDATION_CHAPTERS: FoundationChapter[] = [
  {
    id: 'variables-memory',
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
    id: 'conditionals',
    number: '02',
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
    number: '03',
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
    number: '04',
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
    id: 'arrays-strings',
    number: '05',
    title: 'Arrays, Strings & Contiguous Slots',
    shortTitle: 'Arrays & Strings',
    metaphor: 'Numbered Parking Row',
    tagline: 'Why jumping to index i is instant, why middle inserts cause domino shifts, and why strings are locked tiles.',
    overview:
      'An array stores items side-by-side in consecutive numbered parking spots starting at index 0. Because spots sit right next to each other, jumping directly to spot #4 takes 1 instant calculation — but squeezing a new item into spot #1 forces every item behind it to shuffle right!',
    iconName: 'LayoutGrid',
    mentalModels: [
      {
        title: 'Instant Direct Jump',
        badge: 'O(1) Lookup',
        description: 'Because every slot has the same width and sits back-to-back, jumping to index i costs 1 step whether the array holds 5 or 5 million items.',
      },
      {
        title: 'Middle Insert = Domino Shift',
        badge: 'O(N) Shift',
        description: 'Inserting or deleting near the front pushes every trailing neighbor one slot over; adding at the very end usually takes 1 step.',
      },
      {
        title: 'Locked Character Tiles',
        badge: 'String Immutability',
        description: 'In most languages, text strings are read-only rows of character tiles — modifying a character creates a brand-new string copy.',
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
      { label: 'Move Zeroes', dsaId: 'move-zeroes', reason: 'Compact elements in-place without extra shifts' },
      { label: 'Rotate Array', dsaId: 'rotate-array', reason: 'Reposition contiguous array blocks cleanly' },
    ],
  },
  {
    id: 'maps-sets',
    number: '06',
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
  {
    id: 'sorting',
    number: '07',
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
    number: '08',
    title: 'Recursion & Self-Similarity',
    shortTitle: 'Recursion',
    metaphor: 'Russian Matryoshka Dolls',
    tagline: 'Solve a big problem by unwrapping smaller identical copies down to a Base Case, then combining back out.',
    overview:
      'Recursion feels mysterious in syntax, yet completely natural visually: imagine nested Russian dolls. Every doll contains one smaller identical doll inside until you reach the tiniest solid doll (the Base Case). You unwrap inward to the core, then fold results back outward layer by layer.',
    iconName: 'Layers',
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
    id: 'oops',
    number: '09',
    title: 'Object-Oriented Thinking (OOP)',
    shortTitle: 'OOP Concepts',
    metaphor: 'Blueprints, Stamped Robots & 4 Pillars',
    tagline: 'Understand Classes vs. Objects and visually explore Encapsulation, Inheritance, Polymorphism, and Abstraction.',
    overview:
      'As programs grow, loose variables turn messy. Object-Oriented thinking bundles data (State) and actions (Behavior) together. A Class is the reusable Blueprint; Objects are independent real instances stamped from it. Explore the blueprint factory and all four OOP pillars interactively.',
    iconName: 'Blocks',
    mentalModels: [
      {
        title: 'Class = Blueprint · Object = House',
        badge: 'Core Idea',
        description: 'One blueprint can stamp out dozens of independent objects. Painting House #1 blue never changes the paint on House #2.',
      },
      {
        title: 'Encapsulation & Abstraction',
        badge: 'Protection',
        description: 'Encapsulation protects internal state behind safe controls; Abstraction hides noisy internal gears behind a clean steering wheel.',
      },
      {
        title: 'Inheritance & Polymorphism',
        badge: 'Reuse',
        description: 'Inheritance shares common traits from parent to child blueprints; Polymorphism lets one shared command ("Move") behave uniquely per object.',
      },
    ],
    quiz: {
      question: 'A "Drone", a "Boat", and a "Car" all respond to the exact same "Move()" button, yet one flies, one sails, and one drives. Which OOP pillar is this?',
      options: ['Encapsulation', 'Polymorphism', 'Memory Aliasing'],
      correctIndex: 1,
      explanation: 'Polymorphism ("many forms") lets different objects respond to the same shared interface command in their own specialized way.',
    },
    dsaBridges: [
      { label: 'Min Stack', dsaId: 'min-stack', reason: 'Design a clean stateful data structure with hidden internals' },
      { label: 'LRU Cache', dsaId: 'lru-cache', reason: 'Compose Hash Map + Doubly Linked List inside one object' },
    ],
  },
  {
    id: 'complexity-bridge',
    number: '10',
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
