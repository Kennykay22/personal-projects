// Neck coordinates follow the TAB: row zero is the thinnest string. Project
// the whole rig once for left-handers, then unmirror the text at each anchor.
const padColors = [cream, sea, '#ffaf62', '#ff817c', '#c8a4ff'];
function handLabel(value, x, y, size, color = cream, align = 'center') {
  at(x, y);
  const flip = setup.hand === 'Left-handed';
  if (flip) c.scale(-1, 1);
  c.fillStyle = color;
  c.font = '800 ' + size + 'px DM, sans-serif';
  c.textAlign = flip && align !== 'center' ? (align === 'left' ? 'right' : 'left') : align;
  c.textBaseline = 'middle';
  c.fillText(value, 0, 0);
  end();
}
function handWindow(k) {
  const notes = fingering(k),
    held = notes.filter((n) => n.fret);
  // Keep the index and the other knuckles in frame on upper-neck barres.
  const barre = held.filter((n) => n.finger === 1).length > 1;
  const first = barre
    ? max(1, min(...held.map((n) => n.fret)) - (notes.length === 5 ? 0 : 1))
    : max(1, max(...notes.map((n) => n.fret)) - 3);
  const center = held.length ? held.reduce((sum, n) => sum + n.fret, 0) / held.length : first + 1;
  return { notes, first, center };
}
function wire(n, first) {
  return 118 + (n - first + 1) * 229;
}
function stringY(row) {
  return 302 + row * (setup.guitar === 'Bass' ? 92 : 55);
}
function closeGrip(grip, first) {
  const index = grip.notes.filter((n) => n.finger === 1);
  const center =
    index.length > 1 ? wire(index[0].fret, first) + 100 : wire(grip.center, first) - 70;
  const palm = clamp((center - 350) / 420) * 420 + 350;
  const fingers = [1, 2, 3, 4].map((id) => {
    const pads = grip.notes.filter((n) => n.finger === id && n.fret);
    const root = palm + (id - 2.5) * 105;
    if (!pads.length) return { root, x: root + (id - 2) * 18, y: 222, flat: 0, held: false };
    const pad = pads[pads.length - 1];
    // Two fingers on one fret need room side by side. Keep the middle
    // finger at the same offset for both Am and C.
    const shared = grip.notes.some((n) => n.fret === pad.fret && n.finger > id);
    const inset = shared || (grip.notes.length === 5 && id === (offset() ? 3 : 2)) ? 128 : 48;
    const x = wire(pad.fret, first) - inset;
    return {
      root: pads.length > 1 ? x : root,
      x,
      y: stringY(pad.row),
      flat: pads.length > 1 ? pad.row + 1 : 0,
      held: true,
    };
  });
  return { palm, fingers };
}

