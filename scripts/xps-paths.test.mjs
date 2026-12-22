import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveXpsSource } from '../dist/format/util.js';

for (const [source, expected] of [
  ['/Documents/1/Pages/a.fpage', 'Documents/1/Pages/a.fpage'],
  ['Pages/b.fpage#section', 'Documents/1/Pages/b.fpage'],
  ['../shared/c.fpage?x=/a/b', 'Documents/shared/c.fpage'],
  ['/Documents/2/doc.fdoc?rev=2', 'Documents/2/doc.fdoc'],
  ['../../Pages/d.fpage', 'Pages/d.fpage']
]) {
  test('XPS Source ' + source, () => {
    assert.equal(resolveXpsSource('Documents/1/doc.fdoc', source), expected);
  });
}
