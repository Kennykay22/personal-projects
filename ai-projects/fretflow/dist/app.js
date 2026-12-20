'use strict';
const $ = (q) => document.querySelector(q);
const icons = {
  sliders:
    'M3 7h3m5 0h10M3 17h10m5 0h3 M6 7a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0 -5 0M13 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0 -5 0',
  library: 'M4 4v16M9 4v16m5-15 5 15',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2l-2 1.7v.7m0 3.3v.1',
  upload: 'M4 15v4q0 1 1 1h14q1 0 1-1v-4M12 15V3m-5 5 5-5 5 5',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
  x: 'M6 6l12 12M6 18 18 6',
  reset: 'M4 11a8 8 0 1 1 1.6 6M4 4v7h6',
  check: 'M5 12l4 4L19 6',
  down: 'M5 9l7 7 7-7',
  wave: 'M3 10v4m4-8v12m5-16v20M17 7v10m4-7v4',
  expand: 'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',
  spark: 'M10 4Q10 13 2 14Q10 15 10 22Q11 15 18 14Q11 13 10 4ZM18 2v7M14.5 5.5h7',
  bookmark: 'M6 3H18Q19 3 19 4V21L12 16L5 21V4Q5 3 6 3Z',
  back: 'M5 5v14m14 0L9 12l10-7z',
  forward: 'M19 5v14M5 5l10 7-10 7z',
  plus: 'M4 12h16M12 4v16',
  play: 'M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z',
  pause: 'M6 4h3v16H6zM15 4h3v16h-3z',
  hand: 'M7 12V5a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v8c0 8-8 9-12 4l-5-7q1-3 5 1',
  tuning: 'M6 3v7a6 6 0 0 0 12 0V3m-6 13v6M4 3h4m8 0h4',
  speed: 'M3 17a10 10 0 1 1 18 0M12 14l5-6M10 15a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  view: 'M3 6h18v13H3zM3 10h18m-12 0v9',
  count: 'M5 21 9 3h6l4 18H5Zm7-5 8-10m-9 10h2',
  repeat: 'M17 2l3 3-3 3M20 5H8q-5 0-5 6m4 11-3-3 3-3m-3 3h12q5 0 5-6',
  music: 'M9 17V5l11-2v12M9 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M20 15a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  trash: 'M3 6h18M9 6V3h6v3m-10 0 1 15h12l1-15M10 10v7m4-7v7',
};
function icon(k) {
  return (
    '<svg class="icon ' +
    k +
    '" viewBox="0 0 24 24" aria-hidden="true"><path d="' +
    icons[k] +
    '"/></svg>'
  );
}
document.querySelectorAll('[data-icon]').forEach((el) => (el.outerHTML = icon(el.dataset.icon)));
const base = {
  guitar: 'Electric',
  level: 'Beginner',
  hand: 'Right-handed',
  tuning: 'Standard',
  view: 'Tabs + chords',
  speed: '0.5×',
  count: '4 beats',
  repeat: 'Off',
};
const demo = { type: 'demo', title: 'Soup', artist: 'Sheryl’s Lips' };
const catalog = [
  demo,
  { type: 'demo', id: 'selfless', title: 'Selfless', artist: 'The Strokes' },
  { type: 'demo', id: 'unfold', title: 'Unfold', artist: 'Sheryl’s Lips' },
];
function songKey(a) {
  return catalog.find((entry) => entry.title === a.title && a.type === 'demo')?.id || 'soup';
}
function fromURL() {
  return (
    catalog.find((entry) => songKey(entry) === new URLSearchParams(location.search).get('song')) ||
    demo
  );
}
function knownSong(title, artist) {
  const clean = (str) =>
    str
      .normalize('NFKD')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');
  return catalog.find((a) => {
    const t = clean(a.title),
      name = clean(a.artist);
    return [t, t + name, name + t].includes(clean(title)) && (!artist || clean(artist) === name);
  });
}
const config = [
  ['hand', 'Playing hand', ['Right-handed', 'Left-handed']],
  ['tuning', 'Tuning', ['Standard', 'Half step down', 'Whole step down']],
  ['view', 'Lesson view', ['Tabs + chords', 'Tabs only', 'Chords only']],
  ['speed', 'Starting speed', ['0.5×', '0.75×', '1×', '1.25×']],
  ['count', 'Count-in', ['Off', '4 beats', '8 beats']],
  ['repeat', 'Loop', ['Off', 'Current section', 'Full song']],
];
const speeds = ['0.5×', '0.75×', '1×'];
function readLocal(k, fallback) {
  try {
    return JSON.parse(localStorage.getItem('ff-' + k)) ?? fallback;
  } catch {
    return fallback;
  }
}
function writeLocal(k, v) {
  try {
    localStorage.setItem('ff-' + k, JSON.stringify(v));
    return true;
  } catch {
    say('Enable browser storage to save on this device.');
    return false;
  }
}
let setup = { ...base, ...readLocal('defaults', {}) },
  song = demo,
  saved = readLocal('library', []),
  currentFile = null,
  localURL = null;
