import { CodingChallengeSpec } from '../../services/codeExecution/types';

export const CHALLENGES_WAVE_1B: CodingChallengeSpec[] = [
  {
    problemId: 'maximum-depth',
    title: 'Maximum Depth of Binary Tree',
    difficulty: 'Easy',
    patternId: 'dfs',
    patternTitle: 'Depth-First Search',
    companies: ['Amazon', 'LinkedIn', 'Apple'],
    statement:
      'Given the root of a binary tree, return its maximum depth — the number of nodes along the longest path from the root node down to the farthest leaf node.',
    signature: {
      functionName: 'maxDepth',
      params: [{ name: 'root', type: 'TreeNode' }],
      returnType: 'int',
    },
    starters: {
      cpp: `/**\n * struct TreeNode { int val; TreeNode *left; TreeNode *right; };\n */\nclass Solution {\npublic:\n    int maxDepth(TreeNode* root) {\n        return 0;\n    }\n};`,
      java: `/**\n * class TreeNode { int val; TreeNode left; TreeNode right; }\n */\nclass Solution {\n    public int maxDepth(TreeNode root) {\n        return 0;\n    }\n}`,
      python: `# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None): ...\nclass Solution:\n    def maxDepth(self, root: Optional[TreeNode]) -> int:\n        return 0`,
    },
    examples: [
      { inputText: 'root = [3, 9, 20, null, null, 15, 7]', outputText: '3' },
      { inputText: 'root = [1, null, 2]', outputText: '2' },
    ],
    constraints: ['Number of nodes is in range [0, 10^4].', '-100 <= Node.val <= 100'],
    sampleCases: [
      { args: [[3, 9, 20, null, null, 15, 7]], expected: 3 },
      { args: [[1, null, 2]], expected: 2 },
      { args: [[]], expected: 0 },
    ],
    hiddenCases: [
      { args: [[1]], expected: 1 },
      { args: [[1, 2, null, 3, null, 4]], expected: 4 },
    ],
  },
  {
    problemId: 'path-sum',
    title: 'Path Sum',
    difficulty: 'Easy',
    patternId: 'dfs',
    patternTitle: 'Depth-First Search',
    companies: ['Amazon', 'Microsoft'],
    statement:
      'Given the root of a binary tree and an integer targetSum, return true if the tree has a root-to-leaf path such that adding up all values along the path equals targetSum.',
    signature: {
      functionName: 'hasPathSum',
      params: [
        { name: 'root', type: 'TreeNode' },
        { name: 'targetSum', type: 'int' },
      ],
      returnType: 'boolean',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    bool hasPathSum(TreeNode* root, int targetSum) {\n        return false;\n    }\n};`,
      java: `class Solution {\n    public boolean hasPathSum(TreeNode root, int targetSum) {\n        return false;\n    }\n}`,
      python: `class Solution:\n    def hasPathSum(self, root: Optional[TreeNode], targetSum: int) -> bool:\n        return False`,
    },
    examples: [
      { inputText: 'root = [5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1], targetSum = 22', outputText: 'true' },
      { inputText: 'root = [1, 2, 3], targetSum = 5', outputText: 'false' },
    ],
    constraints: ['Number of nodes is in range [0, 5000].', '-1000 <= Node.val, targetSum <= 1000'],
    sampleCases: [
      { args: [[5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1], 22], expected: true },
      { args: [[1, 2, 3], 5], expected: false },
      { args: [[], 0], expected: false },
    ],
    hiddenCases: [
      { args: [[1, 2], 1], expected: false },
      { args: [[-2, null, -3], -5], expected: true },
    ],
  },
  {
    problemId: 'best-time-buy-sell-stock',
    title: 'Best Time to Buy and Sell Stock',
    difficulty: 'Easy',
    patternId: 'greedy',
    patternTitle: 'Greedy Algorithms',
    companies: ['Amazon', 'Meta', 'Google', 'Goldman Sachs'],
    statement:
      'You are given an array prices where prices[i] is the price of a stock on day i. Maximize your profit by choosing a single day to buy and a future day to sell. Return the maximum profit (or 0 if no profit is possible).',
    signature: {
      functionName: 'maxProfit',
      params: [{ name: 'prices', type: 'int[]' }],
      returnType: 'int',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int maxProfit(int[] prices) {\n        return 0;\n    }\n}`,
      python: `class Solution:\n    def maxProfit(self, prices: List[int]) -> int:\n        return 0`,
    },
    examples: [
      { inputText: 'prices = [7, 1, 5, 3, 6, 4]', outputText: '5', explanation: 'Buy on day 2 (price = 1) and sell on day 5 (price = 6).' },
      { inputText: 'prices = [7, 6, 4, 3, 1]', outputText: '0' },
    ],
    constraints: ['1 <= prices.length <= 10^5', '0 <= prices[i] <= 10^4'],
    sampleCases: [
      { args: [[7, 1, 5, 3, 6, 4]], expected: 5 },
      { args: [[7, 6, 4, 3, 1]], expected: 0 },
      { args: [[2, 4, 1]], expected: 2 },
    ],
    hiddenCases: [
      { args: [[1]], expected: 0 },
      { args: [[3, 2, 6, 5, 0, 3]], expected: 4 },
    ],
  },
  {
    problemId: 'jump-game',
    title: 'Jump Game',
    difficulty: 'Medium',
    patternId: 'greedy',
    patternTitle: 'Greedy Algorithms',
    companies: ['Amazon', 'Google', 'Microsoft'],
    statement:
      'You are given an integer array nums. Starting at index 0, each element nums[i] represents your maximum jump length from position i. Return true if you can reach the last index, or false otherwise.',
    signature: {
      functionName: 'canJump',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'boolean',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    bool canJump(vector<int>& nums) {\n        return false;\n    }\n};`,
      java: `class Solution {\n    public boolean canJump(int[] nums) {\n        return false;\n    }\n}`,
      python: `class Solution:\n    def canJump(self, nums: List[int]) -> bool:\n        return False`,
    },
    examples: [
      { inputText: 'nums = [2, 3, 1, 1, 4]', outputText: 'true' },
      { inputText: 'nums = [3, 2, 1, 0, 4]', outputText: 'false' },
    ],
    constraints: ['1 <= nums.length <= 10^4', '0 <= nums[i] <= 10^5'],
    sampleCases: [
      { args: [[2, 3, 1, 1, 4]], expected: true },
      { args: [[3, 2, 1, 0, 4]], expected: false },
      { args: [[0]], expected: true },
    ],
    hiddenCases: [
      { args: [[0, 1]], expected: false },
      { args: [[2, 0, 0]], expected: true },
    ],
  },
  {
    problemId: 'climbing-stairs',
    title: 'Climbing Stairs',
    difficulty: 'Easy',
    patternId: 'dp',
    patternTitle: 'Dynamic Programming',
    companies: ['Amazon', 'Adobe', 'Google'],
    statement:
      'You are climbing a staircase taking n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?',
    signature: {
      functionName: 'climbStairs',
      params: [{ name: 'n', type: 'int' }],
      returnType: 'int',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    int climbStairs(int n) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int climbStairs(int n) {\n        return 0;\n    }\n}`,
      python: `class Solution:\n    def climbStairs(self, n: int) -> int:\n        return 0`,
    },
    examples: [
      { inputText: 'n = 2', outputText: '2', explanation: '1+1 or 2.' },
      { inputText: 'n = 3', outputText: '3', explanation: '1+1+1, 1+2, or 2+1.' },
    ],
    constraints: ['1 <= n <= 45'],
    sampleCases: [
      { args: [2], expected: 2 },
      { args: [3], expected: 3 },
      { args: [5], expected: 8 },
    ],
    hiddenCases: [
      { args: [1], expected: 1 },
      { args: [10], expected: 89 },
      { args: [20], expected: 10946 },
    ],
  },
  {
    problemId: 'max-subarray',
    title: 'Maximum Subarray',
    difficulty: 'Medium',
    patternId: 'dp',
    patternTitle: 'Dynamic Programming',
    companies: ['Google', 'Amazon', 'Apple', 'Microsoft'],
    statement:
      'Given an integer array nums, find the contiguous non-empty subarray with the largest sum, and return its sum.',
    signature: {
      functionName: 'maxSubArray',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int maxSubArray(int[] nums) {\n        return 0;\n    }\n}`,
      python: `class Solution:\n    def maxSubArray(self, nums: List[int]) -> int:\n        return 0`,
    },
    examples: [
      { inputText: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]', outputText: '6', explanation: 'Subarray [4, -1, 2, 1] has sum 6.' },
      { inputText: 'nums = [1]', outputText: '1' },
      { inputText: 'nums = [5, 4, -1, 7, 8]', outputText: '23' },
    ],
    constraints: ['1 <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
    sampleCases: [
      { args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6 },
      { args: [[1]], expected: 1 },
      { args: [[5, 4, -1, 7, 8]], expected: 23 },
    ],
    hiddenCases: [
      { args: [[-5, -2, -8]], expected: -2 },
      { args: [[-1, 2, 3, -4, 5]], expected: 6 },
    ],
  },
  {
    problemId: 'course-schedule',
    title: 'Course Schedule',
    difficulty: 'Medium',
    patternId: 'graphs',
    patternTitle: 'Graphs',
    companies: ['Amazon', 'Meta', 'Google', 'Uber'],
    statement:
      'There are numCourses courses labeled 0 to numCourses - 1. prerequisites[i] = [a, b] means you must take course b first before taking course a. Return true if it is possible to finish all courses (i.e., the prerequisite graph has no cycle).',
    signature: {
      functionName: 'canFinish',
      params: [
        { name: 'numCourses', type: 'int' },
        { name: 'prerequisites', type: 'int[][]' },
      ],
      returnType: 'boolean',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {\n        return false;\n    }\n};`,
      java: `class Solution {\n    public boolean canFinish(int numCourses, int[][] prerequisites) {\n        return false;\n    }\n}`,
      python: `class Solution:\n    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:\n        return False`,
    },
    examples: [
      { inputText: 'numCourses = 2, prerequisites = [[1, 0]]', outputText: 'true' },
      { inputText: 'numCourses = 2, prerequisites = [[1, 0], [0, 1]]', outputText: 'false', explanation: 'Cycle 0 <-> 1.' },
    ],
    constraints: ['1 <= numCourses <= 2000', '0 <= prerequisites.length <= 5000'],
    sampleCases: [
      { args: [2, [[1, 0]]], expected: true },
      { args: [2, [[1, 0], [0, 1]]], expected: false },
      { args: [4, [[1, 0], [2, 1], [3, 2]]], expected: true },
    ],
    hiddenCases: [
      { args: [3, []], expected: true },
      { args: [3, [[0, 1], [1, 2], [2, 0]]], expected: false },
    ],
  },
  {
    problemId: 'subsets',
    title: 'Subsets',
    difficulty: 'Medium',
    patternId: 'backtracking',
    patternTitle: 'Backtracking',
    companies: ['Meta', 'Amazon', 'Google'],
    statement:
      'Given an integer array nums of unique elements, return all possible subsets (the power set). The solution set must not contain duplicate subsets. Return the solution in any order.',
    signature: {
      functionName: 'subsets',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'list2d',
      unorderedOutput: 'nested',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    vector<vector<int>> subsets(vector<int>& nums) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public List<List<Integer>> subsets(int[] nums) {\n        return new ArrayList<>();\n    }\n}`,
      python: `class Solution:\n    def subsets(self, nums: List[int]) -> List[List[int]]:\n        return []`,
    },
    examples: [
      { inputText: 'nums = [1, 2, 3]', outputText: '[[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]' },
      { inputText: 'nums = [0]', outputText: '[[], [0]]' },
    ],
    constraints: ['1 <= nums.length <= 10', 'All numbers in nums are unique.'],
    sampleCases: [
      { args: [[1, 2, 3]], expected: [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]] },
      { args: [[0]], expected: [[], [0]] },
      { args: [[1, 2]], expected: [[], [1], [2], [1, 2]] },
    ],
    hiddenCases: [
      { args: [[-1, 5]], expected: [[], [-1], [5], [-1, 5]] },
    ],
  },
  {
    problemId: 'rightmost-node',
    title: 'Binary Tree Right Side View (Rightmost Node)',
    difficulty: 'Medium',
    patternId: 'bfs',
    patternTitle: 'Breadth-First Search',
    companies: ['Meta', 'Amazon', 'Bloomberg'],
    statement:
      'Given the root of a binary tree, imagine yourself standing on the right side of it. Return the values of the nodes you can see ordered from top to bottom (the rightmost node of each BFS level).',
    signature: {
      functionName: 'rightSideView',
      params: [{ name: 'root', type: 'TreeNode' }],
      returnType: 'int[]',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    vector<int> rightSideView(TreeNode* root) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public int[] rightSideView(TreeNode root) {\n        return new int[]{};\n    }\n}`,
      python: `class Solution:\n    def rightSideView(self, root: Optional[TreeNode]) -> List[int]:\n        return []`,
    },
    examples: [
      { inputText: 'root = [1, 2, 3, null, 5, null, 4]', outputText: '[1, 3, 4]' },
      { inputText: 'root = [1, null, 3]', outputText: '[1, 3]' },
      { inputText: 'root = []', outputText: '[]' },
    ],
    constraints: ['Number of nodes is in range [0, 100].', '-100 <= Node.val <= 100'],
    sampleCases: [
      { args: [[1, 2, 3, null, 5, null, 4]], expected: [1, 3, 4] },
      { args: [[1, null, 3]], expected: [1, 3] },
      { args: [[]], expected: [] },
    ],
    hiddenCases: [
      { args: [[1, 2, 3, 4]], expected: [1, 3, 4] },
      { args: [[7]], expected: [7] },
    ],
  },
  {
    problemId: 'prefix-matching',
    title: 'Prefix Matching (Trie Autocomplete)',
    difficulty: 'Medium',
    patternId: 'trie',
    patternTitle: 'Trie',
    companies: ['Google', 'Amazon', 'Uber'],
    statement:
      'Given a dictionary array of unique words and a target prefix string, return all words from words that start with prefix (in any order). Use a Trie or prefix scan cleanly.',
    signature: {
      functionName: 'prefixMatch',
      params: [
        { name: 'words', type: 'string[]' },
        { name: 'prefix', type: 'string' },
      ],
      returnType: 'string[]',
      unorderedOutput: 'flat',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    vector<string> prefixMatch(vector<string>& words, string prefix) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public String[] prefixMatch(String[] words, String prefix) {\n        return new String[]{};\n    }\n}`,
      python: `class Solution:\n    def prefixMatch(self, words: List[str], prefix: str) -> List[str]:\n        return []`,
    },
    examples: [
      { inputText: 'words = ["apple", "app", "apricot", "banana", "bat"], prefix = "ap"', outputText: '["app", "apple", "apricot"]' },
      { inputText: 'words = ["cat", "car"], prefix = "z"', outputText: '[]' },
    ],
    constraints: ['1 <= words.length <= 1000', 'All strings consist of lowercase English letters.'],
    sampleCases: [
      { args: [['apple', 'app', 'apricot', 'banana', 'bat'], 'ap'], expected: ['app', 'apple', 'apricot'] },
      { args: [['dog', 'deer', 'deal'], 'de'], expected: ['deal', 'deer'] },
      { args: [['cat', 'car'], 'z'], expected: [] },
    ],
    hiddenCases: [
      { args: [['code', 'coder', 'coding'], ''], expected: ['code', 'coder', 'coding'] },
      { args: [['a', 'ab', 'b'], 'ab'], expected: ['ab'] },
    ],
  },
  {
    problemId: 'subarray-sum-equals-k',
    title: 'Subarray Sum Equals K',
    difficulty: 'Medium',
    patternId: 'prefix-sum',
    patternTitle: 'Prefix Sum',
    companies: ['Meta', 'Google', 'Amazon'],
    statement:
      'Given an array of integers nums and an integer k, return the total number of contiguous subarrays whose sum equals k.',
    signature: {
      functionName: 'subarraySum',
      params: [
        { name: 'nums', type: 'int[]' },
        { name: 'k', type: 'int' },
      ],
      returnType: 'int',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    int subarraySum(vector<int>& nums, int k) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int subarraySum(int[] nums, int k) {\n        return 0;\n    }\n}`,
      python: `class Solution:\n    def subarraySum(self, nums: List[int], k: int) -> int:\n        return 0`,
    },
    examples: [
      { inputText: 'nums = [1, 1, 1], k = 2', outputText: '2' },
      { inputText: 'nums = [1, 2, 3], k = 3', outputText: '2' },
    ],
    constraints: ['1 <= nums.length <= 2 * 10^4', '-1000 <= nums[i] <= 1000'],
    sampleCases: [
      { args: [[1, 1, 1], 2], expected: 2 },
      { args: [[1, 2, 3], 3], expected: 2 },
      { args: [[1, -1, 0], 0], expected: 3 },
    ],
    hiddenCases: [
      { args: [[0, 0, 0], 0], expected: 6 },
      { args: [[-1, -1, 1], 0], expected: 1 },
    ],
  },
  {
    problemId: 'spiral-matrix',
    title: 'Spiral Matrix',
    difficulty: 'Medium',
    patternId: 'matrices',
    patternTitle: 'Matrices',
    companies: ['Google', 'Amazon', 'Microsoft', 'Apple'],
    statement:
      'Given an m × n matrix, return all elements of the matrix in clockwise spiral order.',
    signature: {
      functionName: 'spiralOrder',
      params: [{ name: 'matrix', type: 'int[][]' }],
      returnType: 'int[]',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    vector<int> spiralOrder(vector<vector<int>>& matrix) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public int[] spiralOrder(int[][] matrix) {\n        return new int[]{};\n    }\n}`,
      python: `class Solution:\n    def spiralOrder(self, matrix: List[List[int]]) -> List[int]:\n        return []`,
    },
    examples: [
      { inputText: 'matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]', outputText: '[1, 2, 3, 6, 9, 8, 7, 4, 5]' },
      { inputText: 'matrix = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]', outputText: '[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]' },
    ],
    constraints: ['1 <= m, n <= 10', '-100 <= matrix[i][j] <= 100'],
    sampleCases: [
      { args: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: [1, 2, 3, 6, 9, 8, 7, 4, 5] },
      { args: [[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]], expected: [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7] },
      { args: [[[7]]], expected: [7] },
    ],
    hiddenCases: [
      { args: [[[1, 2], [3, 4]]], expected: [1, 2, 4, 3] },
      { args: [[[1], [2], [3]]], expected: [1, 2, 3] },
    ],
  },
  {
    problemId: 'merge-intervals',
    title: 'Merge Intervals',
    difficulty: 'Medium',
    patternId: 'intervals',
    patternTitle: 'Intervals',
    companies: ['Google', 'Meta', 'Amazon', 'Bloomberg'],
    statement:
      'Given an array of intervals where intervals[i] = [start_i, end_i], merge all overlapping intervals and return an array of the non-overlapping intervals sorted by start time.',
    signature: {
      functionName: 'merge',
      params: [{ name: 'intervals', type: 'int[][]' }],
      returnType: 'int[][]',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    vector<vector<int>> merge(vector<vector<int>>& intervals) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public int[][] merge(int[][] intervals) {\n        return new int[][]{};\n    }\n}`,
      python: `class Solution:\n    def merge(self, intervals: List[List[int]]) -> List[List[int]]:\n        return []`,
    },
    examples: [
      { inputText: 'intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]', outputText: '[[1, 6], [8, 10], [15, 18]]' },
      { inputText: 'intervals = [[1, 4], [4, 5]]', outputText: '[[1, 5]]' },
    ],
    constraints: ['1 <= intervals.length <= 10^4', '0 <= start_i <= end_i <= 10^4'],
    sampleCases: [
      { args: [[[1, 3], [2, 6], [8, 10], [15, 18]]], expected: [[1, 6], [8, 10], [15, 18]] },
      { args: [[[1, 4], [4, 5]]], expected: [[1, 5]] },
      { args: [[[1, 4], [2, 3]]], expected: [[1, 4]] },
    ],
    hiddenCases: [
      { args: [[[4, 7], [1, 4]]], expected: [[1, 7]] },
      { args: [[[1, 2]]], expected: [[1, 2]] },
    ],
  },
  {
    problemId: 'single-number',
    title: 'Single Number',
    difficulty: 'Easy',
    patternId: 'bit-manipulation',
    patternTitle: 'Bit Manipulation',
    companies: ['Amazon', 'Google', 'Apple'],
    statement:
      'Given a non-empty array of integers nums, every element appears twice except for one. Find that single element in O(n) linear time and O(1) constant extra space using XOR.',
    signature: {
      functionName: 'singleNumber',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    int singleNumber(vector<int>& nums) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int singleNumber(int[] nums) {\n        return 0;\n    }\n}`,
      python: `class Solution:\n    def singleNumber(self, nums: List[int]) -> int:\n        return 0`,
    },
    examples: [
      { inputText: 'nums = [2, 2, 1]', outputText: '1' },
      { inputText: 'nums = [4, 1, 2, 1, 2]', outputText: '4' },
    ],
    constraints: ['1 <= nums.length <= 3 * 10^4', 'Every element appears twice except for one unique element.'],
    sampleCases: [
      { args: [[2, 2, 1]], expected: 1 },
      { args: [[4, 1, 2, 1, 2]], expected: 4 },
      { args: [[1]], expected: 1 },
    ],
    hiddenCases: [
      { args: [[-3, 5, -3]], expected: 5 },
      { args: [[0, 99, 0]], expected: 99 },
    ],
  },
  {
    problemId: 'missing-number',
    title: 'Missing Number',
    difficulty: 'Easy',
    patternId: 'bit-manipulation',
    patternTitle: 'Bit Manipulation',
    companies: ['Amazon', 'Microsoft', 'Apple'],
    statement:
      'Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range that is missing from the array.',
    signature: {
      functionName: 'missingNumber',
      params: [{ name: 'nums', type: 'int[]' }],
      returnType: 'int',
    },
    starters: {
      cpp: `class Solution {\npublic:\n    int missingNumber(vector<int>& nums) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int missingNumber(int[] nums) {\n        return 0;\n    }\n}`,
      python: `class Solution:\n    def missingNumber(self, nums: List[int]) -> int:\n        return 0`,
    },
    examples: [
      { inputText: 'nums = [3, 0, 1]', outputText: '2' },
      { inputText: 'nums = [0, 1]', outputText: '2' },
      { inputText: 'nums = [9, 6, 4, 2, 3, 5, 7, 0, 1]', outputText: '8' },
    ],
    constraints: ['1 <= nums.length <= 10^4', '0 <= nums[i] <= n', 'All numbers of nums are unique.'],
    sampleCases: [
      { args: [[3, 0, 1]], expected: 2 },
      { args: [[0, 1]], expected: 2 },
      { args: [[9, 6, 4, 2, 3, 5, 7, 0, 1]], expected: 8 },
    ],
    hiddenCases: [
      { args: [[0]], expected: 1 },
      { args: [[1]], expected: 0 },
    ],
  },
];
