#!/usr/bin/env python3
"""
国投高新 2027届校招（运营管理岗·数字化转型方向）在线模拟笔试服务
提供静态网页托管 + 多语言 ACM 模式代码评测（Python / C++ / Java / JS） + SQLite 实时判题
"""

import json
import os
import shutil
import sqlite3
import subprocess
import sys
import tempfile
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

BASE_DIR = Path(__file__).resolve().parent
PUBLIC_DIR = BASE_DIR / "public"
PORT = int(os.environ.get("PORT", "8765"))

# Ensure Homebrew paths are visible for node/compilers on macOS
EXTRA_PATHS = ["/opt/homebrew/bin", "/usr/local/bin", "/usr/bin", "/bin"]
ENV_PATH = ":".join(EXTRA_PATHS + [os.environ.get("PATH", "")])


def find_bin(name: str):
    return shutil.which(name, path=ENV_PATH)


def normalize_output(text: str) -> str:
    if text is None:
        return ""
    lines = text.replace("\r\n", "\n").replace("\r", "\n").split("\n")
    # Strip trailing spaces on each line and trailing blank lines (standard ACM OJ rule)
    lines = [line.rstrip() for line in lines]
    while lines and lines[-1] == "":
        lines.pop()
    return "\n".join(lines)


def _check_java_available():
    javac_bin = find_bin("javac")
    java_bin = find_bin("java")
    if not javac_bin or not java_bin:
        return False
    try:
        r = subprocess.run([javac_bin, "-version"], capture_output=True, text=True, timeout=3)
        return r.returncode == 0
    except Exception:
        return False


_CACHED_CAPABILITIES = None


def get_runtime_capabilities():
    global _CACHED_CAPABILITIES
    if _CACHED_CAPABILITIES is None:
        _CACHED_CAPABILITIES = {
            "python": bool(find_bin("python3")),
            "cpp": bool(find_bin("g++") or find_bin("clang++")),
            "java": _check_java_available(),
            "javascript": bool(find_bin("node")),
            "sql": True,  # Built-in sqlite3 module
        }
    return _CACHED_CAPABILITIES