const sound = $('#sound'),
  dialog = $('#modal'),
  isDemo = () => song.type === 'demo',
  hasTrack = () => isDemo() || !!currentFile;
let timer;
function say(msg) {
  clearTimeout(timer);
  $('#toast').textContent = msg;
  $('#toast').hidden = false;
  timer = setTimeout(() => ($('#toast').hidden = true), 3200);
}
function button(text, style, fn) {
  let el = document.createElement('button');
  el.className = style;
  el.textContent = text;
  el.onclick = fn;
  return el;
}
function show(title, description, ok, fn) {
  $('#modalTitle').textContent = title;
  $('#body').innerHTML = description;
  if (ok)
    $('#body').append(
      button(ok, 'primary', () => {
        dialog.close();
        fn?.();
      }),
    );
  if (!dialog.open) dialog.showModal();
}
$('#close').onclick = () => dialog.close();
$('#info').onclick = () =>
  show(
    'How FretFlow works',
    '<p><b>1. Choose your track</b><br>Choose Soup, Selfless or Unfold. Enter another title, paste a link or add local audio to plan a future lesson.</p><p><b>2. Set up your guitar</b><br>Choose a level to set the starting speed. Adjust the view, tuning and hand to match how you play.</p><p><b>3. Start or save</b><br>Start the lesson and tap the section name on the artwork to jump ahead. The numbers are frets, with the thinnest string on top. Bookmark setups in this browser.</p><p>These are simplified rhythm arrangements. On guitar, brush the three thinnest strings from G to high e. On bass, play the single indicated note. A connected set of equal frets can be held with one finger.</p>',
    'Got it',
  );
$('#account').onclick = () =>
  show(
    'Your preferences',
    '<p>New setups can start with your current guitar, skill level and six practice settings. Preferences and saved setups stay in this browser.</p>',
    'Use current settings as defaults',
    () => {
      if (writeLocal('defaults', setup)) say('Defaults saved');
    },
  );
