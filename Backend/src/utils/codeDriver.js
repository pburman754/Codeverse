/**
 * codeDriver.js
 *
 * Ports the Java driver-code injection logic to JavaScript.
 * Used by /run, /execute, and /submit endpoints to wrap user code
 * in a test harness before sending to the code execution server.
 */

// ─── Python driver injection ───────────────────────────────────────────────────
function buildPythonCode(userCode, functionName) {
    const imports = 'import sys, json\nfrom typing import List, Optional\n\n';
    const driver = `if __name__ == '__main__':
    try:
        test_cases = json.loads(sys.stdin.read())
        sol = Solution()
        results = []
        for tc in test_cases:
            if isinstance(tc, dict):
                result = sol.${functionName}(**tc)
            elif isinstance(tc, list):
                result = sol.${functionName}(*tc)
            else:
                result = sol.${functionName}(tc)
            if result is None:
                if isinstance(tc, dict):
                    results.append(list(tc.values())[0])
                elif isinstance(tc, list):
                    results.append(tc[0])
                else:
                    results.append(tc)
            else:
                results.append(result)
        print(json.dumps(results))
    except Exception as e:
        print(str(e), file=sys.stderr)
`;
    return imports + userCode + '\n\n' + driver;
}

// ─── JavaScript driver injection ───────────────────────────────────────────────
function buildJavaScriptCode(userCode, functionName) {
    const driver = `

const fs = require('fs');
try {
    const input = fs.readFileSync(0, 'utf-8');
    if (input) {
        const testCases = JSON.parse(input);
        const results = testCases.map(tc => {
            let args;
            if (Array.isArray(tc)) args = tc;
            else if (typeof tc === 'object' && tc !== null) args = Object.values(tc);
            else args = [tc];
            const res = ${functionName}(...args);
            return res === undefined ? args[0] : res;
        });
        console.log(JSON.stringify(results));
    }
} catch (e) {
    console.error(e.message);
}
`;
    return userCode + driver;
}

