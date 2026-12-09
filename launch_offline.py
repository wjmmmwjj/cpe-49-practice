"""Launch the bundled offline compiler server, then open its local page."""
from pathlib import Path
import json
import os
import socket
import subprocess
import sys
import time
import urllib.request
import webbrowser

ROOT = Path(__file__).resolve().parent

def health(port):
    try:
        with urllib.request.urlopen(f"http://127.0.0.1:{port}/api/compiler", timeout=0.5) as response:
            data = json.load(response)
            return data if data.get("mode") == "local" and data.get("available") is True else None
    except Exception:
        return False


def stop_local_server(port, info):
    if not same_workspace(info):
        raise RuntimeError("Another CPE server is using this port; its workspace could not be verified.")
    url = f"http://127.0.0.1:{port}"
    request = urllib.request.Request(url + "/api/shutdown", data=b"{}", method="POST",
        headers={"Origin": url, "Content-Type": "application/json"})
    with urllib.request.urlopen(request, timeout=3) as response:
        json.load(response)
    for _ in range(60):
        if free(port):
            return
        time.sleep(0.1)
    raise RuntimeError("The previous CPE server has not stopped yet.")


def same_workspace(info):
    workspace = info.get("workspace") if isinstance(info, dict) else None
    return isinstance(workspace, str) and Path(workspace).is_absolute() and Path(workspace).resolve() == ROOT

def free(port):
    with socket.socket() as probe:
        try:
            probe.bind(("127.0.0.1", port))
            return True
        except OSError:
            return False

def main():
    compiler = ROOT / ".toolchain" / "mingw64" / "bin" / "g++.exe"
    if not compiler.is_file():
        raise SystemExit("Missing compiler. Keep .toolchain next to this launcher.")
    port = None
    for candidate in range(8000, 8010):
        info = health(candidate)
        if info and same_workspace(info):
            stop_local_server(candidate, info)
            port = candidate
            break
        if info:
            raise RuntimeError("An older or different CPE server is still running. Close its server process first; do not change ports or clear browser data.")
    if port is None:
        port = next((p for p in range(8000, 8010) if free(p)), None)
    if port is None:
        raise SystemExit("Ports 8000-8009 are in use.")
    log_dir = ROOT / ".toolchain"
    with (log_dir / "server.log").open("ab") as log:
        subprocess.Popen([sys.executable, str(ROOT / "offline_server.py"), "--port", str(port)],
                         cwd=ROOT, stdin=subprocess.DEVNULL, stdout=log, stderr=log,
                         creationflags=subprocess.CREATE_NO_WINDOW)
    for _ in range(60):
        if health(port):
            webbrowser.open(f"http://127.0.0.1:{port}/")
            print(f"Offline compiler ready: http://127.0.0.1:{port}/")
            return
        time.sleep(0.1)
    raise SystemExit("Cannot start server. See .toolchain/server.log.")

if __name__ == "__main__":
    try:
        main()
    except Exception as error:
        print(str(error))
        input("Press Enter to close.")