const levels = ['Beginner', 'Intermediate', 'Advanced'];
for (let [id, key, values] of [
  ['guitars', 'guitar', ['Electric', 'Acoustic', 'Bass']],
  ['levels', 'level', levels],
]) {
  values.forEach((v, i) => {
    let el = button('', '', () => {
      setup[key] = v;
      if (key === 'level') setup.speed = speeds[i];
      update();
    });
    if (key === 'level') el.title = 'Start at ' + speeds[i] + ' speed';
    el.dataset.option = v;
    el.dataset.key = key;
    el.innerHTML =
      (key === 'guitar'
        ? '<img src="assets/' +
          v.toLowerCase() +
          '.svg" alt=""><i class="tick">' +
          icon('check') +
          '</i>'
        : '<span class="bars" aria-hidden="true">' +
          [0, 1, 2]
            .map(
              (n) =>
                '<b class="' + (n > i ? 'off' : '') + '" style="height:' + (7 + 5 * n) + 'px"></b>',
            )
            .join('') +
          '</span>') +
      '<span>' +
      v +
      '</span>';
    $('#' + id).append(el);
  });
}
for (let [k, name, values] of config) {
  let el = document.createElement('label');
  el.className = 'setting';
  el.innerHTML =
    icon(k) +
    '<span>' +
    name +
    '</span><b id="' +
    k +
    'Value"></b>' +
    icon('down') +
    '<select id="' +
    k +
    '" aria-label="' +
    name +
    '"></select>';
  $('#settings').append(el);
  let sel = $('#' + k);
  values.forEach((v) => sel.add(new Option(v, v)));
  sel.onchange = () => {
    setup[k] = sel.value;
    update();
  };
}
$('#reset').onclick = () => {
  setup = { ...base };
  update();
  say('Default setup restored');
};
function match() {
  return saved.find(
    (s) =>
      JSON.stringify(s.song) === JSON.stringify(song) &&
      JSON.stringify(s.setup) === JSON.stringify(setup),
  );
}
function actionState() {
  let on = !!match();
  $('#save').classList.toggle('on', on);
  $('#save').title = on ? 'Remove from library' : 'Save to library';
  $('#save').setAttribute('aria-label', $('#save').title);
  $('#save').setAttribute('aria-pressed', String(on));
  $('#start span').textContent = isDemo() ? 'Start lesson' : on ? 'View in library' : 'Save setup';
  $('#start svg').outerHTML = icon(isDemo() ? 'spark' : on ? 'library' : 'bookmark');
  $('#save').hidden = !isDemo();
}
function offset() {
  return ['Standard', 'Half step down', 'Whole step down'].indexOf(setup.tuning);
}
function bassShape(k) {
  const [s, f] = bassMap[k];
  return [s, f + offset()];
}
const make = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
canvas = $('#scene');
c = canvas.getContext('2d');
c.lineJoin = c.lineCap = 'round';
init();
const av = $('#avatar').getContext('2d');
stage(0.3, 'Dm', 'Gm', 0.3, 0);
av.drawImage(canvas, 161, 10, 496, 496, 0, 0, 112, 112);
function tab(t) {
  let { j, u } = pos(t);
  const b = setup.guitar === 'Bass',
    ch = setup.view === 'Chords only',
    tabOnly = setup.view === 'Tabs only';
  let prev = c;
  c = $('#tab').getContext('2d');
  c.clearRect(0, 0, 1024, 280);
  const x0 = 166,
    dx = 161,
    f = '#80efc8',
    mu = '#a7a9b5';
  let strs = (
    b
      ? [
          ['G', 'D', 'A', 'E'],
          ['G♭', 'D♭', 'A♭', 'E♭'],
          ['F', 'C', 'G', 'D'],
        ]
      : [
          ['e', 'B', 'G'],
          ['e♭', 'B♭', 'G♭'],
          ['d', 'A', 'F'],
        ]
  )[offset()];
  const row = (i) => (tabOnly ? 41 : 95) + i * ((tabOnly ? 202 : 146) / (strs.length - 1));
  if (!ch)
    strs.forEach((s, i) => {
      txt(s, 28, row(i) + 12, 34, mu, '3', 'center');
      rect(70, row(i), 943, 2 + i * 0.45, '#48484e');
    });
  c.save();
  c.beginPath();
  c.rect(68, 0, 956, 280);
  c.clip();
  for (let m = -1; m <= 6; m++) {
    let a = notes[j + m];
    if (!a) continue;
    let x = x0 + m * dx - (j + 1 === notes.length ? 0 : sm((u - 0.68) / 0.32) * dx);
    let on = m === 0,
      k = a.k;
    if (on) {
      rect(x - 58, 7, 116, 266, '#233c36', 17);
      rect(x - 58, 7, 116, tabOnly ? 6 : ch ? 266 : 54, f, tabOnly ? 3 : 14);
    }
    if (!tabOnly)
      txt(label(k), x, ch ? 158 : 46, ch ? 55 : 38, on ? '#15201c' : '#f3f0e9', 4, 'center', 105);
    if (ch) continue;
    for (let i = 0; i < strs.length; i++) {
      if (b && bassShape(k)[0] !== 3 - i) continue;
      let num = b ? bassShape(k)[1] : Number(shapes[k][0][2 - i]) + offset();
      rect(x - 23, row(i) - 19, 46, 38, on ? '#233c36' : '#17181b');
      txt(num, x, row(i) + 14, 40, on ? f : '#f4f3ef', 4, 'center');
    }
  }
  c.restore();
  c = prev;
}
let bars = soupWave,
  frame,
  remaining = 0,
  full = false,
  countTimer,
  ctx,
  lastT = -1,
  delayToken = 0,
  playingSection = 0;
