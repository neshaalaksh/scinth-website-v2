// The About page: three small machines and the big name, drawn on one canvas like the home page.
(async () => {
const nav = $('#nav'), under = (el, y = 38) => { const r = el.getBoundingClientRect(); return r.top < y && r.bottom > y; };
const paintNav = () => { const hot = $$('.heat').some(e => under(e)); nav.classList.toggle('bar', scrollY > 20); nav.classList.toggle('hot', hot); nav.classList.toggle('inv', hot || $$('.dark').some(e => under(e))); };
addEventListener('scroll', paintNav, { passive: true }); addEventListener('resize', paintNav); paintNav();

const kit = await scinthKit();
if (!kit) { document.documentElement.classList.add('nogl'); return; }
const { T, V, R, M, add, box, cyl, ball, tor, lathe, grp, knurl, screw, vents, leds, plate, paint, face, font, stage, bulb, word } = kit;
const S = { word };
const curve = pts => new T.CatmullRomCurve3(pts.map(p => V(...p)), false, 'centripetal');
// a rail that runs beside a path
const rail = (p, c, side, r, m) => { const up = V(0, 1, 0), pts = c.getSpacedPoints(160).map((q, i) => q.clone().addScaledVector(V().crossVectors(c.getTangentAt(i / 160), up).normalize(), side)); return add(p, new T.TubeGeometry(new T.CatmullRomCurve3(pts), 260, r, 10), m); };

// everyone takes the long way round; the orange ball asks why, and goes straight to the light
S.path = () => {
  const scene = stage(7, { shadow: .12 }), root = grp(scene); plate(root, 9.4, 6.2, .4, .7); for (const x of [-4.2, 4.2]) for (const z of [-2.65, 2.65]) screw(root, x, .52, z, .12); vents(root, -3.7, .36, 3.115, 12, .13); leds(root, 3.2, .38, 3.115);
  const y = .82, long = curve([[-3.6, y, 2.0], [-1.2, y, 2.05], [1.6, y, 2.05], [3.2, y, 1.75], [3.55, y, 1.05], [2.7, y, .5], [.2, y, .4], [-2.4, y, .35], [-3.5, y, -.2], [-3.3, y, -1.1], [-2.0, y, -1.45], [.4, y, -1.5], [2.55, y, -1.5]]), short = curve([[-3.6, 1.0, 2.0], [-2.6, 1.9, 1.35], [-.6, 2.75, .15], [1.4, 2.35, -.9], [2.65, 1.35, -1.45]]);
  for (const s of [-.17, .17]) { rail(root, long, s, .05, M.chrome); rail(root, short, s, .055, M.hot); }
  for (let i = 0; i <= 14; i++) { const q = long.getPointAt(i / 14); add(root, cyl(.045, .3), M.steel, q.x, .66, q.z); add(root, knurl(.13, .08, 16), M.dark, q.x, .55, q.z); }
  for (const u of [.26, .52, .78]) { const q = short.getPointAt(u); add(root, cyl(.07, q.y - .55), M.steel, q.x, (q.y + .45) / 2, q.z); add(root, knurl(.22, .14, 22), M.dark, q.x, .58, q.z); }
  const lamp = grp(root, 3.45, .52, -1.6), b = bulb(lamp, 1.15), many = [0, 1, 2, 3, 4, 5].map(i => add(root, ball(.25), i % 2 ? M.plum : M.shell2)), one = add(root, ball(.3), M.hot);
  let s = 0, u = 0, glow = 0; const ends = (m, u) => m.scale.setScalar(Math.max(.001, Math.min(1, u * 16, (1 - u) * 16)));
  return { scene, look: V(-.05, 1.35, -.1), size: [11, 6.9], dir: V(-.36, .72, 1), sway: .14, update(t, dt) {
    s += calm ? 0 : dt * .03; many.forEach((m, i) => { const q = (s + i / 6 + .06) % 1; long.getPointAt(q, m.position); m.position.y += .22; ends(m, q); });
    if (calm) u = .5; else { u += dt * .34; if (u > 1.7) u = 0; if (u >= 1 && u - dt * .34 < 1) glow = 1; } const q = Math.min(1, u); short.getPointAt(ease(q) * .985, one.position); one.position.y += .3; ends(one, u < .5 ? u : u > 1 ? Math.max(0, 1 - (u - 1) * 6) : 1 - .001 * u);
    if (u < 1 && u > .5) one.scale.setScalar(1); glow = calm ? .8 : Math.max(.12, glow - dt * .42); b.userData.lit(glow); } };
};

// four things she has done, all wired into one place
const photo = new Image(); photo.src = 'neshaa.webp'; await photo.decode().catch(() => {});
S.wires = () => {
  const scene = stage(6, { dark: true }), root = grp(scene, 0, 2.75, 0); root.rotation.x = -.06; add(root, box(6.9, 4.9, .5, .24), M.shell); add(root, box(7.2, 5.2, .3, .26), M.steel, 0, 0, -.16);
  for (const x of [-3.1, 3.1]) for (const y of [-2.1, 2.1]) screw(root, x, y, .25, .12, Math.PI / 2); vents(root, -.6, -2.12, .255, 11, .14); leds(root, 2.3, -2.12, .27);
  const X = 1.42; add(root, box(3.1, 3.1, .2, .1), M.dark, X, .12, .3); add(root, box(2.9, 2.9, .24, .08), M.chrome, X, .12, .34);
  add(root, new T.PlaneGeometry(2.62, 2.62), new T.MeshBasicMaterial({ map: paint(720, 720, (x, w, h) => { x.imageSmoothingQuality = 'high'; x.drawImage(photo, 0, 0, w, h); }), toneMapped: false }), X, .12, .465).castShadow = false;
  const lamp = grp(root, X, 2.55, -.05), b = bulb(lamp, .82); add(root, knurl(.42, .16, 30), M.dark, X, 2.62, -.05);
  const wires = ['Code', 'Agency', 'Operations', 'Warwick'].map((s, i) => { const y = 1.5 - i * .95, g = grp(root, -1.02, y, .25);
    face(root, 1.72, .36, paint(688, 144, (x, w, k) => { x.fillStyle = '#2B1732'; x.font = font(700, 96); x.textBaseline = 'middle'; x.fillText(s, 8, k / 2 + 6); }), -2.12, y, .256);
    add(g, knurl(.27, .14, 30), M.dark, 0, 0, .05, Math.PI / 2); add(g, tor(.2, .045), M.chrome, 0, 0, .12); add(g, cyl(.13, .36), M.hot, 0, 0, .26, Math.PI / 2);
    const end = .12 + .9 - i * .6, c = new T.CatmullRomCurve3([[-1.02, y, .6], [-1.0, y, .86], [-.72, (y * 2 + end) / 3 - .22, 1.02], [-.34, (y + end * 2) / 3 - .16, .82], [-.16, end, .5], [.02, end, .36]].map(p => V(...p)));
    add(root, new T.TubeGeometry(c, 60, .07, 12), M.hot); const lm = new T.MeshPhysicalMaterial({ color: '#8A2A10', emissive: '#FF4A12', emissiveIntensity: 0, clearcoat: 1, roughness: .2 }); add(root, ball(.075), lm, -3.08, y, .27);
    const spark = add(root, ball(.105), new T.MeshBasicMaterial({ color: '#FFD9B8', toneMapped: false })); spark.castShadow = false; return { c, lm, spark, v: 0 }; });
  let on = 0;
  return { scene, look: V(0, 3.2, 0), size: [8, 7.4], dir: V(.4, .14, 1), sway: .15, update(t, dt, p) {
    if (p > .3) on = calm ? 9 : on + dt; wires.forEach((w, i) => { w.v += ((on > .3 + i * .45 ? 1 : 0) - w.v) * Math.min(1, dt * 9 + (calm ? 1 : 0)); w.lm.emissiveIntensity = w.v * 1.3; const q = (t * .42 + i * .27) % 1; w.spark.visible = w.v > .5 && !calm; w.c.getPointAt(q, w.spark.position); w.spark.scale.setScalar(.7 + Math.sin(q * Math.PI) * .5); });
    b.userData.lit(ease(span(on, 1.9, 3)) * (.9 + Math.sin(t * 2.2) * .06) + .06); } };
};

// fast on one side, good on the other, and it stays level
S.scale = () => {
  const scene = stage(6, { dark: true }), root = grp(scene); plate(root, 6.4, 3.6, .32, .6, 0, M.plum); for (const x of [-2.85, 2.85]) for (const z of [-1.4, 1.4]) screw(root, x, .44, z, .11);
  add(root, knurl(.72, .34, 50, .04), M.dark, 0, .6); add(root, lathe([[.5, .76], [.3, .95], [.17, 1.3], [.13, 2.4], [.15, 3.6], [.24, 3.8]]), M.chrome); add(root, ball(.3), M.hot, 0, 3.95, .06);
  const beam = grp(root, 0, 3.95, 0); add(beam, box(5.3, .2, .26, .09), M.steel); for (const x of [-1, 1]) add(beam, tor(.13, .04), M.chrome, x * 2.55, -.14, 0);
  const pans = [['Fast', M.hot, '#fff'], ['Good', M.shell, '#2B1732']].map(([s, m, ink], i) => { const g = grp(root); for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2 + .5, x = Math.cos(a) * .98, z = Math.sin(a) * .98, l = Math.hypot(x, 1.7, z), c = add(g, cyl(.018, l, .018, 8), M.chrome, x / 2, -.85, z / 2); c.quaternion.setFromUnitVectors(V(0, 1, 0), V(-x, 1.7, -z).normalize()); }
    add(g, lathe([[0, -1.86], [.5, -1.84], [.86, -1.76], [1.04, -1.62], [1.08, -1.6]]), M.chrome).material.side = T.DoubleSide; add(g, box(1.42, .78, .62, .1), m, 0, -1.42, .1);
    face(g, 1.26, .48, paint(504, 192, (x, w, h) => { x.fillStyle = ink; x.font = font(700, 128); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, h / 2 + 8); }), 0, -1.42, .416); const extra = add(g, ball(.2), i ? M.plum : M.peach, 0, 0, .1); extra.visible = false; return { g, extra }; });
  // now and then a ball lands on one side, then on the other: it dips, and comes back level
  let ang = 0, vel = 0, u = 3.4;
  return { scene, look: V(0, 2.35, 0), size: [7.5, 5.9], dir: V(-.36, .24, 1), sway: .18, update(t, dt) {
    if (!calm) u = (u + dt) % 9; const put = [span(u, 4, 4.45), span(u, 5.6, 6.05)], gone = ease(span(u, 8.3, 8.8)); vel += ((put[0] == 1 && put[1] < 1 ? .13 : 0) - ang) * dt * 26 - vel * dt * 2.6; ang += vel * dt; beam.rotation.z = ang;
    pans.forEach((q, i) => { const s = i ? 1 : -1; q.g.position.set(Math.cos(ang) * 2.55 * s, 3.95 + Math.sin(ang) * 2.55 * s - .26, 0); q.g.rotation.z = -vel * .12; const e = q.extra; e.visible = put[i] > 0 && gone < 1; e.position.y = -.83 + (1 - put[i] * put[i]) * 2.2; e.scale.setScalar(Math.max(.001, Math.min(1, put[i] * 4) * (1 - gone))); }); } };
};

