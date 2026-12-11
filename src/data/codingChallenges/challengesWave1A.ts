import { CodingChallengeSpec } from '../../services/codeExecution/types';

export const CHALLENGES_WAVE_1A: CodingChallengeSpec[] = [
  {
    problemId: 'two-sum',
    title: 'Two Sum',
    difficulty: 'Easy',
    patternId: 'arrays-hashing',
    patternTitle: 'Arrays & Hashing',
    companies: ['Google', 'Amazon', 'Meta', 'Apple'],
    statement:
      'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input has exactly one solution, and you may not use the same element twice. You can return the answer in any order.',
    signature: {
      functionName: 'twoSum',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'target', type: 'int' },
      ],
      returnType: 'int[]',
      unorderedOutput: 'flat',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Write your O(n) hash map solution\n        return {};\n    }\n};`,
      java: `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Write your O(n) HashMap solution\n        return new int[]{};\n    }\n}`,
      python: `class Solution:\n    def twoSum(self, nums: List[int], target: int) -> List[int]:\n        # Write your O(n) dict solution\n        return []`,
    },
    examples: [
      { inputText: 'nums = [2, 7, 11, 15], target = 9', outputText: '[0, 1]', explanation: 'nums[0] + nums[1] == 9.' },
      { inputText: 'nums = [3, 2, 4], target = 6', outputText: '[1, 2]' },
      { inputText: 'nums = [3, 3], target = 6', outputText: '[0, 1]' },
    ],
    constraints: ['2 <= nums.length <= 10^4', '-10^9 <= nums[i], target <= 10^9', 'Exactly one valid answer exists.'],
    sampleCases: [
      { args: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { args: [[3, 2, 4], 6], expected: [1, 2] },
      { args: [[3, 3], 6], expected: [0, 1] },
    ],
    hiddenCases: [
      { args: [[-3, 4, 3, 90], 0], expected: [0, 2] },
      { args: [[1, 5, 7, 11, 19], 20], expected: [0, 4] },
      { args: [[0, 4, 3, 0], 0], expected: [0, 3] },
    ],
  },
  {
    problemId: 'contains-duplicate',
    title: 'Contains Duplicate',
    difficulty: 'Easy',
    patternId: 'arrays-hashing',
    patternTitle: 'Arrays & Hashing',
    companies: ['Amazon', 'Microsoft', 'Apple'],
    statement:
      'Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.',
    signature: {
      functionName: 'containsDuplicate',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'boolean',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    bool containsDuplicate(vector<int>& nums) {\n        return false;\n    }\n};`,
      java: `class Solution {\n    public boolean containsDuplicate(int[] nums) {\n        return false;\n    }\n}`,
      python: `class Solution:\n    def containsDuplicate(self, nums: List[int]) -> bool:\n        return False`,
    },
    examples: [
      { inputText: 'nums = [1, 2, 3, 1]', outputText: 'true' },
      { inputText: 'nums = [1, 2, 3, 4]', outputText: 'false' },
      { inputText: 'nums = [1, 1, 1, 3, 3, 4, 3, 2, 4, 2]', outputText: 'true' },
    ],
    constraints: ['1 <= nums.length <= 10^5', '-10^9 <= nums[i] <= 10^9'],
    sampleCases: [
      { args: [[1, 2, 3, 1]], expected: true },
      { args: [[1, 2, 3, 4]], expected: false },
      { args: [[1, 1, 1, 3, 3, 4, 3, 2, 4, 2]], expected: true },
    ],
    hiddenCases: [
      { args: [[7]], expected: false },
      { args: [[-5, -2, -5]], expected: true },
      { args: [[10, 20, 30, 40, 50]], expected: false },
    ],
  },
  {
    problemId: 'valid-anagram',
    title: 'Valid Anagram',
    difficulty: 'Easy',
    patternId: 'arrays-hashing',
    patternTitle: 'Arrays & Hashing',
    companies: ['Uber', 'Amazon', 'Bloomberg'],
    statement:
      'Given two strings s and t, return true if t is an anagram of s (uses the exact same characters with the exact same frequencies), and false otherwise.',
    signature: {
      functionName: 'isAnagram',
      params: [
        { name: 's', type: 'string' },
        { name: 't', type: 'string' },
      ],
      returnType: 'boolean',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    bool isAnagram(string s, string t) {\n        return false;\n    }\n};`,
      java: `class Solution {\n    public boolean isAnagram(String s, String t) {\n        return false;\n    }\n}`,
      python: `class Solution:\n    def isAnagram(self, s: str, t: str) -> bool:\n        return False`,
    },
    examples: [
      { inputText: 's = "anagram", t = "nagaram"', outputText: 'true' },
      { inputText: 's = "rat", t = "car"', outputText: 'false' },
    ],
    constraints: ['1 <= s.length, t.length <= 5 * 10^4', 's and t consist of lowercase English letters.'],
    sampleCases: [
      { args: ['anagram', 'nagaram'], expected: true },
      { args: ['rat', 'car'], expected: false },
      { args: ['a', 'ab'], expected: false },
    ],
    hiddenCases: [
      { args: ['listen', 'silent'], expected: true },
      { args: ['aacc', 'ccac'], expected: false },
      { args: ['z', 'z'], expected: true },
    ],
  },
  {
    problemId: 'two-sum-ii',
    title: 'Two Sum II - Input Array Is Sorted',
    difficulty: 'Medium',
    patternId: 'two-pointers',
    patternTitle: 'Two Pointers',
    companies: ['Google', 'Amazon', 'Adobe'],
    statement:
      'Given a 1-indexed array of integers numbers sorted in non-decreasing order, find two numbers such that they add up to target. Return the 1-based indices [index1, index2] as an integer array of length 2. Your solution must use only constant extra space.',
    signature: {
      functionName: 'twoSum',
      params: [
        { name: 'numbers', type: 'int[]' },
        { name: 'target', type: 'int' },
      ],
      returnType: 'int[]',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    vector<int> twoSum(vector<int>& numbers, int target) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public int[] twoSum(int[] numbers, int target) {\n        return new int[]{};\n    }\n}`,
      python: `class Solution:\n    def twoSum(self, numbers: List[int], target: int) -> List[int]:\n        return []`,
    },
    examples: [
      { inputText: 'numbers = [2, 7, 11, 15], target = 9', outputText: '[1, 2]', explanation: '2 + 7 = 9, 1-indexed positions are 1 and 2.' },
      { inputText: 'numbers = [2, 3, 4], target = 6', outputText: '[1, 3]' },
      { inputText: 'numbers = [-1, 0], target = -1', outputText: '[1, 2]' },
    ],
    constraints: ['2 <= numbers.length <= 3 * 10^4', 'numbers is sorted in non-decreasing order.', 'Exactly one solution exists.'],
    sampleCases: [
      { args: [[2, 7, 11, 15], 9], expected: [1, 2] },
      { args: [[2, 3, 4], 6], expected: [1, 3] },
      { args: [[-1, 0], -1], expected: [1, 2] },
    ],
    hiddenCases: [
      { args: [[1, 2, 4, 6, 8, 9], 9], expected: [1, 5] },
      { args: [[0, 0, 3, 4], 0], expected: [1, 2] },
      { args: [[-5, -2, 0, 3, 10], 8], expected: [2, 5] },
    ],
  },
  {
    problemId: 'valid-palindrome',
    title: 'Valid Palindrome',
    difficulty: 'Easy',
    patternId: 'two-pointers',
    patternTitle: 'Two Pointers',
    companies: ['Meta', 'Microsoft', 'Apple'],
    statement:
      'A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Given a string s, return true if it is a palindrome, or false otherwise.',
    signature: {
      functionName: 'isPalindrome',
      params: [{ name: 's', type: 'string' }],
      returnType: 'boolean',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    bool isPalindrome(string s) {\n        return false;\n    }\n};`,
      java: `class Solution {\n    public boolean isPalindrome(String s) {\n        return false;\n    }\n}`,
      python: `class Solution:\n    def isPalindrome(self, s: str) -> bool:\n        return False`,
    },
    examples: [
      { inputText: 's = "A man, a plan, a canal: Panama"', outputText: 'true', explanation: '"amanaplanacanalpanama" is a palindrome.' },
      { inputText: 's = "race a car"', outputText: 'false' },
      { inputText: 's = " "', outputText: 'true' },
    ],
    constraints: ['1 <= s.length <= 2 * 10^5', 's consists only of printable ASCII characters.'],
    sampleCases: [
      { args: ['A man, a plan, a canal: Panama'], expected: true },
      { args: ['race a car'], expected: false },
      { args: [' '], expected: true },
    ],
    hiddenCases: [
      { args: ['0P'], expected: false },
      { args: ['Madam, in Eden, I\'m Adam.'], expected: true },
      { args: ['12321'], expected: true },
    ],
  },
  {
    problemId: 'container-with-most-water',
    title: 'Container With Most Water',
    difficulty: 'Medium',
    patternId: 'two-pointers',
    patternTitle: 'Two Pointers',
    companies: ['Google', 'Amazon', 'Meta'],
    statement:
      'You are given an integer array height of length n. Find two lines that together with the x-axis form a container holding the maximum amount of water. Return the maximum area of water a container can store.',
    signature: {
      functionName: 'maxArea',
      params: [{ name: 'height', type: 'int[]' }],
      returnType: 'int',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    int maxArea(vector<int>& height) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int maxArea(int[] height) {\n        return 0;\n    }\n}`,
      python: `class Solution:\n    def maxArea(self, height: List[int]) -> int:\n        return 0`,
    },
    examples: [
      { inputText: 'height = [1, 8, 6, 2, 5, 4, 8, 3, 7]', outputText: '49', explanation: 'Lines at indices 1 (8) and 8 (7) hold min(8,7) * 7 = 49.' },
      { inputText: 'height = [1, 1]', outputText: '1' },
    ],
    constraints: ['2 <= height.length <= 10^5', '0 <= height[i] <= 10^4'],
    sampleCases: [
      { args: [[1, 8, 6, 2, 5, 4, 8, 3, 7]], expected: 49 },
      { args: [[1, 1]], expected: 1 },
      { args: [[4, 3, 2, 1, 4]], expected: 16 },
    ],
    hiddenCases: [
      { args: [[1, 2, 1]], expected: 2 },
      { args: [[2, 3, 10, 5, 7, 8, 9]], expected: 36 },
      { args: [[0, 2]], expected: 0 },
    ],
  },
  {
    problemId: 'max-sum-subarray-k',
    title: 'Max Sum Subarray of Size K',
    difficulty: 'Easy',
    patternId: 'sliding-window',
    patternTitle: 'Sliding Window',
    companies: ['Amazon', 'Microsoft'],
    statement:
      'Given an integer array nums and an integer k, find the maximum sum of any contiguous subarray of length exactly k.',
    signature: {
      functionName: 'maxSumSubarrayK',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    int maxSumSubarrayK(vector<int>& nums, int k) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int maxSumSubarrayK(int[] nums, int k) {\n        return 0;\n    }\n}`,
      python: `class Solution:\n    def maxSumSubarrayK(self, nums: List[int], k: int) -> int:\n        return 0`,
    },
    examples: [
      { inputText: 'nums = [2, 1, 5, 1, 3, 2], k = 3', outputText: '9', explanation: 'Subarray [5, 1, 3] has maximum sum 9.' },
      { inputText: 'nums = [2, 3, 4, 1, 5], k = 2', outputText: '7', explanation: 'Subarray [3, 4] has sum 7.' },
    ],
    constraints: ['1 <= k <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
    sampleCases: [
      { args: [[2, 1, 5, 1, 3, 2], 3], expected: 9 },
      { args: [[2, 3, 4, 1, 5], 2], expected: 7 },
      { args: [[-1, -2, -3, -4], 2], expected: -3 },
    ],
    hiddenCases: [
      { args: [[5], 1], expected: 5 },
      { args: [[1, 4, 2, 10, 23, 3, 1, 0, 20], 4], expected: 39 },
      { args: [[10, -5, 10, -5, 10], 3], expected: 15 },
    ],
  },
  {
    problemId: 'longest-substring-no-repeat',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Medium',
    patternId: 'sliding-window',
    patternTitle: 'Sliding Window',
    companies: ['Amazon', 'Google', 'Meta', 'Microsoft'],
    statement:
      'Given a string s, find the length of the longest contiguous substring without duplicate characters.',
    signature: {
      functionName: 'lengthOfLongestSubstring',
      params: [{ name: 's', type: 'string' }],
      returnType: 'int',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        return 0;\n    }\n}`,
      python: `class Solution:\n    def lengthOfLongestSubstring(self, s: str) -> int:\n        return 0`,
    },
    examples: [
      { inputText: 's = "abcabcbb"', outputText: '3', explanation: '"abc" has length 3.' },
      { inputText: 's = "bbbbb"', outputText: '1' },
      { inputText: 's = "pwwkew"', outputText: '3', explanation: '"wke" has length 3.' },
    ],
    constraints: ['0 <= s.length <= 5 * 10^4', 's consists of English letters, digits, symbols and spaces.'],
    sampleCases: [
      { args: ['abcabcbb'], expected: 3 },
      { args: ['bbbbb'], expected: 1 },
      { args: ['pwwkew'], expected: 3 },
    ],
    hiddenCases: [
      { args: [''], expected: 0 },
      { args: ['dvdf'], expected: 3 },
      { args: ['abba'], expected: 2 },
    ],
  },
  {
    problemId: 'valid-parentheses',
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    patternId: 'stack',
    patternTitle: 'Stack',
    companies: ['Google', 'Meta', 'Amazon', 'Bloomberg'],
    statement:
      'Given a string s containing just the characters \'(\', \')\', \'{\', \'}\', \'[\' and \']\', determine if the input string is valid. Open brackets must be closed by the same type of brackets in the correct LIFO order.',
    signature: {
      functionName: 'isValid',
      params: [{ name: 's', type: 'string' }],
      returnType: 'boolean',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    bool isValid(string s) {\n        return false;\n    }\n};`,
      java: `class Solution {\n    public boolean isValid(String s) {\n        return false;\n    }\n}`,
      python: `class Solution:\n    def isValid(self, s: str) -> bool:\n        return False`,
    },
    examples: [
      { inputText: 's = "()"', outputText: 'true' },
      { inputText: 's = "()[]{}"', outputText: 'true' },
      { inputText: 's = "(]"', outputText: 'false' },
    ],
    constraints: ['1 <= s.length <= 10^4', 's consists of parentheses only: ()[]{}'],
    sampleCases: [
      { args: ['()'], expected: true },
      { args: ['()[]{}'], expected: true },
      { args: ['(]'], expected: false },
    ],
    hiddenCases: [
      { args: ['([{}])'], expected: true },
      { args: ['([)]'], expected: false },
      { args: [']'], expected: false },
      { args: ['((('], expected: false },
    ],
  },
  {
    problemId: 'baseball-game',
    title: 'Baseball Game',
    difficulty: 'Easy',
    patternId: 'stack',
    patternTitle: 'Stack',
    companies: ['Amazon', 'Microsoft'],
    statement:
      'You are keeping scores for a baseball game with strange rules. Given a list of strings operations: an integer x records a new score x; "+" records a new score equal to the sum of the previous two scores; "D" records double the previous score; "C" invalidates and removes the previous score. Return the sum of all scores remaining on the record.',
    signature: {
      functionName: 'calPoints',
      params: [{ name: 'operations', type: 'string[]' }],
      returnType: 'int',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    int calPoints(vector<string>& operations) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int calPoints(String[] operations) {\n        return 0;\n    }\n}`,
      python: `class Solution:\n    def calPoints(self, operations: List[str]) -> int:\n        return 0`,
    },
    examples: [
      { inputText: 'operations = ["5", "2", "C", "D", "+"]', outputText: '30', explanation: 'Record becomes [5, 10, 15], sum = 30.' },
      { inputText: 'operations = ["5", "-2", "4", "C", "D", "9", "+", "+"]', outputText: '27' },
    ],
    constraints: ['1 <= operations.length <= 1000', 'All operations are valid (enough prior scores exist for +, D, C).'],
    sampleCases: [
      { args: [['5', '2', 'C', 'D', '+']], expected: 30 },
      { args: [['5', '-2', '4', 'C', 'D', '9', '+', '+']], expected: 27 },
      { args: [['1', 'C']], expected: 0 },
    ],
    hiddenCases: [
      { args: [['10', 'D', 'D']], expected: 70 },
      { args: [['-5', '-3', '+']], expected: -16 },
    ],
  },
  {
    problemId: 'reverse-linked-list',
    title: 'Reverse Linked List',
    difficulty: 'Easy',
    patternId: 'linked-list',
    patternTitle: 'Linked List',
    companies: ['Google', 'Meta', 'Amazon', 'Apple'],
    statement:
      'Given the head of a singly linked list, reverse the list in-place by rewiring next pointers, and return the new reversed head.',
    signature: {
      functionName: 'reverseList',
      params: [{ name: 'head', type: 'ListNode' }],
      returnType: 'ListNode',
    },
    starters: {
      cpp: `/**\n * struct ListNode { int val; ListNode *next; };\n */\nclass Solution {\npublic:\n    ListNode* reverseList(ListNode* head) {\n        return nullptr;\n    }\n};`,
      java: `/**\n * class ListNode { int val; ListNode next; }\n */\nclass Solution {\n    public ListNode reverseList(ListNode head) {\n        return null;\n    }\n}`,
      python: `# class ListNode:\n#     def __init__(self, val=0, next=None): ...\nclass Solution:\n    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:\n        return None`,
    },
    examples: [
      { inputText: 'head = [1, 2, 3, 4, 5]', outputText: '[5, 4, 3, 2, 1]' },
      { inputText: 'head = [1, 2]', outputText: '[2, 1]' },
      { inputText: 'head = []', outputText: '[]' },
    ],
    constraints: ['Number of nodes is in range [0, 5000].', '-5000 <= Node.val <= 5000'],
    sampleCases: [
      { args: [[1, 2, 3, 4, 5]], expected: [5, 4, 3, 2, 1] },
      { args: [[1, 2]], expected: [2, 1] },
      { args: [[]], expected: [] },
    ],
    hiddenCases: [
      { args: [[42]], expected: [42] },
      { args: [[-1, 0, 1, 2]], expected: [2, 1, 0, -1] },
    ],
  },
  {
    problemId: 'merge-two-sorted-lists',
    title: 'Merge Two Sorted Lists',
    difficulty: 'Easy',
    patternId: 'linked-list',
    patternTitle: 'Linked List',
    companies: ['Amazon', 'Microsoft', 'Apple'],
    statement:
      'You are given the heads of two sorted linked lists list1 and list2. Merge the two lists into one sorted list by splicing together the nodes of the two lists, and return the head of the merged linked list.',
    signature: {
      functionName: 'mergeTwoLists',
      params: [
        { name: 'list1', type: 'ListNode' },
        { name: 'list2', type: 'ListNode' },
      ],
      returnType: 'ListNode',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {\n        return nullptr;\n    }\n};`,
      java: `class Solution {\n    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {\n        return null;\n    }\n}`,
      python: `class Solution:\n    def mergeTwoLists(self, list1: Optional[ListNode], list2: Optional[ListNode]) -> Optional[ListNode]:\n        return None`,
    },
    examples: [
      { inputText: 'list1 = [1, 2, 4], list2 = [1, 3, 4]', outputText: '[1, 1, 2, 3, 4, 4]' },
      { inputText: 'list1 = [], list2 = []', outputText: '[]' },
      { inputText: 'list1 = [], list2 = [0]', outputText: '[0]' },
    ],
    constraints: ['Number of nodes in both lists is in range [0, 50].', 'Both lists are sorted in non-decreasing order.'],
    sampleCases: [
      { args: [[1, 2, 4], [1, 3, 4]], expected: [1, 1, 2, 3, 4, 4] },
      { args: [[], []], expected: [] },
      { args: [[], [0]], expected: [0] },
    ],
    hiddenCases: [
      { args: [[5, 6], [1, 2, 3]], expected: [1, 2, 3, 5, 6] },
      { args: [[-3, 1], [-2, 4]], expected: [-3, -2, 1, 4] },
    ],
  },
  {
    problemId: 'kth-largest-element',
    title: 'Kth Largest Element in an Array',
    difficulty: 'Medium',
    patternId: 'heap',
    patternTitle: 'Heap',
    companies: ['Meta', 'Amazon', 'Google'],
    statement:
      'Given an integer array nums and an integer k, return the kth largest element in the array. Note that it is the kth largest element in sorted order, not the kth distinct element.',
    signature: {
      functionName: 'findKthLargest',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    int findKthLargest(vector<int>& nums, int k) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int findKthLargest(int[] nums, int k) {\n        return 0;\n    }\n}`,
      python: `class Solution:\n    def findKthLargest(self, nums: List[int], k: int) -> int:\n        return 0`,
    },
    examples: [
      { inputText: 'nums = [3, 2, 1, 5, 6, 4], k = 2', outputText: '5' },
      { inputText: 'nums = [3, 2, 3, 1, 2, 4, 5, 5, 6], k = 4', outputText: '4' },
    ],
    constraints: ['1 <= k <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
    sampleCases: [
      { args: [[3, 2, 1, 5, 6, 4], 2], expected: 5 },
      { args: [[3, 2, 3, 1, 2, 4, 5, 5, 6], 4], expected: 4 },
      { args: [[1], 1], expected: 1 },
    ],
    hiddenCases: [
      { args: [[-1, -1], 2], expected: -1 },
      { args: [[7, 6, 5, 4, 3, 2, 1], 5], expected: 3 },
    ],
  },
  {
    problemId: 'binary-search',
    title: 'Binary Search',
    difficulty: 'Easy',
    patternId: 'binary-search',
    patternTitle: 'Binary Search',
    companies: ['Google', 'Microsoft', 'Apple'],
    statement:
      'Given an array of integers nums sorted in ascending order and an integer target, search target in nums in O(log n) time. If target exists, return its 0-based index; otherwise return -1.',
    signature: {
      functionName: 'search',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'target', type: 'int' },
      ],
      returnType: 'int',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        return -1;\n    }\n};`,
      java: `class Solution {\n    public int search(int[] nums, int target) {\n        return -1;\n    }\n}`,
      python: `class Solution:\n    def search(self, nums: List[int], target: int) -> int:\n        return -1`,
    },
    examples: [
      { inputText: 'nums = [-1, 0, 3, 5, 9, 12], target = 9', outputText: '4' },
      { inputText: 'nums = [-1, 0, 3, 5, 9, 12], target = 2', outputText: '-1' },
    ],
    constraints: ['1 <= nums.length <= 10^4', 'All integers in nums are unique and sorted ascending.'],
    sampleCases: [
      { args: [[-1, 0, 3, 5, 9, 12], 9], expected: 4 },
      { args: [[-1, 0, 3, 5, 9, 12], 2], expected: -1 },
      { args: [[5], 5], expected: 0 },
    ],
    hiddenCases: [
      { args: [[5], -5], expected: -1 },
      { args: [[2, 5], 5], expected: 1 },
      { args: [[1, 4, 7, 11, 15], 1], expected: 0 },
    ],
  },
  {
    problemId: 'search-insert-position',
    title: 'Search Insert Position',
    difficulty: 'Easy',
    patternId: 'binary-search',
    patternTitle: 'Binary Search',
    companies: ['Google', 'Amazon'],
    statement:
      'Given a sorted array of distinct integers nums and a target value, return the index if target is found. If not, return the index where it would be inserted in order. Write an O(log n) algorithm.',
    signature: {
      functionName: 'searchInsert',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'target', type: 'int' },
      ],
      returnType: 'int',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    int searchInsert(vector<int>& nums, int target) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int searchInsert(int[] nums, int target) {\n        return 0;\n    }\n}`,
      python: `class Solution:\n    def searchInsert(self, nums: List[int], target: int) -> int:\n        return 0`,
    },
    examples: [
      { inputText: 'nums = [1, 3, 5, 6], target = 5', outputText: '2' },
      { inputText: 'nums = [1, 3, 5, 6], target = 2', outputText: '1' },
      { inputText: 'nums = [1, 3, 5, 6], target = 7', outputText: '4' },
    ],
    constraints: ['1 <= nums.length <= 10^4', 'nums contains distinct values sorted in ascending order.'],
    sampleCases: [
      { args: [[1, 3, 5, 6], 5], expected: 2 },
      { args: [[1, 3, 5, 6], 2], expected: 1 },
      { args: [[1, 3, 5, 6], 7], expected: 4 },
    ],
    hiddenCases: [
      { args: [[1, 3, 5, 6], 0], expected: 0 },
      { args: [[1], 1], expected: 0 },
      { args: [[1], 2], expected: 1 },
    ],
  },
];