function paint(now = sound.currentTime || 0) {
  const t = isDemo() ? min(duration, now) : 0,
    { k, n, u, pulse, part } = pos(t);
  if (isDemo() && $('#chapter').selectedIndex !== part) {
    $('#chapter').selectedIndex = part;
    $('#previewType').textContent = chapters[part][1];
  }
  stage(t, k, n, u, pulse);
  if (isDemo()) tab(t);
  const w = $('#wave').getContext('2d');
  w.clearRect(0, 0, 700, 80);
  const total = Number.isFinite(sound.duration) ? sound.duration : isDemo() ? duration : 0;
  $('#elapsed').textContent = clock(now);
  $('#total').textContent = total ? clock(total) : '–:––';
  $('#scrub').max = total || 1;
  $('#scrub').value = now;
  for (let i = 0; i < bars.length; i++) {
    w.fillStyle = i / bars.length <= now / (total || 1) ? '#73e8c1' : '#74767e';
    let h = bars[i];
    w.beginPath();
    w.roundRect((i * 700) / bars.length, 40 - h, 3.8, h * 2, 2);
    w.fill();
  }
}
function controls() {
  let active = !sound.paused || remaining;
  $('#play').innerHTML = remaining ? String(remaining) : icon(active ? 'pause' : 'play');
  $('#play').setAttribute('aria-label', active ? 'Pause' : 'Play preview');
  $('#slow').textContent = setup.speed;
  $('#loopButton').textContent =
    setup.repeat === 'Off' ? 'Loop off' : setup.repeat === 'Full song' ? 'Loop song' : 'Loop part';
  $('#loopButton').classList.toggle('active', setup.repeat !== 'Off');
}
function tick() {
  if (sound.paused) return;
  const x = sound.currentTime;
  if (
    isDemo() &&
    setup.repeat === 'Current section' &&
    x >= (chapters[playingSection + 1]?.[0] ?? duration) - 0.012
  )
    sound.currentTime = chapters[playingSection][0] + 0.001;
  if (abs(x - lastT) > 0.013) {
    paint();
    lastT = x;
  }
  frame = requestAnimationFrame(tick);
}
function stop() {
  clearTimeout(countTimer);
  delayToken++;
  remaining = 0;
  sound.pause();
  cancelAnimationFrame(frame);
  controls();
}
function run() {
  playingSection = pos(sound.currentTime).part;
  const token = ++delayToken;
  sound.play().catch(() => {
    if (token === delayToken) {
      stop();
      say('This audio could not play. Try an MP3 or WAV file.');
    }
  });
}
function toggle() {
  if (!sound.paused || remaining) stop();
  else if (hasTrack()) run();
}
function seek(t) {
  if (remaining) stop();
  sound.currentTime = max(0, min(t, sound.duration || duration));
  playingSection = pos(sound.currentTime).part;
  paint();
}
sound.onplay = () => {
  controls();
  cancelAnimationFrame(frame);
  if (!sound.paused) tick();
};
sound.onpause = () => {
  controls();
  cancelAnimationFrame(frame);
};
sound.onended = () => {
  if (isDemo() && setup.repeat === 'Current section') {
    seek(chapters[playingSection][0] + 0.001);
    run();
  } else paint();
};
sound.onloadedmetadata = () => {
  sound.playbackRate = parseFloat(setup.speed);
  paint();
};
sound.onseeked = () => paint();
$('#play').onclick = toggle;
$('#scrub').oninput = (e) => seek(+e.target.value);
function fullscreen(on) {
  full = on;
  document.body.classList.toggle('full', on);
  $('#more').hidden = !on || !isDemo();
  $('#expand').innerHTML = icon(on ? 'x' : 'expand');
  $('#expand').setAttribute('aria-label', on ? 'Exit lesson' : 'Expand preview');
  $('.setup').inert = on;
  $('header').inert = on;
  if (!on) stop();
  $('#expand').focus({ preventScroll: true });
}
$('#expand').onclick = () => fullscreen(!full);
function step(d) {
  stop();
  let i = sound.currentTime < notes[0].time ? -1 : pos(sound.currentTime).j;
  seek(notes[max(0, min(notes.length - 1, i + d))].time + 0.001);
}
$('#chapter').onchange = (e) => {
  const i = e.target.selectedIndex;
  $('#previewType').textContent = chapters[i][1];
  seek(chapters[i][0] + 0.001);
};
$('#back').onclick = () => step(-1);
$('#forward').onclick = () => step(1);
$('#slow').onclick = () => {
  let options = config[3][2];
  setup.speed = options[(options.indexOf(setup.speed) + 1) % options.length];
  update();
};
$('#loopButton').onclick = () => {
  setup.repeat = setup.repeat === 'Off' ? 'Current section' : 'Off';
  update();
};
function startLesson() {
  stop();
  fullscreen(true);
  if (sound.ended) seek(0);
  let beats = parseInt(setup.count) || 0;
  if (!beats || !window.AudioContext) {
    run();
    return;
  }
  ctx = ctx || new AudioContext();
  ctx.resume().catch(() => {});
  // Prime playback during the tap on browsers with a user gesture requirement.
  sound.play().catch(() => {});
  sound.pause();
  const current = pos(sound.currentTime).j;
  const delta = notes[current + 1]?.time - notes[current].time;
  const beat = activeChart === soupChart || !delta || delta > 1.15 ? activeChart.beat : delta / 2;
  const interval = (1000 * beat) / parseFloat(setup.speed);
  let counter = () => {
    if (!beats) {
      remaining = 0;
      run();
      controls();
      return;
    }
    remaining = beats--;
    controls();
    let osc = ctx.createOscillator(),
      gain = ctx.createGain(),
      now = ctx.currentTime;
    osc.frequency.value = remaining % 4 ? 760 : 1120;
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(now + 0.1);
    countTimer = setTimeout(counter, interval);
  };
  counter();
}
function update() {
  if (remaining) stop();
  for (let el of document.querySelectorAll('[data-option]'))
    el.setAttribute('aria-pressed', String(setup[el.dataset.key] === el.dataset.option));
  for (let [k] of config) {
    $('#' + k).value = setup[k];
    $('#' + k + 'Value').textContent = setup[k];
  }
  sound.playbackRate = parseFloat(setup.speed);
  sound.loop = setup.repeat === 'Full song';
  playingSection = pos(sound.currentTime).part;
  redrawInstrument();
  $('#status').textContent = isDemo()
    ? ''
    : hasTrack()
      ? 'Audio preview only. Choose a featured song to see tabs.'
      : 'Save this setup for later or choose a featured song to play.';
  actionState();
  controls();
  paint();
}
function cover(a) {
  return a.type === 'demo' ? '<img alt="" src="' + charts[songKey(a)].cover + '">' : icon('music');
}
function row(a, sub, fn) {
  let el = button('', '', fn);
  el.innerHTML =
    '<span class="cover">' +
    cover(a) +
    '</span><span class="songText"><strong></strong><small></small></span>';
  el.querySelector('strong').textContent = a.title;
  el.querySelector('small').textContent = sub;
  return el;
}
const query = $('#query'),
  res = $('#results');
