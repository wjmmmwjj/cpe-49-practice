"""Durable records, non-destructive migration, concurrent updates and failure handling."""
from copy import deepcopy
import json
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from progress_store import ProgressStore


class ProgressTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.store = ProgressStore(self.temp.name, [100, 272, 299])

    def test_recovery_survives_server_restart(self):
        state = self.store.update({"legacy": {"cpe49-code":{"100":"// my code"},"cpe49-done":[100],"cpe49-starred":[272],"cpe49-input-100":"1 10\n"}})
        again = ProgressStore(self.temp.name, [100,272,299]).read()
        self.assertEqual(state, again)
        self.assertEqual(again['values']['cpe49-input-100'], '1 10\n')

    def test_new_browser_cannot_erase_existing_records(self):
        self.store.update({"legacy":{"cpe49-code":{"100":"// recovered"},"cpe49-done":[100,272],"cpe49-starred":[272]}})
        state = self.store.update({"legacy":{"cpe49-code":{"100":"// stale", "299":"// other"},"cpe49-done":[],"cpe49-starred":[]}})
        self.assertEqual(state['values']['cpe49-code'], {'100':'// recovered','299':'// other'})
        self.assertEqual(state['values']['cpe49-done'], [100,272])
        self.assertEqual(state['values']['cpe49-starred'], [272])
        self.assertTrue(any('// stale' in p.read_text(encoding='utf-8') for p in (Path(self.temp.name)/'備份').glob('*.json')))

    def test_individual_operations_preserve_other_problems_and_cancel(self):
        self.store.update({'operations':[{'kind':'star','id':100,'value':True},{'kind':'star','id':272,'value':True}]})
        state = self.store.update({'operations':[{'kind':'star','id':100,'value':False},{'kind':'code','id':299,'value':''}]})
        self.assertEqual(state['values']['cpe49-starred'], [272])
        self.assertEqual(state['values']['cpe49-code']['299'], '')

    def test_invalid_batch_cannot_partially_write(self):
        before = self.store.read()
        with self.assertRaises(ValueError):
            self.store.update({'operations':[{'kind':'done','id':100,'value':True},{'kind':'code','id':999,'value':'bad'}]})
        self.assertEqual(self.store.read(),before)

    def test_failed_atomic_write_keeps_previous_file(self):
        before = self.store.read()
        with patch('progress_store.os.replace', side_effect=PermissionError('locked')), patch('progress_store.time.sleep'):
            with self.assertRaises(PermissionError):
                self.store.update({'operations':[{'kind':'code','id':100,'value':'new'}]})
        self.assertEqual(self.store.read(),before)

    def test_corrupt_file_is_never_reset_to_empty(self):
        self.store.read()
        self.store.path.write_text('corrupt', encoding='utf-8')
        with self.assertRaises(ValueError):
            self.store.update({'operations':[]})
        self.assertEqual(self.store.path.read_text(), 'corrupt')

    def test_previous_program_retained_in_history(self):
        self.store.update({'operations':[{'kind':'code','id':100,'value':'// old'}]})
        self.store.update({'operations':[{'kind':'code','id':100,'value':'// new'}]})
        snapshots=[json.loads(p.read_text(encoding='utf-8')) for p in (Path(self.temp.name)/'備份').glob('*.json')]
        self.assertTrue(any(s['values'].get('cpe49-code',{}).get('100')=='// old' for s in snapshots))

    def test_collection_selection_and_legacy_ids_survive(self):
        self.store.update({'legacy':{'cpe49-code':{'100':'// legacy'},'cpe49-done':[100],'cpe49-starred':[100]}})
        self.store.update({'operations':[{'kind':'collection','id':272,'value':'legacy49'}]})
        again=ProgressStore(self.temp.name,[100,272,299]).read()
        self.assertEqual(again['values']['cpe49-collection'],'legacy49')
        self.assertEqual(again['values']['cpe49-code']['100'],'// legacy')
        self.assertEqual(again['values']['cpe49-starred'],[100])

if __name__ == '__main__':
    unittest.main(verbosity=2)
