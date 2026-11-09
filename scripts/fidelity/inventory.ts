import ts from 'typescript';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { prepareReference } from './reference';
const root = path.resolve(import.meta.dirname, '../..');
const reference = await prepareReference(root);
const source = ts.createSourceFile('original.js', await readFile(path.join(reference, 'assets/index-H5P69xwE.js'), 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
const constants = new Map<string, string>();
let routes: ts.ArrayLiteralExpression | undefined;
function scan(node: ts.Node) {
  if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.EqualsToken && ts.isPropertyAccessExpression(node.left) && ts.isStringLiteral(node.right) && /^[A-Z_]+$/.test(node.left.name.text)) constants.set(node.left.name.text, node.right.text);
  if (ts.isPropertyAssignment(node) && node.name.getText(source) === 'routes' && ts.isArrayLiteralExpression(node.initializer)) routes = node.initializer;
  ts.forEachChild(node, scan);
}
scan(source);
function value(node?: ts.Expression): string {
  if (!node) return '';
  if (ts.isStringLiteral(node)) return node.text;
  if (ts.isPropertyAccessExpression(node)) return constants.get(node.name.text) ?? node.getText(source);
  if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.PlusToken) return value(node.left) + value(node.right);
  return node.getText(source);
}
const list: any[] = [];
function walk(array: ts.ArrayLiteralExpression, parent = '') {
  for (const item of array.elements) {
    if (!ts.isObjectLiteralExpression(item)) continue;
    const properties = new Map(item.properties.filter(ts.isPropertyAssignment).map(p => [p.name.getText(source), p.initializer]));
    const relative = value(properties.get('path'));
    const route = relative.startsWith('/') ? relative : parent + '/' + relative;
    const component = properties.get('component');
    let module: string | undefined;
    if (component) {
      function find(node: ts.Node) {
        if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword && ts.isStringLiteral(node.arguments[0])) module = node.arguments[0].text;
        ts.forEachChild(node, find);
      }
      find(component);
    }
    const limited = ['/home/strong', '/updateApp', '/business-update'].includes(route);
    list.push({ route, name: value(properties.get('name')), module: module ?? null, redirect: value(properties.get('redirect')) || null, status: limited ? 'backend-limited' : component && !module ? 'container' : module ? 'visual-fixture-covered' : 'redirect', limitation: limited ? '会员存储或更新由未接入后端驱动；页面保留，不计业务验收通过。' : null });
    const children = properties.get('children');
    if (children && ts.isArrayLiteralExpression(children)) walk(children, route);
  }
}
if (!routes) throw new Error('Original routes missing');
walk(routes);
await writeFile(path.join(root, 'reports/fidelity/routes.json'), JSON.stringify({ source: 'unmodified business_v1.2.8.zip entry AST', routes: list }, null, 2));
console.log(JSON.stringify({ total: list.length, componentRoutes: list.filter(r => r.module).length, limited: list.filter(r => r.status === 'backend-limited').length }));