def run_acm_code(language: str, code: str, test_cases: list):
    if not code or not code.strip():
        return {"ok": False, "error": "代码为空，请编写程序后再运行。"}

    if not isinstance(test_cases, list) or not test_cases:
        return {"ok": False, "error": "未提供测试用例。"}

    env = os.environ.copy()
    env["PATH"] = ENV_PATH

    with tempfile.TemporaryDirectory(prefix="sdic_judge_") as tmpdir:
        tmp_path = Path(tmpdir)
        cmd = None

        if language == "python":
            py_bin = find_bin("python3")
            if not py_bin:
                return {"ok": False, "error": "未检测到 python3 运行环境。"}
            src = tmp_path / "solution.py"
            src.write_text(code, encoding="utf-8")
            cmd = [py_bin, str(src)]

        elif language == "javascript":
            node_bin = find_bin("node")
            if not node_bin:
                return {"ok": False, "error": "未检测到 Node.js 运行环境。"}
            src = tmp_path / "solution.js"
            src.write_text(code, encoding="utf-8")
            cmd = [node_bin, str(src)]

        elif language == "cpp":
            cxx_bin = find_bin("g++") or find_bin("clang++")
            if not cxx_bin:
                return {"ok": False, "error": "未检测到 g++ / clang++ 编译器。"}
            src = tmp_path / "main.cpp"
            exe = tmp_path / "main_bin"
            src.write_text(code, encoding="utf-8")
            try:
                comp = subprocess.run(
                    [cxx_bin, "-O2", "-std=c++17", str(src), "-o", str(exe)],
                    capture_output=True,
                    text=True,
                    timeout=12,
                    env=env,
                )
            except subprocess.TimeoutExpired:
                return {"ok": False, "compileError": "C++ 编译超时（>12s）。"}
            if comp.returncode != 0:
                return {"ok": False, "compileError": comp.stderr or comp.stdout or "C++ 编译失败"}
            cmd = [str(exe)]

        elif language == "java":
            if not get_runtime_capabilities()["java"]:
                return {
                    "ok": False,
                    "error": "本机尚未安装 JDK（macOS 默认 /usr/bin/javac 仅为占位符）。建议切换为 Python 3 / C++ 17 / JavaScript 运行，或安装 OpenJDK 后重启服务。",
                }
            javac_bin = find_bin("javac")
            java_bin = find_bin("java")
            src = tmp_path / "Main.java"
            src.write_text(code, encoding="utf-8")
            try:
                comp = subprocess.run(
                    [javac_bin, "-encoding", "UTF-8", str(src)],
                    capture_output=True,
                    text=True,
                    timeout=15,
                    env=env,
                )
            except subprocess.TimeoutExpired:
                return {"ok": False, "compileError": "Java 编译超时（>15s）。"}
            if comp.returncode != 0:
                return {"ok": False, "compileError": comp.stderr or comp.stdout or "Java 编译失败（请确保主类名为 public class Main）"}
            cmd = [java_bin, "-Xmx256m", "-cp", str(tmp_path), "Main"]

        else:
            return {"ok": False, "error": f"不支持的编程语言: {language}"}

        results = []
        passed_count = 0

        for idx, tc in enumerate(test_cases):
            tc_input = str(tc.get("input", ""))
            expected = str(tc.get("expected", ""))
            is_hidden = bool(tc.get("hidden", False))

            start = time.perf_counter()
            try:
                proc = subprocess.run(
                    cmd,
                    input=tc_input,
                    capture_output=True,
                    text=True,
                    timeout=2.5,
                    env=env,
                )
                elapsed_ms = round((time.perf_counter() - start) * 1000, 1)
                actual_norm = normalize_output(proc.stdout)
                expected_norm = normalize_output(expected)
                passed = proc.returncode == 0 and actual_norm == expected_norm
                if passed:
                    passed_count += 1
                status = "AC" if passed else ("RE" if proc.returncode != 0 else "WA")
                results.append(
                    {
                        "index": idx + 1,
                        "hidden": is_hidden,
                        "status": status,
                        "passed": passed,
                        "timeMs": elapsed_ms,
                        "input": "[隐藏用例]" if is_hidden else tc_input,
                        "expected": "[隐藏用例]" if is_hidden else expected_norm,
                        "actual": actual_norm if not is_hidden else ("输出一致" if passed else "与期望输出不一致"),
                        "stderr": (proc.stderr or "")[:600],
                    }
                )
            except subprocess.TimeoutExpired:
                elapsed_ms = round((time.perf_counter() - start) * 1000, 1)
                results.append(
                    {
                        "index": idx + 1,
                        "hidden": is_hidden,
                        "status": "TLE",
                        "passed": False,
                        "timeMs": elapsed_ms,
                        "input": "[隐藏用例]" if is_hidden else tc_input,
                        "expected": "[隐藏用例]" if is_hidden else normalize_output(expected),
                        "actual": "",
                        "stderr": "运行超时（Time Limit Exceeded > 2500ms），请检查死循环或算法时间复杂度。",
                    }
                )
            except Exception as exc:
                results.append(
                    {
                        "index": idx + 1,
                        "hidden": is_hidden,
                        "status": "RE",
                        "passed": False,
                        "timeMs": 0,
                        "input": "[隐藏用例]" if is_hidden else tc_input,
                        "expected": "[隐藏用例]" if is_hidden else normalize_output(expected),
                        "actual": "",
                        "stderr": str(exc),
                    }
                )

        total = len(test_cases)
        return {
            "ok": True,
            "passed": passed_count,
            "total": total,
            "allPassed": passed_count == total,
            "results": results,
        }


