const W = 1080,
  H = 1920,
  ink = '#15142c',
  shade = '#362242',
  cream = '#fff0ce',
  sun = '#ffad59',
  sea = '#72f7db',
  pink = '#ff7168',
  skin = '#ffae77',
  burn = '#cd5456',
  ruby = '#8c3950';
let c, canvas, bg, guitar, grain;
const { sin, cos, PI, exp, min, max, floor, abs, pow } = Math,
  clamp = (x) => max(0, min(1, x)),
  sm = (x) => ((x = clamp(x)), x * x * (3 - 2 * x)),
  mix = (a, b, t) => a + (b - a) * t;
let seed = 345;
function rnd() {
  return (seed = (seed * 16807) % 2147483647) / 2147483647;
}
function at(x = 0, y = 0, r = 0, s = 1) {
  c.save();
  c.translate(x, y);
  if (r) c.rotate(r);
  if (s != 1) c.scale(s, s);
}
function end() {
  c.restore();
}
function path(d, f, b, w = 4) {
  let p = new Path2D(d);
  if (f) {
    c.fillStyle = f;
    c.fill(p);
  }
  if (b) {
    c.strokeStyle = b;
    c.lineWidth = w;
    c.stroke(p);
  }
}
function line(d, b = ink, w = 4) {
  path(d, null, b, w);
}
function rect(x, y, w, h, f, r = 0) {
  c.fillStyle = f;
  if (!r) c.fillRect(x, y, w, h);
  else {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  }
}
function dot(x, y, r, f, ry = r, b, w = 3) {
  c.beginPath();
  c.ellipse(x, y, r, ry, 0, 0, PI * 2);
  c.fillStyle = f;
  c.fill();
  if (b) {
    c.lineWidth = w;
    c.strokeStyle = b;
    c.stroke();
  }
}
function grad(y, z, ...colors) {
  let g = c.createLinearGradient(0, y, 0, z);
  colors.forEach((f, i) => g.addColorStop(i / (colors.length - 1), f));
  return g;
}
function glow(x, y, r, f) {
  let g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, f);
  g.addColorStop(1, f.slice(0, 7) + '00');
  rect(x - r, y - r, 2 * r, 2 * r, g);
}
function txt(t, x, y, size, f = cream, font = 3, a = 'left', mw = 1050) {
  c.fillStyle = f;
  c.font = size + 'px f' + font;
  c.textAlign = a;
  c.fillText(t, x, y, mw);
}
function star(x, y, r, f) {
  at(x, y, 0, r / 10);
  path('M0 -12 Q1 -1 9 0 Q1 1 0 12 Q-1 1 -9 0 Q-1 -1 0 -12', f);
  end();
}
function layer(w, h, fn, s = 1) {
  let prev = c,
    o = make(w * s, h * s);
  c = o.getContext('2d');
  c.scale(s, s);
  c.lineJoin = c.lineCap = 'round';
  fn();
  c = prev;
  return o;
}
function skyline(key) {
  const blue = key === 'selfless',
    gold = key === 'unfold';
  const sky = blue
    ? ['#142352', '#255a98', '#2e9ab4', '#fab578', '#f88b5a']
    : gold
      ? ['#1b303a', '#22555a', '#b69745', '#fed76c', '#f89355']
      : ['#342552', '#9e426b', '#ff725c', '#ffb957', '#f58468'];
  const buildings = blue
    ? ['#476489', '#313868', '#182342']
    : gold
      ? ['#946045', '#644239', '#203135']
      : ['#c05459', '#823451', '#402044'];
  rect(0, 0, W, 1050, grad(0, 875, ...sky));
  glow(815, 414, 425, blue ? '#8eedff88' : '#ffb647cd');
  dot(
    817,
    414,
    164,
    blue ? grad(255, 583, '#fcf9eb', '#bee9f1') : grad(255, 583, '#fffee0', '#ffe485', '#ffac62'),
  );
  for (let i = 0; i < 72; i++) {
    let x = rnd() * 1280 - 80,
      y = 64 + rnd() * 486,
      d = 30 + rnd() * 240;
    if (x > 625 && x < 970 && y < 460 && y > 195) continue;
    at(x, y, -0.04, d / 170);
    let col = blue ? '#d3f0ff52' : y < 240 ? '#ef727250' : '#ffc17f71';
    path(
      'M-80 2 Q-32 -1 -28 -6 Q-21 -10 -10 -8 C-6 -19 20 -21 29 -12 Q53 -11 60 -6 L119 -5 L32 1Z',
      col,
    );
    line('M-47 4L78 2 M57 6L139 4', '#ffcb855c', 1.8);
    end();
  }
  for (let i = 0; i < 105; i++) {
    let x = rnd() * W,
      y = rnd() * 340;
    if (i % 12 === 0) star(x, y, rnd() * 7 + 3, cream);
    else dot(x, y, rnd() * 1.7, '#fffada99');
  }
  for (let a = 0; a < 3; a++) {
    let col = buildings[a];
    for (let x = -5; x < 1080; ) {
      let w = 26 + rnd() * 82,
        y = 565 + 95 * a + rnd() * 145;
      rect(x, y, w, 1060 - y, col);
      rect(x + 5, y - rnd() * 26, w * 0.6, 40, col);
      if (rnd() > 0.43) {
        rect(x + w * 0.6, y - rnd() * 96, 3, 155, col);
        rect(x + 1, y - 43, w * 0.34, 55, col);
      }
      rect(x + 1, y, 4, 270, '#ff9b613b');
      for (let j = 12; j < w - 8; j += 13)
        for (let k = 17; k < 260; k += 21)
          if (rnd() > 0.6) rect(x + j, y + k, 7, 10, rnd() > 0.75 ? '#ffcd7a' : '#ffa76166');
      x += w + 2;
    }
  }
  for (let i = 0; i < 4; i++) {
    let y = 84 + i * 19;
    line(
      'M-50 ' + (y + 120) + ' Q417 ' + (y + 400 - i * 41) + ' 1130 ' + (y - 90),
      '#4a2541',
      i == 0 ? 5 : 2,
    );
  }
  for (let x of [70, 1024]) {
    at(x, 0, x < 100 ? 0.025 : -0.03);
    rect(-9, 372, 20, 656, ink);
    rect(-9, 372, 3, 550, '#f77b63');
    for (let y of [407, 480]) {
      rect(-73, y, 143, 10, ink);
      for (let i of [-61, -38, 30, 58]) {
        rect(i - 3, y - 20, 7, 24, ink);
        rect(i - 7, y - 14, 15, 7, ink);
      }
      line('M-60 ' + (y + 7) + 'l63 36 58 -36', ink, 4);
    }
    rect(-29, 512, 26, 81, ink, 4);
    end();
  }
  for (let i = 0; i < 5; i++)
    line(
      'M-40 ' + (353 + i * 21) + ' Q440 ' + (745 + i * 25) + ' 1130 ' + (311 + i * 19),
      shade,
      i == 0 ? 5 : 2.6,
    );
  for (let y of [831, 906]) {
    rect(0, y, W, 14, ink);
    rect(0, y, W, 3, '#ea745f');
  }
  for (let x = 14; x < W; x += 128) rect(x, 831, 8, 211, ink);
}
function face(t, pulse) {
  at(406, 399, -0.03 + 0.032 * sin(3 * t) + 0.047 * pulse);
  c.translate(-406, -399);
  // hair silhouette, profile and neck shadows
  path(
    'M326 345Q291 345 271 382L282 346Q249 367 217 356Q253 346 257 325L223 332Q254 305 242 279L228 290Q252 233 253 196L230 215Q252 156 308 132Q292 128 275 135Q301 109 343 113Q315 75 282 93Q307 57 370 95Q425 55 483 89L459 91Q514 94 551 138L531 133Q591 174 595 228L574 211Q595 257 574 290L564 258L532 342L447 392L293 405L317 376L279 388Z',
    ink,
    '#ff926b',
    5,
  );
  path('M313 359L386 354L451 382L437 402L302 401Z', ink);
  path(
    'M349 248Q386 161 506 189L550 239L542 289L550 313L535 318Q529 344 497 380Q484 403 466 397L403 367L371 324Z',
    skin,
    ink,
    5,
  );
  path(
    'M370 260L429 236L407 298L452 260L465 291L484 266L512 290L540 267L548 240L493 191L368 206L350 305L386 354L465 396L493 385Q448 386 420 340L401 292Z',
    burn,
  );
  path('M542 287L551 313L536 318L531 315L545 310L539 304L535 275L545 254', cream);
  path('M515 317L534 316L524 323Z M508 345L520 342L510 349Z', burn);
  path('M486 342Q502 333 518 336L509 338Z M492 353L504 352L500 355Z', ink);
  // eyes
  at(488, 295, 0.29);
  path('M-29 -17Q-5 -15 12 -9L21 -11L12 -5Q-4 -9 -29 -17', ink);
  let blink = sm((abs(((t + 1.9) % 4.8) - 2.37) - 0.025) / 0.1);
  at(0, 6);
  c.scale(1, 0.04 + 0.96 * blink);
  path('M-22 -4Q-4 -9 16 0Q5 10 -12 7Z', cream);
  dot(3, 1, 7, ink, 6);
  dot(6, -1, 1.8, cream);
  end();
  path('M-31 -1Q-14 4 0 3L19 7Q5 2 -7 0Z', ink);
  end();
  line('M533 306L540 301M459 307L453 314 M465 309L460 316 M471 311L467 317', burn, 2.4);
  // swept bangs
  path(
    'M289 209Q334 92 451 122L531 162L578 224L557 210Q569 245 551 275L541 237Q537 270 514 289L520 252L500 269Q512 255 507 228Q472 240 455 290L454 248Q419 272 415 318L404 285L382 327L330 303Z',
    ink,
  );
  path(
    'M264 192Q299 134 380 126L358 139Q428 111 504 151L469 147L507 172L468 157L471 169Q436 152 404 169L427 149Q376 145 322 178L331 163Z M423 234Q445 181 486 188L468 190L473 194Z M276 221Q287 189 319 180L309 193L333 182L308 205Z',
    '#483051',
  );
  path(
    'M429 92Q489 78 547 139L524 127L541 154Q489 98 429 92 M529 153Q580 177 591 215L560 182L568 199Z M258 184Q288 133 344 133Q287 144 258 184',
    '#ec675a',
  );
  for (let i = 0; i < 4; i++) {
    at(548 + i * 4, 190 + i * 10, 0.1 * sin(t * 4 + i));
    line('M-32 -17Q52 4 18 95', ink, 3.8 - i * 0.66);
    end();
  }
  line('M442 134Q488 133 531 171M321 123Q360 99 393 113M386 106Q437 81 496 120', '#bd5261', 2);
  // headphones
  line('M327 251Q308 123 403 96Q456 83 495 115', ink, 34);
  line('M319 226Q304 137 391 98Q429 78 477 103', '#ff8353', 12);
  line('M320 192Q331 114 410 94', cream, 3);
  at(344, 267, -0.23);
  dot(5, 1, 61, ink, 72);
  dot(12, 4, 51, '#482841', 62);
  dot(-8, -2, 49, '#ff6839', 60, ink, 6);
  dot(-12, -4, 41, '#842745', 52);
  dot(-14, -10, 38, '#ff9554', 44);
  dot(-15, -8, 32, ink, 37);
  dot(-17, -9, 24, '#31203b', 29);
  star(-16, -9, 18, sun);
  dot(-4, -21, 3, cream);
  line('M-45 -43Q-29 -66 -6 -59', cream, 4);
  rect(-43, -84, 22, 44, ink, 6);
  rect(-39, -84, 9, 40, '#ff7b55', 4);
  end();
  dot(393, 329, 6, cream, 6, ink);
  line('M393 336L393 357', cream, 3);
  star(393, 357, 9, cream);
  end();
}
function torso(t, pulse) {
  // far sleeve
  path(
    'M446 421Q554 392 600 469L683 650L639 725L487 691Z',
    grad(470, 725, '#ffb964', '#c35b56'),
    ink,
    8,
  );
  path('M516 540L574 479L553 542L611 518L555 587L612 682L483 687Z', ruby);
  // shirt silhouette
  path(
    'M329 369Q301 386 245 396Q155 402 128 465L85 614L160 658L178 864L127 1031L592 1041L549 800L602 635Q586 559 548 489L508 413L441 377Z',
    grad(420, 930, '#fff0c7', '#fa9b68', '#bb4d59'),
    ink,
    8,
  );
  path(
    'M267 405Q233 440 224 519L207 504L224 598L250 561L216 649L356 632L217 696L303 714L183 779L147 565L156 457Z M445 486Q483 479 522 449L490 493L509 486L479 521L573 568L556 608L381 546L404 522L324 467L395 486Z',
    '#eb8762',
  );
  path('M292 383Q327 473 421 490Q500 488 481 403L436 376L326 356Z', ink);
  path('M327 308L418 317L421 374L459 403Q480 444 422 463Q361 450 318 386L338 377Z', burn, ink, 6);
  path('M337 341L419 332L458 405L436 399L415 422L365 369Z', ruby);
  path('M336 382L368 407L405 417L434 446L408 448Z', skin);
  line('M316 389Q354 466 418 469Q461 464 468 429', pink, 6);
  // print
  at(429, 589, 0.14);
  dot(0, 0, 85, ink);
  dot(0, 0, 71, '#eb5653');
  path('M-80 22L-43 -16L-30 4L-3 -31L27 6L53 -16L75 18L46 58L-42 63Z', shade);
  dot(15, -40, 21, sun);
  star(-36, -30, 9, cream);
  line('M-69 30L70 30 M-61 42L64 42 M-43 55L40 55', sun, 4);
  end();
  // strap
  path('M484 398L549 423L597 496L439 730L364 701L524 470Z', ink, ink, 4);
  line('M492 405L540 432L582 492L431 718', '#65405a', 4);
  for (let i = 0; i < 5; i++) {
    at(548 - i * 18, 496 + i * 27, 0.58);
    star(0, 0, 12, i % 2 ? pink : sun);
    end();
  }
  line('M337 320C321 428 237 468 296 582S429 622 357 813', ink, 5);
  // near sleeve
  path(
    'M249 399Q172 384 126 470Q110 490 109 534L75 617Q128 661 240 673L262 618L244 610L266 578Q244 464 259 442',
    cream,
    ink,
    8,
  );
  path(
    'M84 617L123 538L119 582L197 518L159 574L244 508L222 582L263 574L244 609L257 621L237 663L129 645Z',
    '#f39b67',
  );
  path('M94 577Q165 617 253 618L240 669Q151 671 76 617Z', ink);
  line('M91 598Q137 632 241 638', pink, 9);
  at(187, 499, 0.29);
  star(0, 0, 31, ink);
  star(0, 0, 14, '#ff7950');
  star(20, -19, 8, ink);
  end();
  face(t, pulse);
}
const fx = (n) => 635 * pow(2, -n / 12),
  sy = (i) => 4 + i * 6;
