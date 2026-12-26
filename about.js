// The About page: one trip through nine small worlds, each inside something in the one before it. First scinth, then its people, then Neshaa.
// Scrolling moves the camera. The orange ball goes ahead, and you follow it through a letter, a speech bubble, a screen, a key, a door, a lens, a gear and a gate.
(async () => {
const end = $('.view.word'), nav = $('#nav'), trip = $('#trip'), chaps = $$('#trip .chap');
const kit = await scinthKit();
if (!kit) { document.documentElement.classList.add('nogl'); const paint = () => { const dark = $$('.dark').some(e => { const r = e.getBoundingClientRect(); return r.top < 38 && r.bottom > 38; }); nav.classList.toggle('bar', scrollY > 20); nav.classList.toggle('inv', dark); }; addEventListener('scroll', paint, { passive: true }); paint(); return; }
const { T, V, R, surface, P, M, add, box, cyl, ball, tor, lathe, grp, knurl, screw, vents, leds, plate, paint, face, font, stage, bulb, GADGETS, word } = kit;
const Z90 = Math.PI / 2, INK = '#2B1732';
const text = (p, s, w, h, x, y, z, { size = 92, color = INK, rx = 0 } = {}) => face(p, w, h, paint(Math.round(w / h * 144), 144, (c, a, b) => { c.fillStyle = color; c.font = font(700, size); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, a / 2, b / 2 + 6); }), x, y, z, rx);
const hop = (out, a, b, q, up) => { out.lerpVectors(a, b, q); out.y += Math.sin(clamp(q) * Math.PI) * up; return out; };
// a run of hops: points p, position q from 0 to p.length - 1
const hops = (out, p, q, up) => { const i = Math.min(p.length - 2, Math.max(0, q | 0)); return hop(out, p[i], p[i + 1], clamp(q - i), up); };
const photo = new Image(); photo.src = 'neshaa.webp'; await photo.decode().catch(() => {});

// An opening. It paints nothing itself but keeps everything behind it from being painted, so the next world shows through.
const holeM = new T.MeshBasicMaterial({ colorWrite: false });
const hole = (p, geo, x = 0, y = 0, z = 0, rx = 0) => { const m = add(p, geo, holeM, x, y, z, rx); m.castShadow = m.receiveShadow = false; m.renderOrder = -10; return m; };
function world(size, color, o) {
  const scene = stage(size, o), sky = new T.Mesh(new T.SphereGeometry(400, 24, 16), new T.MeshBasicMaterial({ color, side: T.BackSide, toneMapped: false })); sky.renderOrder = -5; scene.add(sky);
  return { scene, sky, root: grp(scene), color, light: !o.dark };
}

// ---------- the things you travel through. "small" ones are used again, all together, in the last world ----------
const KEYS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
function keyboard(p, small) {
  const g = grp(p, 0, .95, 0); g.rotation.x = .46; add(g, box(8.1, .5, 3.9, .24), M.shell, 0, 0, 0); add(g, box(8.3, .3, 4.1, .16), M.steel, 0, -.14, 0); add(g, box(7.6, .12, 3.3, .1), M.dark, 0, .22, 0);
  const keys = {}, cap = (s, x, z, w, hot) => { const k = grp(g, x, .42, z); add(k, box(w, .3, .64, .11), hot ? M.hot : M.shell2); add(k, box(w * .82, .06, .5, .03), hot ? M.hot : M.shell, 0, .15, 0); if (s) text(k, s, .5, .5, 0, .183, 0, { size: 88, color: hot ? '#fff' : INK, rx: -Z90 }); keys[s || x + '_' + z] = k; return k; };
  KEYS.forEach((r, j) => [...r].forEach((c, i) => cap(c, -3.36 + i * .745 + j * .3, -1.18 + j * .76, .66, small && 'WHY'.includes(c))));
  cap('', -.75, 1.1, 4.4); cap('', -3.36, 1.1, .66);
  // the question mark is a trapdoor
  const q = grp(g, 2.72, .42, .74); add(q, box(1.62, .3, .1, .04), M.hot, 0, 0, -.66); add(q, box(1.62, .3, .1, .04), M.hot, 0, 0, .66); for (const x of [-.76, .76]) add(q, box(.1, .3, 1.4, .04), M.hot, x, 0, 0);
  const lid = grp(q, 0, .17, -.68); add(lid, box(1.62, .1, 1.42, .045), M.hot, 0, 0, .68); text(lid, '?', 1.1, 1.1, 0, .056, .7, { size: 124, color: '#fff', rx: -Z90 });
  const gate = small ? null : hole(q, new T.PlaneGeometry(1.44, 1.24), 0, .1, 0, -Z90);
  return { g, keys, q, lid, gate };
}
function books(p, small) {
  const g = grp(p), mats = [M.plum, M.peach, M.dark], tops = []; let y = 0;
  [[5.9, .95, 'Second year'], [4.6, .85, 'Third year'], [3.4, .5, '']].forEach(([w, h, s], i) => { const b = grp(g, (5.9 - w) / 2, y + h / 2, 0); b.rotation.y = [.03, -.05, .04][i]; add(b, box(w, .1, 3.2, .04), mats[i], 0, h / 2 - .05, 0); add(b, box(w, .1, 3.2, .04), mats[i], 0, -h / 2 + .05, 0); add(b, box(w - .16, h - .16, 3.02, .03), M.shell, 0, 0, -.06); add(b, box(w, h, .14, .06), mats[i], 0, 0, 1.56);
    if (s) text(b, s, 2.2, .5, -w / 2 + 1.35, 0, 1.64, { size: 96, color: i ? INK : '#FFE3D3' }); y += h; tops.push(y); });
  const s = grp(g, 1.35, y, -.1); // the shop, with its door
  for (const x of [-1.02, 1.02]) add(s, box(.62, 2.1, 1.5, .06), M.shell, x, 1.05, 0); add(s, box(2.66, .5, 1.5, .06), M.shell, 0, 2.05, 0); add(s, box(1.5, 2, .1, .03), M.plum, 0, 1, -.68); add(s, box(2.9, .16, 1.75, .06), M.plum, 0, 2.36, 0);
  for (let i = 0; i < 7; i++) add(s, box(.39, .08, .8, .03), i % 2 ? M.shell2 : M.plum, -1.17 + i * .39, 1.92, 1.0, .5); add(s, box(1.7, .56, .12, .06), M.dark, 0, 2.76, .5); text(s, 'My agency', 1.6, .44, 0, 2.76, .57, { size: 84, color: '#FFE3D3' }); for (const x of [-.6, .6]) add(s, cyl(.03, .2), M.chrome, x, 2.5, .5);
  const gate = small ? null : hole(s, new T.PlaneGeometry(1.36, 1.76), 0, .9, .7); const leaf = grp(s, -.68, .9, .74); add(leaf, box(1.36, 1.76, .08, .03), M.dark, .68, 0, 0); add(leaf, box(.9, .7, .06, .03), M.peach, .68, .34, .03); add(leaf, ball(.07), M.chrome, 1.2, -.1, .08);
  return { g, tops, s, leaf, gate };
}
const WORKS = [0, 1, 0, 0, 1];
function ideas(p, small) {
  const g = grp(p); plate(g, 8.6, 2.6, .4, .5); vents(g, -3.7, .34, 1.365, 11, .12); leds(g, 3.4, .36, 1.365); for (const x of [-4, 4]) screw(g, x, .53, -1, .1);
  const bulbs = WORKS.map((w, i) => { const b = bulb(grp(g, -3.2 + i * 1.6, .5, -.35), .92); if (!w || small) b.remove(b.children.find(c => c.isPointLight)); return b; });
  for (const z of [.72, 1.06]) add(g, cyl(.045, 8), M.chrome, 0, .72, z, 0, 0, Z90); for (const x of [-3.9, 0, 3.9]) add(g, box(.1, .24, .5, .03), M.steel, x, .62, .89);
  return { g, bulbs };
}
function gearGeo(r, n, bore, d) {
  const s = new T.Shape(); for (let i = 0; i < n; i++) [[-.29, -.15], [-.15, .15], [.15, .15], [.29, -.15]].forEach(([a, o], j) => { const t = (i + a) / n * Math.PI * 2, q = r + o; s[i || j ? 'lineTo' : 'moveTo'](Math.cos(t) * q, Math.sin(t) * q); }); s.closePath();
  const h = new T.Path(); h.absarc(0, 0, bore, 0, Math.PI * 2, true); s.holes.push(h); return new T.ExtrudeGeometry(s, { depth: d, bevelSize: .03, bevelThickness: .03, bevelSegments: 3, curveSegments: 60 });
}
const TEAMS = ['Marketing', 'Tech', 'Operations'];
function gears(p, small) {
  const g = grp(p), geo = gearGeo(1.3, 18, .74, .5), units = TEAMS.map((s, i) => { const u = grp(g); add(u, box(1.9, .72, 1.3, .1), M.shell, 0, .36, 0); text(u, s, 1.8, .46, 0, .36, .66, { size: 96 }); add(u, box(.5, 1.3, .3, .1), M.steel, 0, 1.2, -.42); const w = grp(u, 0, 2.3, -.1); add(w, geo, [M.peach, M.hot, M.shell2][i]); add(w, tor(.78, .06), M.chrome, 0, 0, .53); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; add(w, cyl(.07, .06), M.dark, Math.cos(a) * 1.0, Math.sin(a) * 1.0, .54, Z90); }
    const cap = add(w, cyl(.74, .1), M.dark, 0, 0, .42, Z90); return { u, w, cap }; });
  const gate = small ? null : hole(units[1].w, new T.CircleGeometry(.735, 60), 0, 0, .5);
  return { g, units, gate, set(k, a) { units.forEach(({ u, w }, i) => { const s = i - 1; u.position.set(s * lerp(3.65, 2.6, k), 0, k < 1 ? s * (1 - k) * .7 : 0); w.rotation.z = i == 1 ? a : -a + Math.PI / 18 + s * (1 - k) * 2; }); } };
}
function slot(p, small) {
  const g = grp(p, 0, 2.85, 0); const bar = (w, h, x, y) => add(g, box(w, h, .5, .2), M.shell, x, y, 0); bar(6.9, 1.0, 0, 2.15); bar(6.9, 1.0, 0, -2.15); bar(.62, 5.3, -3.14, 0); bar(.62, 5.3, 3.14, 0); add(g, box(7.2, .5, .3, .2), M.steel, 0, 2.55, -.16); add(g, box(7.2, .5, .3, .2), M.steel, 0, -2.55, -.16); for (const x of [-3.4, 3.4]) add(g, box(.4, 5.6, .3, .18), M.steel, x, 0, -.16);
  for (const x of [-3.1, 3.1]) for (const y of [-2.3, 2.3]) screw(g, x, y, .25, .12, Z90); vents(g, -2.6, -2.3, .255, 9, .14); leds(g, 2.3, -2.3, .27); text(g, 'Who it’s for', 2.6, .4, 0, -2.28, .256, { size: 92 });
  add(g, cyl(.4, .7), M.chrome, 0, 2.3, .72); add(g, knurl(.46, .2, 34), M.dark, 0, 2.52, .72); add(g, box(6.2, .16, 1.1, .07), M.chrome, 0, -1.62, .74); add(g, box(6.2, .3, .1, .05), M.steel, 0, -1.5, 1.26); for (const x of [-3.05, 3.05]) add(g, box(.12, .5, 1.1, .05), M.steel, x, -1.42, .74);
  // the wall behind the balls is a pair of shutters
  const gate = small ? null : hole(g, new T.PlaneGeometry(5.7, 3.4), 0, 0, .06), wings = [-1, 1].map(s => add(g, box(2.92, 3.5, .12, .02), M.plum, s * 1.46, 0, .16));
  add(g, box(6.6, .1, .1, .04), M.chrome, 0, .02, .34); const jaws = [-1, 1].map(s => { const j = grp(g, 0, .1, .74); add(j, box(2.5, .24, .9, .08), M.hot, s * 1.25, 0, 0); add(j, knurl(.2, .3, 26), M.dark, s * 2.62, 0, 0, 0, 0, Z90); return j; });
  const small3 = [-.56, 0, .56].map((x, i) => ({ m: add(g, ball(.25), M.peach), x0: 0, x, r: .25, y0: 2.2, t: .02 + i * .1 }));
  const rest = [[-.95, M.shell2, -1.42], [-1.95, M.plum, -2.42], [.95, M.hot, 1.42], [1.95, M.steel, 2.42]].map(([x0, mat, x], i) => ({ m: add(g, ball(.42), mat), x0, x, r: .42, y0: .64, t: i % 2 ? .72 : .6 }));
  return { g, gate, wings, jaws, lead: rest[2].m, set(h, open) { jaws.forEach((j, i) => j.position.x = (i ? 1 : -1) * (.36 + open * 2.15)); for (const b of [...small3, ...rest]) { const q = Math.max(0, h - b.t) / .14, y1 = -1.54 + b.r, d = b.y0 - y1, f = b.r > .3 ? .8 : 1; let y = q < f ? b.y0 - d * (q / f) ** 2 : y1 + (q < f + .5 ? Math.sin((q - f) / .5 * Math.PI) * .3 : q < f + .8 ? Math.sin((q - f - .5) / .3 * Math.PI) * .07 : 0); b.m.position.set(lerp(b.x0, b.x, ease(clamp((q - f * .5) / .9))), y, .74); b.m.visible = b.r > .3 || h > b.t; } } };
}
const oval = (a, b, y) => new T.CatmullRomCurve3(Array.from({ length: 48 }, (_, i) => V(Math.cos(i / 48 * Math.PI * 2) * a, y, Math.sin(i / 48 * Math.PI * 2) * b)), true);

