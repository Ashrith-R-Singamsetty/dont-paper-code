import { CodeLanguage, CodingChallengeSpec } from '../../services/codeExecution/types';
import { CHALLENGES_WAVE_1A } from './challengesWave1A';
import { CHALLENGES_WAVE_1B } from './challengesWave1B';
import { FOUNDATIONS_PATTERN_CHALLENGES } from './foundationsPatterns';
import { FOUNDATIONS_CORE_A } from './foundationsCoreA';
import { FOUNDATIONS_CORE_B } from './foundationsCoreB';

export const DSA_CODING_CHALLENGES: CodingChallengeSpec[] = [
  ...CHALLENGES_WAVE_1A.map((c) => ({ ...c, track: 'dsa' as const })),
  ...CHALLENGES_WAVE_1B.map((c) => ({ ...c, track: 'dsa' as const })),
];

export const FOUNDATIONS_CODING_CHALLENGES: CodingChallengeSpec[] = [
  ...FOUNDATIONS_CORE_A,
  ...FOUNDATIONS_CORE_B,
  ...FOUNDATIONS_PATTERN_CHALLENGES,
];

export const CODING_CHALLENGES: CodingChallengeSpec[] = [
  ...FOUNDATIONS_CODING_CHALLENGES,
  ...DSA_CODING_CHALLENGES,
];

export const CHALLENGE_BY_ID: Record<string, CodingChallengeSpec> = Object.fromEntries(
  CODING_CHALLENGES.map((c) => [c.problemId, c])
);

export const FREE_SCRATCHPAD_STARTERS: Record<CodeLanguage, string> = {
  cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    // Free C++17 Scratchpad — read from stdin or print directly!
    string name;
    if (getline(cin, name) && !name.empty()) {
        cout << "Hello, " << name << " from C++17!\\n";
    } else {
        cout << "Hello from C++17 Scratchpad!\\n";
    }
    return 0;
}
`,
  java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        // Free Java 17 Scratchpad — read from stdin or print directly!
        Scanner sc = new Scanner(System.in);
        if (sc.hasNextLine()) {
            String name = sc.nextLine();
            System.out.println("Hello, " + name + " from Java!");
        } else {
            System.out.println("Hello from Java Scratchpad!");
        }
    }
}
`,
  python: `import sys

# Free Python 3 Scratchpad — read from stdin or print directly!
data = sys.stdin.read().strip()
if data:
    print(f"Hello, {data} from Python 3!")
else:
    print("Hello from Python 3 Scratchpad!")
`,
};
