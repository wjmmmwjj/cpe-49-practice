"""Local-only CPE practice server and GCC 6.3.0 runner. No third-party Python packages."""
from __future__ import annotations
import argparse
import ctypes
from contextlib import contextmanager
from ctypes import wintypes
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
import shutil
from pathlib import Path
import subprocess
import tempfile
import threading
import time
from urllib.parse import urlsplit
from progress_store import ProgressStore

ROOT = Path(__file__).resolve().parent
DIST = ROOT / "dist"
COMPILER = ROOT / ".toolchain" / "mingw64" / "bin" / "g++.exe"
MAX_REQUEST = 2 * 1024 * 1024
MAX_OUTPUT = 1024 * 1024
COMPILE_SECONDS = 25
RUN_SECONDS = 3
SLOTS = threading.BoundedSemaphore(2)
SERVER_VERSION = "20261209-cpe56-r31"
_catalog_text = (DIST / "catalog.js").read_text(encoding="utf-8")
_catalog = json.loads(_catalog_text.split("=", 1)[1].strip().removesuffix(";"))
RECORDS = ProgressStore(ROOT / "學習紀錄", [p["id"] for p in _catalog["problems"] + _catalog.get("legacyProblems", [])])


@contextmanager
def run_directory():
    """A delayed Windows file unlock must not replace the program's actual result."""
    work = Path(tempfile.mkdtemp(prefix="cpe-run-"))
    try:
        yield work
    finally:
        # Only remove the exact temporary directory allocated for this run.
        target = work.resolve()
        if target.parent != Path(tempfile.gettempdir()).resolve() or not target.name.startswith("cpe-run-"):
            raise RuntimeError("Unexpected compiler temporary directory.")
        for attempt in range(6):
            try:
                shutil.rmtree(target)
                break
            except FileNotFoundError:
                break
            except PermissionError as error:
                if attempt == 5:
                    print(f"Temporary file cleanup delayed: {target}: {error}", flush=True)
                else:
                    time.sleep(0.1 * (attempt + 1))


def start_process(args, **kwargs):
    """Retry only a refused process creation; a started program is never run twice."""
    for attempt in range(6):
        try:
            return subprocess.Popen(args, **kwargs)
        except PermissionError as error:
            if getattr(error, "winerror", None) not in (5, 32) or attempt == 5:
                raise
            time.sleep(0.1 * (attempt + 1))

class IO_COUNTERS(ctypes.Structure):
    _fields_ = [(name, ctypes.c_uint64) for name in (
        "ReadOperationCount", "WriteOperationCount", "OtherOperationCount",
        "ReadTransferCount", "WriteTransferCount", "OtherTransferCount")]

class BASIC_LIMITS(ctypes.Structure):
    _fields_ = [
        ("PerProcessUserTimeLimit", ctypes.c_int64), ("PerJobUserTimeLimit", ctypes.c_int64),
        ("LimitFlags", wintypes.DWORD), ("MinimumWorkingSetSize", ctypes.c_size_t),
        ("MaximumWorkingSetSize", ctypes.c_size_t), ("ActiveProcessLimit", wintypes.DWORD),
        ("Affinity", ctypes.c_size_t), ("PriorityClass", wintypes.DWORD),
        ("SchedulingClass", wintypes.DWORD)]

class EXTENDED_LIMITS(ctypes.Structure):
    _fields_ = [("BasicLimitInformation", BASIC_LIMITS), ("IoInfo", IO_COUNTERS),
                ("ProcessMemoryLimit", ctypes.c_size_t), ("JobMemoryLimit", ctypes.c_size_t),
                ("PeakProcessMemoryUsed", ctypes.c_size_t), ("PeakJobMemoryUsed", ctypes.c_size_t)]