// ---------- the worlds ----------
const cream = '#F5F1EF', plumDark = '#2A1230', heat = '#C93E0E', blush = '#F6DFD2', wine = '#3A1B3B', night = '#0D0511';
const worlds = [
  // a dark room with the name in it. The spark becomes the dot on the i, and the whole room lights up
  () => {
    const w = world(9, night, { dark: true }), { root, scene, sky } = w, sun = scene.children.filter(c => c.isDirectionalLight), keep = sun.map(l => l.intensity), from = new T.Color(night), to = new T.Color('#F7C9A9');
    plate(root, 12.2, 4.6, .4, .8, .2); vents(root, -5.1, .36, 2.515, 13, .13); leds(root, 4.9, .38, 2.515); for (const x of [-5.65, 5.65]) for (const z of [-1.65, 2.05]) screw(root, x, .52, z, .13);
    const name = grp(root, .4, .52, .5); word(end).scene.children.filter(c => c.geometry?.type == 'ExtrudeGeometry').forEach(l => { l.position.y = .04; name.add(l); });
    const skin = surface(P('#4A2A4C', { roughness: .5 }), { speck: .2, bump: .0025, smudge: .3, scale: .8 }); name.children.forEach(l => { l.material = skin; }); // finer grain than at the end of the page: here you fly right past it
    const arch = new T.Shape(); arch.moveTo(-.46, 0); arch.lineTo(.46, 0); arch.lineTo(.46, 1.02); arch.quadraticCurveTo(.44, 1.5, 0, 1.54); arch.quadraticCurveTo(-.44, 1.5, -.46, 1.02); // the h has a front door
    const gate = hole(name, new T.PlaneGeometry(.92, 1.5), 3.54, .77, -.5), leaf = grp(name, 3.08, .03, -.42); add(leaf, new T.ExtrudeGeometry(arch, { depth: .06, bevelSize: .01, bevelThickness: .01, curveSegments: 20 }), M.hot, .46, 0, 0); add(leaf, ball(.05), M.chrome, .8, .7, .1);
    const bulbs = [-4.6, -2.3, 0, 2.3, 4.6].map((x, i) => { const l = [.75, .35, .65, .3, .7][i], g = grp(root, x, 6.75, -1.2); add(g, cyl(.03, l), M.dark, 0, -l / 2, 0); const b = bulb(g, .82); b.position.y = -l; b.rotation.z = Math.PI; if (i % 2) b.remove(b.children.find(c => c.isPointLight)); return { g, b, i }; });
    add(root, cyl(.07, 11.5), M.chrome, 0, 6.8, -1.2, 0, 0, Z90); for (const x of [-5.7, 5.7]) { add(root, cyl(.09, 6.35), M.chrome, x, 3.65, -1.2); add(root, ball(.15), M.dark, x, 6.8, -1.2); add(root, knurl(.2, .14, 26), M.dark, x, .58, -1.2); }
    const hot = new T.MeshStandardMaterial({ color: '#FF5A1E', emissive: '#FF4A12', emissiveIntensity: 1.5, roughness: .4 }), bright = new T.Color('#FF5A1E'), calmer = new T.Color('#D9532A'), one = add(root, ball(.33), hot), glow = new T.PointLight('#FF8A4A', 0, 8, 1.6); one.castShadow = false; one.add(glow);
    const dot = V(-1.012, 3.254, .2), p = V();
    return { ...w, beats: 2, look: V(0, 3.2, 0), size: [12.8, 7.7], dir: V(-.3, .2, 1), gate, hw: .42, hh: .6, lead: one, update(t, dt, { h, e }) { const q = ease(span(h, 0, .34)), on = ease(span(h, .47, .58)), swing = calm ? 0 : t; p.set(lerp(-5, -2.6, q), 1.75 + Math.sin(swing * 1.6) * .1, 1.75); hop(one.position, p, dot, ease(span(h, .32, .48)), 1.3); glow.intensity = lerp(20, 2, on) * (calm ? 1 : .95 + Math.sin(t * 9) * .05);
      hot.emissiveIntensity = lerp(1.5, .12, on); hot.color.lerpColors(bright, calmer, on); sky.material.color.lerpColors(from, to, on); w.light = this.light = on > .5; sun.forEach((l, i) => l.intensity = keep[i] * on); scene.environmentIntensity = .012 + on * .47; bulbs.forEach(({ g, b, i }) => { b.userData.lit(ease(span(h, .46 + i * .02, .54 + i * .02)) * .9); g.rotation.z = Math.sin(swing * .9 + i * 1.3) * .035; }); leaf.rotation.y = -ease(span(e, 0, .28)) * 1.95; } };
  },
  // people first: everyone gets heard, and then the orange one goes and sits on their side of the table
  () => {
    const w = world(8, '#4A2145', { dark: true }), { root } = w; plate(root, 10.4, 7, .4, .8, .1); for (const x of [-4.75, 4.75]) for (const z of [-2.95, 3.15]) screw(root, x, .52, z, .12); vents(root, -4.2, .36, 3.615, 12, .13); leds(root, 3.8, .38, 3.615);
    const tb = grp(root, 0, .5, .2); add(tb, box(8.2, .24, 2.3, .1), M.shell2, 0, 1.55, 0); add(tb, box(8.3, .1, 2.4, .05), M.steel, 0, 1.43, 0); for (const x of [-3.7, 3.7]) for (const z of [-.8, .8]) add(tb, cyl(.09, 1.4), M.chrome, x, .72, z);
    const person = (x, m) => { const g = grp(root, x, .5, -1.95); add(g, cyl(.6, .12), M.dark, 0, .06, 0); const b = add(g, lathe([[0, .1], [.62, .1], [.64, .3], [.58, .9], [.46, 1.6], [.32, 2.05], [.12, 2.2], [0, 2.22]]), m), h = add(g, ball(.46), m, 0, 2.6, 0); return { g, b, h, x }; };
    const team = [[-3.1, M.peach, 'Founder'], [-1.05, M.shell, 'Team'], [3.1, M.steel, 'Customers']].map(([x, m, s], i) => { const o = person(x, m), c = grp(tb, x, 1.67, -.1); const f = grp(c, 0, .27, .12); f.rotation.x = -.42; add(f, box(1.5, .58, .05, .02), M.plum); text(f, s, 1.4, .4, 0, 0, .032, { size: 92, color: '#FFE3D3' });
      const say = grp(o.g, .5, 3.1, 0); GADGETS[0](say); return { ...o, say, i }; });
    const us = person(1.05, M.hot), stool = grp(root, 1.05, .5, 2.35); add(stool, knurl(.52, .2, 34), M.dark, 0, 1.15, 0); add(stool, cyl(.08, 1.1), M.chrome, 0, .56, 0); add(stool, cyl(.42, .1), M.steel, 0, .05, 0);
    // the bubble it speaks from is the way to the next world
    const round = (P0, a, b, r) => { P0.moveTo(-a + r, -b); P0.lineTo(a - r, -b); P0.quadraticCurveTo(a, -b, a, -b + r); P0.lineTo(a, b - r); P0.quadraticCurveTo(a, b, a - r, b); P0.lineTo(-a + r, b); P0.quadraticCurveTo(-a, b, -a, b - r); P0.lineTo(-a, -b + r); P0.quadraticCurveTo(-a, -b, -a + r, -b); return P0; };
    const say = grp(us.g, 0, 3.3, 0), sh = round(new T.Shape(), 1.6, 1.08, .4); sh.holes.push(round(new T.Path(), 1.32, .8, .22)); const mid = grp(say, .75, 1.55, 0), ex = { depth: .3, bevelSize: .04, bevelThickness: .04, bevelSegments: 3, curveSegments: 16 }; add(mid, new T.ExtrudeGeometry(sh, ex), M.hot, 0, 0, -.15); const tail = new T.Shape(); tail.moveTo(-1, -1); tail.lineTo(-1.05, -1.6); tail.lineTo(-.35, -1); add(mid, new T.ExtrudeGeometry(tail, ex), M.hot, 0, 0, -.15);
    const gate = hole(mid, new T.PlaneGeometry(2.7, 1.66), 0, 0, -.05), card = grp(mid); add(card, box(2.7, 1.66, .08, .03), M.shell); text(card, 'Hi!', 2.2, 1.1, 0, 0, .05, { size: 104 });
    const seat = V(1.05, 2.18, 2.35), head = V(1.05, 3.1, -1.95), from = V(-6, 6, 5); us.h.visible = false; const one = add(root, ball(.46), M.hot);
    return { ...w, beats: 2, look: V(0, 2.95, 0), size: [11.6, 7.5], dir: V(-.32, .3, 1), gate, hw: 1.3, hh: .78, lead: one, update(t, dt, { a, h, e }) { const over = ease(span(h, .42, .56)), up = ease(span(h, .53, .64)); hop(one.position, from, seat, span(a, .7, 1), 1); if (a >= 1) hop(one.position, seat, head, over, 2); us.b.scale.set(lerp(.6, 1, up), Math.max(.001, up), lerp(.6, 1, up)); us.b.visible = up > .001;
      const talk = ease(span(h, .74, .9)); team.forEach(o => { const q = ease(span(h, .02 + o.i * .11, .1 + o.i * .11)) * (1 - ease(span(h, .4, .48))); o.say.scale.setScalar(Math.max(.001, q * 1.05)); o.g.rotation.z = (1.05 - o.x) * -.022 * up; o.h.position.y = 2.6 + (calm ? 0 : Math.abs(Math.sin(t * 2.4 + o.i)) * .05 * q); });
      say.scale.setScalar(Math.max(.001, talk)); const open = ease(span(e, 0, .2)); card.scale.setScalar(Math.max(.001, 1 - open)); card.visible = open < .99; } };
  },
  // everyone goes round and round; one of them stops to ask why
  () => {
    const w = world(7, cream, { shadow: .12 }), { root } = w; plate(root, 9.6, 6.4, .4, .7); for (const x of [-4.35, 4.35]) for (const z of [-2.75, 2.75]) screw(root, x, .52, z, .12); vents(root, -3.8, .36, 3.215, 12, .13); leds(root, 3.3, .38, 3.215);
    const A = 3.55, B = 1.5, zc = 1.05, tr = grp(root, 0, 0, zc); for (const d of [-.2, .2]) add(tr, new T.TubeGeometry(oval(A + d, B + d, .8), 160, .05, 10, true), M.chrome); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; add(tr, cyl(.045, .3), M.steel, Math.cos(a) * A, .64, Math.sin(a) * B); }
    add(tr, box(5.2, .16, 1.5, .08), M.plum, 0, .58, 0); text(tr, 'That’s just how it’s done', 4.8, .62, 0, .665, .02, { size: 84, color: '#FFE3D3', rx: -Z90 });
    const c = grp(root, 0, .5, -1.85); add(c, box(1.6, .3, 1.2, .1), M.steel, 0, .1, 0); add(c, cyl(.3, .5), M.chrome, 0, .4, 0); const s = grp(c, 0, 2.05, 0); for (const y of [-1.27, 1.27]) add(s, box(4.1, .4, 1.1, .14), M.shell, 0, y, 0); for (const x of [-1.85, 1.85]) add(s, box(.4, 2.9, 1.1, .14), M.shell, x, 0, 0); for (const y of [-1.06, 1.06]) add(s, box(3.4, .06, .1, .02), M.dark, 0, y, .5); for (const x of [-1.64, 1.64]) add(s, box(.06, 2.1, .1, .02), M.dark, x, 0, .5); add(s, box(4, 2.8, .5, .1), M.steel, 0, 0, -.6); leds(s, 1.1, -1.3, .56);
    const gate = hole(s, new T.PlaneGeometry(3.3, 2.14), 0, 0, .45), mats = [M.shell2, M.plum, M.steel, M.shell2, M.plum, M.steel, M.shell2], many = mats.map(m => add(root, ball(.31), m)), one = add(root, ball(.33), M.hot);
    const on = (a, out) => out.set(Math.cos(a) * A, 1.13, zc + Math.sin(a) * B), p = V(), stop = V(0, 1.13, zc - B), front = V(0, 2.55, -.6); let a = 0;
    return { ...w, look: V(0, 1.75, 0), size: [11, 6.8], dir: V(-.34, .5, 1), gate, hw: 1.65, hh: 1.07, peek: true, lead: one, update(t, dt, { a: come, h, e }) {
      a -= calm ? 0 : dt * .42; many.forEach((m, i) => on(a + (i + 1) / 8 * Math.PI * 2, m.position)); on(a, p); const out = ease(span(h, .3, .5)), up = span(h, .5, .95); one.position.lerpVectors(p, stop, out); one.position.y += Math.sin(out * Math.PI) * .9 + Math.abs(Math.sin(up * Math.PI * 3)) * .5 * (1 - span(e, 0, .1)); if (e > 0) hop(one.position, stop, V(0, 2.55, -2.6), ease(span(e, 0, .42)), 1.3); if (come < 1) { p.copy(one.position); hop(one.position, V(-6, 5, 4), p, span(come, .7, 1), .8); } } };
  },
  // coding, one letter at a time: W, H, Y, and the question mark lets you through
  () => {
    const w = world(7, plumDark, { dark: true }), k = keyboard(w.root), one = add(w.root, ball(.33), M.hot); w.root.updateMatrixWorld(true);
    const over = (o, up) => { const p = o.getWorldPosition(V()); p.y += up; return p; }, pts = ['W', 'H', 'Y'].map(c => over(k.keys[c], .52)), q = over(k.q, .62), start = V(-5, 3.4, 1.5), hot = 'WHY'.split('').map(c => ({ c, cap: k.keys[c].children[0], top: k.keys[c].children[1], label: k.keys[c].children[2], on: false }));
    return { ...w, look: V(0, 1.15, .1), size: [8.8, 5.4], dir: V(-.32, .72, 1), gate: k.gate, hw: .72, hh: .62, lead: one, update(t, dt, { a, h, e }) {
      const s = a < 1 ? span(a, .7, 1) : 1 + span(h, .12, .3) + span(h, .4, .58) + span(h, .7, .88); hops(one.position, [start, V(-3.9, 1.95, -1.1), ...pts], s, 1.25); if (e > 0) hop(one.position, pts[2], q, ease(span(e, 0, .2)), 1.1); if (e > .2) { one.position.lerpVectors(q, V(q.x, q.y - 3, q.z - 1.4), span(e, .2, .45)); }
      hot.forEach((o, i) => { const d = s - 2 - i, down = Math.max(0, 1 - Math.abs(d) * 5); k.keys[o.c].position.y = .42 - down * .14; const v = d > -.04; if (v != o.on) { o.on = v; o.cap.material = o.top.material = v ? M.hot : M.shell2; } }); k.lid.rotation.x = -ease(span(e, .1, .3)) * 2.1; } };
  },
  // a small business on top of the college books
  () => {
    const w = world(7, heat, { dark: true }), b = books(w.root), one = add(w.root, ball(.33), M.hot); w.root.position.x = -.2;
    const y = b.tops.map(v => v + .33), path = [V(-5.4, 4, 2), V(-2.45, y[0], .5), V(-1.05, y[1], .5), V(.1, y[2], 1.15), V(1.35, y[2], 1.25)], door = V(1.35, y[2] + .1, -.6);
    return { ...w, look: V(0, 2.6, 0), size: [6.8, 7.1], dir: V(-.42, .24, 1), gate: b.gate, hw: .68, hh: .88, lead: one, update(t, dt, { a, h, e }) { const s = a < 1 ? span(a, .7, 1) : 1 + span(h, .15, .35) + span(h, .42, .62) + span(h, .7, .88); hops(one.position, path, s, 1.1); b.leaf.rotation.y = -ease(span(e, 0, .2)) * 1.9; if (e > .1) hop(one.position, path[4], door, ease(span(e, .1, .34)), .35); } };
  },
  // some ideas light up, some don't, and the magnifying glass wants to know why
  () => {
    const w = world(7, blush, { shadow: .12 }), k = ideas(w.root), one = add(w.root, ball(.33), M.hot), g = grp(w.root, 0, 1.75, 1.75); add(g, tor(1.25, .13), M.chrome); add(g, tor(1.12, .06), M.dark); const hd = grp(g); hd.rotation.z = .55; add(hd, cyl(.09, .5), M.chrome, 0, -1.55, 0); add(hd, knurl(.2, 1.5, 24, .06), M.hot, 0, -2.5, 0); 
    const pane = add(g, new T.CircleGeometry(1.1, 64), new T.MeshPhysicalMaterial({ color: '#fff', transparent: true, opacity: .16, roughness: .03, clearcoat: 1, depthWrite: false })); pane.castShadow = false; const gate = hole(g, new T.CircleGeometry(1.08, 64), 0, 0, .01), rim = add(g, tor(1.08, .05), M.dark, 0, 0, .02), v = WORKS.map(() => 0);
    return { ...w, look: V(0, 1.6, 0), size: [9, 5.2], dir: V(-.3, .3, 1), gate, hw: 1.04, round: true, lead: one, update(t, dt, { a, h, e }) { const x = lerp(-4.4, 3.2, ease(span(h, .06, .8))); hop(one.position, V(-6.5, 4, 3), V(-4.4, 1.09, .89), span(a, .7, 1), 1); if (a >= 1) one.position.set(x, 1.09, .89); one.rotation.z = -x / .33;
      WORKS.forEach((q, i) => { const near = x > -3.35 + i * 1.6 ? 1 : 0, want = q ? near : near && x < -2.5 + i * 1.6 ? .12 + (calm ? 0 : Math.random() * .25) : 0; v[i] += (want - v[i]) * (calm ? 1 : Math.min(1, dt * (q ? 5 : 22))); k.bulbs[i].userData.lit(v[i]); });
      const m = lerp(-3.4, 1.55, ease(span(h, .12, .92))); g.position.x = m; g.position.y = 1.85 + (calm ? 0 : Math.sin(t * 1.4) * .04); g.rotation.y = (1 - ease(span(e, 0, .3))) * -.12; const o = ease(span(e, 0, .2)); gate.scale.setScalar(Math.max(.001, o)); rim.scale.setScalar(Math.max(.001, o)); if (e > .02) hop(one.position, V(3.2, 1.09, .89), V(1.55, 1.85, 2.4), ease(span(e, .02, .26)), .9); if (e > .26) one.position.z = 2.4 - span(e, .26, .4) * 3; } };
  },
  // the same problem, passed from team to team until the teams work as one
  () => {
    const w = world(7, wine, { dark: true }), k = gears(w.root), one = add(w.root, ball(.33), M.hot); plate(w.root, 10.6, 3.2, .3, .5); k.g.position.y = .42; const top = 4.6, c = x => V(x, top, .15); let a0 = 0;
    return { ...w, look: V(0, 2.2, 0), size: [10.8, 5.6], dir: V(-.3, .2, 1), gate: k.gate, hw: .71, round: true, lead: one, update(t, dt, { a, h, e }) { const m = ease(span(h, .58, .82)); a0 += calm ? 0 : dt * lerp(.12, .5, m) * (1 - span(e, 0, .1)); k.set(m, a0); const L = lerp(3.65, 2.6, m); const s = a < 1 ? span(a, .7, 1) : 1 + span(h, .06, .2) + span(h, .24, .38) + span(h, .42, .56) + span(h, .62, .8);
      hops(one.position, [V(-6.5, 6, 3), c(-L), c(0), c(L), c(0), c(0)], s, .95); if (s >= 4 && !calm && e == 0) one.position.y += Math.abs(Math.sin(t * 2.2)) * .08; const cap = k.units[1].cap; cap.position.z = .42 - ease(span(e, 0, .16)) * .3; cap.scale.setScalar(Math.max(.001, 1 - ease(span(e, .04, .2)))); if (e > 0) hop(one.position, c(0), V(0, 2.72, 1.2), ease(span(e, 0, .2)), .5); if (e > .2) one.position.z = 1.2 - span(e, .2, .36) * 3; } };
  },
  // the first version let only some people through; opened up, everyone fits
  () => {
    const w = world(7, cream, { shadow: .12 }), k = slot(w.root), p = V(); return { ...w, look: V(0, 2.9, 0), size: [11.4, 7], dir: V(-.42, .16, 1), gate: k.gate, hw: 2.8, hh: 1.66, lead: k.lead, update(t, dt, { a, h, e }) { k.set(a < 1 ? 0 : h * 1.02, ease(span(h, .5, .72))); const o = ease(span(e, 0, .26)); k.wings.forEach((m, i) => { m.position.x = (i ? 1 : -1) * (1.46 + o * 2.6); m.position.z = .16 - Math.min(1, o * 6) * .26; m.visible = o < .97; }); if (e > .08) { p.set(1.42, -1.12, .74); hop(k.lead.position, p, V(0, .1, 1.6), ease(span(e, .08, .3)), .6); if (e > .3) k.lead.position.z = 1.6 - span(e, .3, .5) * 4; } } };
  },
  // everything from the way here, wired together around her
  () => {
    const w = world(9, '#F7C9A9', { shadow: .2 }), { root } = w; plate(root, 12.4, 6.6, .42, .8, .3); vents(root, -5.2, .38, 3.615, 13, .13); leds(root, 5, .4, 3.615); for (const x of [-5.75, 5.75]) for (const z of [-2.5, 3.1]) screw(root, x, .54, z, .13);
    const F = grp(root, 0, .52, -1.1); add(F, box(3.5, 4.1, .5, .22), M.shell, 0, 2.05, 0); add(F, box(3.7, 4.3, .3, .24), M.steel, 0, 2.1, -.16); add(F, box(2.95, 2.95, .2, .08), M.chrome, 0, 2.4, .22); add(F, new T.PlaneGeometry(2.7, 2.7), new T.MeshStandardMaterial({ map: paint(720, 720, (x, a, b) => { x.imageSmoothingQuality = 'high'; x.drawImage(photo, 0, 0, a, b); }), color: '#DDD6D4', roughness: .85, envMapIntensity: .4 }), 0, 2.4, .325).castShadow = false; text(F, 'Neshaa Laksh, founder', 3, .4, 0, .52, .256, { size: 86 });
    const b = bulb(grp(F, 0, 4.18, 0), 1.15), put = (f, x, z, s, ry = 0) => { const g = grp(root, x, .52, z); g.scale.setScalar(s); g.rotation.y = ry; return f(g, true); };
    const kb = put(keyboard, -3.9, 2.05, .34, .16), bk = put(books, -4.0, -.9, .44, .2), id = put(ideas, .1, 2.3, .3), gr = put(gears, 3.95, 2.0, .34, -.14), sl = put(slot, 4.0, -1.0, .43, -.2); gr.set(1, 0); sl.set(1.2, 1);
    for (const p of [kb, bk, id, gr, sl]) p.g.traverse(m => { if (!m.isMesh) return; m.geometry.boundingSphere || m.geometry.computeBoundingSphere(); if (m.geometry.boundingSphere.radius * p.g.parent.scale.x < .3) m.castShadow = false; }); // tiny parts don't need a shadow of their own
    const wire = new T.CatmullRomCurve3([[-1.7, .62, -.9], [-2.4, .6, .4], [-4, .6, .75], [-2.2, .6, 1.2], [-1.6, .6, 2.9], [.2, .6, 3.15], [2, .6, 2.9], [2.3, .6, 1.2], [4, .6, .75], [2.4, .6, .3], [1.7, .62, -.9]].map(q => V(...q))); add(root, new T.TubeGeometry(wire, 220, .06, 10), M.hot); const sparks = [0, 1, 2, 3, 4].map(() => { const m = add(root, ball(.1), new T.MeshBasicMaterial({ color: '#FFE6CF', toneMapped: false })); m.castShadow = false; return m; });
    const one = add(root, ball(.33), M.hot), home = V(-2.5, .85, 2.6), rest = V(0, 5.95, -1.1); let a0 = 0;
    return { ...w, look: V(0, 2.75, .2), size: [13.5, 7.4], dir: V(-.2, .34, 1), lead: one, update(t, dt, { a, h }) { const on = ease(span(h, .3, .5)); hop(one.position, V(-7, 6, 7), home, span(a, .7, 1), 1); if (a >= 1) hop(one.position, home, rest, ease(span(h, .1, .32)), 1.2); one.scale.setScalar(Math.max(.001, 1 - span(h, .3, .35))); b.userData.lit(on * (.95 + (calm ? 0 : Math.sin(t * 2.2) * .04)));
      a0 += calm ? 0 : dt * .5 * on; gr.set(1, a0); id.bulbs.forEach((q, i) => q.userData.lit(ease(span(h, .36 + i * .03, .5 + i * .03)))); sparks.forEach((s, i) => { s.visible = on > .6 && !calm; wire.getPointAt((t * .07 + i / 5) % 1, s.position); }); bk.leaf.rotation.y = -on * 1.2; } };
  },
].map(f => f());

