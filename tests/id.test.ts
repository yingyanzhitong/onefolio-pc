import test from 'node:test';
import assert from 'node:assert/strict';
import {randomId} from '../src/id';

test('HTTP 浏览器缺少 randomUUID 时仍生成独立的 UUID v4', () => {
  const previous = Object.getOwnPropertyDescriptor(crypto, 'randomUUID');
  Object.defineProperty(crypto, 'randomUUID', {configurable: true, value: undefined});
  try {
    const ids = Array.from({length: 100}, randomId);
    assert.equal(new Set(ids).size, 100);
    for (const id of ids) assert.match(id, /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/);
  } finally {
    if (previous) Object.defineProperty(crypto, 'randomUUID', previous);
    else Reflect.deleteProperty(crypto, 'randomUUID');
  }
});
