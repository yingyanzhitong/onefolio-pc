import hashlib
import importlib.util
import json
from pathlib import Path
import tempfile
import unittest

spec = importlib.util.spec_from_file_location('rollout', Path(__file__).parents[1] / 'deploy/rollout-web.py')
rollout = importlib.util.module_from_spec(spec)
spec.loader.exec_module(rollout)


class WebRolloutTest(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory()
        self.addCleanup(self.temporary.cleanup)
        self.root = Path(self.temporary.name)

    def stage(self, name):
        directory = self.root / '.staging' / name
        (directory / 'renderer/assets').mkdir(parents=True)
        (directory / 'index.html').write_text('<script src="/releases/' + name + '/app.js"></script>')
        (directory / 'app.js').write_text(name)
        (directory / 'renderer/assets/index-H5P69xwE.js').write_text('renderer-' + name)
        files = {str(file.relative_to(directory)): hashlib.sha256(file.read_bytes()).hexdigest()
                 for file in directory.rglob('*') if file.is_file()}
        (directory / 'release.json').write_text(json.dumps({'release': name, 'files': files}))
        return directory

    def probe(self, path, expected):
        file = self.root / (('current/index.html') if path == '/' else path.lstrip('/'))
        self.assertEqual(file.read_bytes(), expected)

    def publish(self, name):
        self.stage(name)
        return rollout.activate(self.root, name, self.probe)

    def test_retains_previous_until_third_release(self):
        self.publish('a')
        result = self.publish('b')
        self.assertEqual(result['retained'], ['a', 'b'])
        self.assertEqual((self.root / 'releases/a/app.js').read_text(), 'a')
        result = self.publish('c')
        self.assertEqual(result['retained'], ['b', 'c'])
        self.assertEqual(result['removed'], ['a'])
        self.assertEqual((self.root / 'previous/app.js').read_text(), 'b')

    def test_failed_health_restores_entry_and_retains_old_assets(self):
        self.publish('a')
        self.publish('b')
        self.stage('c')

        def fail_entry(path, expected):
            if path == '/':
                raise ValueError('health failed')
            self.probe(path, expected)

        with self.assertRaisesRegex(ValueError, 'health failed'):
            rollout.activate(self.root, 'c', fail_entry)
        self.assertEqual((self.root / 'current/app.js').read_text(), 'b')
        self.assertTrue((self.root / 'releases/a/app.js').is_file())

    def test_incomplete_upload_cannot_replace_current(self):
        self.publish('a')
        directory = self.stage('b')
        (directory / 'app.js').write_text('corrupt')
        with self.assertRaisesRegex(ValueError, '校验失败'):
            rollout.activate(self.root, 'b', self.probe)
        self.assertEqual((self.root / 'current/app.js').read_text(), 'a')

    def test_pruning_preserves_other_pending_uploads(self):
        self.publish('a')
        staged = self.stage('pending')
        self.publish('b')
        self.publish('c')
        self.assertTrue((staged / 'index.html').is_file())
        with self.assertRaisesRegex(ValueError, '编号无效'):
            rollout.activate(self.root, '../escape', self.probe)


if __name__ == '__main__':
    unittest.main()
