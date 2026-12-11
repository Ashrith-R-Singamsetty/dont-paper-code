import { ChallengeTestCase, CodeLanguage, CodingChallengeSpec, ParamType, ReturnType } from './types';

function escapeCppStr(s: string): string {
  return JSON.stringify(s);
}

function escapeJavaStr(s: string): string {
  return JSON.stringify(s);
}

function usesListNode(spec: CodingChallengeSpec): boolean {
  return (
    spec.signature.returnType === 'ListNode' ||
    spec.signature.params.some((p) => p.type === 'ListNode')
  );
}

function usesTreeNode(spec: CodingChallengeSpec): boolean {
  return (
    spec.signature.returnType === 'TreeNode' ||
    spec.signature.params.some((p) => p.type === 'TreeNode')
  );
}

/* ============================================================================
 * C++17 BATCHED HARNESS
 * ============================================================================ */

function cppLiteral(val: unknown, type: ParamType | ReturnType): string {
  switch (type) {
    case 'int':
      return String(Number(val));
    case 'boolean':
      return val ? 'true' : 'false';
    case 'string':
      return `string(${escapeCppStr(String(val))})`;
    case 'int[]':
      return `vector<int>{${(val as number[]).join(', ')}}`;
    case 'string[]':
      return `vector<string>{${(val as string[]).map((s) => escapeCppStr(String(s))).join(', ')}}`;
    case 'int[][]':
    case 'list2d':
      return `vector<vector<int>>{${(val as number[][]).map((row) => `{${row.join(', ')}}`).join(', ')}}`;
    case 'ListNode':
      return `__dpc_make_list(vector<int>{${(val as number[]).join(', ')}})`;
    case 'TreeNode': {
      const arr = (val as Array<number | null>).map((x) => (x === null ? 'INT_MIN' : String(x)));
      return `__dpc_make_tree(vector<int>{${arr.join(', ')}})`;
    }
    case 'void_stdout':
      return '""';
  }
}

function cppType(type: ParamType | ReturnType): string {
  switch (type) {
    case 'int':
      return 'int';
    case 'boolean':
      return 'bool';
    case 'string':
      return 'string';
    case 'int[]':
      return 'vector<int>';
    case 'string[]':
      return 'vector<string>';
    case 'int[][]':
    case 'list2d':
      return 'vector<vector<int>>';
    case 'ListNode':
      return 'ListNode*';
    case 'TreeNode':
      return 'TreeNode*';
    case 'void_stdout':
      return 'void';
  }
}

function cppNormalizeExpr(expr: string, type: ReturnType, unordered?: 'flat' | 'nested'): string {
  if (!unordered) return expr;
  if (unordered === 'flat' && (type === 'int[]' || type === 'string[]')) {
    return `__dpc_sort_flat(${expr})`;
  }
  if (unordered === 'nested' && (type === 'int[][]' || type === 'list2d')) {
    return `__dpc_sort_nested(${expr})`;
  }
  return expr;
}