// ─── Java driver injection ─────────────────────────────────────────────────────
function buildJavaCode(userCode, testCases, functionName) {
    // Extract return type
    const methodPattern = new RegExp(`(?:public\\s+)?(?:static\\s+)?(\\w+(?:\\[\\])?(?:<[^>]+>)?)\\s+${functionName}\\s*\\(`);
    const methodMatch = userCode.match(methodPattern);
    const returnType = methodMatch ? methodMatch[1] : 'Object';

    // Extract parameter names and types
    const paramPattern = new RegExp(`${functionName}\\s*\\(([^)]*)\\)`);
    const paramMatch = userCode.match(paramPattern);
    const paramNames = [];
    const paramTypes = [];

    if (paramMatch && paramMatch[1].trim()) {
        const params = paramMatch[1].split(',');
        for (const param of params) {
            const parts = param.trim().split(/\s+/);
            if (parts.length >= 2) {
                paramTypes.push(parts[0]);
                paramNames.push(parts[1]);
            }
        }
    }

    let sb = '';
    sb += 'import java.util.*;\n';
    sb += 'import java.util.stream.*;\n\n';
    sb += userCode.replace('public class Solution', 'class Solution');
    sb += '\n\n';
    sb += 'public class Main {\n';
    sb += '    public static void main(String[] args) {\n';
    sb += '        Solution sol = new Solution();\n';
    sb += '        List<Object> results = new ArrayList<>();\n';

    for (const tcObj of testCases) {
        sb += '        try {\n';
        const callArgs = [];

        if (Array.isArray(tcObj)) {
            for (let i = 0; i < paramNames.length; i++) {
                if (i >= tcObj.length) break;
                const name = paramNames[i];
                const type = paramTypes[i];
                const value = tcObj[i];
                const varName = `${name}_${Date.now()}${Math.random().toString(36).slice(2, 6)}`;
                callArgs.push(varName);
                sb += `            ${type} ${varName} = ${convertToJavaLiteral(value, type)};\n`;
            }
        } else if (tcObj && typeof tcObj === 'object') {
            for (let i = 0; i < paramNames.length; i++) {
                const name = paramNames[i];
                const type = paramTypes[i];
                const value = tcObj[name];
                const varName = `${name}_${Date.now()}${Math.random().toString(36).slice(2, 6)}`;
                callArgs.push(varName);
                sb += `            ${type} ${varName} = ${convertToJavaLiteral(value, type)};\n`;
            }
        }

        if (returnType === 'void') {
            sb += `            sol.${functionName}(${callArgs.join(', ')});\n`;
            if (callArgs.length > 0) {
                sb += `            results.add(${callArgs[0]});\n`;
            } else {
                sb += `            results.add("null");\n`;
            }
        } else {
            sb += `            Object result = sol.${functionName}(${callArgs.join(', ')});\n`;
            sb += `            results.add(result);\n`;
        }

        sb += '        } catch (Exception e) {\n';
        sb += '            e.printStackTrace();\n';
        sb += '            results.add(null);\n';
        sb += '        }\n';
    }

    sb += '        printJson(results);\n';
    sb += '    }\n\n';
    sb += `    private static void printJson(List<Object> list) {
        System.out.print("[");
        for (int i = 0; i < list.size(); i++) {
            if (i > 0) System.out.print(",");
            Object obj = list.get(i);
            printObject(obj);
        }
        System.out.println("]");
    }

    private static void printObject(Object obj) {
        if (obj == null) System.out.print("null");
        else if (obj instanceof Integer || obj instanceof Boolean || obj instanceof Long || obj instanceof Double)
            System.out.print(obj);
        else if (obj instanceof String) System.out.print("\\"" + obj + "\\"");
        else if (obj.getClass().isArray()) {
            if (obj instanceof int[]) System.out.print(Arrays.toString((int[])obj));
            else if (obj instanceof long[]) System.out.print(Arrays.toString((long[])obj));
            else if (obj instanceof double[]) System.out.print(Arrays.toString((double[])obj));
            else if (obj instanceof boolean[]) System.out.print(Arrays.toString((boolean[])obj));
            else if (obj instanceof Object[]) {
                Object[] arr = (Object[]) obj;
                System.out.print("[");
                for (int k = 0; k < arr.length; k++) {
                    if (k > 0) System.out.print(",");
                    printObject(arr[k]);
                }
                System.out.print("]");
            } else System.out.print("null");
        } else if (obj instanceof List) {
            List<?> list = (List<?>) obj;
            System.out.print("[");
            for (int k = 0; k < list.size(); k++) {
                if (k > 0) System.out.print(",");
                printObject(list.get(k));
            }
            System.out.print("]");
        } else {
            System.out.print("\\"" + obj.toString() + "\\"");
        }
    }
}
`;
    return sb;
}

function convertToJavaLiteral(value, type) {
    if (value === null || value === undefined) return 'null';
    if (type === 'int' || type === 'Integer') return String(value);
    if (type === 'boolean' || type === 'Boolean') return String(value);
    if (type === 'String') return `"${value}"`;
    if (type === 'int[]') {
        if (Array.isArray(value)) return `new int[] {${value.join(', ')}}`;
    }
    if (type === 'char[]') {
        if (Array.isArray(value)) return `new char[] {${value.map(c => `'${c}'`).join(', ')}}`;
    }
    return 'null';
}