function instrument() {
  const acoustic = setup.guitar === 'Acoustic',
    bass = setup.guitar === 'Bass';
  if (acoustic) {
    let wood =
      'M-211 -10 C-210 -146 -112 -205 -5 -151Q39 -121 84 -136C193 -175 252 -95 252 8C252 120 186 166 84 139Q45 125 -12 157C-117 204 -212 137 -211 -10Z';
    at(-6, 13);
    path(wood, '#6d3131', ink, 8);
    end();
    path(wood, grad(-180, 170, '#fff0aa', '#ffa44b', '#cd5633'), ink, 9);
    at(0, 0, 0, 0.96);
    line(wood, cream, 4);
    end();
    path('M60 59Q109 88 164 30Q164 114 33 126Z', shade, ink, 4);
    for (let [r, col] of [
      [74, ink],
      [69, cream],
      [66, shade],
      [58, sun],
      [53, ink],
    ])
      dot(93, 0, r, col);
    rect(-39, -58, 43, 116, shade, 9);
    rect(-20, -41, 6, 82, cream);
    for (let i = 0; i < 6; i++) dot(-27, 10 * i - 25, 3, cream);
  } else {
    // cable and cutaway body
    line('M-84 74Q-186 90 -191 181T-86 348', ink, 12);
    let body =
      'M-185 -51C-162 -140 -69 -173 0 -141C80 -102 88 -150 154 -131Q208 -118 173 -97C107 -60 136 -25 197 -30L205 42C124 24 131 93 178 98Q196 109 169 126Q147 145 79 123C21 107 11 176 -84 160Q-213 135 -185 -51Z';
    at(-4, 14);
    path(body, '#144453', ink, 10);
    end();
    path(
      body,
      bass
        ? grad(-155, 155, '#ffb584', '#fa5849', '#ba1741')
        : grad(-160, 160, '#c7ffe6', '#40e3cb', '#139d9b', '#12667a'),
      ink,
      8,
    );
    path(
      'M-174 -52Q-133 -191 -1 -131Q-121 -155 -174 -52 M54 -119Q105 -123 140 -126L163 -118Q121 -116 125 -76L110 -61L111 -99Z M-139 116Q-48 160 39 105Q-47 190 -139 116',
      '#97fff36e',
    );
    line('M-161 -90Q-106 -172 -2 -136Q38 -114 74 -122 M102 -130Q157 -147 181 -111', cream, 5);
    path(
      'M164 -113Q108 -85 141 -45L202 -27L192 26Q124 32 148 76C86 74 40 127 -44 112Q-86 103 -46 78Q-20 64 -21 38L-20 -39Q1 -86 69 -77Q106 -77 137 -109Z',
      grad(-96, 130, cream, '#f3bf97'),
      ink,
      4,
    );
    for (let [x, y] of [
      [121, -78],
      [100, 74],
      [16, 97],
      [0, -55],
      [-30, 97],
    ])
      dot(x, y, 3, ink);
    // chrome
    rect(-26, -33, 55, 66, ink, 6);
    for (let i = -1; i <= 1; i++) rect(-17 + i * 0, -5 + i * 19, 36, 13, '#c3d6c7', 2);
    for (let x of [51, 100, 148]) {
      rect(x - 9, -34, 23, 71, ink, 7);
      rect(x - 7, -32, 17, 63, '#fff8d8', 7);
      for (let i = -15; i <= 15; i += 6) dot(x + 1, i, 2, shade);
    }
    for (let x of [-19, 27, 73]) {
      let y = 79 - 0.27 * x;
      dot(x, y, 15, ink);
      dot(x + 1, y - 4, 12, cream);
      line('M' + x + ' ' + (y - 5) + 'l7 -6', shade, 3);
    }
    at(-102, 55, 0.63);
    dot(0, 0, 34, ink, 19);
    dot(-2, -3, 31, '#abd4b9', 17);
    dot(-4, -2, 21, ink, 12);
    rect(-47, -8, 47, 16, ink, 5);
    end();
    star(-119, -45, 27, cream);
    star(-93, -62, 10, cream);
    star(-135, -17, 9, cream);
  }
  // head and pegs
  path('M620 -21L660 -25L775 -21C825 -30 819 34 788 30Q755 7 677 21L621 22Z', '#ffb963', ink, 6);
  for (let i = 0; i < (bass ? 4 : 6); i++) {
    let x = 660 + i * (bass ? 34 : 22);
    rect(x - 3, -36, 6, 16, ink);
    rect(x - 9, -46, 18, 14, ink, 5);
    rect(x - 7, -44, 14, 7, cream, 3);
    dot(x, -12, 7, ink);
    dot(x, -13, 4, cream);
  }
  star(785, 0, 13, ink);
  path('M168 -27L635 -22L635 22L168 27Z', '#532b37', ink, 8);
  line('M168 -26L633 -21 M168 26L633 21', '#edb56f', 3);
  for (let i = 0; i < 23; i++) {
    let x = fx(i);
    line('M' + x + ' -22V22', i ? '#dd9778' : cream, i ? 2.3 : 7);
    if ([3, 5, 7, 9, 12, 15, 17, 19, 21].includes(i)) {
      for (let y of i == 12 ? [-10, 10] : [0]) dot(fx(i - 0.5), y, 4, cream);
    }
  }
  for (let i = 0; i < (bass ? 4 : 6); i++) {
    let y = bass ? i * 10 - 15 : sy(i - 3) - 1;
    line('M-15 ' + y + 'H635L' + (660 + i * (bass ? 34 : 22)) + ' -12', ink, 2.7);
    line('M-15 ' + y + 'H635L' + (660 + i * (bass ? 34 : 22)) + ' -12', cream, 1.55 - i * 0.15);
  }
}
function picker(strike, phase) {
  let y = setup.guitar === 'Bass' ? toneY + strike * 20 : 10 + strike * 47,
    x = 90 + 6 * strike;
  // forearm, sleeve overlap, bracelet
  path(
    'M-99 -212 Q-165 -160 -160 -97 Q-147 -33 ' +
      (x - 66) +
      ' ' +
      (y + 5) +
      ' l15 -58 Q-65 -94 -28 -141Z',
    skin,
    ink,
    7,
  );
  path(
    'M-141 -152Q-166 -90 -98 -68L' + (x - 65) + ' ' + (y - 8) + 'l-4 14Q-169 -21 -156 -111Z',
    burn,
  );
  path('M-113 -168L-86 -202L-32 -148L-62 -122Z', burn);
  at(x, y, -0.09 + strike * 0.24);
  path('M-110 -17L-81 -67L-64 -58L-90 -10Z', ink, ink);
  line('M-92 -18L-72 -59', sea, 4);
  // pick and curled fingers
  path('M-9 -24Q22 -29 18 -13L2 4Q-4 6 -9 -24', sun, ink, 3);
  path(
    'M-65 -49L-22 -62Q-7 -67 3 -55L22 -37L16 -19L4 -16L-5 4Q-11 13 -27 13L-66 3L-93 -14L-81 -57Z',
    burn,
    ink,
    5,
  );
  path(
    'M-80 -52L-49 -53L-25 -65L1 -61L21 -39Q25 -27 11 -26L-8 -41L-26 -34L-4 -28Q14 -20 3 -11Q-9 -6 -37 -14L-52 -9L-70 -17L-86 -22Z',
    skin,
    ink,
    4,
  );
  path('M-73 -51L-28 -65L-2 -60L-27 -57L-60 -43Z M-22 -24Q-6 -29 0 -16L-15 -15Z', cream);
  line('M-49 -43L-28 -53 M-29 -14Q1 2 -12 4L-39 -2 M-40 1Q-32 14 -14 11', ruby, 3);
  end();
  if (phase < 0.26) {
    c.globalAlpha = 1 - phase / 0.26;
    for (let i = 0; i < (setup.guitar === 'Bass' ? 1 : 3); i++)
      line('M110 ' + (setup.guitar === 'Bass' ? toneY : sy(i)) + 'H' + fx(4), sea, 1.5);
    star(111, 20, 18 * (1 - phase / 0.26), cream);
    c.globalAlpha = 1;
  }
}
const shapes = {
  Gm: ['333', '111'],
  D7: ['212', '213'],
  Eb: ['343', '132'],
  Cm: ['543', '321'],
  Bb: ['331', '231'],
  Dm: ['231', '231'],
  F: ['565', '132'],
  Bsus: ['311', '311'],
  Abm: ['444', '111'],
  Eb7: ['323', '213'],
  E: ['454', '132'],
  Dbm: ['654', '321'],
  B: ['442', '231'],
};
const names = { Eb: 'E♭', Bb: 'B♭', Bsus: 'B♭sus2', Abm: 'G♯m', Eb7: 'D♯7', Dbm: 'C♯m' };
function label(k) {
  return names[k] || k;
}
function handpos(k) {
  if (setup.guitar === 'Bass') {
    let [s, finger] = bassShape(k),
      center = fx(Math.max(0.5, finger - 0.4));
    return {
      center,
      pts: [
        [center, finger ? s * 10 - 15 : 34],
        [center - 16, 40],
        [center - 30, 47],
        [center - 45, 53],
      ],
    };
  }

  let [f, ids] = shapes[k];
  let center = 0;
  for (let i = 0; i < 3; i++) center += fx(+f[i] + offset() - 0.34) / 3;
  let pts = [
    [center + 25, 41],
    [center, 44],
    [center - 24, 51],
    [center - 41, 57],
  ];
  for (let i = 2; i >= 0; i--) {
    let unison = [...f].filter((x) => x == f[i]).length > 1 && ids[0] != ids[1] && ids[1] != ids[2];
    pts[ids[i] - 1] = [fx(+f[i] + offset() - 0.34) + (unison ? (i ? -8 : 8) : 0), sy(i) - 1];
  }
  return { center, pts };
}
function play(t, q, next, u, pulse) {
  let A = handpos(q),
    B = handpos(next),
    a = sm((u - 0.8) / 0.18),
    h = mix(A.center, B.center, a);
  toneY = bassShape(q)[0] * 10 - 15;
  at(259, 780 + sin(t * 3) * 3 + pulse * 3, -0.34 + 0.012 * sin(t * 2.7));
  // fretting forearm behind neck, palm and thumb
  path(
    'M264 -6Q272 155 319 157Q367 174 ' +
      (h - 10) +
      ' 91L' +
      (h + 15) +
      ' 48Q' +
      (h - 94) +
      ' 62 363 71L345 -30Z',
    skin,
    ink,
    7,
  );
  path(
    'M297 126Q326 193 ' + (h + 2) + ' 88L' + (h - 5) + ' 70Q' + (h - 133) + ' 132 297 126Z',
    burn,
  );
  at(h, 0);
  path('M-51 64Q-48 38 -34 21L17 2L22 -37Q38 -50 41 -28L44 17L35 53Q29 107 -35 98Z', skin, ink, 5);
  path('M-42 54L-15 17L27 12L15 69L-40 87Z', burn);
  end();
  c.drawImage(guitar, -225, -215, 1060, 580);
  for (let i = 3; i >= 0; i--) {
    let [x, y] = A.pts[i],
      b = B.pts[i];
    x = mix(x, b[0], a);
    y = mix(y, b[1], a) + (next == q ? 0 : 8 * sin(a * PI));
    let root = h + 25 - i * 17,
      mid = (root + x) / 2 + (i < 2 ? 3 : -3),
      my = y * 0.48 + 32;
    let d =
      'M' +
      root +
      ' ' +
      (61 + 3 * i) +
      'Q' +
      mid +
      ' ' +
      (my + 12) +
      ' ' +
      mid +
      ' ' +
      my +
      ' L' +
      x +
      ' ' +
      y;
    line(d, ink, i == 3 ? 18 : 22);
    line(d, i == 3 ? burn : skin, i == 3 ? 12 : 16);
    line('M' + (x + 2) + ' ' + (y + 1) + 'L' + (mid + 4) + ' ' + (my - 4), '#ffdf9a', 4);
    if (y < 24) {
      dot(x, y + 3, 4, '#ffded1', 6);
      line('M' + (x - 4) + ' ' + (y + 15) + 'l8 -1', burn, 2);
    }
  }
  let stroke = sm((u + 0.09) / 0.18) - sm((u - 0.3) / 0.45) + sm((u - 0.91) / 0.18);
  picker(stroke - 0.5, u);
  end();
}
function stage(t, k, n, u, pulse) {
  at();
  c.beginPath();
  c.rect(0, 0, W, 1030);
  c.clip();
  at();
  let zoom =
    0.05 * (1 - cos(0.57 * t)) +
    0.34 * (sm((t - 56) / 2) - sm((t - 71) / 2) + sm((t - 113) / 2) - sm((t - 129) / 2)) +
    0.18 * (sm((t - 154) / 3) - sm((t - 164) / 2));
  c.translate(532, 805);
  c.scale(1 + zoom, 1 + zoom);
  c.translate(-532, -805);
  c.drawImage(bg, 0, 0);
  for (let i = 0; i < 6; i++) {
    let x = 1120 - ((t * (24 + i) + i * 36 + 190) % 1250),
      y = 308 + i * 13 + 32 * sin(t * 0.4 + i * 4);
    at(x, y, -0.08, 0.7 + 0.1 * i);
    let l = -5 + 6 * sin(4 * t + i);
    path(
      'M-16 ' + l + 'Q-5 ' + (l - 1) + ' 0 0Q5 ' + (l - 3) + ' 16 ' + (l - 3) + 'Q6 0 0 5Z',
      shade,
    );
    end();
  }
  at(6 * sin(1.7 * t), -3 * pulse);
  if (setup.hand === 'Left-handed') {
    c.translate(W, 0);
    c.scale(-1, 1);
  }
  torso(t, pulse);
  play(t, k, n, u, pulse);
  end();
  glow(723, 394, 263, '#ff994332');
  for (let i = 0; i < 36; i++) {
    let x = (i * 717 + t * 13) % 1090,
      y = 1002 - ((i * 251 + t * (19 + (i % 13))) % 1005);
    c.globalAlpha = 0.5 + 0.4 * cos(t * 2 + i);
    if (i % 5 == 1) star(x, y, 7, cream);
    else dot(x, y, 1.5 + (i % 3), sun);
  }
  c.globalAlpha = 1;
  end();
  rect(0, 0, 1080, 233, grad(0, 222, '#20153360', '#20153300'));
  rect(0, 800, W, 232, grad(800, 1020, '#16122500', '#16122539', '#161225'));
  c.drawImage(grain, 0, 0);
  end();
}
let toneY = 0;
function redrawInstrument() {
  guitar = layer(1060, 580, () => {
    c.translate(225, 215);
    instrument();
  });
}
function init() {
  bg = layer(W, 1050, skyline);
  guitar = layer(1060, 580, () => {
    c.translate(225, 215);
    instrument();
  });
  grain = layer(W, 1030, () => {
    let img = c.createImageData(W, 1030);
    for (let i = 0; i < img.data.length; i += 4) {
      let a = rnd();
      img.data[i] = img.data[i + 1] = img.data[i + 2] = a > 0.5 ? 255 : 0;
      img.data[i + 3] = abs(a - 0.5) * 23;
    }
    c.putImageData(img, 0, 0);
  });
}
// Compact upper-string voicings. The bass part supplies omitted roots.
Object.assign(shapes, {
  A: ['655', '211'],
  A6: ['222', '111'],
  Fsm: ['222', '111'],
  B7A: ['242', '131'],
  EM7: ['444', '111'],
  Gs: ['544', '211'],
  Cs2: ['644', '311'],
  DM7: ['222', '111'],
  Cs7: ['464', '131'],
  B7: ['242', '131'],
});
Object.assign(names, {
  Fsm: 'F♯m',
  B7A: 'B7/A',
  EM7: 'Emaj7',
  Gs: 'G♯',
  Cs2: 'C♯sus2',
  DM7: 'Dmaj7',
  Cs7: 'C♯7',
});
function changeSky(key) {
  seed = 345;
  bg = layer(W, 1050, () => skyline(key));
}