function neck(first, grip, rows) {
  rect(0, 255, W, 375, '#130f21');
  rect(0, 259, W, 352, grad(259, 611, '#9b5836', '#442335', '#312031', '#74402c'));
  for (let i = 0; i < 42; i++) {
    const y = 266 + i * 8;
    line(`M0 ${y}q280 ${sin(i) * 10} 535 0t545 -1`, i % 3 ? '#1e152537' : '#ffce9120', 2);
  }
  rect(0, 259, W, 7, '#e1a067');
  rect(0, 603, W, 7, '#ffb566');
  rect(0, 611, W, 16, '#8e4c34');
  for (let f = 0; f <= 10; f++) {
    const x = wire(f, first);
    if (x < 85 || x > 1090) continue;
    if ([3, 5, 7, 9].includes(f)) {
      dot(x - 114, 440, 18, '#efd5ae8a');
      dot(x - 114, 617, 5, cream);
    }
    rect(x - 9, 267, 19, 335, '#170f1c99', 4);
    rect(x - 6, 265, 12, 339, f ? '#ad9798' : cream, 4);
    rect(x - 5, 267, 4, 335, '#fff2ca', 2);
    if (f > 0 && x > 235) handLabel(f, x - 114, 659, 40, '#ead2b1');
  }
  rect(0, 264, 103, 341, '#17111fea');
  rows.forEach((s, i) => {
    const y = stringY(i),
      note = grip.notes.find((n) => n.row === i);
    const width = 3 + i * 0.95;
    rect(103, y + 4, 977, width + 3, '#140c1aa8');
    rect(103, y - width / 2, 977, width, note ? '#e4c6a6' : '#9b7a73');
    rect(103, y - width / 2, 977, 2, note ? '#fff5cd' : '#b89c91');
    handLabel(s, 31, y, 34, note ? cream : '#b8a7b3');
    if (!note || !note.fret) handLabel(note ? '○' : '×', 77, y, 36, note ? sea : '#b8a7b3');
  });
}
function closeFinger(id, root, x, y, flat, lift) {
  // Project the middle and distal knuckles separately so an arched
  // fingertip turns down onto its string. A barre lies along the neck.
  const curl = (1 - flat) * clamp((y - 224) / 76);
  const base = 205 + abs(id - 2.5) * 12;
  const jointX = mix(root, x, 0.55) + curl * (id < 3 ? -9 : 9);
  const jointY = mix(base, y, 0.44) - curl * 26 - lift * 0.32;
  const lastX = mix(root, x, 0.91) + curl * (id < 3 ? -10 : 10);
  const lastY = y - min(73, (y - base) * 0.46) - curl * 14;
  const spine = `M${root} ${base} C${root} ${base - 27} ${jointX} ${jointY - 24} ${jointX} ${jointY} S${x} ${lastY - 6} ${x} ${y}`;
  at(7, 11 + lift * 0.35);
  line(spine, '#140c20a0', 83);
  end();
  line(spine, ink, 82);
  line(spine, '#a74240', 72);
  at(-3, -3);
  line(spine, grad(jointY - 28, y + 42, '#ffcc91', '#f59763', '#d96a53'), 64);
  end();
  line(
    `M${root - 16} ${base} Q${jointX - 20} ${jointY - 15} ${jointX - 18} ${jointY + 10}`,
    '#ffdc9b',
    7,
  );
  if (y > 284) {
    line(
      `M${jointX - 20} ${jointY + 10} q18 8 39 1 M${lastX - 20} ${lastY + 8} q17 6 36 0`,
      '#b85745',
      4,
    );
    line(`M${lastX - 16} ${lastY + 16} q12 5 27 1`, '#ffc386', 3);
  }
  dot(x - 2, y - 13, 24, '#c45b50', 27);
  dot(x - 2, y - 16, 22, '#ffccab', 24);
  line(`M${x - 19} ${y - 18}q0 -16 13 -17`, '#fff0c9', 5);
}
function profile(flat, id, lift, row, rows) {
  const open = !id;
  rect(24, 699, 496, 270, '#241d32', 29);
  handLabel(
    open ? 'Open string' : flat ? 'Flat index' : 'Curved tip · ' + rows[row],
    54,
    744,
    36,
    sea,
    'left',
  );
  if (id) {
    dot(467, 744, 24, padColors[id]);
    handLabel(id, 467, 745, 34, ink);
  }
  rect(52, 919, 440, 24, '#8d503c', 8);
  rect(52, 917, 440, 5, '#ffc083', 2);
  const y = 904 - lift;
  const endY = open ? y - 57 : y;
  if (flat) {
    path(
      `M72 835 Q119 794 173 820 Q236 846 430 ${endY - 75} C496 ${endY - 73} 475 ${endY} 429 ${endY} L151 ${endY} Q96 903 72 835Z`,
      skin,
      ink,
      7,
    );
    line(`M364 ${endY - 68}l67 3q25 1 25 16`, cream, 10);
  } else {
    path(
      `M67 873 L180 786 Q213 758 263 776 L362 ${endY - 110} Q398 ${endY - 104} 409 ${endY - 55} C429 ${endY + 9} 360 ${endY + 29} 343 ${endY - 17} L317 ${endY - 57} L229 834 L109 913Z`,
      skin,
      ink,
      7,
    );
    line(`M218 803l-3 26 M331 ${endY - 89}l-9 24`, burn, 6);
    line(`M366 ${endY - 93}q24 13 30 49`, cream, 12);
  }
  const count = flat || 5;
  for (let i = 0; i < count; i++) {
    if (!flat && (row + i - 3 < 0 || row + i - 3 >= rows.length)) continue;
    const x = flat ? mix(149, 432, i / (count - 1)) : 165 + i * 71;
    dot(x, 910, 9, !open && (flat || x === 378) && lift < 3 ? padColors[id] : '#bfb1ac', 9, ink, 3);
  }
}
// Reuse the guitarist's pick, wrist and elbow transform in a second crop.
function pickDetail(m, firstString, rows) {
  at();
  c.beginPath();
  c.roundRect(538, 699, 518, 270, 29);
  c.clip();
  rect(538, 699, 518, 270, setup.guitar === 'Acoustic' ? '#79442b' : '#16383f');
  for (const x of [678, 935]) {
    rect(x, 710, 52, 244, ink, 10);
    rect(x + 7, 716, 38, 232, '#ddc9aa', 7);
  }
  const bass = setup.guitar === 'Bass';
  const scale = 5;
  const str = (i) => (bass ? 15 - 10 * i : sy(2 - i) - 1);
  const active = fingering(m.prepare === 1 ? m.target : m.k);
  for (let i = 0; i < rows.length; i++) {
    const y = 831 - scale * str(i);
    const on = active.some((p) => p.row === i);
    rect(625, y - 1, 439, 3 + i * 0.6, on ? cream : '#907e78');
    handLabel(rows[i], 586, y, 31, on ? cream : '#a59ba7');
  }
  // Track the existing pick tip exactly over the strings. Foreshorten
  // its recovery beyond the outer strings to keep it inside the inset.
  const { wx, angle, tipY } = pickPose(m, firstString);
  const tipX = wx + 82 * cos(angle) - 36 * sin(angle);
  const edge = 15;
  const projected =
    abs(tipY) <= edge ? tipY : Math.sign(tipY) * (edge + 2 * Math.tanh((abs(tipY) - edge) / 2));
  const contactY = 831 - projected * scale;
  const contactX = 785 + (96 - tipX) * 2;
  for (const p of active) {
    const y = 831 - scale * str(p.row);
    const crossed = m.impact * sm((tipY - str(p.row)) / 4);
    if (crossed > 0) {
      c.globalAlpha = crossed;
      rect(625, y - 2, 430, 5, sea);
      c.globalAlpha = 1;
    }
  }
  dot(679, 831 - scale * firstString, 10, sea, 10, ink, 3);
  at(contactX, contactY, PI - 0.85, 2.95);
  c.translate(-tipX, -tipY);
  picker({ ...m, impact: 0 }, firstString);
  end();
  end();
  line(`M632 ${contactY}h24`, sea, 7);
}
function handsView(m) {
  const bass = setup.guitar === 'Bass',
    left = setup.hand === 'Left-handed';
  const rows = strings[offset()].slice(bass ? 2 : 0).map((s) => (bass ? s.toUpperCase() : s));
  const current = handWindow(m.k),
    next = handWindow(m.target);
  const a = m.prepare,
    first = mix(current.first, next.first, a);
  const A = closeGrip(current, current.first),
    B = closeGrip(next, next.first);
  const palm = mix(A.palm, B.palm, a);
  at();
  if (left) {
    c.translate(W, 0);
    c.scale(-1, 1);
  }
  rect(0, 0, W, 992, grad(0, 992, '#261932', '#110f1e', '#161322'));
  glow(palm, 211, 520, '#d7744635');
  at(palm, 0);
  path(
    'M-207 277 Q-222 170 -152 135 Q-64 75 82 109 Q220 122 209 285Z',
    grad(100, 270, '#c46349', '#ffbe82'),
    ink,
    9,
  );
  end();
  neck(first, a === 1 ? next : current, rows);
  const points = A.fingers.map((u, i) => {
    const v = B.fingers[i];
    const lift =
      min(56, Math.hypot(u.x - v.x + (current.first - next.first) * 229, u.y - v.y) * 0.45) *
      sin(PI * a);
    return {
      id: i + 1,
      root: mix(u.root, v.root, a),
      x: mix(u.x, v.x, a),
      y: mix(u.y, v.y, a) - lift,
      flat: mix(+!!u.flat, +!!v.flat, a),
      span: a < 0.5 ? u.flat : v.flat,
      lift,
      held: mix(+u.held, +v.held, a),
    };
  });
  for (const p of points.sort((u, v) => u.y - v.y)) {
    closeFinger(p.id, p.root, p.x, p.y, p.flat, p.lift);
  }
  for (const p of points) {
    if (!p.held) continue;
    c.globalAlpha = p.held;
    if (p.span && p.flat > 0.5) {
      const edge = p.x - 35;
      line(`M${edge} ${stringY(0)}V${p.y}`, padColors[p.id], 6);
      for (let j = 0; j < p.span - 1; j++) dot(edge, stringY(j), 9, padColors[p.id], 9, ink, 3);
    }
    dot(p.x, p.y, 25, padColors[p.id], 25, ink, 4);
    handLabel(p.id, p.x, p.y + 1, 34, ink);
    c.globalAlpha = 1;
  }
  const flat = points.find((p) => p.flat > 0.5 && p.span);
  const focus = flat || points.filter((p) => p.held > 0.5).sort((a, b) => b.id - a.id)[0];
  const detail = a < 0.5 ? current : next;
  const row = detail.notes.find((n) => n.finger === (focus?.id || 0))?.row;
  profile(flat?.span, focus?.id, focus?.lift * 0.55 || 0, row ?? 0, rows);
  const start = (k) => (bass ? bassShape(k)[0] * 10 - 15 : sy(3 - shapes[k][0].length) - 1);
  pickDetail(m, mix(start(m.k), start(m.target), a), rows);
  end();
}
