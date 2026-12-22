import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { openDwfDocument } from '../dist/index.js';

for (const fixture of ['root-relative-parts', 'document-relative-parts']) {
  test(`FixedDocument resolves both colored FixedPages in ${fixture}`, async () => {
    const bytes = await readFile(new URL(`./fixtures/${fixture}.xps`, import.meta.url));
    const doc = await openDwfDocument(bytes, { fileName: 'sheet.xps' });
    assert.deepEqual(doc.pageData.map(p => p.sourcePath), ['Documents/1/Pages/1.fpage', 'Documents/1/Pages/2.fpage']);
    assert.deepEqual(doc.pageData.map(p => p.kind), ['xps-fixed-page', 'xps-fixed-page']);
    assert.deepEqual(doc.pageData.map(p => [p.width, p.height]), [[300, 280], [300, 280]]);
    const errors = [...doc.diagnostics, ...doc.pageData.flatMap(p => p.diagnostics ?? [])].filter(d => d.level === 'error');
    assert.deepEqual(errors, []);
  });
}