def run_sql_judge(schema_sql: str, user_sql: str, expected_sql: str):
    if not user_sql or not user_sql.strip():
        return {"ok": False, "error": "SQL 语句为空，请编写 SELECT 查询后再执行。"}

    cleaned = user_sql.strip().rstrip(";").strip()
    # Strip leading SQL comments for validation
    lines_no_comment = [
        ln for ln in cleaned.splitlines() if not ln.strip().startswith("--")
    ]
    first_token = " ".join(lines_no_comment).strip().split()
    if not first_token or first_token[0].upper() not in ("SELECT", "WITH"):
        return {"ok": False, "error": "仅允许执行 SELECT / WITH 查询语句。"}

    def execute_in_fresh_db(query: str):
        conn = sqlite3.connect(":memory:")
        try:
            conn.executescript(schema_sql)
            cur = conn.cursor()
            cur.execute(query)
            cols = [desc[0] for desc in (cur.description or [])]
            rows = cur.fetchall()
            return cols, rows
        finally:
            conn.close()

    start = time.perf_counter()
    try:
        user_cols, user_rows = execute_in_fresh_db(cleaned)
    except Exception as exc:
        return {"ok": False, "sqlError": f"SQL 语法或执行错误：{exc}"}
    elapsed_ms = round((time.perf_counter() - start) * 1000, 1)

    try:
        exp_cols, exp_rows = execute_in_fresh_db(expected_sql)
    except Exception as exc:
        return {"ok": False, "error": f"参考答案 SQL 异常：{exc}"}

    def norm_val(v):
        if isinstance(v, float):
            return round(v, 4)
        return v

    norm_user = [tuple(norm_val(x) for x in r) for r in user_rows]
    norm_exp = [tuple(norm_val(x) for x in r) for r in exp_rows]

    passed = norm_user == norm_exp
    return {
        "ok": True,
        "passed": passed,
        "timeMs": elapsed_ms,
        "userColumns": user_cols,
        "userRows": [list(r) for r in user_rows],
        "expectedColumns": exp_cols,
        "expectedRows": [list(r) for r in exp_rows],
    }


class ExamHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(PUBLIC_DIR), **kwargs)

    def log_message(self, format, *args):
        sys.stderr.write(f"[ExamServer] {self.address_string()} - {format % args}\n")

    def _send_json(self, status_code: int, payload: dict):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/health":
            self._send_json(
                200,
                {
                    "ok": True,
                    "service": "sdic-hitech-mock-exam",
                    "runtimes": get_runtime_capabilities(),
                },
            )
            return
        if parsed.path == "/":
            self.path = "/index.html"
        super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        length = int(self.headers.get("Content-Length", "0"))
        if length > 1024 * 512:
            self._send_json(413, {"ok": False, "error": "提交内容过大。"})
            return

        raw = self.rfile.read(length)
        try:
            data = json.loads(raw.decode("utf-8"))
        except Exception:
            self._send_json(400, {"ok": False, "error": "无效的 JSON 请求体。"})
            return

        if parsed.path == "/api/run-code":
            res = run_acm_code(
                language=str(data.get("language", "")).lower(),
                code=str(data.get("code", "")),
                test_cases=data.get("testCases", []),
            )
            self._send_json(200, res)
            return

        if parsed.path == "/api/run-sql":
            res = run_sql_judge(
                schema_sql=str(data.get("schemaSql", "")),
                user_sql=str(data.get("userSql", "")),
                expected_sql=str(data.get("expectedSql", "")),
            )
            self._send_json(200, res)
            return

        self._send_json(404, {"ok": False, "error": "接口不存在。"})


def main():
    if not PUBLIC_DIR.exists():
        print(f"错误：未找到前端目录 {PUBLIC_DIR}", file=sys.stderr)
        sys.exit(1)

    server = ThreadingHTTPServer(("127.0.0.1", PORT), ExamHandler)
    caps = get_runtime_capabilities()
    enabled = [k for k, v in caps.items() if v]
    print("=" * 64)
    print("  国投高新 2027届校招（运营管理岗·数字化转型方向）在线模拟笔试系统")
    print(f"  访问地址: http://127.0.0.1:{PORT}")
    print(f"  可用在线评测引擎: {', '.join(enabled)}")
    print("  按 Ctrl+C 停止服务")
    print("=" * 64)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n服务已停止。")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
