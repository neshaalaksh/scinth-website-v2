// The deeper page: four small machines and the big name, drawn on one canvas like the home page.
(async () => {
const nav = $('#nav'), under = (el, y = 38) => { const r = el.getBoundingClientRect(); return r.top < y && r.bottom > y; };
const paintNav = () => { const hot = $$('.heat').some(e => under(e)); nav.classList.toggle('bar', scrollY > 20); nav.classList.toggle('hot', hot); nav.classList.toggle('inv', hot || $$('.dark').some(e => under(e))); };
addEventListener('scroll', paintNav, { passive: true }); addEventListener('resize', paintNav); paintNav();

const kit = await scinthKit();
if (!kit) { document.documentElement.classList.add('nogl'); return; }
const { T, V, R, M, add, box, cyl, ball, tor, lathe, grp, knurl, screw, vents, leds, plate, paint, face, font, stage, bulb, GADGETS, word } = kit;
const S = { word }, body = lathe([[.36, 0], [.38, .06], [.33, .3], [.25, .7], [.24, .95], [.17, 1.1], [0, 1.13]]);
const person = (p, m, s = 1) => { const g = grp(p); g.scale.setScalar(s); add(g, body, m); add(g, ball(.27), m, 0, 1.33); return g; };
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

// three ways to order, and the van that goes round all of them
S.loop = () => {
  const scene = stage(6, { dark: true }), root = grp(scene); plate(root, 8.2, 6.2, .34, .7); vents(root, -3.4, .33, 3.115, 11, .11); leds(root, 3, .34, 3.115); for (const x of [-3.7, 3.7]) screw(root, x, .46, -2.7, .11);
  const top = .46, A = 2.95, B = 2.0, ring = (a, b) => new T.CatmullRomCurve3(Array.from({ length: 48 }, (_, i) => V(Math.cos(i / 48 * Math.PI * 2) * a, 0, Math.sin(i / 48 * Math.PI * 2) * b)), true);
  const road = add(root, new T.TubeGeometry(ring(A, B), 160, .42, 14, true), M.dark, 0, top, 0); road.scale.y = .16; for (const d of [-.43, .43]) add(root, new T.TubeGeometry(ring(A + d, B + d), 160, .035, 8, true), M.chrome, 0, top + .05, 0);
  const shop = grp(root, 0, top, -.15); shop.scale.setScalar(1.12); add(shop, box(1.9, 1.35, 1.2, .08), M.shell2, 0, .68); add(shop, box(2.05, .16, 1.35, .06), M.plum, 0, 1.42); add(shop, box(.62, 1, .08, .03), M.plum, -.45, .5, .6); add(shop, box(.7, .5, .06, .03), M.peach, .42, .62, .6);
  for (let i = 0; i < 6; i++) add(shop, box(.32, .07, .55, .03), i % 2 ? M.shell : M.hot, -.8 + i * .32, 1.12, .84, .42); const bowl = grp(shop, 0, 1.5, 0); add(bowl, lathe([[.1, 0], [.3, .06], [.46, .24], [.5, .4]]), M.hot).material.side = T.DoubleSide; add(bowl, ball(.45), M.peach, 0, .3).scale.y = .42;
  const signs = [['Instant', 2.42], ['Scheduled', 1.42], ['Subscribe', .5]].map(([s, a]) => { const g = grp(root, Math.cos(a) * (A - .02) * 1.0, top, Math.sin(a) * B + .72), h = grp(g); add(g, cyl(.055, .9), M.chrome, 0, .4); add(g, knurl(.2, .12, 20), M.dark, 0, .05); add(h, box(1.62, .52, .12, .07), M.shell, 0, 1.0); face(h, 1.5, .42, paint(600, 168, (x, w, k) => { x.fillStyle = '#2B1732'; x.font = font(700, 96); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, k / 2 + 6); }), 0, 1.0, .066); return { h, a, hit: 0 }; });
  const van = grp(root), car = grp(van); GADGETS[5](car); add(car, box(.5, .42, .44, .06), M.shell2, -.08, 1); add(car, box(.54, .08, .48, .03), M.hot, -.08, 1.23); car.scale.setScalar(1.08); let a = 3.2;
  return { scene, look: V(0, 1.0, .2), size: [9.7, 7], dir: V(-.3, .62, 1), sway: .13, update(t, dt) {
    a -= calm ? 0 : dt * .75; const x = Math.cos(a) * A, z = Math.sin(a) * B, m = ((a % 6.2832) + 6.2832) % 6.2832; van.position.set(x, top + .07, z); van.rotation.y = Math.atan2(Math.cos(a) * B, Math.sin(a) * A);
    signs.forEach(q => { if (Math.abs(m - q.a) < .12) q.hit = 1; q.hit = Math.max(0, q.hit - dt * .9); q.h.position.y = Math.sin(q.hit * Math.PI) * .16; }); } };
};

// details in at the keys, a finished quote out of the top
S.quote = () => {
  const scene = stage(5, { dark: true, shadow: .2 }), root = grp(scene); plate(root, 5.4, 4.4, .32, .6, 0, M.plum); for (const x of [-2.35, 2.35]) screw(root, x, .44, 1.85, .11);
  const g = grp(root, 0, .44, -.25); add(g, box(3.5, 1.75, 2.2, .22), M.shell, 0, .88); add(g, box(3.53, .07, 2.23, .03), M.steel, 0, .42); add(g, box(2.5, .1, .34, .04), M.dark, 0, 1.76, -.5); add(g, box(2.6, .06, .44, .03), M.chrome, 0, 1.745, -.5); vents(g, -1.45, .24, 1.115, 9, .15); leds(g, 1.1, .24, 1.115);
  add(g, box(1.5, .62, .1, .05), M.steel, -.75, 1.12, 1.09); add(g, box(1.36, .48, .1, .04), M.dark, -.75, 1.12, 1.11); face(g, 1.3, .42, paint(520, 168, (x, w, h) => { x.fillStyle = '#FFB48F'; x.font = font(700, 100); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('1 minute', w / 2, h / 2 + 6); }), -.75, 1.12, 1.165);
  const keys = []; for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) keys.push(add(g, box(.34, .28, .16, .06), r && c == 2 ? M.hot : M.dark, .42 + c * .43, 1.29 - r * .36, 1.12));
  const sheet = paint(760, 980, (x, w, h) => { x.fillStyle = '#FFFaf6'; x.fillRect(0, 0, w, h); x.fillStyle = '#D9532A'; x.fillRect(0, 0, w, 26); x.fillStyle = '#1E0F24'; x.font = font(700, 104); x.fillText('Quote', 64, 180); x.fillStyle = '#CDBFCA'; for (let i = 0; i < 5; i++) { x.fillRect(64, 270 + i * 96, 360 - i % 3 * 60, 26); x.fillRect(w - 190, 270 + i * 96, 126, 26); } x.fillStyle = '#1E0F24'; x.fillRect(64, 770, w - 128, 6); x.fillStyle = '#D9532A'; x.fillRect(w - 270, 812, 206, 44); });
  const paper = grp(g, 0, 0, -.5); add(paper, box(2.2, 2.75, .03, .01), M.shell); face(paper, 2.16, 2.72, sheet, 0, 0, .02).material.roughness = .9; let u = .4;
  return { scene, look: V(0, 2.1, 0), size: [6.8, 6.3], dir: V(.42, .34, 1), sway: .16, update(t, dt) {
    u = calm ? .6 : (u + dt * .2) % 1; const out = ease(span(u, .16, .5)), off = ease(span(u, .86, .97)); paper.position.y = .4 + out * 2.55 + off * 1.2; paper.rotation.x = -.1 * out; paper.scale.setScalar(Math.max(.001, 1 - off)); paper.visible = u > .1;
    g.position.x = u > .16 && u < .5 && !calm ? Math.sin(t * 50) * .006 : 0; keys.forEach((k, i) => { const d = span(u, i * .022, i * .022 + .05); k.position.z = 1.12 - Math.sin(d * Math.PI) * .07; }); } };
};