export function buildCppHarness(
  userCode: string,
  spec: CodingChallengeSpec,
  cases: ChallengeTestCase[]
): string {
  const needList = usesListNode(spec);
  const needTree = usesTreeNode(spec);
  const retType = spec.signature.returnType;
  const unordered = spec.signature.unorderedOutput;

  const listStruct = needList
    ? `
struct ListNode {
    int val;
    ListNode *next;
    ListNode() : val(0), next(nullptr) {}
    ListNode(int x) : val(x), next(nullptr) {}
    ListNode(int x, ListNode *next) : val(x), next(next) {}
};
ListNode* __dpc_make_list(const vector<int>& vals) {
    ListNode dummy(0);
    ListNode* cur = &dummy;
    for (int v : vals) { cur->next = new ListNode(v); cur = cur->next; }
    return dummy.next;
}
vector<int> __dpc_list_to_vec(ListNode* head) {
    vector<int> out;
    int guard = 0;
    while (head && guard++ < 10000) { out.push_back(head->val); head = head->next; }
    return out;
}
`
    : '';

  const treeStruct = needTree
    ? `
struct TreeNode {
    int val;
    TreeNode *left;
    TreeNode *right;
    TreeNode() : val(0), left(nullptr), right(nullptr) {}
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
    TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
};
TreeNode* __dpc_make_tree(const vector<int>& vals) {
    if (vals.empty() || vals[0] == INT_MIN) return nullptr;
    TreeNode* root = new TreeNode(vals[0]);
    queue<TreeNode*> q;
    q.push(root);
    size_t i = 1;
    while (!q.empty() && i < vals.size()) {
        TreeNode* cur = q.front(); q.pop();
        if (i < vals.size() && vals[i] != INT_MIN) { cur->left = new TreeNode(vals[i]); q.push(cur->left); }
        i++;
        if (i < vals.size() && vals[i] != INT_MIN) { cur->right = new TreeNode(vals[i]); q.push(cur->right); }
        i++;
    }
    return root;
}
string __dpc_tree_to_json(TreeNode* root) {
    if (!root) return "[]";
    vector<string> vals;
    queue<TreeNode*> q;
    q.push(root);
    int guard = 0;
    while (!q.empty() && guard++ < 10000) {
        TreeNode* cur = q.front(); q.pop();
        if (!cur) { vals.push_back("null"); }
        else { vals.push_back(to_string(cur->val)); q.push(cur->left); q.push(cur->right); }
    }
    while (!vals.empty() && vals.back() == "null") vals.pop_back();
    string s = "[";
    for (size_t i = 0; i < vals.size(); i++) { if (i) s += ","; s += vals[i]; }
    return s + "]";
}
`
    : '';

  const caseBlocks = cases
    .map((tc, idx) => {
      const argDecls = spec.signature.params
        .map((p, pIdx) => `        ${cppType(p.type)} arg${pIdx} = ${cppLiteral(tc.args[pIdx], p.type)};`)
        .join('\n');
      const callArgs = spec.signature.params.map((_, pIdx) => `arg${pIdx}`).join(', ');
      const expectedJson = JSON.stringify(tc.expected);

      if (retType === 'void_stdout') {
        return `    {
        cout << "__DPC_BEGIN__:${idx}\\n" << flush;
        try {
${argDecls}
            auto __t0 = chrono::steady_clock::now();
            Solution __sol;
            __sol.${spec.signature.functionName}(${callArgs});
            auto __t1 = chrono::steady_clock::now();
            double __ms = chrono::duration<double, milli>(__t1 - __t0).count();
            cout << "\\n__DPC_STDOUT_END__:${idx}|" << fixed << setprecision(2) << __ms << "\\n" << flush;
        } catch (const exception& e) {
            cout << "\\n__DPC_ERROR__:${idx}|" << e.what() << "\\n" << flush;
        } catch (...) {
            cout << "\\n__DPC_ERROR__:${idx}|Unknown runtime exception\\n" << flush;
        }
    }`;
      }

      let actualJsonExpr = `__dpc_json(res)`;
      let cmpBlock = '';

      if (retType === 'ListNode') {
        actualJsonExpr = `__dpc_json(__dpc_list_to_vec(res))`;
        cmpBlock = `        vector<int> __exp = ${cppLiteral(tc.expected, 'int[]')};
        bool __ok = (__dpc_list_to_vec(res) == __exp);`;
      } else if (retType === 'TreeNode') {
        actualJsonExpr = `__dpc_tree_to_json(res)`;
        cmpBlock = `        bool __ok = (${actualJsonExpr} == ${escapeCppStr(expectedJson)});`;
      } else {
        const expExpr = cppLiteral(tc.expected, retType);
        cmpBlock = `        ${cppType(retType)} __exp = ${expExpr};
        bool __ok = (${cppNormalizeExpr('res', retType, unordered)} == ${cppNormalizeExpr('__exp', retType, unordered)});`;
      }

      return `    {
        cout << "__DPC_BEGIN__:${idx}\\n" << flush;
        try {
${argDecls}
            auto __t0 = chrono::steady_clock::now();
            Solution __sol;
            auto res = __sol.${spec.signature.functionName}(${callArgs});
            auto __t1 = chrono::steady_clock::now();
            double __ms = chrono::duration<double, milli>(__t1 - __t0).count();
${cmpBlock}
            cout << "\\n__DPC_RESULT__:${idx}|" << (__ok ? 1 : 0) << "|" << fixed << setprecision(2) << __ms << "|" << ${actualJsonExpr} << "\\n" << flush;
        } catch (const exception& e) {
            cout << "\\n__DPC_ERROR__:${idx}|" << e.what() << "\\n" << flush;
        } catch (...) {
            cout << "\\n__DPC_ERROR__:${idx}|Unknown runtime exception\\n" << flush;
        }
    }`;
    })
    .join('\n');

  return `#include <iostream>
#include <iomanip>
#include <vector>
#include <string>
#include <algorithm>
#include <unordered_map>
#include <unordered_set>
#include <map>
#include <set>
#include <stack>
#include <queue>
#include <deque>
#include <cmath>
#include <climits>
#include <sstream>
#include <chrono>
#include <numeric>
#include <functional>
using namespace std;

${listStruct}
${treeStruct}

// --- User Solution ---
${userCode}
// --- End User Solution ---

string __dpc_escape(const string& s) {
    string out = "\\"";
    for (char c : s) {
        if (c == '\\\\') out += "\\\\\\\\";
        else if (c == '"') out += "\\\\\\"";
        else if (c == '\\n') out += "\\\\n";
        else if (c == '\\r') out += "\\\\r";
        else if (c == '\\t') out += "\\\\t";
        else out += c;
    }
    return out + "\\"";
}
string __dpc_json(int v) { return to_string(v); }
string __dpc_json(long long v) { return to_string(v); }
string __dpc_json(bool v) { return v ? "true" : "false"; }
string __dpc_json(const string& s) { return __dpc_escape(s); }
string __dpc_json(const vector<int>& v) {
    string s = "[";
    for (size_t i = 0; i < v.size(); i++) { if (i) s += ","; s += to_string(v[i]); }
    return s + "]";
}
string __dpc_json(const vector<string>& v) {
    string s = "[";
    for (size_t i = 0; i < v.size(); i++) { if (i) s += ","; s += __dpc_escape(v[i]); }
    return s + "]";
}
string __dpc_json(const vector<vector<int>>& v) {
    string s = "[";
    for (size_t i = 0; i < v.size(); i++) { if (i) s += ","; s += __dpc_json(v[i]); }
    return s + "]";
}
template <typename T>
vector<T> __dpc_sort_flat(vector<T> v) { sort(v.begin(), v.end()); return v; }
vector<vector<int>> __dpc_sort_nested(vector<vector<int>> v) {
    for (auto& r : v) sort(r.begin(), r.end());
    sort(v.begin(), v.end());
    return v;
}

int main() {
${caseBlocks}
    return 0;
}
`;
}

