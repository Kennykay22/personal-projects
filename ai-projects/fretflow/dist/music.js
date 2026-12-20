// The development server falls back to hosted song media when local copies are absent.
const mediaBase = 'assets/';
const timing = [
  0.93, 1.79, 2.67, 3.56, 4.42, 5.31, 6.18, 7.06, 7.95, 8.86, 9.74, 10.63, 11.51, 12.4, 13.27,
  14.14, 15.03, 15.96, 16.85, 17.76, 18.64, 19.53, 20.43, 21.31, 22.21, 23.1, 23.97, 24.87, 25.74,
  26.62, 27.51, 28.37, 29.27, 30.16, 31.04, 31.93, 32.81, 33.7, 34.59, 35.47, 36.34, 37.23, 38.14,
  39.04, 39.93, 40.83, 41.72, 42.58, 43.46, 44.4, 45.31, 46.2, 47.1, 48.0, 48.91, 49.8, 50.71,
  51.63, 52.53, 53.4, 54.3, 55.22, 56.12, 57.02, 57.92, 58.85, 59.78, 60.7, 61.64, 62.52, 63.45,
  64.32, 65.27, 66.16, 67.08, 67.97, 68.88, 69.77, 70.66, 71.53, 72.42, 73.33, 74.23, 75.13, 76.04,
  76.94, 77.83, 78.72, 79.6, 80.52, 81.4, 82.3, 83.19, 84.09, 84.97, 85.85, 86.73, 87.65, 88.54,
  89.45, 90.34, 91.22, 92.1, 92.98, 93.87, 94.8, 95.68, 96.57, 97.44, 98.35, 99.25, 100.12, 100.99,
  101.95, 102.83, 103.73, 104.63, 105.54, 106.43, 107.19, 108.1, 108.99, 109.9, 110.79, 111.7,
  112.6, 113.49, 114.31, 115.17, 116.07, 116.98, 117.86, 118.77, 119.7, 120.58, 121.51, 122.46,
  123.38, 124.3, 125.25, 126.19, 127.07, 127.96, 128.96, 129.99, 130.91, 131.8, 132.68, 133.57,
  134.46, 135.36, 136.24, 137.14, 138.05, 138.94, 139.84, 140.73, 141.62, 142.5, 143.37, 144.26,
  145.18, 146.06, 146.97, 147.85, 148.75, 149.64, 150.51, 151.39, 152.31, 153.19, 154.11, 154.98,
  155.89, 156.78, 157.68, 158.59, 159.51, 160.4, 161.31, 162.24, 163.11, 164.04, 164.9, 165.79,
  166.71, 167.6, 168.51, 169.39, 170.3, 171.19, 172.06, 172.95, 173.88, 174.75, 175.67, 176.56,
  177.49, 178.36, 179.24, 180.13, 181.05, 181.95, 182.86, 183.73, 184.59, 185.53, 186.41, 187.36,
  188.23, 189.12, 190.02, 190.9, 191.8, 192.67, 193.54, 194.36, 195.22, 196.11, 197.04, 197.89,
  198.79, 199.68, 200.56,
];
const main = ['Gm', 'Gm', 'D7', 'D7', 'Eb', 'Eb', 'Cm', 'Bb'],
  lift = ['Abm', 'Abm', 'Eb7', 'Eb7', 'E', 'E', 'Dbm', 'B'];
const B1 = ['Gm', 'Gm', 'Cm', 'Cm', 'Bb', 'Bb', 'Bb', 'F'],
  B2 = ['Gm', 'Gm', 'Cm', 'Cm', 'Bsus', 'Bsus', 'Bb', 'Bb'],
  C1 = ['Bb', 'D7', 'Gm', 'Cm', 'Dm', 'Eb', 'Bb', 'Bb'];