class ProcessJob:
    """Keep the compiler/program and descendants in a bounded, killable Windows job."""
    def __init__(self, memory_mb=256):
        self.api = ctypes.WinDLL("kernel32", use_last_error=True)
        self.api.CreateJobObjectW.argtypes = [ctypes.c_void_p, wintypes.LPCWSTR]
        self.api.CreateJobObjectW.restype = wintypes.HANDLE
        self.api.SetInformationJobObject.argtypes = [wintypes.HANDLE, ctypes.c_int, ctypes.c_void_p, wintypes.DWORD]
        self.api.SetInformationJobObject.restype = wintypes.BOOL
        self.api.AssignProcessToJobObject.argtypes = [wintypes.HANDLE, wintypes.HANDLE]
        self.api.AssignProcessToJobObject.restype = wintypes.BOOL
        self.api.TerminateJobObject.argtypes = [wintypes.HANDLE, wintypes.UINT]
        self.api.CloseHandle.argtypes = [wintypes.HANDLE]
        self.handle = self.api.CreateJobObjectW(None, None)
        if not self.handle:
            raise ctypes.WinError(ctypes.get_last_error())
        limits = EXTENDED_LIMITS()
        limits.BasicLimitInformation.LimitFlags = 0x2000 | 0x100 | 0x200 | 0x8
        limits.BasicLimitInformation.ActiveProcessLimit = 32
        limits.ProcessMemoryLimit = memory_mb * 1024 * 1024
        limits.JobMemoryLimit = memory_mb * 2 * 1024 * 1024
        if not self.api.SetInformationJobObject(self.handle, 9, ctypes.byref(limits), ctypes.sizeof(limits)):
            self.close()
            raise ctypes.WinError(ctypes.get_last_error())

    def assign(self, process):
        if not self.api.AssignProcessToJobObject(self.handle, wintypes.HANDLE(process._handle)):
            raise ctypes.WinError(ctypes.get_last_error())
        # The process starts suspended so it cannot create a child before joining the job.
        ntdll = ctypes.WinDLL("ntdll")
        ntdll.NtResumeProcess.argtypes = [wintypes.HANDLE]
        ntdll.NtResumeProcess.restype = ctypes.c_long
        if ntdll.NtResumeProcess(wintypes.HANDLE(process._handle)) != 0:
            raise RuntimeError("Unable to start the local process.")

    def stop(self):
        if self.handle:
            self.api.TerminateJobObject(self.handle, 1)

    def close(self):
        if self.handle:
            self.api.CloseHandle(self.handle)
            self.handle = None

def run_process(args, work: Path, input_text="", seconds=RUN_SECONDS, memory_mb=256):
    env = os.environ.copy()
    env["PATH"] = str(COMPILER.parent) + os.pathsep + env.get("PATH", "")
    env["TEMP"] = env["TMP"] = str(work)
    env["LC_ALL"] = "C"
    for name in ("GCC_EXEC_PREFIX", "COMPILER_PATH", "LIBRARY_PATH", "CPATH", "CPLUS_INCLUDE_PATH"):
        env.pop(name, None)
    stdin_path, stdout_path, stderr_path = [work / name for name in ("stdin.txt", "stdout.txt", "stderr.txt")]
    stdin_path.write_text(input_text, encoding="utf-8", newline="\n")
    job = ProcessJob(memory_mb)
    process = None
    reason = ""
    try:
        with stdin_path.open("rb") as inp, stdout_path.open("wb") as out, stderr_path.open("wb") as err:
            process = start_process(args, stdin=inp, stdout=out, stderr=err, cwd=work, env=env,
                                       shell=False, creationflags=subprocess.CREATE_NO_WINDOW | 0x4)
            try:
                job.assign(process)
            except Exception:
                process.kill()
                raise
            deadline = time.monotonic() + seconds
            while process.poll() is None:
                if time.monotonic() >= deadline:
                    reason = f"執行逾時（上限 {seconds} 秒）。"
                    job.stop()
                    break
                if stdout_path.stat().st_size + stderr_path.stat().st_size > MAX_OUTPUT:
                    reason = "輸出超過 1 MiB，已停止程式。"
                    job.stop()
                    break
                time.sleep(0.025)
            process.wait(timeout=5)
            job.stop()  # Also close children that outlived their parent.
    finally:
        if process and process.poll() is None:
            job.stop()
            process.wait(timeout=5)
        job.close()
    stdout = stdout_path.read_bytes()[:MAX_OUTPUT].decode("utf-8", errors="replace")
    stderr = stderr_path.read_bytes()[:MAX_OUTPUT].decode("utf-8", errors="replace")
    if stdout_path.stat().st_size + stderr_path.stat().st_size > MAX_OUTPUT and not reason:
        reason = "輸出超過 1 MiB，僅顯示前段輸出。"
    return {"status": str(process.returncode if not reason else 1),
            "stdout": stdout, "stderr": stderr, "reason": reason}

