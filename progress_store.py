"""File-backed, per-problem CPE records. Browser profiles share this local store."""
from copy import deepcopy
from datetime import datetime, timezone
import json
import os
from pathlib import Path
import threading
import time
import uuid


class ProgressStore:
    def __init__(self, folder, problem_ids):
        self.folder = Path(folder)
        self.path = self.folder / "目前紀錄.json"
        self.ids = set(problem_ids)
        self.lock = threading.RLock()

    def _validate(self, values):
        if not isinstance(values, dict):
            raise ValueError("備份資料必須是物件。")
        result = {}
        for key, value in values.items():
            if key == "cpe49-code" and isinstance(value, dict):
                codes = {}
                for pid, code in value.items():
                    if str(pid).isdigit() and int(pid) in self.ids and isinstance(code, str):
                        if len(code.encode("utf-8")) > 256 * 1024:
                            raise ValueError("單題程式超過儲存上限。")
                        codes[str(int(pid))] = code
                result[key] = codes
            elif key in ("cpe49-done", "cpe49-starred") and isinstance(value, list):
                result[key] = sorted({pid for pid in value if type(pid) is int and pid in self.ids})
            elif key == "cpe49-current" and type(value) is int and value in self.ids:
                result[key] = value
            elif key == "cpe49-collection" and value in ("cpe56", "legacy49"):
                result[key] = value
            elif key.startswith("cpe49-input-") and key[12:].isdigit() and int(key[12:]) in self.ids and isinstance(value, str):
                if len(value.encode("utf-8")) > 1024 * 1024:
                    raise ValueError("單題測資超過儲存上限。")
                result[key] = value
        return result

    def _atomic_write(self, path, data):
        path.parent.mkdir(parents=True, exist_ok=True)
        temporary = path.with_name(path.name + "." + uuid.uuid4().hex + ".tmp")
        with temporary.open("w", encoding="utf-8", newline="\n") as stream:
            json.dump(data, stream, ensure_ascii=False, indent=2)
            stream.flush()
            os.fsync(stream.fileno())
        for attempt in range(6):
            try:
                os.replace(temporary, path)
                return
            except PermissionError:
                if attempt == 5:
                    raise
                time.sleep(0.1 * (attempt + 1))

    def _load(self):
        if self.path.exists():
            state = json.loads(self.path.read_text(encoding="utf-8"))
            if state.get("format") != "cpe49-backup-v1" or not isinstance(state.get("store_id"), str):
                raise ValueError("本機紀錄格式有誤，已停止寫入以保留原始資料。")
            state["values"] = self._validate(state["values"])
            return state
        state = {"format": "cpe49-backup-v1", "store_id": uuid.uuid4().hex,
                 "revision": 0, "values": {"cpe49-code": {}, "cpe49-done": [], "cpe49-starred": []}}
        self._atomic_write(self.path, state)
        return state

    def read(self):
        with self.lock:
            return deepcopy(self._load())

    def _archive(self, state, label):
        stamp = datetime.now().strftime("%Y%m%d-%H%M%S-%f")
        self._atomic_write(self.folder / "備份" / f"{stamp}-{label}.json", state)

    def update(self, data):
        with self.lock:
            state = self._load()
            before = deepcopy(state)
            values = state["values"]
            if "legacy" in data:
                incoming = self._validate(data["legacy"])
                if incoming:
                    # Save the browser's full CPE snapshot before canonical values win conflicts.
                    self._archive({"format": "cpe49-backup-v1", "values": incoming}, "匯入前瀏覽器紀錄")
                    for key, value in incoming.items():
                        if key == "cpe49-code":
                            values[key] = {**value, **values.get(key, {})}
                        elif key in ("cpe49-done", "cpe49-starred"):
                            values[key] = sorted(set(values.get(key, []) + value))
                        elif key not in values:
                            values[key] = value
            operations = data.get("operations", [])
            if not isinstance(operations, list) or len(operations) > 200:
                raise ValueError("紀錄更新格式有誤。")
            for op in operations:
                if not isinstance(op, dict):
                    raise ValueError("紀錄更新格式有誤。")
                pid, kind, value = op.get("id"), op.get("kind"), op.get("value")
                if type(pid) is not int or pid not in self.ids:
                    raise ValueError("題號不在題庫內。")
                if kind == "code" and isinstance(value, str) and len(value.encode("utf-8")) <= 256 * 1024:
                    values.setdefault("cpe49-code", {})[str(pid)] = value
                elif kind == "input" and isinstance(value, str) and len(value.encode("utf-8")) <= 1024 * 1024:
                    values[f"cpe49-input-{pid}"] = value
                elif kind in ("done", "star") and type(value) is bool:
                    key = "cpe49-done" if kind == "done" else "cpe49-starred"
                    selected = set(values.get(key, []))
                    selected.add(pid) if value else selected.discard(pid)
                    values[key] = sorted(selected)
                elif kind == "current" and value == pid:
                    values["cpe49-current"] = pid
                elif kind == "collection" and value in ("cpe56", "legacy49"):
                    values["cpe49-collection"] = value
                else:
                    raise ValueError("紀錄內容不符合格式。")
            if state["values"] != before["values"]:
                self._archive(before, f"r{before['revision']}")
                state["revision"] += 1
                state["updated_at"] = datetime.now(timezone.utc).isoformat()
                self._atomic_write(self.path, state)
            return deepcopy(state)
