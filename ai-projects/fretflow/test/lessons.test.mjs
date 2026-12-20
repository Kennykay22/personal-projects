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
  '({ charts, useChart, pos, shapes, bassMap })',
  context,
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

test('Am to C holds each shape for four beats and moves only the ring finger', () => {
  useChart('amc');
  const { beat, duration } = charts.amc;
  assert.equal(duration, 8 * beat);
  assert.equal(pos(3 * beat).k, 'Am');
  assert.equal(pos(3 * beat).n, 'C');
  assert.equal(pos(4 * beat).k, 'C');
  for (const [k, ring] of [
    ['Am', 'G2'],
    ['C', 'A3'],
  ]) {
    const [frets, ids] = shapes[k];
    const fingers = [1, 2, 3].map((id) => {
      const i = ids.indexOf(String(id));
      return 'ADGBe'[i] + frets[i];
    });
    assert.deepEqual(fingers, ['B1', 'D2', ring]);
  }
});

const motionAt = runInContext('motionAt', context);

test('the wrist leads the pick and the fretting hand lands on the chord', () => {
  useChart('amc');
  const pose = (t) => motionAt(t, pos(t), 'Full song');
  assert.equal(pose(1.5).prepare, 0);
  assert.ok(pose(1.9).prepare > 0 && pose(1.9).prepare < 1);
  assert.ok(pose(1.9).wrist > 0);
  assert.equal(pose(1.9).swing, 0);
  assert.equal(pose(1.99).target, 'C');
  assert.equal(pose(2).k, 'C');
  assert.ok(pose(2).wrist > pose(2).swing);
  assert.ok(pose(2.1).swing > pose(2).swing);
  assert.ok(pose(2.05).impact > 0);
  assert.equal(pose(3.9).target, 'Am');
  assert.equal(motionAt(3.9, pos(3.9), 'Off').target, 'C');
});

test('loop endpoints match for all songs and sections, including silent lead-ins', () => {
  for (const [id, chart] of Object.entries(charts)) {
    useChart(id);
    function check(start, end, repeat) {
      const first = motionAt(start, pos(start), repeat);
      // Sample the outgoing chord at the exact boundary, before the audio wraps.
      const last = motionAt(end, pos(end - 0.00001), repeat);
      assert.equal(last.target, first.k);
      assert.equal(last.prepare, 1);
      for (const key of ['wrist', 'swing', 'phase', 'pulse', 'impact']) {
        assert.ok(Math.abs(last[key] - first[key]) < 1e-8, id + ' ' + start + ' ' + key);
      }
    }
    check(0, chart.duration, 'Full song');
    chart.chapters.forEach(([start], i) => {
      check(start, chart.chapters[i + 1]?.[0] ?? chart.duration, 'Current section');
    });
  }
});