const sections = [
  [0, 'Intro'],
  [2, 'Verse 1'],
  [6, 'Chorus 1'],
  [8, 'Break'],
  [10, 'Verse 2'],
  [14, 'Chorus 2'],
  [16, 'Bridge'],
  [18, 'Reprise'],
  [22, 'Key change'],
  [28, 'Outro'],
];
let notes = [{ time: 0, k: 'Dm', part: 0 }];
for (let r = 0; r < 28; r++) {
  let row =
    r >= 22
      ? lift
      : [6, 14].includes(r)
        ? B1
        : [7, 15].includes(r)
          ? B2
          : [8, 9].includes(r)
            ? C1
            : main;
  row.forEach((k, i) =>
    notes.push({ time: timing[8 * r + i], k, part: sections.findLastIndex(([idx]) => idx <= r) }),
  );
}
notes.push({ time: 201.53, k: 'Abm', part: 9 });
let duration = 212.145;
let chapters = sections.map(([i, name], j) => [j ? notes[1 + i * 8].time : 0, name]);
function clock(t) {
  return floor(t / 60) + ':' + String(floor(t % 60)).padStart(2, '0');
}
// One downstroke per column. Each track keeps its own time base and loop points.
const soupChart = {
  notes,
  chapters,
  duration,
  wave: soupWave,
  audio: mediaBase + 'track.m4a',
  cover: mediaBase + 'soup.jpg',
  beat: 0.448,
};
function chart(seconds, wave, audio, cover, beat) {
  const notes = [],
    chapters = [];
  function section(name, time) {
    chapters.push([chapters.length ? +time.toFixed(4) : 0, name]);
  }
  function add(time, k) {
    notes.push({ time: +time.toFixed(4), k, part: chapters.length - 1 });
  }
  return { notes, chapters, duration: seconds, wave, audio, cover, beat, section, add };
}
function buildSelfless() {
  const beat = 60 / 122,
    track = chart(
      223.631,
      selflessWave,
      mediaBase + 'selfless.m4a',
      mediaBase + 'selfless.jpg',
      beat,
    );
  const intro = ['A6', 'B7A', 'E', 'EM7'],
    chorus = ['A', 'B', 'E', 'A'],
    breakdown = ['Fsm', 'B', 'Dbm', 'Dbm'];
  const parts = {
    0: 'Intro',
    4: 'Verse 1',
    20: 'Chorus 1',
    32: 'Instrumental',
    48: 'Interlude',
    52: 'Verse 2',
    68: 'Chorus 2',
    80: 'Solo backing',
    96: 'Outro',
    104: 'Final chords',
  };
  const barTime = (i) => 0.898 + i * 4 * beat;
  for (let bar = 0; bar <= 107; bar++) {
    if (parts[bar]) track.section(parts[bar], barTime(bar));
    let row =
      bar < 20 || (bar >= 48 && bar < 68) ? intro : bar >= 32 && bar < 48 ? breakdown : chorus;
    let k = bar === 19 || bar === 67 ? 'E' : row[bar % 4];
    track.add(barTime(bar), k);
    if (bar < 107) track.add(barTime(bar) + 2 * beat, k);
  }
  return track;
}
function buildUnfold() {
  const track = chart(
    378.88,
    unfoldWave,
    mediaBase + 'unfold.m4a',
    mediaBase + 'unfold.jpg',
    0.415,
  );
  // Cues follow the performance, including the slowdown in the quiet break.
  const anchors = [
    0, 6.85, 13.55, 20.16, 26.69, 33.29, 39.8, 46.28, 52.74, 59.3, 65.78, 72.22, 78.56, 84.98,
    91.56, 97.89, 104.53, 111.02, 117.55, 124.26, 130.91, 137.51, 143.96, 150.45, 156.88, 163.32,
    169.78, 176.28, 182.68, 189.1, 195.51, 201.91, 208.31, 214.83, 221.46, 227.97, 234.32, 241.03,
    247.5, 253.98, 260.43, 267.08, 273.68, 280.27, 286.84, 293.39, 299.9, 306.41, 312.5, 319.58,
    326.82, 334.02, 340.36, 346.79, 353.16, 359.53, 365.98,
  ];
  const parts = {
    0: 'Intro',
    2: 'Opening riff',
    4: 'Verse 1',
    10: 'Pre-chorus 1',
    14: 'Chorus 1',
    18: 'Interlude',
    20: 'Verse 2',
    28: 'Pre-chorus 2',
    32: 'Chorus 2',
    36: 'Chorus repeat',
    40: 'Instrumental',
    44: 'Build',
    48: 'Quiet break',
    52: 'Final chorus',
  };
  const verse = ['Fsm', 'Fsm', 'A', 'B'],
    rise = ['Gs', 'Gs', 'A', 'Fsm'],
    turn = ['Cs2', 'Cs2', 'Gs', 'Gs'];
  const chorus = ['DM7', 'Cs7', 'Fsm', 'A'],
    hold = ['DM7', 'Cs7', 'Fsm', 'Fsm'],
    middle = ['Fsm', 'Fsm', 'A', 'A'],
    quiet = ['E', 'A6', 'B7', 'B7'];
  for (let i = 0; i < anchors.length - 1; i++) {
    const t = anchors[i],
      next = anchors[i + 1];
    if (parts[i]) track.section(parts[i], t);
    const row =
      i === 0
        ? ['Fsm', 'A', 'A', 'B']
        : i < 10
          ? verse
          : i < 13
            ? rise
            : i === 13
              ? turn
              : i < 17
                ? chorus
                : i === 17
                  ? hold
                  : i < 20
                    ? middle
                    : i < 28
                      ? verse
                      : i < 31
                        ? rise
                        : i === 31
                          ? turn
                          : i < 40
                            ? i === 35 || i === 39
                              ? hold
                              : chorus
                            : i < 48
                              ? middle
                              : i < 52
                                ? quiet
                                : i === 55
                                  ? hold
                                  : chorus;
    const grid =
      i === 0
        ? [0, 0.86, 1.71, 2.62, 3.46, 4.28, 5.13, 6.01]
        : i === 47
          ? [306.41, 307.24, 308.06, 308.85, 309.66]
          : i === 51
            ? [334.02, 334.74, 335.64, 336.5, 337.41, 338.28, 338.7, 339.54]
            : Array.from({ length: 8 }, (_, j) => t + (j * (next - t)) / 8);
    grid.forEach((time, j) => track.add(time, row[Math.floor(j / 2)]));
  }
  track.section('Last chord', 365.98);
  track.add(365.98, 'Fsm');
  return track;
}
// Four beats per chord, with one downstroke at each chord onset.
// Shapes use the existing low-to-high convention and omit muted low E.
Object.assign(shapes, { Am: ['02210', '02310'], C: ['32010', '32010'] });
const exercise = chart(
  4,
  Array.from({ length: 104 }, (_, i) => 4 + 30 * exp(-(i % 52) / 10)),
  'assets/amc.wav',
  'assets/mark.svg',
  0.5,
);
exercise.section('Am → C', 0);
exercise.add(0, 'Am');
exercise.add(2, 'C');
const charts = { amc: exercise, soup: soupChart, selfless: buildSelfless(), unfold: buildUnfold() };
let activeChart = soupChart;
function useChart(key) {
  activeChart = charts[key] || soupChart;
  ({ notes, chapters, duration } = activeChart);
}
function pos(t) {
  const j = max(
      0,
      notes.findLastIndex((a) => a.time <= t),
    ),
    { time, k, part } = notes[j],
    n = notes[j + 1];
  const span = n ? n.time - time : activeChart.beat * 2;
  const before = t < time,
    u = before ? 0.76 : min((t - time) / span, n ? 1 : 0.77);
  return { j, k, part, n: n ? n.k : k, u, pulse: before ? 0 : exp((-5 * (t - time)) / span) };
}

// Bass string index and fret in standard tuning.
const bassMap = {
  Am: [1, 0],
  C: [1, 3],
  Gm: [0, 3],
  D7: [1, 5],
  Eb: [1, 6],
  Cm: [1, 3],
  Bb: [1, 1],
  Dm: [1, 5],
  F: [0, 1],
  Bsus: [1, 1],
  Abm: [0, 4],
  Eb7: [1, 6],
  E: [0, 0],
  Dbm: [1, 4],
  B: [1, 2],
  A6: [1, 0],
  B7A: [1, 0],
  EM7: [0, 0],
  A: [1, 0],
  Fsm: [0, 2],
  Gs: [0, 4],
  Cs2: [1, 4],
  Cs7: [1, 4],
  DM7: [1, 5],
  B7: [1, 2],
};