// ─── C++ driver injection ──────────────────────────────────────────────────────
function buildCppCode(userCode, testCases, functionName) {
    // Extract parameter names and types (simplified)
    const paramPattern = new RegExp(`${functionName}\\s*\\(([^)]*)\\)`);
    const paramMatch = userCode.match(paramPattern);
    const paramNames = [];
    const paramTypes = [];

    if (paramMatch && paramMatch[1].trim()) {
        const params = paramMatch[1].split(',');
        for (const param of params) {
            const p = param.trim();
            const spaceIdx = p.lastIndexOf(' ');
            if (spaceIdx > 0) {
                paramTypes.push(p.substring(0, spaceIdx).trim());
                paramNames.push(p.substring(spaceIdx + 1).trim());
            }
        }
    }

    let sb = '';
    sb += '#include <iostream>\n';
    sb += '#include <vector>\n';
    sb += '#include <string>\n';
    sb += '#include <algorithm>\n';
    sb += '#include <map>\n';
    sb += '#include <unordered_map>\n';
    sb += '#include <set>\n';
    sb += '#include <unordered_set>\n';
    sb += 'using namespace std;\n\n';

    sb += 'template <typename T> void printVal(const T& val) { cout << val; }\n';
    sb += 'void printVal(const string& val) { cout << "\\"" << val << "\\""; }\n';
    sb += 'template <typename T> void printVal(const vector<T>& v) {\n';
    sb += '    cout << "[";\n';
    sb += '    for(size_t i=0; i<v.size(); ++i) { if(i>0) cout << ","; printVal(v[i]); }\n';
    sb += '    cout << "]";\n';
    sb += '}\n\n';

    sb += userCode + '\n\n';
    sb += 'int main() {\n';
    sb += '    Solution sol;\n';
    sb += '    cout << "[";\n';

    for (let i = 0; i < testCases.length; i++) {
        const tcObj = testCases[i];
        if (i > 0) sb += '    cout << ",";\n';

        sb += '    {\n';
        const callArgs = [];

        const params = Array.isArray(tcObj) ? tcObj : Object.values(tcObj || {});
        for (let j = 0; j < paramNames.length; j++) {
            if (j >= params.length) break;
            const name = paramNames[j];
            const rawType = (paramTypes[j] || '').replace(/const/g, '').replace(/&/g, '').trim();
            const value = Array.isArray(tcObj) ? tcObj[j] : tcObj[paramNames[j]];
            sb += `        ${rawType} ${name} = ${convertToCppLiteral(value, rawType)};\n`;
            callArgs.push(name);
        }

        sb += `        printVal(sol.${functionName}(${callArgs.join(', ')}));\n`;
        sb += '    }\n';
    }

    sb += '    cout << "]" << endl;\n';
    sb += '    return 0;\n';
    sb += '}\n';

    return sb;
}

function convertToCppLiteral(value, type) {
    if (value === null || value === undefined) return '0';
    if (type && type.includes('vector')) {
        if (Array.isArray(value)) return `{${value.join(', ')}}`;
    }
    if (type === 'string' || type === 'std::string') return `"${value}"`;
    if (type === 'bool') return String(value).toLowerCase();
    return String(value);
}

// ─── Dispatcher ────────────────────────────────────────────────────────────────
/**
 * Build the final executable code for a given language.
 * @param {string} userCode  - Raw user code
 * @param {string} language  - 'python' | 'javascript' | 'java' | 'cpp'
 * @param {Array}  testCases - Parsed test-case objects (for Java/C++ static generation)
 * @param {string} functionName
 * @returns {{ finalCode: string, stdin: string }}
 *   stdin is the JSON-serialised array of test cases piped to the process
 */
function buildDriverCode(userCode, language, testCases, functionName) {
    const fn = functionName || 'solve';
    const stdinPayload = JSON.stringify(testCases);

    let finalCode;
    const lang = (language || '').toLowerCase();

    if (lang === 'python') {
        finalCode = buildPythonCode(userCode, fn);
    } else if (lang === 'javascript') {
        finalCode = buildJavaScriptCode(userCode, fn);
    } else if (lang === 'java') {
        finalCode = buildJavaCode(userCode, testCases, fn);
    } else if (lang === 'cpp' || lang === 'c++') {
        finalCode = buildCppCode(userCode, testCases, fn);
    } else {
        finalCode = userCode;
    }

    return { finalCode, stdin: stdinPayload };
}

module.exports = { buildDriverCode };