/* ============================================================================
 * JAVA 17 BATCHED HARNESS
 * ============================================================================ */

function javaLiteral(val: unknown, type: ParamType | ReturnType): string {
  switch (type) {
    case 'int':
      return String(Number(val));
    case 'boolean':
      return val ? 'true' : 'false';
    case 'string':
      return escapeJavaStr(String(val));
    case 'int[]':
      return `new int[]{${(val as number[]).join(', ')}}`;
    case 'string[]':
      return `new String[]{${(val as string[]).map((s) => escapeJavaStr(String(s))).join(', ')}}`;
    case 'int[][]':
      return `new int[][]{${(val as number[][]).map((row) => `{${row.join(', ')}}`).join(', ')}}`;
    case 'list2d': {
      const rows = (val as number[][]).map((row) => `Arrays.asList(${row.join(', ')})`);
      return `new ArrayList<>(Arrays.asList(${rows.join(', ')}))`;
    }
    case 'ListNode':
      return `__dpcMakeList(new int[]{${(val as number[]).join(', ')}})`;
    case 'TreeNode': {
      const arr = (val as Array<number | null>).map((x) => (x === null ? 'null' : String(x)));
      return `__dpcMakeTree(new Integer[]{${arr.join(', ')}})`;
    }
    case 'void_stdout':
      return '""';
  }
}

