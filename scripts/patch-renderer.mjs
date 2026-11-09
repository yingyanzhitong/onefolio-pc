// These transformations replace Electron/cloud boundaries without rebuilding the recovered Vue UI.
// The original source snapshots and readable decompilation remain in decompiled/.
import ts from 'typescript';
import { readFile, writeFile, readdir } from 'node:fs/promises';
import path from 'node:path';
const root = path.resolve(import.meta.dirname, '..');
const folder = path.join(root, 'public/renderer/assets');
const changes = [];
for (const name of await readdir(folder)) {
  if (name === 'index-BpL7mE_8.css') {
    const filename = path.join(folder, name);
    const css = await readFile(filename, 'utf8');
    const branded = css.replaceAll('url(./logo-DrA9ufDz.png)', 'url(../../brand/pianke-liuguang-128.png)');
    if (branded !== css) {
      await writeFile(filename, branded);
      changes.push({ name, edits: [{ reason: 'pianke-liuguang-login-icon' }] });
    }
    continue;
  }
  if (!name.endsWith('.js')) continue;
  const filename = path.join(folder, name);
  const text = await readFile(filename, 'utf8');
  const source = ts.createSourceFile(name, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
  const edits = [];
  function walk(node) {
    if (name === 'index-DlmJSvAP.js' && ts.isStringLiteral(node) && node.text.includes("@img/base/logo.png") && !node.text.includes('login-brand')) {
      edits.push({ start: node.getStart(source), end: node.end, replacement: JSON.stringify('login-brand ' + node.text), reason: 'login-brand-visual-size' });
      return;
    }
    if (name === 'index-DlmJSvAP.js' && ts.isVariableDeclaration(node) && node.name.getText(source) === 'ye' && node.initializer && ts.isStringLiteral(node.initializer) && node.initializer.text.startsWith('data:image/png')) {
      edits.push({ start: node.initializer.getStart(source), end: node.initializer.end, replacement: 'new URL("../../brand/pianke-liuguang-128.png", import.meta.url).href', reason: 'pianke-liuguang-login-icon' });
      return;
    }
    if (name === 'checkCapacity-Dfpk5eFm.js' && ts.isFunctionDeclaration(node) && node.name?.text === 'c' && !node.body.getText(source).includes('__ONEFOLIO_SERVER__')) {
      edits.push({ start: node.body.getStart(source), end: node.body.end, replacement: '{ if (!window.__ONEFOLIO_SERVER__) return true; const {data} = await r(); if (data.surplusStorage > 0) return true; t.$emit("stopUploadTask"); throw new Error("存储空间不足，请先释放空间"); }', reason: 'backend-aware-cloud-quota-check' });
      return;
    }
    if (ts.isVariableDeclaration(node) && node.name.getText(source) === 'JO' && name === 'index-H5P69xwE.js' && ts.isObjectLiteralExpression(node.initializer)) {
      const replacement = 'window.__ONEFOLIO_SERVER__ ? {1: "未开通VIP", 2: "基础版VIP", 3: "高级版VIP", 4: "专业版VIP", 5: "VIP已过期", 6: "团队版VIP"} : { 1: "本地工作区", 2: "本地工作区", 3: "本地工作区", 4: "本地工作区", 5: "本地工作区", 6: "本地工作区" }';
      if (!node.initializer.getText(source).includes('本地工作区')) edits.push({ start: node.initializer.getStart(source), end: node.initializer.end, replacement, reason: 'honest-local-mode-label' });
    }
    if (ts.isStringLiteral(node) && name === 'index-H5P69xwE.js' && node.text === ' 有效期：' && !ts.isConditionalExpression(node.parent)) {
      edits.push({ start: node.getStart(source), end: node.end, replacement: '(window.__ONEFOLIO_SERVER__ ? " 有效期：" : " 运行模式：")', reason: 'honest-local-mode-label' });
      return;
    }
    if (ts.isFunctionDeclaration(node) && node.name?.text === 'J' && name === 'index-H5P69xwE.js' && !node.getText(source).includes('__YINGJI_LOCAL_REQUEST__')) {
      edits.push({ start: node.body.getStart(source), end: node.body.end, replacement: '{ return window.__YINGJI_LOCAL_REQUEST__(e, t); }', reason: 'local-data-boundary' });
      return;
    }
    if (ts.isNewExpression(node) && node.arguments?.some(arg => ts.isObjectLiteralExpression(arg) && arg.properties.some(prop => prop.name?.getText(source) === 'getAuthorization'))) {
      edits.push({ start: node.getStart(source), end: node.end, replacement: 'new window.__YINGJI_COS__()', reason: 'local-media-store' });
      return;
    }
    if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.PlusToken && ts.isStringLiteral(node.left) && node.left.text === 'https://' && ts.isPropertyAccessExpression(node.right) && node.right.name.text === 'Location') {
      edits.push({ start: node.getStart(source), end: node.end, replacement: `window.__YINGJI_RESOLVE_MEDIA__(${node.right.getText(source)})`, reason: 'local-media-url' });
      return;
    }
    if (ts.isTemplateExpression(node) && ['thumb:///', 'file://', 'file:///'].includes(node.head.text) && node.templateSpans.length === 1 && !node.templateSpans[0].literal.text) {
      let expression = node.templateSpans[0].expression;
      if (ts.isCallExpression(expression) && expression.expression.getText(source) === 'encodeURIComponent') expression = expression.arguments[0];
      const arg = node.head.text.startsWith('file:') ? `decodeURI(${expression.getText(source)})` : expression.getText(source);
      edits.push({ start: node.getStart(source), end: node.end, replacement: `window.__YINGJI_FILE_URL__(${arg})`, reason: 'tauri-asset-url' });
      return;
    }
    ts.forEachChild(node, walk);
  }
  walk(source);
  let result = text;
  for (const edit of edits.sort((a, b) => b.start - a.start)) result = result.slice(0, edit.start) + edit.replacement + result.slice(edit.end);
  if (['index-H5P69xwE.js', 'index-DlmJSvAP.js'].includes(name)) {
    let withIcon = result;
    for (const previous of ['logo-DrA9ufDz.png', '../../brand/folio-icon-128.png', '../../brand/folio-f-liquid-glass-128.png', '../../brand/folio-f-abstract-128.png', '../../brand/folio-gathered-light-128.png']) {
      withIcon = withIcon.replaceAll(`new URL("${previous}", import.meta.url)`, 'new URL("../../brand/pianke-liuguang-128.png", import.meta.url)');
    }
    if (withIcon !== result) edits.push({ reason: 'pianke-liuguang-brand-icon' });
    result = withIcon;
  }
  const branded = result.replaceAll('图秀主页', '片刻留光').replaceAll('图秀', '片刻留光').replaceAll('映集', '片刻留光').replaceAll('一帧', '片刻留光').replaceAll('TOSHOW', '片刻留光').replaceAll('Framefolio', '片刻留光').replaceAll('OneFolio', '片刻留光').replace(/\bFolio\b/g, '片刻留光');
  if (branded !== result) edits.push({ reason: 'product-name-pianke-liuguang' });
  result = branded;
  if (edits.length) {
    await writeFile(filename, result);
    changes.push({ name, edits: edits.map(({ start, end, reason }) => ({ start, end, reason })) });
  }
}
if (changes.length) {
  const manifestPath = path.join(root, 'docs/reverse-engineering/migration-patches.json');
  let previous = []; try { previous = JSON.parse(await readFile(manifestPath, 'utf8')); } catch {}
  await writeFile(manifestPath, JSON.stringify([...previous, ...changes], null, 2) + '\n');
}
console.log(`Patched ${changes.length} renderer modules.`);