for (const entry of catalog) {
  let el = row(entry, entry.artist, () => useSong(entry));
  el.dataset.song = songKey(entry);
  el.setAttribute('aria-label', entry.title + ' by ' + entry.artist);
  $('#playlist').append(el);
}
function editing(on) {
  $('#playlist').hidden = on;
  $('#pick').hidden = on || isDemo();
  $('#editor').hidden = res.hidden = !on;
  if (on) {
    query.value = '';
    query.focus();
    suggest();
  }
}
function useSong(a, file = null) {
  stop();
  song = a;
  currentFile = file;
  editing(false);
  const key = songKey(a);
  useChart(key);
  changeSky(key);
  for (let el of $('#playlist').children)
    el.setAttribute('aria-pressed', String(isDemo() && el.dataset.song === key));
  const selector = $('#chapter');
  selector.replaceChildren();
  selector.hidden = $('.badge .down').hidden = !isDemo();
  if (isDemo()) {
    chapters.forEach(([t, name], i) => selector.add(new Option(clock(t) + '  ' + name, i)));
    selector.selectedIndex = 0;
  }
  try {
    const url = new URL(location.href);
    if (isDemo()) url.searchParams.set('song', key);
    else url.searchParams.delete('song');
    history.replaceState(null, '', url.href);
  } catch {}
  document.title = song.title + ' — FretFlow';
  lastT = -1;
  playingSection = 0;
  if (localURL) URL.revokeObjectURL(localURL);
  localURL = file ? URL.createObjectURL(file) : null;
  if (hasTrack()) sound.src = localURL || activeChart.audio;
  else sound.removeAttribute('src');
  sound.load();
  bars = isDemo() ? activeChart.wave : Array.from({ length: 105 }, () => 3);
  $('#track').textContent = $('#now').textContent = a.title;
  $('#artist').textContent = $('#by').textContent = a.artist || 'Personal setup';
  $('#art').innerHTML = cover(a);
  $('#previewType').textContent = isDemo()
    ? chapters[0][1]
    : file
      ? 'Audio preview'
      : 'Setup preview';
  $('#tab').hidden = !isDemo();
  $('#empty').hidden = isDemo();
  $('#empty').textContent = file
    ? 'Use the waveform to practice with your track.'
    : 'This setup has no audio. Add an audio file to preview the track.';
  $('#play').hidden = !hasTrack();
  $('.transport').hidden = !hasTrack();
  $('#expand').hidden = !hasTrack();
  update();
  if (file) fileWave(file);
}
async function fileWave(f) {
  if (f.size > 28e6 || !window.OfflineAudioContext) return;
  try {
    let decoder = new OfflineAudioContext(1, 1, 16000);
    let clip = await decoder.decodeAudioData(await f.arrayBuffer());
    if (currentFile !== f) return;
    const x = clip.getChannelData(0),
      len = floor(x.length / 105);
    const values = bars.map((_, i) => {
      let v = 0;
      for (let j = i * len; j < (i + 1) * len; j += 12) v += x[j] ** 2;
      return Math.sqrt(v);
    });
    bars = values.map((z) => max(3, (z / (max(...values) || 1)) * 35));
    paint();
  } catch {}
}
function chooseTitle() {
  let name = query.value.trim();
  if (!name) return;
  const match = knownSong(name);
  if (match) {
    useSong(match);
    return;
  }
  let link = '';
  try {
    let u = new URL(name);
    if (['http:', 'https:'].includes(u.protocol)) link = u.href;
  } catch {}
  show(
    'Add a song',
    '<p>Save a practice setup for this song. Transcription for new tracks is not available yet.</p><form id="newTrack"><label>Song title<input maxlength="120" required id="songtitle" placeholder="Song title"></label><label>Artist (optional)<input maxlength="120" id="songartist" placeholder="Artist"></label><button class="primary">Choose song</button></form>',
  );
  $('#songtitle').value = link ? '' : name.slice(0, 120);
  $('#newTrack').onsubmit = (e) => {
    e.preventDefault();
    let title = $('#songtitle').value.trim(),
      artist = $('#songartist').value.trim();
    if (!title) return;
    useSong(knownSong(title, artist) || { title, artist, type: 'title', link });
    dialog.close();
  };
}
function suggest() {
  let q = query.value.trim(),
    low = q.toLowerCase();
  res.replaceChildren();
  let found = [...catalog, ...saved.map((s) => s.song).filter((v) => v.type !== 'demo')].filter(
    (s, i, a) =>
      a.findIndex((z) => z.title === s.title && z.artist === s.artist) === i &&
      (s.title + ' ' + s.artist).toLowerCase().includes(low),
  );
  for (let a of found.slice(0, 4))
    res.append(
      row(a, (a.artist || 'Saved song') + (a.type === 'demo' ? ' · Playable lesson' : ''), () =>
        openSavedSong(a),
      ),
    );
  if (q && !knownSong(q))
    res.append(row({ title: 'Add “' + q + '”' }, 'New song setup', chooseTitle));
  else {
    let hint = document.createElement('p');
    hint.textContent = 'Type a title or paste a link to set up a new song.';
    res.append(hint);
  }
}
$('#findSong').onclick = $('#pick').onclick = () => {
  stop();
  editing(true);
};
$('#cancel').onclick = () => editing(false);
query.oninput = suggest;
query.onkeydown = (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    res.querySelector('button')?.click();
  }
};
document.addEventListener('pointerdown', (e) => {
  if (!e.target.closest('.songBox,.songActions')) editing(false);
});
$('#upload').onclick = () => $('#file').click();
$('#file').onchange = async (e) => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  const u = URL.createObjectURL(f),
    a = new Audio();
  a.preload = 'metadata';
  a.onloadedmetadata = () => {
    URL.revokeObjectURL(u);
    if (!isFinite(a.duration) || a.duration <= 0) {
      say('Choose a playable audio file.');
      return;
    }
    useSong(
      {
        type: 'file',
        title: f.name.replace(/\.[^.]+$/, ''),
        artist: 'Local audio',
        fileId: crypto.randomUUID(),
      },
      f,
    );
  };
  a.onerror = () => {
    URL.revokeObjectURL(u);
    say('Unsupported audio. Try an MP3 or WAV file.');
  };
  a.src = u;
};
function files(op, id, data) {
  return new Promise((ok, fail) => {
    const req = indexedDB.open('ff-audio', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('files');
    req.onerror = () => fail(req.error);
    req.onsuccess = () => {
      let db = req.result,
        tx = db.transaction('files', 'readwrite'),
        st = tx.objectStore('files');
      let task = op === 'put' ? st.put(data, id) : st[op](id);
      tx.oncomplete = () => {
        ok(task.result);
        db.close();
      };
      tx.onabort = () => fail(tx.error);
    };
  });
}
async function openSavedSong(a, opt) {
  let file = null;
  if (a.fileId)
    try {
      file = await files('get', a.fileId);
    } catch {}
  if (opt) setup = { ...opt };
  useSong(a, file);
  if (a.fileId && !file) say('Audio missing on this device. Add the file again.');
}
function removeSaved(s) {
  show(
    'Remove setup?',
    '<p>This will remove this saved setup from your library on this device.</p>',
    'Remove',
    () => {
      const next = saved.filter((v) => v.id !== s.id);
      if (!writeLocal('library', next)) return;
      saved = next;
      if (s.song.fileId && !next.some((z) => z.song.fileId === s.song.fileId))
        files('delete', s.song.fileId).catch(() => {});
      actionState();
      list();
      say('Removed from your library');
    },
  );
}
async function save() {
  if (match()) {
    removeSaved(match());
    return;
  }
  const snapshot = { id: crypto.randomUUID(), song: { ...song }, setup: { ...setup } };
  if (currentFile)
    try {
      await files('put', song.fileId, currentFile);
    } catch {
      say('There isn’t enough browser storage for this audio.');
      return false;
    }
  if (writeLocal('library', [snapshot, ...saved])) {
    saved.unshift(snapshot);
    actionState();
    say('Saved to My library');
    return true;
  }
}
$('#save').onclick = save;
$('#start').onclick = async () => {
  if (isDemo()) startLesson();
  else if (match() || (await save())) location.hash = 'library';
};
function list() {
  const wrap = $('#list');
  wrap.replaceChildren();
  if (!saved.length) {
    wrap.innerHTML =
      '<div class="empty-library">' +
      icon('bookmark') +
      '<h2>Your library is empty</h2><p>Save a setup in the studio to practice it later.</p><a class="smallDemo" href="#studio">Open studio</a></div>';
    return;
  }
  for (let s of saved) {
    let el = document.createElement('div');
    el.className = 'entry';
    let open = row(
      s.song,
      [s.song.artist, s.setup.guitar, s.setup.level, s.setup.speed].filter(Boolean).join(' · '),
      async () => {
        await openSavedSong(s.song, s.setup);
        location.hash = 'studio';
      },
    );
    let del = button('', 'mini', () => removeSaved(s));
    del.innerHTML = icon('trash');
    del.setAttribute('aria-label', 'Remove ' + s.song.title);
    el.append(open, del);
    wrap.append(el);
  }
}
function route() {
  if (full) fullscreen(false);
  let lib = location.hash === '#library';
  $('#studio').hidden = lib;
  $('#library').hidden = !lib;
  $('#libraryLink').classList.toggle('current', lib);
  $('#studioLink').classList.toggle('current', !lib);
  if (lib) {
    stop();
    list();
  }
  window.scrollTo(0, 0);
}
$('#library .primary').onclick = () => {
  setup = { ...base, ...readLocal('defaults', {}) };
  useSong(demo);
  setTimeout(() => editing(true), 100);
};
window.onhashchange = route;
document.addEventListener('keydown', (e) => {
  if (dialog.open) return;
  if (e.key === 'Escape') {
    if (full) fullscreen(false);
    else editing(false);
  }
  if (full && isDemo() && !e.target.matches('input')) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      step(e.key === 'ArrowRight' ? 1 : -1);
    }
    if (e.code === 'Space') {
      e.preventDefault();
      toggle();
    }
  }
});
useSong(fromURL());
route();
document.fonts.ready.then(() => paint());