function javaType(type: ParamType | ReturnType): string {
  switch (type) {
    case 'int':
      return 'int';
    case 'boolean':
      return 'boolean';
    case 'string':
      return 'String';
    case 'int[]':
      return 'int[]';
    case 'string[]':
      return 'String[]';
    case 'int[][]':
      return 'int[][]';
    case 'list2d':
      return 'List<List<Integer>>';
    case 'ListNode':
      return 'ListNode';
    case 'TreeNode':
      return 'TreeNode';
    case 'void_stdout':
      return 'void';
  }
}

export function buildJavaHarness(
  userCode: string,
  spec: CodingChallengeSpec,
  cases: ChallengeTestCase[]
): string {
  const needList = usesListNode(spec);
  const needTree = usesTreeNode(spec);
  const retType = spec.signature.returnType;
  const unordered = spec.signature.unorderedOutput;

  // Allow users to write either `public class Solution` or `class Solution`
  const sanitizedUser = userCode.replace(/\bpublic\s+class\s+Solution\b/g, 'class Solution');

  const listClass = needList
    ? `
class ListNode {
    int val;
    ListNode next;
    ListNode() {}
    ListNode(int val) { this.val = val; }
    ListNode(int val, ListNode next) { this.val = val; this.next = next; }
}
`
    : '';

  const treeClass = needTree
    ? `
class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;
    TreeNode() {}
    TreeNode(int val) { this.val = val; }
    TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }
}
`
    : '';

  const listHelpers = needList
    ? `
    static ListNode __dpcMakeList(int[] vals) {
        ListNode dummy = new ListNode(0);
        ListNode cur = dummy;
        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }
        return dummy.next;
    }
    static int[] __dpcListToArr(ListNode head) {
        List<Integer> out = new ArrayList<>();
        int guard = 0;
        while (head != null && guard++ < 10000) { out.add(head.val); head = head.next; }
        int[] a = new int[out.size()];
        for (int i = 0; i < out.size(); i++) a[i] = out.get(i);
        return a;
    }
`
    : '';

  const treeHelpers = needTree
    ? `
    static TreeNode __dpcMakeTree(Integer[] vals) {
        if (vals.length == 0 || vals[0] == null) return null;
        TreeNode root = new TreeNode(vals[0]);
        Queue<TreeNode> q = new LinkedList<>();
        q.offer(root);
        int i = 1;
        while (!q.isEmpty() && i < vals.length) {
            TreeNode cur = q.poll();
            if (i < vals.length && vals[i] != null) { cur.left = new TreeNode(vals[i]); q.offer(cur.left); }
            i++;
            if (i < vals.length && vals[i] != null) { cur.right = new TreeNode(vals[i]); q.offer(cur.right); }
            i++;
        }
        return root;
    }
    static String __dpcTreeToJson(TreeNode root) {
        if (root == null) return "[]";
        List<String> vals = new ArrayList<>();
        Queue<TreeNode> q = new LinkedList<>();
        q.offer(root);
        int guard = 0;
        while (!q.isEmpty() && guard++ < 10000) {
            TreeNode cur = q.poll();
            if (cur == null) { vals.add("null"); }
            else { vals.add(String.valueOf(cur.val)); q.offer(cur.left); q.offer(cur.right); }
        }
        while (!vals.isEmpty() && vals.get(vals.size() - 1).equals("null")) vals.remove(vals.size() - 1);
        return "[" + String.join(",", vals) + "]";
    }
`
    : '';

  const caseBlocks = cases
    .map((tc, idx) => {
      const argDecls = spec.signature.params
        .map((p, pIdx) => `            ${javaType(p.type)} arg${pIdx} = ${javaLiteral(tc.args[pIdx], p.type)};`)
        .join('\n');
      const callArgs = spec.signature.params.map((_, pIdx) => `arg${pIdx}`).join(', ');
      const expectedJson = JSON.stringify(tc.expected);

      if (retType === 'void_stdout') {
        return `        {
            System.out.println("__DPC_BEGIN__:${idx}");
            System.out.flush();
            try {
${argDecls}
                long __t0 = System.nanoTime();
                Solution __sol = new Solution();
                __sol.${spec.signature.functionName}(${callArgs});
                double __ms = (System.nanoTime() - __t0) / 1_000_000.0;
                System.out.printf(Locale.US, "\\n__DPC_STDOUT_END__:${idx}|%.2f\\n", __ms);
                System.out.flush();
            } catch (Throwable e) {
                System.out.println("\\n__DPC_ERROR__:${idx}|" + e.getClass().getSimpleName() + ": " + String.valueOf(e.getMessage()));
                System.out.flush();
            }
        }`;
      }

      let actualExpr = `__dpcJson(res)`;
      let compareExpr = 'false';

      if (retType === 'int' || retType === 'boolean') {
        compareExpr = `res == ${javaLiteral(tc.expected, retType)}`;
      } else if (retType === 'string') {
        compareExpr = `Objects.equals(res, ${javaLiteral(tc.expected, 'string')})`;
      } else if (retType === 'int[]') {
        compareExpr =
          unordered === 'flat'
            ? `__dpcEqIntArrUnordered(res, ${javaLiteral(tc.expected, 'int[]')})`
            : `Arrays.equals(res, ${javaLiteral(tc.expected, 'int[]')})`;
      } else if (retType === 'string[]') {
        compareExpr =
          unordered === 'flat'
            ? `__dpcEqStrArrUnordered(res, ${javaLiteral(tc.expected, 'string[]')})`
            : `Arrays.equals(res, ${javaLiteral(tc.expected, 'string[]')})`;
      } else if (retType === 'int[][]') {
        compareExpr = `Arrays.deepEquals(res, ${javaLiteral(tc.expected, 'int[][]')})`;
      } else if (retType === 'list2d') {
        actualExpr = `__dpcJsonList2d(res)`;
        compareExpr =
          unordered === 'nested'
            ? `__dpcEqList2dUnordered(res, ${javaLiteral(tc.expected, 'list2d')})`
            : `Objects.equals(res, ${javaLiteral(tc.expected, 'list2d')})`;
      } else if (retType === 'ListNode') {
        actualExpr = `__dpcJson(__dpcListToArr(res))`;
        compareExpr = `Arrays.equals(__dpcListToArr(res), ${javaLiteral(tc.expected, 'int[]')})`;
      } else if (retType === 'TreeNode') {
        actualExpr = `__dpcTreeToJson(res)`;
        compareExpr = `__dpcTreeToJson(res).equals(${escapeJavaStr(expectedJson)})`;
      }

      return `        {
            System.out.println("__DPC_BEGIN__:${idx}");
            System.out.flush();
            try {
${argDecls}
                long __t0 = System.nanoTime();
                Solution __sol = new Solution();
                ${javaType(retType)} res = __sol.${spec.signature.functionName}(${callArgs});
                double __ms = (System.nanoTime() - __t0) / 1_000_000.0;
                boolean __ok = ${compareExpr};
                System.out.printf(Locale.US, "\\n__DPC_RESULT__:${idx}|%d|%.2f|%s\\n", __ok ? 1 : 0, __ms, ${actualExpr});
                System.out.flush();
            } catch (Throwable e) {
                System.out.println("\\n__DPC_ERROR__:${idx}|" + e.getClass().getSimpleName() + ": " + String.valueOf(e.getMessage()));
                System.out.flush();
            }
        }`;
    })
    .join('\n');

  return `import java.util.*;

${listClass}
${treeClass}

// --- User Solution ---
${sanitizedUser}
// --- End User Solution ---

public class Main {
${listHelpers}
${treeHelpers}
    static String __dpcEscape(String s) {
        if (s == null) return "null";
        StringBuilder sb = new StringBuilder("\\"");
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '\\\\') sb.append("\\\\\\\\");
            else if (c == '"') sb.append("\\\\\\"");
            else if (c == '\\n') sb.append("\\\\n");
            else if (c == '\\r') sb.append("\\\\r");
            else if (c == '\\t') sb.append("\\\\t");
            else sb.append(c);
        }
        return sb.append("\\"").toString();
    }
    static String __dpcJson(int v) { return String.valueOf(v); }
    static String __dpcJson(boolean v) { return v ? "true" : "false"; }
    static String __dpcJson(String s) { return __dpcEscape(s); }
    static String __dpcJson(int[] a) {
        if (a == null) return "null";
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < a.length; i++) { if (i > 0) sb.append(","); sb.append(a[i]); }
        return sb.append("]").toString();
    }
    static String __dpcJson(String[] a) {
        if (a == null) return "null";
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < a.length; i++) { if (i > 0) sb.append(","); sb.append(__dpcEscape(a[i])); }
        return sb.append("]").toString();
    }
    static String __dpcJson(int[][] a) {
        if (a == null) return "null";
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < a.length; i++) { if (i > 0) sb.append(","); sb.append(__dpcJson(a[i])); }
        return sb.append("]").toString();
    }
    static String __dpcJsonList2d(List<List<Integer>> a) {
        if (a == null) return "null";
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < a.size(); i++) {
            if (i > 0) sb.append(",");
            sb.append("[");
            List<Integer> row = a.get(i);
            for (int j = 0; j < row.size(); j++) { if (j > 0) sb.append(","); sb.append(row.get(j)); }
            sb.append("]");
        }
        return sb.append("]").toString();
    }
    static boolean __dpcEqIntArrUnordered(int[] a, int[] b) {
        if (a == null || b == null || a.length != b.length) return false;
        int[] ca = Arrays.copyOf(a, a.length);
        int[] cb = Arrays.copyOf(b, b.length);
        Arrays.sort(ca); Arrays.sort(cb);
        return Arrays.equals(ca, cb);
    }
    static boolean __dpcEqStrArrUnordered(String[] a, String[] b) {
        if (a == null || b == null || a.length != b.length) return false;
        String[] ca = Arrays.copyOf(a, a.length);
        String[] cb = Arrays.copyOf(b, b.length);
        Arrays.sort(ca); Arrays.sort(cb);
        return Arrays.equals(ca, cb);
    }
    static boolean __dpcEqList2dUnordered(List<List<Integer>> a, List<List<Integer>> b) {
        if (a == null || b == null || a.size() != b.size()) return false;
        List<String> sa = new ArrayList<>(), sb = new ArrayList<>();
        for (List<Integer> r : a) { List<Integer> c = new ArrayList<>(r); Collections.sort(c); sa.add(c.toString()); }
        for (List<Integer> r : b) { List<Integer> c = new ArrayList<>(r); Collections.sort(c); sb.add(c.toString()); }
        Collections.sort(sa); Collections.sort(sb);
        return sa.equals(sb);
    }

    public static void main(String[] args) {
${caseBlocks}
    }
}
`;
}