// ---------- the trip: how far along you are, in worlds ----------
const LEN = [1.5, 1.6, 1, 1, 1, 1, 1, 1.05, 1.2], START = LEN.map((_, i) => LEN.slice(0, i).reduce((a, b) => a + b, 0)), TOTAL = LEN.reduce((a, b) => a + b, 0), DIVE = .66, last = worlds.length - 1, CHAP = worlds.map((_, i) => worlds.slice(0, i).reduce((n, w) => n + (w.beats || 1), 0));
trip.style.height = TOTAL * 130 + 'vh';
const phase = (i, q) => { const l = q - START[i]; return { a: i ? clamp(.6 + l / .5) : 1, h: i == last ? clamp((l - .2) / (LEN[i] - .25)) : clamp((l / LEN[i] - (i ? .2 : 0)) / (DIVE - (i ? .2 : 0))), e: i == last ? 0 : span(l / LEN[i], DIVE, 1) }; };
const cam = new T.PerspectiveCamera(24, 1, .04, 1000), U = V(), N = V(), G = V(), Q = new T.Quaternion(), at = V(), P2 = V(), mouse = { x: 0, y: 0, sx: 0, sy: 0 };
addEventListener('pointermove', e => { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });
// where the camera is in a world: flying in, standing still beside the words, or going through its opening
// (seen through an opening, it is centred on that opening)
function shoot(w, { a, e }, W, H, text, spot) {
  const tall = W < H, tan = Math.tan(cam.fov * Math.PI / 360), area = tall ? { x: .5, y: (text.nav + text.top) / 2 / H, w: 1, h: Math.max(.2, (text.top - text.nav) / H) } : { x: .705, y: .54, w: .55, h: .84 };
  cam.aspect = W / H; const d = Math.max(w.size[1] / 2 / tan / area.h, w.size[0] / 2 / tan / cam.aspect / area.w) * (tall ? 1.13 : 1.03), far = Math.exp((1 - Math.sin(a * Z90)) * 1.75);
  const ax = Math.atan2(w.dir.x, w.dir.z) * (tall ? .7 : 1) + (calm ? 0 : mouse.sx * .1), ay = Math.atan(w.dir.y) + (calm ? 0 : mouse.sy * .04); U.set(Math.sin(ax) * Math.cos(ay), Math.sin(ay), Math.cos(ax) * Math.cos(ay));
  cam.up.set(0, 1, 0); cam.position.copy(w.look).addScaledVector(U, d * far); at.copy(w.look); let mid = a < 1 ? 1 - ease(span(a, .6, 1)) : 0;
  if (e > 0) { w.scene.updateMatrixWorld(true); w.gate.getWorldPosition(G); N.set(0, 0, 1).applyQuaternion(w.gate.getWorldQuaternion(Q)); U.copy(cam.position).sub(G); const D0 = U.length(); U.normalize(); const turn = ease(span(e, .05, .7)), hh = w.round ? w.hw * .7 : w.hh, hw = w.round ? w.hw * .7 : w.hw, D1 = Math.min(hh / tan, hw / tan / cam.aspect) * .8; U.lerp(N, turn).normalize();
    cam.position.copy(G).addScaledVector(U, D0 * Math.pow(D1 / D0, e * e * (1.6 - .6 * e))); at.lerp(G, ease(span(e, 0, .45))); mid = ease(span(e, 0, .5)); }
  cam.lookAt(at); const sx = spot ? spot.x : (area.x - .5) * W * (1 - mid), sy = spot ? spot.y : (area.y - .5) * H * (1 - mid); cam.setViewOffset(W, H, -sx, -sy, W, H); cam.updateMatrixWorld();
}

