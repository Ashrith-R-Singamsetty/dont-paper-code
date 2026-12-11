import { CodingChallengeSpec } from '../../services/codeExecution/types';

export const FOUNDATIONS_CORE_A: CodingChallengeSpec[] = [
  {
    problemId: 'fnd-swap-math',
    track: 'foundations',
    foundationChapterId: 'operators-expressions',
    title: 'Arithmetic, Floor Division & Modulo',
    difficulty: 'Easy',
    patternId: 'core-basics',
    patternTitle: 'Core Logic · Variables & Operators',
    statement:
      'Given two positive integers a and b, return an array of 5 integers: [a + b, a - b, a * b, integer quotient (a / b), remainder (a % b)].',
    signature: {
      functionName: 'computeOps',
      params: [
        { name: 'a', type: 'int' },
        { name: 'b', type: 'int' },
      ],
      returnType: 'int[]',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    vector<int> computeOps(int a, int b) {\n        // Return {sum, diff, product, quotient, remainder}\n        return {};\n    }\n};`,
      java: `class Solution {\n    public int[] computeOps(int a, int b) {\n        // Return new int[]{sum, diff, product, quotient, remainder}\n        return new int[]{};\n    }\n}`,
      python: `class Solution:\n    def computeOps(self, a: int, b: int) -> List[int]:\n        # Return [sum, diff, product, a // b, a % b]\n        return []`,
    },
    examples: [
      { inputText: 'a = 17, b = 5', outputText: '[22, 12, 85, 3, 2]' },
      { inputText: 'a = 20, b = 4', outputText: '[24, 16, 80, 5, 0]' },
    ],
    constraints: ['1 <= a, b <= 10^4'],
    sampleCases: [
      { args: [17, 5], expected: [22, 12, 85, 3, 2] },
      { args: [20, 4], expected: [24, 16, 80, 5, 0] },
      { args: [7, 10], expected: [17, -3, 70, 0, 7] },
    ],
    hiddenCases: [
      { args: [1, 1], expected: [2, 0, 1, 1, 0] },
      { args: [100, 7], expected: [107, 93, 700, 14, 2] },
    ],
  },
  {
    problemId: 'fnd-grade-ladder',
    track: 'foundations',
    foundationChapterId: 'conditionals',
    title: 'Student Grade Ladder (If / Else-If / Else)',
    difficulty: 'Easy',
    patternId: 'core-conditionals',
    patternTitle: 'Core Logic · Conditionals & Switch',
    statement:
      'Given an integer score (0 to 100), return the letter grade using a top-down decision ladder: score >= 90 -> "A", >= 80 -> "B", >= 70 -> "C", >= 60 -> "D", otherwise -> "F".',
    signature: {
      functionName: 'getGrade',
      params: [{ name: 'score', type: 'int' }],
      returnType: 'string',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    string getGrade(int score) {\n        return "F";\n    }\n};`,
      java: `class Solution {\n    public String getGrade(int score) {\n        return "F";\n    }\n}`,
      python: `class Solution:\n    def getGrade(self, score: int) -> str:\n        return "F"`,
    },
    examples: [
      { inputText: 'score = 95', outputText: '"A"' },
      { inputText: 'score = 80', outputText: '"B"' },
      { inputText: 'score = 59', outputText: '"F"' },
    ],
    constraints: ['0 <= score <= 100'],
    sampleCases: [
      { args: [95], expected: 'A' },
      { args: [80], expected: 'B' },
      { args: [59], expected: 'F' },
    ],
    hiddenCases: [
      { args: [90], expected: 'A' },
      { args: [72], expected: 'C' },
      { args: [60], expected: 'D' },
      { args: [0], expected: 'F' },
    ],
  },
  {
    problemId: 'fnd-day-switch',
    track: 'foundations',
    foundationChapterId: 'conditionals',
    title: 'Weekday Switch Statement',
    difficulty: 'Easy',
    patternId: 'core-conditionals',
    patternTitle: 'Core Logic · Conditionals & Switch',
    statement:
      'Given an integer day number, use a switch/match statement to return "Monday" for 1, "Tuesday" for 2, "Wednesday" for 3, "Thursday" for 4, "Friday" for 5, "Saturday" for 6, "Sunday" for 7, and "Invalid" for any other integer.',
    signature: {
      functionName: 'dayOfWeek',
      params: [{ name: 'day', type: 'int' }],
      returnType: 'string',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    string dayOfWeek(int day) {\n        switch (day) {\n            default: return "Invalid";\n        }\n    }\n};`,
      java: `class Solution {\n    public String dayOfWeek(int day) {\n        switch (day) {\n            default: return "Invalid";\n        }\n    }\n}`,
      python: `class Solution:\n    def dayOfWeek(self, day: int) -> str:\n        match day:\n            case _:\n                return "Invalid"`,
    },
    examples: [
      { inputText: 'day = 1', outputText: '"Monday"' },
      { inputText: 'day = 5', outputText: '"Friday"' },
      { inputText: 'day = 9', outputText: '"Invalid"' },
    ],
    constraints: ['-10 <= day <= 20'],
    sampleCases: [
      { args: [1], expected: 'Monday' },
      { args: [5], expected: 'Friday' },
      { args: [9], expected: 'Invalid' },
    ],
    hiddenCases: [
      { args: [3], expected: 'Wednesday' },
      { args: [7], expected: 'Sunday' },
      { args: [0], expected: 'Invalid' },
    ],
  },
  {
    problemId: 'fnd-leap-year',
    track: 'foundations',
    foundationChapterId: 'conditionals',
    title: 'Leap Year Boolean Logic (AND / OR / NOT)',
    difficulty: 'Easy',
    patternId: 'core-conditionals',
    patternTitle: 'Core Logic · Conditionals & Switch',
    statement:
      'Given a year, return true if it is a leap year and false otherwise. A year is a leap year if it is divisible by 400, OR (divisible by 4 AND NOT divisible by 100).',
    signature: {
      functionName: 'isLeapYear',
      params: [{ name: 'year', type: 'int' }],
      returnType: 'boolean',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    bool isLeapYear(int year) {\n        return false;\n    }\n};`,
      java: `class Solution {\n    public boolean isLeapYear(int year) {\n        return false;\n    }\n}`,
      python: `class Solution:\n    def isLeapYear(self, year: int) -> bool:\n        return False`,
    },
    examples: [
      { inputText: 'year = 2024', outputText: 'true' },
      { inputText: 'year = 1900', outputText: 'false', explanation: 'Divisible by 100 but not by 400.' },
      { inputText: 'year = 2000', outputText: 'true' },
    ],
    constraints: ['1 <= year <= 9999'],
    sampleCases: [
      { args: [2024], expected: true },
      { args: [1900], expected: false },
      { args: [2000], expected: true },
    ],
    hiddenCases: [
      { args: [2023], expected: false },
      { args: [2400], expected: true },
      { args: [2100], expected: false },
    ],
  },
  {
    problemId: 'fnd-count-digits',
    track: 'foundations',
    foundationChapterId: 'loops',
    title: 'Count Digits & Digit Sum (While Loop)',
    difficulty: 'Easy',
    patternId: 'basic-maths',
    patternTitle: 'Loops & Basic Maths (Striver 1.4)',
    statement:
      'Given a non-negative integer n, use a loop with modulo (% 10) and division (/ 10) to return [digitCount, digitSum]. Note: n = 0 has 1 digit and digit sum 0.',
    signature: {
      functionName: 'digitStats',
      params: [{ name: 'n', type: 'int' }],
      returnType: 'int[]',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    vector<int> digitStats(int n) {\n        return {0, 0};\n    }\n};`,
      java: `class Solution {\n    public int[] digitStats(int n) {\n        return new int[]{0, 0};\n    }\n}`,
      python: `class Solution:\n    def digitStats(self, n: int) -> List[int]:\n        return [0, 0]`,
    },
    examples: [
      { inputText: 'n = 1234', outputText: '[4, 10]', explanation: '4 digits: 1+2+3+4 = 10.' },
      { inputText: 'n = 0', outputText: '[1, 0]' },
    ],
    constraints: ['0 <= n <= 10^9'],
    sampleCases: [
      { args: [1234], expected: [4, 10] },
      { args: [509], expected: [3, 14] },
      { args: [0], expected: [1, 0] },
    ],
    hiddenCases: [
      { args: [99999], expected: [5, 45] },
      { args: [7], expected: [1, 7] },
    ],
  },
  {
    problemId: 'fnd-reverse-palindrome',
    track: 'foundations',
    foundationChapterId: 'loops',
    title: 'Reverse Integer & Palindrome Number',
    difficulty: 'Easy',
    patternId: 'basic-maths',
    patternTitle: 'Loops & Basic Maths (Striver 1.4)',
    statement:
      'Given an integer x, return true if x reads the exact same forward and backward as a decimal number. Negative numbers (e.g., -121) are not palindromes.',
    signature: {
      functionName: 'isPalindromeNumber',
      params: [{ name: 'x', type: 'int' }],
      returnType: 'boolean',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    bool isPalindromeNumber(int x) {\n        return false;\n    }\n};`,
      java: `class Solution {\n    public boolean isPalindromeNumber(int x) {\n        return false;\n    }\n}`,
      python: `class Solution:\n    def isPalindromeNumber(self, x: int) -> bool:\n        return False`,
    },
    examples: [
      { inputText: 'x = 121', outputText: 'true' },
      { inputText: 'x = -121', outputText: 'false' },
      { inputText: 'x = 123', outputText: 'false' },
    ],
    constraints: ['-10^9 <= x <= 10^9'],
    sampleCases: [
      { args: [121], expected: true },
      { args: [-121], expected: false },
      { args: [123], expected: false },
    ],
    hiddenCases: [
      { args: [0], expected: true },
      { args: [1221], expected: true },
      { args: [10], expected: false },
    ],
  },
  {
    problemId: 'fnd-armstrong',
    track: 'foundations',
    foundationChapterId: 'loops',
    title: 'Armstrong Number Checker',
    difficulty: 'Easy',
    patternId: 'basic-maths',
    patternTitle: 'Loops & Basic Maths (Striver 1.4)',
    statement:
      'An n-digit Armstrong number equals the sum of its digits each raised to the power n (e.g., 153 = 1^3 + 5^3 + 3^3 = 153). Given a non-negative integer num, return true if it is an Armstrong number.',
    signature: {
      functionName: 'isArmstrong',
      params: [{ name: 'num', type: 'int' }],
      returnType: 'boolean',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    bool isArmstrong(int num) {\n        return false;\n    }\n};`,
      java: `class Solution {\n    public boolean isArmstrong(int num) {\n        return false;\n    }\n}`,
      python: `class Solution:\n    def isArmstrong(self, num: int) -> bool:\n        return False`,
    },
    examples: [
      { inputText: 'num = 153', outputText: 'true', explanation: '1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153.' },
      { inputText: 'num = 9474', outputText: 'true' },
      { inputText: 'num = 123', outputText: 'false' },
    ],
    constraints: ['0 <= num <= 10^7'],
    sampleCases: [
      { args: [153], expected: true },
      { args: [9474], expected: true },
      { args: [123], expected: false },
    ],
    hiddenCases: [
      { args: [371], expected: true },
      { args: [9], expected: true },
      { args: [100], expected: false },
    ],
  },
  {
    problemId: 'fnd-gcd-lcm',
    track: 'foundations',
    foundationChapterId: 'loops',
    title: 'GCD & LCM (Euclidean Algorithm)',
    difficulty: 'Easy',
    patternId: 'basic-maths',
    patternTitle: 'Loops & Basic Maths (Striver 1.4)',
    statement:
      'Given two positive integers a and b, compute their Greatest Common Divisor (GCD / HCF) using the Euclidean remainder loop and their Least Common Multiple (LCM = (a / gcd) * b). Return [gcd, lcm].',
    signature: {
      functionName: 'gcdAndLcm',
      params: [
        { name: 'a', type: 'int' },
        { name: 'b', type: 'int' },
      ],
      returnType: 'int[]',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    vector<int> gcdAndLcm(int a, int b) {\n        return {1, a * b};\n    }\n};`,
      java: `class Solution {\n    public int[] gcdAndLcm(int a, int b) {\n        return new int[]{1, a * b};\n    }\n}`,
      python: `class Solution:\n    def gcdAndLcm(self, a: int, b: int) -> List[int]:\n        return [1, a * b]`,
    },
    examples: [
      { inputText: 'a = 12, b = 18', outputText: '[6, 36]' },
      { inputText: 'a = 7, b = 5', outputText: '[1, 35]' },
    ],
    constraints: ['1 <= a, b <= 10^4'],
    sampleCases: [
      { args: [12, 18], expected: [6, 36] },
      { args: [7, 5], expected: [1, 35] },
      { args: [10, 10], expected: [10, 10] },
    ],
    hiddenCases: [
      { args: [48, 18], expected: [6, 144] },
      { args: [1, 99], expected: [1, 99] },
    ],
  },
  {
    problemId: 'fnd-prime-check',
    track: 'foundations',
    foundationChapterId: 'loops',
    title: 'Check for Prime Number (O(√n))',
    difficulty: 'Easy',
    patternId: 'basic-maths',
    patternTitle: 'Loops & Basic Maths (Striver 1.4)',
    statement:
      'Given an integer n, return true if n is a prime number (strictly greater than 1 with no divisors other than 1 and itself), and false otherwise. Loop only up to √n!',
    signature: {
      functionName: 'isPrime',
      params: [{ name: 'n', type: 'int' }],
      returnType: 'boolean',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    bool isPrime(int n) {\n        return false;\n    }\n};`,
      java: `class Solution {\n    public boolean isPrime(int n) {\n        return false;\n    }\n}`,
      python: `class Solution:\n    def isPrime(self, n: int) -> bool:\n        return False`,
    },
    examples: [
      { inputText: 'n = 7', outputText: 'true' },
      { inputText: 'n = 1', outputText: 'false' },
      { inputText: 'n = 12', outputText: 'false' },
    ],
    constraints: ['0 <= n <= 10^7'],
    sampleCases: [
      { args: [7], expected: true },
      { args: [1], expected: false },
      { args: [12], expected: false },
    ],
    hiddenCases: [
      { args: [2], expected: true },
      { args: [29], expected: true },
      { args: [49], expected: false },
      { args: [0], expected: false },
    ],
  },
  {
    problemId: 'fnd-all-divisors',
    track: 'foundations',
    foundationChapterId: 'loops',
    title: 'Find All Divisors Sorted',
    difficulty: 'Easy',
    patternId: 'basic-maths',
    patternTitle: 'Loops & Basic Maths (Striver 1.4)',
    statement:
      'Given a positive integer n, return all positive divisors of n sorted in ascending order. Hint: check i from 1 to √n and collect both i and n / i!',
    signature: {
      functionName: 'allDivisors',
      params: [{ name: 'n', type: 'int' }],
      returnType: 'int[]',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    vector<int> allDivisors(int n) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public int[] allDivisors(int n) {\n        return new int[]{};\n    }\n}`,
      python: `class Solution:\n    def allDivisors(self, n: int) -> List[int]:\n        return []`,
    },
    examples: [
      { inputText: 'n = 12', outputText: '[1, 2, 3, 4, 6, 12]' },
      { inputText: 'n = 7', outputText: '[1, 7]' },
    ],
    constraints: ['1 <= n <= 10^5'],
    sampleCases: [
      { args: [12], expected: [1, 2, 3, 4, 6, 12] },
      { args: [7], expected: [1, 7] },
      { args: [1], expected: [1] },
    ],
    hiddenCases: [
      { args: [36], expected: [1, 2, 3, 4, 6, 9, 12, 18, 36] },
      { args: [16], expected: [1, 2, 4, 8, 16] },
    ],
  },
  {
    problemId: 'fnd-safe-divide',
    track: 'foundations',
    foundationChapterId: 'error-handling',
    title: 'Safe Division Guard (Error Handling)',
    difficulty: 'Easy',
    patternId: 'functions-errors',
    patternTitle: 'Functions & Error Safety',
    statement:
      'Write a defensive helper function that divides non-negative integer a by b using integer division. If b is 0 (which would cause a Zero Division crash), safely catch/guard it and return -1.',
    signature: {
      functionName: 'safeDivide',
      params: [
        { name: 'a', type: 'int' },
        { name: 'b', type: 'int' },
      ],
      returnType: 'int',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    int safeDivide(int a, int b) {\n        return -1;\n    }\n};`,
      java: `class Solution {\n    public int safeDivide(int a, int b) {\n        return -1;\n    }\n}`,
      python: `class Solution:\n    def safeDivide(self, a: int, b: int) -> int:\n        return -1`,
    },
    examples: [
      { inputText: 'a = 20, b = 4', outputText: '5' },
      { inputText: 'a = 10, b = 0', outputText: '-1', explanation: 'Guarded zero divisor safely.' },
    ],
    constraints: ['0 <= a, b <= 10^6'],
    sampleCases: [
      { args: [20, 4], expected: 5 },
      { args: [10, 0], expected: -1 },
      { args: [17, 5], expected: 3 },
    ],
    hiddenCases: [
      { args: [0, 5], expected: 0 },
      { args: [0, 0], expected: -1 },
    ],
  },
  {
    problemId: 'fnd-nth-fibonacci',
    track: 'foundations',
    foundationChapterId: 'functions',
    title: 'Reusable Function: Nth Fibonacci Number',
    difficulty: 'Easy',
    patternId: 'functions-errors',
    patternTitle: 'Functions & Error Safety',
    statement:
      'Given n, compute the nth Fibonacci number where F(0) = 0, F(1) = 1, and F(n) = F(n - 1) + F(n - 2) for n >= 2.',
    signature: {
      functionName: 'fib',
      params: [{ name: 'n', type: 'int' }],
      returnType: 'int',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    int fib(int n) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int fib(int n) {\n        return 0;\n    }\n}`,
      python: `class Solution:\n    def fib(self, n: int) -> int:\n        return 0`,
    },
    examples: [
      { inputText: 'n = 0', outputText: '0' },
      { inputText: 'n = 6', outputText: '8', explanation: '0, 1, 1, 2, 3, 5, 8.' },
    ],
    constraints: ['0 <= n <= 30'],
    sampleCases: [
      { args: [0], expected: 0 },
      { args: [1], expected: 1 },
      { args: [6], expected: 8 },
    ],
    hiddenCases: [
      { args: [10], expected: 55 },
      { args: [15], expected: 610 },
    ],
  },
  {
    problemId: 'fnd-second-largest',
    track: 'foundations',
    foundationChapterId: 'arrays',
    title: 'Largest & Second-Largest Distinct Element',
    difficulty: 'Easy',
    patternId: 'ds-basics',
    patternTitle: 'Data Structures Foundations',
    statement:
      'Given an array of positive integers nums, find both the largest and the second-largest DISTINCT values in a single pass and return [largest, secondLargest]. If no second distinct value exists (all elements equal), return -1 for secondLargest.',
    signature: {
      functionName: 'topTwoDistinct',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[]',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    vector<int> topTwoDistinct(vector<int>& nums) {\n        return {-1, -1};\n    }\n};`,
      java: `class Solution {\n    public int[] topTwoDistinct(int[] nums) {\n        return new int[]{-1, -1};\n    }\n}`,
      python: `class Solution:\n    def topTwoDistinct(self, nums: List[int]) -> List[int]:\n        return [-1, -1]`,
    },
    examples: [
      { inputText: 'nums = [12, 35, 1, 10, 34, 1]', outputText: '[35, 34]' },
      { inputText: 'nums = [10, 10, 10]', outputText: '[10, -1]' },
    ],
    constraints: ['1 <= nums.length <= 10^5', '1 <= nums[i] <= 10^9'],
    sampleCases: [
      { args: [[12, 35, 1, 10, 34, 1]], expected: [35, 34] },
      { args: [[10, 10, 10]], expected: [10, -1] },
      { args: [[5, 9]], expected: [9, 5] },
    ],
    hiddenCases: [
      { args: [[1, 2, 3, 4, 5]], expected: [5, 4] },
      { args: [[7, 7, 2]], expected: [7, 2] },
    ],
  },
  {
    problemId: 'fnd-reverse-array',
    track: 'foundations',
    foundationChapterId: 'arrays',
    title: 'Reverse an Array (Two-Pointer Swap)',
    difficulty: 'Easy',
    patternId: 'ds-basics',
    patternTitle: 'Data Structures Foundations',
    statement:
      'Given an integer array nums, reverse the elements in-place using left and right index pointers (without calling built-in reverse) and return the reversed array.',
    signature: {
      functionName: 'reverseArray',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int[]',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    vector<int> reverseArray(vector<int>& nums) {\n        return nums;\n    }\n};`,
      java: `class Solution {\n    public int[] reverseArray(int[] nums) {\n        return nums;\n    }\n}`,
      python: `class Solution:\n    def reverseArray(self, nums: List[int]) -> List[int]:\n        return nums`,
    },
    examples: [
      { inputText: 'nums = [1, 2, 3, 4, 5]', outputText: '[5, 4, 3, 2, 1]' },
      { inputText: 'nums = [10, 20]', outputText: '[20, 10]' },
    ],
    constraints: ['1 <= nums.length <= 10^4'],
    sampleCases: [
      { args: [[1, 2, 3, 4, 5]], expected: [5, 4, 3, 2, 1] },
      { args: [[10, 20]], expected: [20, 10] },
      { args: [[7]], expected: [7] },
    ],
    hiddenCases: [
      { args: [[-3, 0, 9, -1]], expected: [-1, 9, 0, -3] },
    ],
  },
  {
    problemId: 'fnd-count-vowels',
    track: 'foundations',
    foundationChapterId: 'strings',
    title: 'Count Vowels & Consonants',
    difficulty: 'Easy',
    patternId: 'ds-basics',
    patternTitle: 'Data Structures Foundations',
    statement:
      'Given a string s, count how many English vowels (a, e, i, o, u — case-insensitive) and how many English consonants appear. Ignore spaces, digits, and punctuation. Return [vowels, consonants].',
    signature: {
      functionName: 'countVowelsConsonants',
      params: [{ name: 's', type: 'string' }],
      returnType: 'int[]',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    vector<int> countVowelsConsonants(string s) {\n        return {0, 0};\n    }\n};`,
      java: `class Solution {\n    public int[] countVowelsConsonants(String s) {\n        return new int[]{0, 0};\n    }\n}`,
      python: `class Solution:\n    def countVowelsConsonants(self, s: str) -> List[int]:\n        return [0, 0]`,
    },
    examples: [
      { inputText: 's = "Hello World"', outputText: '[3, 7]' },
      { inputText: 's = "AEIOU"', outputText: '[5, 0]' },
    ],
    constraints: ['0 <= s.length <= 10^4'],
    sampleCases: [
      { args: ['Hello World'], expected: [3, 7] },
      { args: ['AEIOU'], expected: [5, 0] },
      { args: ['123!?'], expected: [0, 0] },
    ],
    hiddenCases: [
      { args: ['Programming'], expected: [3, 8] },
      { args: ['rhythm'], expected: [0, 6] },
    ],
  },
  {
    problemId: 'fnd-remove-dup-chars',
    track: 'foundations',
    foundationChapterId: 'strings',
    title: 'Remove Duplicate Characters Preserving Order',
    difficulty: 'Easy',
    patternId: 'ds-basics',
    patternTitle: 'Data Structures Foundations',
    statement:
      'Given a string s, remove all duplicate characters while keeping only the FIRST occurrence of each character in original order.',
    signature: {
      functionName: 'deduplicateChars',
      params: [{ name: 's', type: 'string' }],
      returnType: 'string',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    string deduplicateChars(string s) {\n        return "";\n    }\n};`,
      java: `class Solution {\n    public String deduplicateChars(String s) {\n        return "";\n    }\n}`,
      python: `class Solution:\n    def deduplicateChars(self, s: str) -> str:\n        return ""`,
    },
    examples: [
      { inputText: 's = "programming"', outputText: '"progamin"' },
      { inputText: 's = "aabbcc"', outputText: '"abc"' },
    ],
    constraints: ['0 <= s.length <= 10^4'],
    sampleCases: [
      { args: ['programming'], expected: 'progamin' },
      { args: ['aabbcc'], expected: 'abc' },
      { args: ['abc'], expected: 'abc' },
    ],
    hiddenCases: [
      { args: ['banana'], expected: 'ban' },
      { args: [''], expected: '' },
    ],
  },
  {
    problemId: 'fnd-list-length-sum',
    track: 'foundations',
    foundationChapterId: 'linked-lists',
    title: 'Linked List Walk: Count Nodes & Total Sum',
    difficulty: 'Easy',
    patternId: 'ds-basics',
    patternTitle: 'Data Structures Foundations',
    statement:
      'Given the head of a singly linked list, walk through every node following next pointers until null, and return [nodeCount, totalSum].',
    signature: {
      functionName: 'listStats',
      params: [{ name: 'head', type: 'ListNode' }],
      returnType: 'int[]',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    vector<int> listStats(ListNode* head) {\n        return {0, 0};\n    }\n};`,
      java: `class Solution {\n    public int[] listStats(ListNode head) {\n        return new int[]{0, 0};\n    }\n}`,
      python: `class Solution:\n    def listStats(self, head: Optional[ListNode]) -> List[int]:\n        return [0, 0]`,
    },
    examples: [
      { inputText: 'head = [10, 20, 30]', outputText: '[3, 60]' },
      { inputText: 'head = []', outputText: '[0, 0]' },
    ],
    constraints: ['0 <= number of nodes <= 1000'],
    sampleCases: [
      { args: [[10, 20, 30]], expected: [3, 60] },
      { args: [[]], expected: [0, 0] },
      { args: [[5]], expected: [1, 5] },
    ],
    hiddenCases: [
      { args: [[-2, 4, 8, -1]], expected: [4, 9] },
    ],
  },
  {
    problemId: 'fnd-stack-reverse-str',
    track: 'foundations',
    foundationChapterId: 'stacks',
    title: 'Stack Practice: Reverse String Using LIFO',
    difficulty: 'Easy',
    patternId: 'ds-basics',
    patternTitle: 'Data Structures Foundations',
    statement:
      'Use a Stack (push every character onto the stack, then pop all characters off in LIFO order) to reverse the given string s.',
    signature: {
      functionName: 'reverseWithStack',
      params: [{ name: 's', type: 'string' }],
      returnType: 'string',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    string reverseWithStack(string s) {\n        stack<char> st;\n        return "";\n    }\n};`,
      java: `class Solution {\n    public String reverseWithStack(String s) {\n        Deque<Character> st = new ArrayDeque<>();\n        return "";\n    }\n}`,
      python: `class Solution:\n    def reverseWithStack(self, s: str) -> str:\n        stack = []\n        return ""`,
    },
    examples: [
      { inputText: 's = "hello"', outputText: '"olleh"' },
      { inputText: 's = "Stack"', outputText: '"kcatS"' },
    ],
    constraints: ['0 <= s.length <= 10^4'],
    sampleCases: [
      { args: ['hello'], expected: 'olleh' },
      { args: ['Stack'], expected: 'kcatS' },
      { args: ['a'], expected: 'a' },
    ],
    hiddenCases: [
      { args: [''], expected: '' },
      { args: ['LIFO 123'], expected: '321 OFIL' },
    ],
  },
];