/* ============================================================================
 * PYTHON 3 BATCHED HARNESS
 * ============================================================================ */

export function buildPythonHarness(
  userCode: string,
  spec: CodingChallengeSpec,
  cases: ChallengeTestCase[]
): string {
  const needList = usesListNode(spec);
  const needTree = usesTreeNode(spec);
  const retType = spec.signature.returnType;
  const unordered = spec.signature.unorderedOutput ?? '';
  const pyMethod = spec.signature.pythonMethodName || spec.signature.functionName;
  const paramTypesJson = JSON.stringify(spec.signature.params.map((p) => p.type));
  const casesJson = JSON.stringify(cases.map((c) => ({ args: c.args, expected: c.expected })));

  const listDef = needList
    ? `
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def __dpc_make_list(vals):
    dummy = ListNode(0)
    cur = dummy
    for v in vals:
        cur.next = ListNode(v)
        cur = cur.next
    return dummy.next

def __dpc_list_to_arr(head):
    out = []
    guard = 0
    while head is not None and guard < 10000:
        out.append(head.val)
        head = head.next
        guard += 1
    return out
`
    : '';

  const treeDef = needTree
    ? `
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def __dpc_make_tree(vals):
    if not vals or vals[0] is None:
        return None
    root = TreeNode(vals[0])
    q = collections.deque([root])
    i = 1
    while q and i < len(vals):
        cur = q.popleft()
        if i < len(vals) and vals[i] is not None:
            cur.left = TreeNode(vals[i])
            q.append(cur.left)
        i += 1
        if i < len(vals) and vals[i] is not None:
            cur.right = TreeNode(vals[i])
            q.append(cur.right)
        i += 1
    return root

def __dpc_tree_to_arr(root):
    if root is None:
        return []
    out = []
    q = collections.deque([root])
    guard = 0
    while q and guard < 10000:
        cur = q.popleft()
        guard += 1
        if cur is None:
            out.append(None)
        else:
            out.append(cur.val)
            q.append(cur.left)
            q.append(cur.right)
    while out and out[-1] is None:
        out.pop()
    return out
`
    : '';

  return `from typing import List, Optional, Dict, Set, Tuple
from abc import ABC, abstractmethod
import json, time, collections, heapq, math, bisect, sys
sys.setrecursionlimit(20000)

${listDef}
${treeDef}

# --- User Solution ---
${userCode}
# --- End User Solution ---

def __dpc_convert_arg(val, t):
    if t == "ListNode":
        return __dpc_make_list(val)
    if t == "TreeNode":
        return __dpc_make_tree(val)
    if isinstance(val, list):
        return json.loads(json.dumps(val))
    return val

def __dpc_serialize(val, t):
    if t == "ListNode":
        return __dpc_list_to_arr(val)
    if t == "TreeNode":
        return __dpc_tree_to_arr(val)
    return val

def __dpc_compare(actual, expected, unordered):
    if unordered == "flat" and isinstance(actual, list) and isinstance(expected, list):
        try:
            return sorted(actual) == sorted(expected)
        except Exception:
            return False
    if unordered == "nested" and isinstance(actual, list) and isinstance(expected, list):
        try:
            sa = sorted(sorted(r) for r in actual)
            sb = sorted(sorted(r) for r in expected)
            return sa == sb
        except Exception:
            return False
    return actual == expected

def __dpc_main():
    param_types = json.loads(${JSON.stringify(paramTypesJson)})
    cases = json.loads(${JSON.stringify(casesJson)})
    ret_type = ${JSON.stringify(retType)}
    unordered = ${JSON.stringify(unordered)}

    for idx, tc in enumerate(cases):
        print(f"__DPC_BEGIN__:{idx}", flush=True)
        try:
            args = [__dpc_convert_arg(a, t) for a, t in zip(tc["args"], param_types)]
            sol = Solution()
            fn = getattr(sol, ${JSON.stringify(pyMethod)}, None) or getattr(sol, ${JSON.stringify(spec.signature.functionName)})
            t0 = time.perf_counter()
            res = fn(*args)
            ms = (time.perf_counter() - t0) * 1000.0
            if ret_type == "void_stdout":
                print(f"\\n__DPC_STDOUT_END__:{idx}|{ms:.2f}", flush=True)
            else:
                ser = __dpc_serialize(res, ret_type)
                ok = __dpc_compare(ser, tc["expected"], unordered)
                print(f"\\n__DPC_RESULT__:{idx}|{1 if ok else 0}|{ms:.2f}|{json.dumps(ser, separators=(',', ':'))}", flush=True)
        except Exception as exc:
            print(f"\\n__DPC_ERROR__:{idx}|{type(exc).__name__}: {exc}", flush=True)

if __name__ == "__main__":
    __dpc_main()
`;
}

export function buildBatchedHarness(
  language: CodeLanguage,
  userCode: string,
  spec: CodingChallengeSpec,
  cases: ChallengeTestCase[]
): string {
  switch (language) {
    case 'cpp':
      return buildCppHarness(userCode, spec, cases);
    case 'java':
      return buildJavaHarness(userCode, spec, cases);
    case 'python':
      return buildPythonHarness(userCode, spec, cases);
  }
}
