import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createContext, runInContext } from 'node:vm';

// Load the same classic scripts, in the same order, as the browser.
const context = createContext({});
for (const filename of ['wave.js', 'drawing.js', 'music.js']) {
  const script = readFileSync(new URL('../dist/' + filename, import.meta.url), 'utf8');
  runInContext(script, context, { filename });
}
const { charts, useChart, pos, shapes, bassMap } = runInContext(
  '({ charts, useChart, pos, shapes, bassMap })', context
);

for (const [song, sectionCount, cueCount] of [
  ['soup', 10, 226],
  ['selfless', 10, 215],
  ['unfold', 15, 446],
]) {
  test(song + ' has playable cues and seekable sections', () => {
    useChart(song);
    const { chapters, notes, duration } = charts[song];
    assert.equal(chapters.length, sectionCount);
    assert.equal(notes.length, cueCount);
    assert.equal(chapters[0][0], 0);
    chapters.forEach(([start, title], index) => {
      assert.ok(title);
      assert.ok(start < (chapters[index + 1]?.[0] ?? duration));
      assert.equal(pos(start).part, index, title);
    });
    notes.forEach(({ time, k, part }, index) => {
      assert.ok(time > (notes[index - 1]?.time ?? -1) && time < duration);
      assert.ok(time >= chapters[part][0] && time < (chapters[part + 1]?.[0] ?? duration));
      assert.equal(pos(time).j, index);
      assert.equal(pos(time).n, notes[index + 1]?.k ?? k);
      assert.match(shapes[k][0], /^\d{3}$/);
      assert.match(shapes[k][1], /^[1-4]{3}$/);
      const [string, fret] = bassMap[k];
      assert.ok(Number.isInteger(string) && string >= 0 && string < 4);
      assert.ok(Number.isInteger(fret) && fret >= 0 && fret <= 24);
    });
    assert.equal(pos(duration).j, notes.length - 1);
  });
}
