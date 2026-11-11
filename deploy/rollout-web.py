"""Verify an immutable release, switch the entry atomically, retain two releases."""
import argparse
import fcntl
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import urllib.request


def switch_link(root, name, target):
    temporary = root / ('.' + name + '.next')
    temporary.unlink(missing_ok=True)
    temporary.symlink_to(target)
    os.replace(temporary, root / name)


def activate(root, release, probe):
    if not re.fullmatch(r'[a-zA-Z0-9][a-zA-Z0-9._-]{0,79}', release):
        raise ValueError('发布编号无效')
    root.mkdir(parents=True, exist_ok=True)
    with (root / '.deploy.lock').open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        candidate = root / '.staging' / release
        manifest = json.loads((candidate / 'release.json').read_text())
        if manifest['release'] != release:
            raise ValueError('清单编号不一致')
        for name, checksum in manifest['files'].items():
            file = candidate / name
            if not file.resolve().is_relative_to(candidate.resolve()) or file.is_symlink():
                raise ValueError('资源路径超出发布目录')
            if hashlib.sha256(file.read_bytes()).hexdigest() != checksum:
                raise ValueError('资源校验失败 ' + name)
        index = (candidate / 'index.html').read_bytes()
        if ('/releases/' + release + '/').encode() not in index:
            raise ValueError('入口没有使用独立发布路径')
        current = root / 'current'
        old = os.readlink(current) if current.is_symlink() else None
        target = 'releases/' + release
        if old == target:
            raise ValueError('当前版本已发布，不允许覆盖')
        destination = root / target
        destination.parent.mkdir(exist_ok=True)
        if destination.exists():
            raise ValueError('发布目录已存在，不允许覆盖')
        candidate.rename(destination)
        candidate = destination
        # Check the prepared assets before changing what new visitors receive.
        for name in ['index.html', 'renderer/assets/index-H5P69xwE.js']:
            probe('/releases/' + release + '/' + name, (candidate / name).read_bytes())
        switch_link(root, 'current', target)
        try:
            probe('/', index)
        except Exception:
            if old:
                switch_link(root, 'current', old)
            else:
                current.unlink()
            raise
        if old:
            switch_link(root, 'previous', old)
        else:
            (root / 'previous').unlink(missing_ok=True)
        retained = {release}
        if old:
            retained.add(Path(old).name)
        removed = []
        for directory in (root / 'releases').iterdir():
            if directory.is_dir() and not directory.is_symlink() and directory.name not in retained:
                # Only garbage-collect directories created by this publisher.
                receipt = directory / 'release.json'
                if receipt.is_file() and json.loads(receipt.read_text()).get('release') == directory.name:
                    shutil.rmtree(directory)
                    removed.append(directory.name)
        return {'current': release, 'previous': Path(old).name if old else None,
                'retained': sorted(retained), 'removed': sorted(removed)}


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('root', type=Path)
    parser.add_argument('release')
    parser.add_argument('--url', default='http://127.0.0.1:8081')
    args = parser.parse_args()

    def probe(path, expected):
        request = urllib.request.Request(args.url + path, headers={'Cache-Control': 'no-cache'})
        with urllib.request.urlopen(request, timeout=15) as response:
            if response.status != 200 or response.read() != expected:
                raise ValueError('发布健康检查失败 ' + path)

    print(json.dumps(activate(args.root, args.release, probe), ensure_ascii=False))