// no line: one turn, one ring, next person
S.visit = () => {
  const scene = stage(6, { shadow: .12 }), root = grp(scene); plate(root, 6.6, 6, .34, .8); vents(root, -2.6, .33, 3.015, 11, .11); leds(root, 2.2, .34, 3.015); for (const x of [-2.9, 2.9]) for (const z of [-2.55, 2.55]) screw(root, x, .46, z, .11);
  const disc = grp(root, 0, .46, 0); add(disc, knurl(2.5, .22, 120, .02), M.dark, 0, .11); add(disc, cyl(2.4, .06, 2.4, 96), M.shell2, 0, .24); add(disc, tor(2.42, .04), M.chrome, 0, .26, 0, Math.PI / 2);
  const folk = [M.hot, M.plum, M.shell, M.peach, M.dark].map((m, i) => { const a = i / 5 * Math.PI * 2, g = person(disc, m, .92); g.position.set(Math.sin(a) * 1.82, .27, Math.cos(a) * 1.82); return g; });
  add(root, cyl(.75, .5, .7), M.plum, 0, .85); add(root, tor(.76, .04), M.chrome, 0, 1.1, 0, Math.PI / 2); const bell = grp(root, 0, 1.1, 0); GADGETS[1](bell); bell.scale.setScalar(1.75); let a = 0, ring = 0;
  return { scene, look: V(0, .75, 0), size: [8.6, 6.5], dir: V(-.36, .5, 1), sway: .16, update(t, dt) {
    const turn = Math.PI * 2 / 5, was = Math.floor(a); a += calm ? 0 : dt * .42; if (Math.floor(a) != was) ring = 1; const f = a % 1, step = Math.floor(a) + ease(span(f, .5, 1)); disc.rotation.y = -step * turn; ring = Math.max(0, ring - dt * 1.1); bell.rotation.z = Math.sin(t * 38) * ring * ring * .1;
    folk.forEach((g, i) => { const here = ((i - Math.floor(a)) % 5 + 5) % 5 == 0; g.position.y = .27 + (here && !calm ? Math.abs(Math.sin(span(f, 0, .4) * Math.PI * 2)) * .16 : 0); }); } };
};

const views = $$('.view').map(el => Object.assign(S[el.dataset.scene](el), { el, cam: new T.PerspectiveCamera(24, 1, .1, 200) })), mouse = { x: 0, y: 0, sx: 0, sy: 0 }, cv = $('#gl');
addEventListener('pointermove', e => { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });
let W = 0, H = 0, last = performance.now(), run = true;
function frame(now) {
  const dt = clamp((now - last) / 1000, 0, .05), t = now / 1000; last = now; if (cv.clientWidth != W || cv.clientHeight != H) { W = cv.clientWidth; H = cv.clientHeight; R.setSize(W, H, false); }
  mouse.sx += (mouse.x - mouse.sx) * .06; mouse.sy += (mouse.y - mouse.sy) * .06; R.setScissor(0, 0, W, H); R.setViewport(0, 0, W, H); R.setClearColor(0, 0); R.clear(); R.autoClear = false;
  for (const v of views) {
    const r = v.el.getBoundingClientRect(), sec = v.el.closest('section').getBoundingClientRect(); if (r.bottom < 0 || r.top > H || !r.width) continue; v.update(t, dt);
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
