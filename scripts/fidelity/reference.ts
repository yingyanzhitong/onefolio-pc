import { access, readFile, mkdir, writeFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';

export async function prepareReference(root: string, compareVisualResources = true) {
  const zip = process.env.FOLIO_REFERENCE_ZIP ?? '/Volumes/图秀主页 1.2.8-arm64/图秀主页.app/Contents/Resources/business/business_v1.2.8.zip';
  try { await access(zip); } catch {
    throw new Error('未找到原版业务 ZIP。请只读挂载 toshow.dmg，或设置 FOLIO_REFERENCE_ZIP / FOLIO_REFERENCE_DIR。');
  }
  const sha256 = createHash('sha256').update(await readFile(zip)).digest('hex');
  const cache = path.join(os.tmpdir(), 'folio-fidelity-reference', sha256.slice(0, 16));
  const directory = process.env.FOLIO_REFERENCE_DIR ?? path.join(cache, 'dist');
  try { await access(path.join(directory, 'index.html')); } catch {
    await mkdir(cache, { recursive: true });
    execFileSync('/usr/bin/unzip', ['-q', zip, '-d', cache]);
  }
  const integrity = JSON.parse(execFileSync('python3', ['-c', `
import sys,zipfile,hashlib,pathlib,json
folder=pathlib.Path(sys.argv[2]); checked=0
with zipfile.ZipFile(sys.argv[1]) as z:
 for name in z.namelist():
  if not name.startswith('dist/') or name.endswith('/'): continue
  expected=z.read(name); actual=(folder/name[5:]).read_bytes()
  if hashlib.sha256(expected).digest()!=hashlib.sha256(actual).digest(): raise RuntimeError('Reference modified: '+name)
  checked+=1
print(json.dumps({'allReferenceFilesVerified':checked,'matchesBusinessZip':True}))
`, zip, directory], { encoding: 'utf8' }));
  const assets = path.join(directory, 'assets');
  const manifest = [];
  for (const name of await readdir(assets)) {
    if (name.endsWith('.js') || name.endsWith('.gz')) continue;
    const source = await readFile(path.join(assets, name));
    const originalSha256 = createHash('sha256').update(source).digest('hex');
    let targetSha256: string | null = null;
    try { targetSha256 = createHash('sha256').update(await readFile(path.join(root, 'public/renderer/assets', name))).digest('hex'); } catch {}
    const intentionalBranding = name === 'index-BpL7mE_8.css' && targetSha256 === createHash('sha256')
      .update(source.toString().replaceAll('url(./logo-DrA9ufDz.png)', 'url(../../brand/pianke-liuguang-128.png)')).digest('hex');
    manifest.push({ name, type: path.extname(name), bytes: source.length, originalSha256, targetSha256, identical: originalSha256 === targetSha256, intentionalBranding });
  }
  await mkdir(path.join(root, 'reports/fidelity'), { recursive: true });
  await writeFile(path.join(root, 'reports/fidelity/resource-manifest.json'), JSON.stringify({ originalBusinessZipSha256: sha256, ...integrity, files: manifest, identical: manifest.filter(row => row.identical).length, total: manifest.length }, null, 2));
  if (compareVisualResources && manifest.some(row => !row.identical && !row.intentionalBranding)) throw new Error('原版视觉资源存在未登记的变化，请检查 resource-manifest.json。');
  return directory;
}