const wordV = word(end), wordCam = new T.PerspectiveCamera(6, 1, .1, 200), cv = $('#gl'), foot = $('.end');
let W = 0, H = 0, before = performance.now(), run = true, q = -1, seen = -1, room = { nav: 70, top: 0 };
function frame(now) {
  const dt = clamp((now - before) / 1000, 0, .05), t = now / 1000; before = now; if (cv.clientWidth != W || cv.clientHeight != H) { W = cv.clientWidth; H = cv.clientHeight; R.setSize(W, H, false); }
  mouse.sx += (mouse.x - mouse.sx) * .06; mouse.sy += (mouse.y - mouse.sy) * .06; R.setScissor(0, 0, W, H); R.setViewport(0, 0, W, H); R.setClearColor(0, 0); R.autoClear = true; R.clear(); R.autoClear = false;
  const r = trip.getBoundingClientRect(), VH = innerHeight, want = clamp(-r.top / (r.height - VH)) * (TOTAL - .0001); if (q < 0 || calm || r.bottom < 0) q = want; q += (want - q) * Math.min(1, dt * 7);
  let i = 0; while (i < last && q >= START[i + 1]) i++; const w = worlds[i], ph = phase(i, q);
  if (calm && ph.e > 0) { ph.e = 0; ph.h = 1; } if (calm) ph.a = 1;
  // words: one chapter per world, two where the world has two beats
  const c = !calm && ((i && ph.a < .9) || ph.e > .1) ? -1 : !w.beats ? CHAP[i] : ph.h < .42 ? CHAP[i] : ph.h > .54 || calm ? CHAP[i] + 1 : -1; if (c != seen) { seen = c; chaps.forEach((o, k) => o.classList.toggle('on', k == c)); }
  const near = chaps[Math.min(chaps.length - 1, Math.max(0, c < 0 ? CHAP[i] : c))]; room.nav = nav.offsetHeight; room.top = near.parentElement.offsetTop + near.parentElement.parentElement.offsetTop * 0; if (W < H) room.top = VH - near.parentElement.offsetHeight - 24;
  if (r.bottom > 0) {
    const bot = Math.min(H, r.bottom); trip.classList.toggle('ink', !!w.light); R.setScissor(0, H - bot, W, bot); R.setViewport(0, H - VH - Math.min(0, r.bottom - VH), W, VH);
    const nx = worlds[i + 1], open = nx && (ph.e > 0 || w.peek); w.update(t, dt, ph); if (w.gate) w.gate.visible = !!open;
    if (open) { const p2 = { a: ph.e * .6, h: 0, e: 0 }; nx.update(t, dt, p2); shoot(w, ph, W, VH, room); w.scene.updateMatrixWorld(true); w.gate.getWorldPosition(P2).project(cam); const near = ease(span(ph.e, .75, 1)); shoot(nx, p2, W, VH, room, { x: P2.x * W / 2 * (1 - near), y: -P2.y * VH / 2 * (1 - near) }); R.clearDepth(); if (nx.gate) nx.gate.visible = false; R.render(nx.scene, cam); }
    shoot(w, ph, W, VH, room); R.clearDepth(); R.render(w.scene, cam);
  }
  const e = end.getBoundingClientRect(); if (e.top < H && e.bottom > 0) { wordV.update(t, dt); const c = wordCam, tan = Math.tan(3 * Math.PI / 180); c.aspect = e.width / e.height; const d = Math.max(wordV.size[1] / 2 / tan, wordV.size[0] / 2 / tan / c.aspect) * 1.06, a = calm ? 0 : mouse.sx * wordV.sway, y = Math.atan(wordV.dir.y) + (calm ? 0 : mouse.sy * wordV.sway * .4); c.position.set(Math.sin(a) * Math.cos(y), Math.sin(y), Math.cos(a) * Math.cos(y)).multiplyScalar(d).add(wordV.look); c.lookAt(wordV.look); c.updateMatrixWorld();
    const m = Math.min(260, e.height * .5), s = foot.getBoundingClientRect(), top = Math.max(0, e.top - m, s.top), bot = Math.min(H, e.bottom + m, s.bottom); if (bot > top) { c.setViewOffset(e.width, e.height, -m, -m, e.width + 2 * m, e.height + 2 * m); R.setViewport(e.left - m, H - e.bottom - m, e.width + 2 * m, e.height + 2 * m); R.setScissor(0, H - bot, W, bot - top); R.clearDepth(); R.render(wordV.scene, c); c.clearViewOffset(); } }
  const inTrip = r.bottom > 38, face = ph.e > .86 && worlds[i + 1] ? worlds[i + 1] : w; nav.classList.toggle('bar', !inTrip); nav.classList.toggle('clear', inTrip && ph.e > .12); nav.classList.toggle('inv', !inTrip || !face.light); 
  if (run) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
worlds.slice(1).forEach((w, i) => setTimeout(() => R.compile(w.scene, cam), 600 + i * 350));
window.__scinth = { R, frame, stop() { run = false; }, go(x) { q = x; }, START, LEN, TOTAL };
})();
