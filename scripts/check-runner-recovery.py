"""Regression checks for transient Windows locks and truthful runner errors."""
import json
from pathlib import Path
import sys
import unittest
from unittest.mock import patch
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import offline_server as runner
import launch_offline as launcher


def denied():
    error = PermissionError(13, 'Access denied')
    error.winerror = 5
    return error


class RecoveryTests(unittest.TestCase):
    def test_launcher_only_restarts_verified_workspace(self):
        self.assertFalse(launcher.same_workspace({'mode':'local'}))
        self.assertFalse(launcher.same_workspace({'workspace':'.'}))
        self.assertFalse(launcher.same_workspace({'workspace':str(launcher.ROOT.parent)}))
        self.assertTrue(launcher.same_workspace({'workspace':str(launcher.ROOT)}))

    def test_creation_retries_before_process_exists(self):
        process = object()
        with patch.object(runner.subprocess, 'Popen', side_effect=[denied(), denied(), process]) as spawn, patch.object(runner.time, 'sleep'):
            self.assertIs(runner.start_process(['main.exe']), process)
        self.assertEqual(spawn.call_count, 3)

    def test_creation_denial_is_bounded(self):
        with patch.object(runner.subprocess, 'Popen', side_effect=denied()) as spawn, patch.object(runner.time, 'sleep'):
            with self.assertRaises(PermissionError):
                runner.start_process(['main.exe'])
        self.assertEqual(spawn.call_count, 6)

    def test_cleanup_lock_preserves_result(self):
        remove = runner.shutil.rmtree
        calls = []
        def transient(path):
            calls.append(path)
            if len(calls) < 3:
                raise denied()
            remove(path)
        with patch.object(runner.shutil, 'rmtree', side_effect=transient), patch.object(runner.time, 'sleep'):
            with runner.run_directory() as folder:
                (folder / 'main.exe').write_bytes(b'test')
                result = 'program output remains available'
        self.assertEqual(result, 'program output remains available')
        self.assertFalse(folder.exists())
        self.assertEqual(len(calls), 3)

    def test_execution_denial_is_not_server_unavailable(self):
        compiled = {'status':'0', 'stderr':'', 'reason':''}
        with patch.object(runner, 'run_process', side_effect=[compiled, denied()]):
            result = runner.compile_code('int main(){}', '')
        self.assertEqual(result['compiler_error'], '')
        self.assertEqual(result['status'], '1')
        self.assertIn('Windows', result['program_error'])
        self.assertIn('本機服務仍在運作', result['program_error'])

if __name__ == '__main__':
    unittest.main(verbosity=2)