def compile_code(code, stdin):
    if not COMPILER.is_file():
        raise RuntimeError("找不到本機 GCC；請保留 .toolchain 資料夾。")
    with run_directory() as work:
        source, exe = work / "main.cpp", work / "main.exe"
        source.write_text(code, encoding="utf-8", newline="\n")
        compiled = run_process([str(COMPILER), "-std=gnu++14", "-O2", "-pipe",
                                "-static", "-fdiagnostics-color=never", str(source), "-o", str(exe)],
                               work, seconds=COMPILE_SECONDS, memory_mb=768)
        if compiled["status"] != "0":
            return {"status": compiled["status"],
                    "compiler_error": compiled["stderr"] + compiled["reason"],
                    "compiler_message": "", "program_output": "", "program_error": ""}
        try:
            ran = run_process([str(exe)], work, input_text=stdin)
        except PermissionError as error:
            return {"status": "1", "compiler_error": "", "compiler_message": compiled["stderr"],
                    "program_output": "", "program_error":
                    "編譯已成功，但 Windows 拒絕啟動或存取執行檔（已重試）。"
                    "本機服務仍在運作。請保留此錯誤訊息以便檢查檔案權限或系統封鎖紀錄。\n" + str(error)}
        return {"status": ran["status"], "compiler_error": "",
                "compiler_message": compiled["stderr"], "program_output": ran["stdout"],
                "program_error": ran["stderr"] + ran["reason"]}

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DIST), **kwargs)

    def valid_host(self):
        port = self.server.server_port
        return self.headers.get("Host") in (f"127.0.0.1:{port}", f"localhost:{port}")

    def json_response(self, status, value):
        data = json.dumps(value, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if not self.valid_host():
            return self.json_response(403, {"message": "Local requests only."})
        if urlsplit(self.path).path == "/api/progress":
            try:
                return self.json_response(200, RECORDS.read())
            except (ValueError, OSError) as error:
                return self.json_response(500, {"message": "無法讀取本機紀錄，未覆寫原始檔案：" + str(error)})
        if urlsplit(self.path).path == "/api/compiler":
            return self.json_response(200, {"available": COMPILER.is_file(), "mode": "local",
                                            "offline": True, "compiler": "MinGW GCC 6.3.0",
                                            "server_version": SERVER_VERSION, "workspace": str(ROOT),
                                            "standard": "C++14", "run_seconds": RUN_SECONDS})
        if urlsplit(self.path).path.startswith("/api/"):
            return self.json_response(404, {"message": "Unknown endpoint."})
        super().do_GET()

    def do_POST(self):
        if not self.valid_host():
            return self.json_response(403, {"message": "Local requests only."})
        origin = self.headers.get("Origin")
        allowed = {f"http://127.0.0.1:{self.server.server_port}", f"http://localhost:{self.server.server_port}"}
        if origin not in allowed:
            return self.json_response(403, {"message": "Only the local practice page may compile code."})
        if urlsplit(self.path).path == "/api/shutdown":
            self.json_response(200, {"stopping": True})
            threading.Thread(target=self.server.shutdown, daemon=True).start()
            return
        route = urlsplit(self.path).path
        if route not in ("/api/compile", "/api/progress"):
            return self.json_response(404, {"message": "Unknown endpoint."})
        if self.headers.get("Content-Type", "").split(";")[0].strip() != "application/json":
            return self.json_response(415, {"message": "Expected application/json."})
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if length <= 0 or length > (32 * 1024 * 1024 if route == "/api/progress" else MAX_REQUEST):
                return self.json_response(413, {"message": "Request is too large or empty."})
            self.connection.settimeout(10)
            data = json.loads(self.rfile.read(length).decode("utf-8"))
            if not isinstance(data, dict):
                raise ValueError("Expected a JSON object.")
            if route == "/api/progress":
                try:
                    return self.json_response(200, RECORDS.update(data))
                except OSError as error:
                    return self.json_response(500, {"message": "本機檔案儲存失敗：" + str(error)})
            code, stdin = data.get("code"), data.get("stdin", "")
            if not isinstance(code, str) or not code.strip() or not isinstance(stdin, str):
                raise ValueError("程式碼或輸入格式有誤。")
            if len(code.encode("utf-8")) > 256 * 1024 or len(stdin.encode("utf-8")) > 1024 * 1024:
                return self.json_response(413, {"message": "程式碼或測資太大。"})
        except (ValueError, UnicodeError) as error:
            return self.json_response(400, {"message": str(error)})
        if not SLOTS.acquire(blocking=False):
            return self.json_response(429, {"message": "已有程式執行中，請稍後再試。"})
        try:
            self.json_response(200, compile_code(code, stdin))
        except (BrokenPipeError, ConnectionResetError):
            pass
        except Exception as error:
            self.json_response(500, {"message": "本機編譯失敗：" + str(error)})
        finally:
            SLOTS.release()

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()

    def log_message(self, fmt, *args):
        print(fmt % args, flush=True)

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=8000)
    args = parser.parse_args()
    if os.name != "nt":
        raise SystemExit("This local runner requires Windows.")
    if not COMPILER.is_file():
        raise SystemExit("Missing compiler: " + str(COMPILER))
    server = ThreadingHTTPServer(("127.0.0.1", args.port), Handler)
    print(f"CPE offline practice: http://127.0.0.1:{args.port}/", flush=True)
    print("MinGW GCC 6.3.0 / C++14 / no Internet service", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()

if __name__ == "__main__":
    main()

