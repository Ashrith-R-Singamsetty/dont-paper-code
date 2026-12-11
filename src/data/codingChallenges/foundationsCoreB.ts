import { CodingChallengeSpec } from '../../services/codeExecution/types';

export const FOUNDATIONS_CORE_B: CodingChallengeSpec[] = [
  {
    problemId: 'fnd-queue-simulate',
    track: 'foundations',
    foundationChapterId: 'queues',
    title: 'Queue Practice: FIFO Ticket Counter',
    difficulty: 'Easy',
    patternId: 'ds-basics',
    patternTitle: 'Data Structures Foundations',
    statement:
      'Simulate a First-In-First-Out (FIFO) Queue given an array of commands: "ENQ:<name>" adds <name> to the rear of the queue; "DEQ" removes and records the person at the front (ignore "DEQ" if the queue is empty). Return the array of served names in exact FIFO order.',
    signature: {
      functionName: 'simulateQueue',
      params: [{ name: 'commands', type: 'string[]' }],
      returnType: 'string[]',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    vector<string> simulateQueue(vector<string>& commands) {\n        queue<string> q;\n        vector<string> served;\n        return served;\n    }\n};`,
      java: `class Solution {\n    public String[] simulateQueue(String[] commands) {\n        Queue<String> q = new LinkedList<>();\n        List<String> served = new ArrayList<>();\n        return served.toArray(new String[0]);\n    }\n}`,
      python: `class Solution:\n    def simulateQueue(self, commands: List[str]) -> List[str]:\n        q = collections.deque()\n        served = []\n        return served`,
    },
    examples: [
      { inputText: 'commands = ["ENQ:Alice", "ENQ:Bob", "DEQ", "ENQ:Cara", "DEQ"]', outputText: '["Alice", "Bob"]' },
      { inputText: 'commands = ["DEQ", "ENQ:A", "DEQ", "DEQ"]', outputText: '["A"]' },
    ],
    constraints: ['1 <= commands.length <= 1000'],
    sampleCases: [
      { args: [['ENQ:Alice', 'ENQ:Bob', 'DEQ', 'ENQ:Cara', 'DEQ']], expected: ['Alice', 'Bob'] },
      { args: [['DEQ', 'ENQ:A', 'DEQ', 'DEQ']], expected: ['A'] },
      { args: [['ENQ:X', 'ENQ:Y']], expected: [] },
    ],
    hiddenCases: [
      { args: [['ENQ:1', 'ENQ:2', 'ENQ:3', 'DEQ', 'DEQ', 'DEQ']], expected: ['1', '2', '3'] },
    ],
  },
  {
    problemId: 'fnd-most-frequent',
    track: 'foundations',
    foundationChapterId: 'maps-sets',
    title: 'Hashing Practice: Most Frequent Element',
    difficulty: 'Easy',
    patternId: 'ds-basics',
    patternTitle: 'Data Structures Foundations',
    statement:
      'Given a non-empty array of integers nums, count frequencies using a Hash Map and return the element that appears most often. If multiple elements tie for the highest frequency, return the smallest element.',
    signature: {
      functionName: 'mostFrequent',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    int mostFrequent(vector<int>& nums) {\n        unordered_map<int, int> freq;\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int mostFrequent(int[] nums) {\n        Map<Integer, Integer> freq = new HashMap<>();\n        return 0;\n    }\n}`,
      python: `class Solution:\n    def mostFrequent(self, nums: List[int]) -> int:\n        freq = {}\n        return 0`,
    },
    examples: [
      { inputText: 'nums = [1, 3, 2, 1, 4, 1]', outputText: '1' },
      { inputText: 'nums = [4, 4, 2, 2]', outputText: '2', explanation: 'Tie at count 2 — smaller value 2 wins.' },
    ],
    constraints: ['1 <= nums.length <= 10^5'],
    sampleCases: [
      { args: [[1, 3, 2, 1, 4, 1]], expected: 1 },
      { args: [[4, 4, 2, 2]], expected: 2 },
      { args: [[9]], expected: 9 },
    ],
    hiddenCases: [
      { args: [[5, 5, 5, 2, 2]], expected: 5 },
      { args: [[7, 3, 7, 3, 1]], expected: 3 },
    ],
  },
  // =========================================================================
  // COMPLETE OOP MASTERY IN CODE (ALL 5 PILLARS / CONCEPTS!)
  // =========================================================================
  {
    problemId: 'fnd-oop-class',
    track: 'foundations',
    foundationChapterId: 'oop-classes-objects',
    title: 'OOP 1: Classes, Objects & Constructors (Rectangle)',
    difficulty: 'Easy',
    patternId: 'complete-oop',
    patternTitle: 'Complete OOP Mastery (All 4 Pillars)',
    statement:
      'Define a Rectangle class with a constructor accepting (width, height) and two methods: area() returning width * height, and perimeter() returning 2 * (width + height). Inside Solution.measureRectangle(w, h), instantiate a Rectangle object and return [rect.area(), rect.perimeter()].',
    signature: {
      functionName: 'measureRectangle',
      params: [
        { name: 'w', type: 'int' },
        { name: 'h', type: 'int' },
      ],
      returnType: 'int[]',
    },
    starters: {
      cpp: `class Rectangle {\n    int width, height;\npublic:\n    Rectangle(int w, int h) : width(w), height(h) {}\n    int area() { return 0; }\n    int perimeter() { return 0; }\n};\n\nclass Solution {\npublic:\n    vector<int> measureRectangle(int w, int h) {\n        Rectangle rect(w, h);\n        return {rect.area(), rect.perimeter()};\n    }\n};`,
      java: `class Rectangle {\n    private int width, height;\n    public Rectangle(int w, int h) { this.width = w; this.height = h; }\n    public int area() { return 0; }\n    public int perimeter() { return 0; }\n}\n\nclass Solution {\n    public int[] measureRectangle(int w, int h) {\n        Rectangle rect = new Rectangle(w, h);\n        return new int[]{rect.area(), rect.perimeter()};\n    }\n}`,
      python: `class Rectangle:\n    def __init__(self, w: int, h: int):\n        self.width = w\n        self.height = h\n\n    def area(self) -> int:\n        return 0\n\n    def perimeter(self) -> int:\n        return 0\n\nclass Solution:\n    def measureRectangle(self, w: int, h: int) -> List[int]:\n        rect = Rectangle(w, h)\n        return [rect.area(), rect.perimeter()]`,
    },
    examples: [
      { inputText: 'w = 5, h = 3', outputText: '[15, 16]', explanation: 'Area = 15, Perimeter = 2*(5+3) = 16.' },
      { inputText: 'w = 4, h = 4', outputText: '[16, 16]' },
    ],
    constraints: ['1 <= w, h <= 10^4'],
    sampleCases: [
      { args: [5, 3], expected: [15, 16] },
      { args: [4, 4], expected: [16, 16] },
      { args: [10, 1], expected: [10, 22] },
    ],
    hiddenCases: [
      { args: [12, 8], expected: [96, 40] },
      { args: [1, 1], expected: [1, 4] },
    ],
  },
  {
    problemId: 'fnd-oop-encapsulation',
    track: 'foundations',
    foundationChapterId: 'oop-encapsulation',
    title: 'OOP 2: Encapsulation (Guarded BankAccount)',
    difficulty: 'Easy',
    patternId: 'complete-oop',
    patternTitle: 'Complete OOP Mastery (All 4 Pillars)',
    statement:
      'Build an encapsulated BankAccount class holding a private balance starting at initialBalance. Implement guarded deposit(amt) (accept only if amt > 0) and withdraw(amt) (accept only if amt > 0 and amt <= balance). Process commands ("DEP:<n>", "WDR:<n>") and return getBalance().',
    signature: {
      functionName: 'runBankAccount',
      params: [
        { name: 'initialBalance', type: 'int' },
        { name: 'ops', type: 'string[]' },
      ],
      returnType: 'int',
    },
    starters: {
      cpp: `class BankAccount {\nprivate:\n    int balance;\npublic:\n    BankAccount(int init) : balance(max(0, init)) {}\n    void deposit(int amt) {\n        // Guard: only allow amt > 0\n    }\n    void withdraw(int amt) {\n        // Guard: only allow 0 < amt <= balance\n    }\n    int getBalance() const { return balance; }\n};\n\nclass Solution {\npublic:\n    int runBankAccount(int initialBalance, vector<string>& ops) {\n        BankAccount acc(initialBalance);\n        for (const string& op : ops) {\n            int val = stoi(op.substr(4));\n            if (op.rfind("DEP:", 0) == 0) acc.deposit(val);\n            else if (op.rfind("WDR:", 0) == 0) acc.withdraw(val);\n        }\n        return acc.getBalance();\n    }\n};`,
      java: `class BankAccount {\n    private int balance;\n    public BankAccount(int init) { this.balance = Math.max(0, init); }\n    public void deposit(int amt) {\n        // Guard: only allow amt > 0\n    }\n    public void withdraw(int amt) {\n        // Guard: only allow 0 < amt <= balance\n    }\n    public int getBalance() { return balance; }\n}\n\nclass Solution {\n    public int runBankAccount(int initialBalance, String[] ops) {\n        BankAccount acc = new BankAccount(initialBalance);\n        for (String op : ops) {\n            int val = Integer.parseInt(op.substring(4));\n            if (op.startsWith("DEP:")) acc.deposit(val);\n            else if (op.startsWith("WDR:")) acc.withdraw(val);\n        }\n        return acc.getBalance();\n    }\n}`,
      python: `class BankAccount:\n    def __init__(self, init: int):\n        self.__balance = max(0, init)\n\n    def deposit(self, amt: int) -> None:\n        # Guard: only allow amt > 0\n        pass\n\n    def withdraw(self, amt: int) -> None:\n        # Guard: only allow 0 < amt <= self.__balance\n        pass\n\n    def get_balance(self) -> int:\n        return self.__balance\n\nclass Solution:\n    def runBankAccount(self, initialBalance: int, ops: List[str]) -> int:\n        acc = BankAccount(initialBalance)\n        for op in ops:\n            val = int(op[4:])\n            if op.startswith("DEP:"):\n                acc.deposit(val)\n            elif op.startswith("WDR:"):\n                acc.withdraw(val)\n        return acc.get_balance()`,
    },
    examples: [
      { inputText: 'initialBalance = 100, ops = ["DEP:50", "WDR:30", "WDR:500", "DEP:-20"]', outputText: '120', explanation: 'WDR:500 (overdraft) and DEP:-20 (negative) are safely blocked!' },
    ],
    constraints: ['0 <= initialBalance <= 10^5', 'Invalid deposits/withdrawals must leave balance unchanged.'],
    sampleCases: [
      { args: [100, ['DEP:50', 'WDR:30', 'WDR:500', 'DEP:-20']], expected: 120 },
      { args: [0, ['WDR:10', 'DEP:25', 'WDR:25']], expected: 0 },
      { args: [200, ['DEP:100', 'WDR:50']], expected: 250 },
    ],
    hiddenCases: [
      { args: [50, ['WDR:-10', 'DEP:0', 'WDR:50']], expected: 0 },
      { args: [500, ['WDR:501', 'DEP:1', 'WDR:501']], expected: 0 },
    ],
  },
  {
    problemId: 'fnd-oop-inheritance',
    track: 'foundations',
    foundationChapterId: 'oop-inheritance',
    title: 'OOP 3: Inheritance & Overriding (Vehicle Hierarchy)',
    difficulty: 'Easy',
    patternId: 'complete-oop',
    patternTitle: 'Complete OOP Mastery (All 4 Pillars)',
    statement:
      'Create a base class Vehicle with wheels() -> 4 and fuel() -> "Petrol". Derive subclasses ElectricCar (overrides fuel() -> "Electric", inherits wheels() -> 4) and Bike (overrides wheels() -> 2 and fuel() -> "Manual"). For each type name in names ("Car", "ElectricCar", "Bike"), return "<name>:<wheels>:<fuel>".',
    signature: {
      functionName: 'describeVehicles',
      params: [{ name: 'names', type: 'string[]' }],
      returnType: 'string[]',
    },
    starters: {
      cpp: `class Vehicle {\npublic:\n    virtual int wheels() const { return 4; }\n    virtual string fuel() const { return "Petrol"; }\n    virtual ~Vehicle() = default;\n};\n\nclass ElectricCar : public Vehicle {\n    // Override fuel() to return "Electric"\n};\n\nclass Bike : public Vehicle {\n    // Override wheels() -> 2 and fuel() -> "Manual"\n};\n\nclass Solution {\npublic:\n    vector<string> describeVehicles(vector<string>& names) {\n        vector<string> out;\n        for (const string& nm : names) {\n            // Instantiate Vehicle / ElectricCar / Bike and format nm + ":" + wheels + ":" + fuel\n        }\n        return out;\n    }\n};`,
      java: `class Vehicle {\n    public int wheels() { return 4; }\n    public String fuel() { return "Petrol"; }\n}\n\nclass ElectricCar extends Vehicle {\n    // Override fuel() to return "Electric"\n}\n\nclass Bike extends Vehicle {\n    // Override wheels() -> 2 and fuel() -> "Manual"\n}\n\nclass Solution {\n    public String[] describeVehicles(String[] names) {\n        String[] out = new String[names.length];\n        // Instantiate Vehicle / ElectricCar / Bike and format name + ":" + wheels + ":" + fuel\n        return out;\n    }\n}`,
      python: `class Vehicle:\n    def wheels(self) -> int:\n        return 4\n    def fuel(self) -> str:\n        return "Petrol"\n\nclass ElectricCar(Vehicle):\n    # Override fuel() to return "Electric"\n    pass\n\nclass Bike(Vehicle):\n    # Override wheels() -> 2 and fuel() -> "Manual"\n    pass\n\nclass Solution:\n    def describeVehicles(self, names: List[str]) -> List[str]:\n        out = []\n        # Instantiate Vehicle / ElectricCar / Bike and append f"{nm}:{v.wheels()}:{v.fuel()}"\n        return out`,
    },
    examples: [
      { inputText: 'names = ["Car", "ElectricCar", "Bike"]', outputText: '["Car:4:Petrol", "ElectricCar:4:Electric", "Bike:2:Manual"]' },
    ],
    constraints: ['Each name is one of "Car", "ElectricCar", or "Bike".'],
    sampleCases: [
      { args: [['Car', 'ElectricCar', 'Bike']], expected: ['Car:4:Petrol', 'ElectricCar:4:Electric', 'Bike:2:Manual'] },
      { args: [['Bike', 'Bike']], expected: ['Bike:2:Manual', 'Bike:2:Manual'] },
      { args: [['ElectricCar']], expected: ['ElectricCar:4:Electric'] },
    ],
    hiddenCases: [
      { args: [['Car', 'Bike', 'Car']], expected: ['Car:4:Petrol', 'Bike:2:Manual', 'Car:4:Petrol'] },
    ],
  },
  {
    problemId: 'fnd-oop-polymorphism',
    track: 'foundations',
    foundationChapterId: 'oop-polymorphism',
    title: 'OOP 4: Polymorphism (Unified Shape Area Dispatch)',
    difficulty: 'Medium',
    patternId: 'complete-oop',
    patternTitle: 'Complete OOP Mastery (All 4 Pillars)',
    statement:
      'Define a base Shape interface/class with area() -> int and three subclasses: Square(s) -> s*s, Rect(w, h) -> w*h, and Tri(b, h) -> (b*h)/2. Given shape specs like "S:4", "R:3:5", "T:6:4", store them polymorphically as Shapes and sum every shape.area()!',
    signature: {
      functionName: 'totalShapeArea',
      params: [{ name: 'shapes', type: 'string[]' }],
      returnType: 'int',
    },
    starters: {
      cpp: `class Shape {\npublic:\n    virtual int area() const = 0;\n    virtual ~Shape() = default;\n};\n\n// Define Square(s), Rect(w, h), and Tri(b, h) inheriting from Shape\n\nclass Solution {\npublic:\n    int totalShapeArea(vector<string>& shapes) {\n        int total = 0;\n        // Parse "S:side", "R:w:h", "T:b:h" into polymorphic Shape objects and sum area()\n        return total;\n    }\n};`,
      java: `interface Shape {\n    int area();\n}\n\n// Define Square(s), Rect(w, h), and Tri(b, h) implementing Shape\n\nclass Solution {\n    public int totalShapeArea(String[] shapes) {\n        int total = 0;\n        // Parse "S:side", "R:w:h", "T:b:h" into List<Shape> and sum shape.area()\n        return total;\n    }\n}`,
      python: `class Shape(ABC):\n    @abstractmethod\n    def area(self) -> int:\n        pass\n\n# Define Square(s), Rect(w, h), and Tri(b, h) inheriting from Shape\n\nclass Solution:\n    def totalShapeArea(self, shapes: List[str]) -> int:\n        total = 0\n        # Parse "S:side", "R:w:h", "T:b:h" into polymorphic Shape instances and sum s.area()\n        return total`,
    },
    examples: [
      { inputText: 'shapes = ["S:4", "R:3:5", "T:6:4"]', outputText: '43', explanation: 'Square(16) + Rect(15) + Tri(12) = 43.' },
    ],
    constraints: ['All dimensions are positive integers; Triangle b*h is always even.'],
    sampleCases: [
      { args: [['S:4', 'R:3:5', 'T:6:4']], expected: 43 },
      { args: [['S:5']], expected: 25 },
      { args: [['R:2:10', 'T:4:6']], expected: 32 },
    ],
    hiddenCases: [
      { args: [['T:10:2', 'S:1', 'R:4:5']], expected: 31 },
      { args: [[]], expected: 0 },
    ],
  },
  {
    problemId: 'fnd-oop-abstraction',
    track: 'foundations',
    foundationChapterId: 'oop-abstraction',
    title: 'OOP 5: Abstraction & Interfaces (Swappable Discount Policy)',
    difficulty: 'Medium',
    patternId: 'complete-oop',
    patternTitle: 'Complete OOP Mastery (All 4 Pillars)',
    statement:
      'Design an abstract interface DiscountPolicy with apply(int price) -> int. Implement FlatDiscount(amount) returning max(0, price - amount) and PercentDiscount(pct) returning price - (price * pct) / 100. Given a policy string ("FLAT:<x>" or "PCT:<x>") and an array of prices, return the discounted prices using the DiscountPolicy abstraction.',
    signature: {
      functionName: 'applyCheckoutDiscount',
      params: [
        { name: 'policySpec', type: 'string' },
        { name: 'prices', type: 'int[]' },
      ],
      returnType: 'int[]',
    },
    starters: {
      cpp: `class DiscountPolicy {\npublic:\n    virtual int apply(int price) const = 0;\n    virtual ~DiscountPolicy() = default;\n};\n\n// Implement FlatDiscount and PercentDiscount\n\nclass Solution {\npublic:\n    vector<int> applyCheckoutDiscount(string policySpec, vector<int>& prices) {\n        vector<int> out;\n        // Select concrete policy behind DiscountPolicy* and apply to each price\n        return out;\n    }\n};`,
      java: `interface DiscountPolicy {\n    int apply(int price);\n}\n\n// Implement FlatDiscount and PercentDiscount\n\nclass Solution {\n    public int[] applyCheckoutDiscount(String policySpec, int[] prices) {\n        int[] out = new int[prices.length];\n        // Select concrete policy behind DiscountPolicy and apply to each price\n        return out;\n    }\n}`,
      python: `class DiscountPolicy(ABC):\n    @abstractmethod\n    def apply(self, price: int) -> int:\n        pass\n\n# Implement FlatDiscount and PercentDiscount\n\nclass Solution:\n    def applyCheckoutDiscount(self, policySpec: str, prices: List[int]) -> List[int]:\n        # Select concrete policy and return [policy.apply(p) for p in prices]\n        return []`,
    },
    examples: [
      { inputText: 'policySpec = "FLAT:25", prices = [100, 40, 10]', outputText: '[75, 15, 0]' },
      { inputText: 'policySpec = "PCT:20", prices = [100, 50, 75]', outputText: '[80, 40, 60]' },
    ],
    constraints: ['0 <= prices[i] <= 10^4', 'Flat discount never drops price below 0.'],
    sampleCases: [
      { args: ['FLAT:25', [100, 40, 10]], expected: [75, 15, 0] },
      { args: ['PCT:20', [100, 50, 75]], expected: [80, 40, 60] },
      { args: ['FLAT:0', [50]], expected: [50] },
    ],
    hiddenCases: [
      { args: ['PCT:50', [10, 25, 100]], expected: [5, 13, 50] },
      { args: ['FLAT:100', [100, 99, 101]], expected: [0, 0, 1] },
    ],
  },
  // =========================================================================
  // BASIC RECURSION & SORTING FOUNDATIONS (Striver 1.5 & 2.1)
  // =========================================================================
  {
    problemId: 'fnd-recursion-sum-fact',
    track: 'foundations',
    foundationChapterId: 'recursion',
    title: 'Basic Recursion: Sum 1..N & Factorial N!',
    difficulty: 'Easy',
    patternId: 'recursion-sorting',
    patternTitle: 'Recursion & Sorting Foundations',
    statement:
      'Using recursion (with clear Base Case and shrinking recursive call), compute both the sum of 1..n and the factorial n! (where 0! = 1 and sum(0) = 0). Return [sum1ToN, factorialN].',
    signature: {
      functionName: 'recursiveSumAndFact',
      params: [{ name: 'n', type: 'int' }],
      returnType: 'int[]',
    },
    starters: {
      cpp: `class Solution {\n    int recSum(int n) { return n <= 0 ? 0 : n + recSum(n - 1); }\n    int recFact(int n) { return 1; }\npublic:\n    vector<int> recursiveSumAndFact(int n) {\n        return {recSum(n), recFact(n)};\n    }\n};`,
      java: `class Solution {\n    private int recSum(int n) { return n <= 0 ? 0 : n + recSum(n - 1); }\n    private int recFact(int n) { return 1; }\n    public int[] recursiveSumAndFact(int n) {\n        return new int[]{recSum(n), recFact(n)};\n    }\n}`,
      python: `class Solution:\n    def recursiveSumAndFact(self, n: int) -> List[int]:\n        def rec_sum(k: int) -> int:\n            return 0 if k <= 0 else k + rec_sum(k - 1)\n        def rec_fact(k: int) -> int:\n            return 1\n        return [rec_sum(n), rec_fact(n)]`,
    },
    examples: [
      { inputText: 'n = 5', outputText: '[15, 120]' },
      { inputText: 'n = 0', outputText: '[0, 1]' },
    ],
    constraints: ['0 <= n <= 12'],
    sampleCases: [
      { args: [5], expected: [15, 120] },
      { args: [0], expected: [0, 1] },
      { args: [1], expected: [1, 1] },
    ],
    hiddenCases: [
      { args: [6], expected: [21, 720] },
      { args: [10], expected: [55, 3628800] },
    ],
  },
  {
    problemId: 'fnd-bubble-sort',
    track: 'foundations',
    foundationChapterId: 'sorting',
    title: 'Implement Bubble Sort From Scratch',
    difficulty: 'Easy',
    patternId: 'recursion-sorting',
    patternTitle: 'Recursion & Sorting Foundations',
    statement:
      'Sort the given integer array nums in ascending order by implementing Bubble Sort (repeatedly comparing adjacent pairs and swapping if left > right) and return the sorted array.',
    signature: {
      functionName: 'bubbleSort',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[]',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    vector<int> bubbleSort(vector<int>& nums) {\n        // Bubble largest element to the end each pass\n        return nums;\n    }\n};`,
      java: `class Solution {\n    public int[] bubbleSort(int[] nums) {\n        // Bubble largest element to the end each pass\n        return nums;\n    }\n}`,
      python: `class Solution:\n    def bubbleSort(self, nums: List[int]) -> List[int]:\n        # Bubble largest element to the end each pass\n        return nums`,
    },
    examples: [
      { inputText: 'nums = [5, 1, 4, 2, 8]', outputText: '[1, 2, 4, 5, 8]' },
      { inputText: 'nums = [3, -1, 0, 2]', outputText: '[-1, 0, 2, 3]' },
    ],
    constraints: ['0 <= nums.length <= 500'],
    sampleCases: [
      { args: [[5, 1, 4, 2, 8]], expected: [1, 2, 4, 5, 8] },
      { args: [[3, -1, 0, 2]], expected: [-1, 0, 2, 3] },
      { args: [[1]], expected: [1] },
    ],
    hiddenCases: [
      { args: [[9, 7, 5, 3, 1]], expected: [1, 3, 5, 7, 9] },
      { args: [[2, 2, 1, 1]], expected: [1, 1, 2, 2] },
    ],
  },
  {
    problemId: 'fnd-selection-sort',
    track: 'foundations',
    foundationChapterId: 'sorting',
    title: 'Implement Selection Sort From Scratch',
    difficulty: 'Easy',
    patternId: 'recursion-sorting',
    patternTitle: 'Recursion & Sorting Foundations',
    statement:
      'Sort the given integer array nums in ascending order by implementing Selection Sort (finding the minimum element in the unsorted suffix and swapping it into position i) and return the sorted array.',
    signature: {
      functionName: 'selectionSort',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[]',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    vector<int> selectionSort(vector<int>& nums) {\n        // Pick smallest element from i..n-1 and swap with nums[i]\n        return nums;\n    }\n};`,
      java: `class Solution {\n    public int[] selectionSort(int[] nums) {\n        // Pick smallest element from i..n-1 and swap with nums[i]\n        return nums;\n    }\n}`,
      python: `class Solution:\n    def selectionSort(self, nums: List[int]) -> List[int]:\n        # Pick smallest element from i..n-1 and swap with nums[i]\n        return nums`,
    },
    examples: [
      { inputText: 'nums = [64, 25, 12, 22, 11]', outputText: '[11, 12, 22, 25, 64]' },
    ],
    constraints: ['0 <= nums.length <= 500'],
    sampleCases: [
      { args: [[64, 25, 12, 22, 11]], expected: [11, 12, 22, 25, 64] },
      { args: [[4, 2, 2, 1]], expected: [1, 2, 2, 4] },
      { args: [[-5, 10, 0]], expected: [-5, 0, 10] },
    ],
    hiddenCases: [
      { args: [[5, 4, 3, 2, 1]], expected: [1, 2, 3, 4, 5] },
    ],
  },
];