const views = $$('.view').map(el => Object.assign(S[el.dataset.scene](el), { el, cam: new T.PerspectiveCamera(24, 1, .1, 200) })), mouse = { x: 0, y: 0, sx: 0, sy: 0 }, cv = $('#gl');
addEventListener('pointermove', e => { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });
let W = 0, H = 0, last = performance.now(), run = true;
function frame(now) {
  const dt = clamp((now - last) / 1000, 0, .05), t = now / 1000; last = now; if (cv.clientWidth != W || cv.clientHeight != H) { W = cv.clientWidth; H = cv.clientHeight; R.setSize(W, H, false); }
  mouse.sx += (mouse.x - mouse.sx) * .06; mouse.sy += (mouse.y - mouse.sy) * .06; R.setScissor(0, 0, W, H); R.setViewport(0, 0, W, H); R.setClearColor(0, 0); R.clear(); R.autoClear = false;
  for (const v of views) {
    const r = v.el.getBoundingClientRect(), sec = v.el.closest('section').getBoundingClientRect(); if (r.bottom < 0 || r.top > H || !r.width) continue; v.update(t, dt, clamp((H - r.top) / (H + r.height)));
    const c = v.cam, tan = Math.tan((c.fov = v.fov || 24) * Math.PI / 360); c.aspect = r.width / r.height; const d = Math.max(v.size[1] / 2 / tan, v.size[0] / 2 / tan / c.aspect) * 1.06, a = Math.atan2(v.dir.x, v.dir.z) + (calm ? 0 : mouse.sx * v.sway), e = Math.atan(v.dir.y) + (calm ? 0 : mouse.sy * v.sway * .4);
    c.position.set(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).multiplyScalar(d).add(v.look); c.lookAt(v.look); c.updateMatrixWorld();
    // a margin around each view, so shadows and glows are never cut at its edge
    const m = Math.min(260, r.height * .5), top = Math.max(0, r.top - m, sec.top), bot = Math.min(H, r.bottom + m, sec.bottom); if (bot <= top) continue;
    c.setViewOffset(r.width, r.height, -m, -m, r.width + 2 * m, r.height + 2 * m); R.setViewport(r.left - m, H - r.bottom - m, r.width + 2 * m, r.height + 2 * m); R.setScissor(0, H - bot, W, bot - top); R.clearDepth(); R.render(v.scene, c); c.clearViewOffset();
  }
  if (run) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
window.__scinth = { R, frame, stop() { run = false; }, views };
})();
