// Die vier Minispiele des Weihnachtsspiels und die Kulisse der Übersicht.
// Jedes Spiel liefert { scene, camera, score, over, update(dt, t), onDown(), onKey(k), ende() }.
// c = Kontext aus spiel.js: ptr (NDC), keys, pop(), toast(), sfx(), badge(), hud (HTML-Element).
import * as THREE from 'three';

// ------------------------------------------------------------------ Hilfen
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function std(color, o = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: o.r ?? 0.7, metalness: o.m ?? 0, emissive: o.e ?? 0x000000, emissiveIntensity: o.ei ?? 1, transparent: !!o.t, opacity: o.op ?? 1 });
}
function box(w, h, d, color, x = 0, y = 0, z = 0, o) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), color instanceof THREE.Material ? color : std(color, o));
  m.position.set(x, y, z); return m;
}
function cyl(rt, rb, h, color, x = 0, y = 0, z = 0, seg = 20, o) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), color instanceof THREE.Material ? color : std(color, o));
  m.position.set(x, y, z); return m;
}
function licht(scene, stark = 1) {
  scene.add(new THREE.HemisphereLight(0xcfe3ff, 0x2a3348, 1.1 * stark));
  const d = new THREE.DirectionalLight(0xfff2dd, 1.6 * stark); d.position.set(8, 16, 10); scene.add(d);
}
function nacht(scene, nah = 30, fern = 80) {
  scene.background = new THREE.Color(0x0b1a33);
  scene.fog = new THREE.Fog(0x0b1a33, nah, fern);
}
function schild(text, { w = 3, h = 0.8, bg = '#16213e', fg = '#ffeaa7', fs = 64 } = {}) {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = Math.round(512 * h / w);
  const g = cv.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, cv.width, cv.height);
  g.fillStyle = fg; g.font = `bold ${fs}px Arial`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, cv.width / 2, cv.height / 2, cv.width * 0.94);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthWrite: false }));
  s.scale.set(w, h, 1); return s;
}
let flockenTex = null;
function flocke() {
  if (flockenTex) return flockenTex;
  const cv = document.createElement('canvas'); cv.width = cv.height = 32;
  const g = cv.getContext('2d'); const r = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.5, 'rgba(255,255,255,0.8)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 32, 32);
  flockenTex = new THREE.CanvasTexture(cv); return flockenTex;
}
// Schneefall in einem Quader um (0,0,0)
function schnee(scene, bx = 40, by = 20, bz = 40, n = 900, y0 = 0, xc = 0, zc = 0) {
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { pos[i * 3] = xc + rnd(-bx / 2, bx / 2); pos[i * 3 + 1] = rnd(y0, y0 + by); pos[i * 3 + 2] = zc + rnd(-bz / 2, bz / 2); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: flocke(), size: 0.16, transparent: true, opacity: 0.9, depthWrite: false }));
  scene.add(pts);
  let t = 0;
  return (dt, yBasis = y0) => {
    t += dt;
    const a = geo.attributes.position.array;
    for (let i = 0; i < n; i++) {
      a[i * 3 + 1] -= dt * (0.9 + (i % 7) * 0.12);
      a[i * 3] += Math.sin(t * 0.8 + i) * dt * 0.25;
      if (a[i * 3 + 1] < yBasis) a[i * 3 + 1] += by;
      if (a[i * 3 + 1] > yBasis + by) a[i * 3 + 1] -= by;
    }
    geo.attributes.position.needsUpdate = true;
  };
}
// Tannenbaum mit Lichtern; gibt Gruppe und Blink-Funktion zurück
function tanne(h = 3, mitLicht = true) {
  const g = new THREE.Group();
  g.add(cyl(0.12 * h / 3, 0.15 * h / 3, h * 0.2, 0x5d4037, 0, h * 0.1, 0, 8));
  const gruen = std(0x1e6b3a, { r: 0.9 });
  for (let i = 0; i < 3; i++) {
    const k = new THREE.Mesh(new THREE.ConeGeometry(h * (0.38 - i * 0.09), h * 0.42, 12), gruen);
    k.position.y = h * (0.35 + i * 0.22); g.add(k);
  }
  const stern = new THREE.Mesh(new THREE.OctahedronGeometry(h * 0.07), std(0xffd54a, { e: 0xffb300, ei: 1.2 }));
  stern.position.y = h * 1.02; g.add(stern);
  const lampen = [];
  if (mitLicht) {
    const farben = [0xff5252, 0xffd54a, 0x40c4ff, 0x69f0ae];
    for (let i = 0; i < 18; i++) {
      const y = rnd(0.3, 0.92) * h, r = h * 0.38 * (1 - (y / h - 0.2) / 0.85) + 0.03, a = rnd(0, Math.PI * 2);
      const f = farben[i % 4];
      const l = new THREE.Mesh(new THREE.SphereGeometry(h * 0.025, 8, 6), std(f, { e: f, ei: 1.5 }));
      l.position.set(Math.cos(a) * r, y, Math.sin(a) * r); g.add(l); lampen.push(l);
    }
  }
  let t = 0;
  const blink = (dt) => { t += dt; lampen.forEach((l, i) => { l.material.emissiveIntensity = 0.6 + 1.2 * (0.5 + 0.5 * Math.sin(t * 3 + i * 1.7)); }); };
  return { g, blink };
}
function lichterkette(scene, von, bis, n, y) {
  const farben = [0xff5252, 0xffd54a, 0x40c4ff, 0x69f0ae];
  const l = [];
  for (let i = 0; i < n; i++) {
    const p = new THREE.Vector3().lerpVectors(von, bis, i / (n - 1));
    const f = farben[i % 4];
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), std(f, { e: f, ei: 1.4 }));
    m.position.set(p.x, y ?? p.y, p.z); scene.add(m); l.push(m);
  }
  let t = 0;
  return (dt) => { t += dt; const s = Math.floor(t * 2.5) % 4; l.forEach((m, i) => { m.material.emissiveIntensity = (i % 4 === s) ? 0.3 : 1.6; }); };
}
function geschenk(w, h, d, farbe, band = 0xffd54a) {
  const g = new THREE.Group();
  g.add(box(w, h, d, farbe, 0, 0, 0, { r: 0.5 }));
  const bm = std(band, { r: 0.4, m: 0.3 });
  g.add(box(w * 1.02, h * 1.02, d * 0.16, bm));
  g.add(box(w * 0.16, h * 1.02, d * 1.02, bm));
  const s1 = new THREE.Mesh(new THREE.TorusGeometry(Math.min(w, d) * 0.14, Math.min(w, d) * 0.04, 6, 12), bm);
  s1.position.y = h / 2 + 0.02; s1.rotation.y = 0.8; g.add(s1);
  return g;
}
function muetze() {
  const g = new THREE.Group();
  const k = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.38, 10), std(0xd32f2f));
  k.position.y = 0.2; k.rotation.z = -0.25; g.add(k);
  const r = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.05, 6, 12), std(0xffffff)); r.rotation.x = Math.PI / 2; g.add(r);
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), std(0xffffff)); b.position.set(0.09, 0.38, 0); g.add(b);
  return g;
}
function entsorgen(scene, obj) {
  scene.remove(obj);
  obj.traverse((m) => { if (m.geometry) m.geometry.dispose(); });
}

// ------------------------------------------------------------------ Übersicht (Kulisse)
export function kulisse() {
  const scene = new THREE.Scene(); nacht(scene, 30, 90); licht(scene, 0.9);
  const cam = new THREE.PerspectiveCamera(50, 1, 0.1, 300);
  const boden = new THREE.Mesh(new THREE.CircleGeometry(60, 48), std(0xeef3f8, { r: 1 }));
  boden.rotation.x = -Math.PI / 2; scene.add(boden);
  // Faulturm (Ei) und Betriebsgebäude
  const ei = new THREE.Mesh(new THREE.SphereGeometry(4, 32, 20), std(0xb0bec5, { r: 0.5, m: 0.2 }));
  ei.scale.set(1, 2.2, 1); ei.position.set(-9, 8.5, -8); scene.add(ei);
  const kappe = new THREE.Mesh(new THREE.SphereGeometry(1.6, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), std(0xffffff, { r: 1 }));
  kappe.scale.set(1, 0.5, 1); kappe.position.set(-9, 17.2, -8); scene.add(kappe);
  scene.add(box(10, 4, 6, 0xd7ccc8, 8, 2, -9));
  scene.add(box(10.6, 0.5, 6.6, 0xffffff, 8, 4.2, -9));
  for (let i = 0; i < 4; i++) scene.add(box(1.2, 1, 0.1, 0xffd54a, 4.5 + i * 2.3, 2.3, -5.95, { e: 0xffb74d, ei: 0.8 }));
  // Becken
  const nk = cyl(6, 6, 1, 0x9e9e9e, 6, 0.5, 8, 40); scene.add(nk);
  const nkw = cyl(5.6, 5.6, 0.05, 0x2f4f4f, 6, 1.0, 8, 40, { r: 0.2 }); scene.add(nkw);
  const t = tanne(6); t.g.position.set(-1, 0, 2); scene.add(t.g);
  const gs = [[0xd32f2f, 0.9], [0x2e7d32, 0.7], [0x1565c0, 0.6], [0xf9a825, 0.8]];
  gs.forEach(([f, s], i) => { const p = geschenk(s, s * 0.8, s, f); p.position.set(-1 + Math.cos(i * 1.7) * 1.4, s * 0.4, 2 + Math.sin(i * 1.7) * 1.4); p.rotation.y = i; scene.add(p); });
  const kette = lichterkette(scene, new THREE.Vector3(3, 4.5, -5.9), new THREE.Vector3(13, 4.5, -5.9), 14);
  const sn = schnee(scene, 40, 25, 40, 1000);
  let w = 0;
  return {
    scene, camera: cam,
    update(dt) {
      w += dt * 0.08;
      cam.position.set(Math.sin(w) * 26, 9 + Math.sin(w * 0.7) * 1.5, Math.cos(w) * 26);
      cam.lookAt(0, 4, 0);
      t.blink(dt); kette(dt); sn(dt);
    },
  };
}

// ------------------------------------------------------------------ 1  Geschenke am Rechen
export function rechenSpiel(c) {
  const scene = new THREE.Scene(); nacht(scene, 28, 62); licht(scene);
  const cam = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
  cam.position.set(0, 9.5, 12.5); cam.lookAt(0, 0, -5);
  const L = 70, ZM = -26;
  scene.add(box(9, 0.4, L, 0x8a8f94, 0, -0.9, ZM));
  for (const s of [-1, 1]) {
    scene.add(box(0.6, 2.2, L, 0x9aa0a6, s * 3.8, 0.1, ZM));
    scene.add(box(4, 0.3, L, 0xf4f8fb, s * 6.1, 1.05, ZM, { r: 1 }));
    scene.add(box(0.62, 0.12, L, 0xffffff, s * 3.8, 1.25, ZM, { r: 1 }));
  }
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 64;
  const g = cv.getContext('2d'); g.fillStyle = '#56604a'; g.fillRect(0, 0, 64, 64);
  for (let i = 0; i < 40; i++) { g.fillStyle = i % 2 ? '#6b7a5c' : '#4a523f'; g.fillRect(rnd(0, 64), rnd(0, 64), rnd(8, 26), 2); }
  const wt = new THREE.CanvasTexture(cv); wt.wrapS = wt.wrapT = THREE.RepeatWrapping; wt.repeat.set(2, 18); wt.colorSpace = THREE.SRGBColorSpace;
  const wasser = new THREE.Mesh(new THREE.PlaneGeometry(7, L), new THREE.MeshStandardMaterial({ map: wt, roughness: 0.3, metalness: 0.15 }));
  wasser.rotation.x = -Math.PI / 2; wasser.position.set(0, 0, ZM); scene.add(wasser);
  for (let x = -3.4; x <= 3.41; x += 0.25) { const st = box(0.06, 1.6, 0.06, 0x50575e, x, 0.2, 2.8, { m: 0.5, r: 0.4 }); st.rotation.x = 0.5; scene.add(st); }
  scene.add(box(9.2, 0.35, 0.5, 0xe1b12c, 0, 3.3, 1, { r: 0.5 }));
  for (const s of [-1, 1]) scene.add(box(0.4, 3.6, 0.4, 0xe1b12c, s * 4.4, 1.5, 1));
  const tafel = schild('Feinrechen · in Wartung 🎄', { w: 4, h: 0.6, fs: 48 }); tafel.position.set(0, 4.3, 0.6); scene.add(tafel);
  // Greifer
  const gr = new THREE.Group();
  gr.add(box(1.3, 0.6, 0.8, 0xd35400, 0, 2.75, 0, { r: 0.5 }));
  const m = muetze(); m.scale.setScalar(1.6); m.position.set(0.1, 3.05, 0); gr.add(m);
  gr.add(cyl(0.03, 0.03, 1.3, 0x222222, 0, 1.9, 0, 6));
  gr.add(box(1.5, 0.14, 0.8, 0x7f8c8d, 0, 1.25, 0, { m: 0.6, r: 0.4 }));
  const zinken = [];
  for (const s of [-1, 1]) { const z = box(0.14, 0.9, 0.7, 0x7f8c8d, s * 0.7, 0.85, 0, { m: 0.6, r: 0.4 }); z.rotation.z = s * 0.25; gr.add(z); zinken.push(z); }
  const marke = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.1), new THREE.MeshBasicMaterial({ color: 0xffd54a, transparent: true, opacity: 0.35, depthWrite: false }));
  marke.rotation.x = -Math.PI / 2; marke.position.set(0, 0.02, 0); gr.add(marke);
  gr.position.set(0, 0, 1); scene.add(gr);
  const t1 = tanne(3.2); t1.g.position.set(-6.2, 1.2, -4); scene.add(t1.g);
  const t2 = tanne(2.6); t2.g.position.set(6.4, 1.2, -12); scene.add(t2.g);
  const k1 = lichterkette(scene, new THREE.Vector3(-3.8, 1.35, -45), new THREE.Vector3(-3.8, 1.35, 3), 30);
  const k2 = lichterkette(scene, new THREE.Vector3(3.8, 1.35, -45), new THREE.Vector3(3.8, 1.35, 3), 30);
  const sn = schnee(scene, 24, 14, 40, 800, 0, 0, -12);

  const TYPEN = {
    geschenk: { p: 10, text: '+10' },
    gold: { p: 25, text: '+25 ✨' },
    tuch: { p: 5, text: '+5' },
    kohle: { p: -15, text: '−15 Kohle!' },
    stiefel: { p: 50, text: '+50 Jupps Stiefel!' },
  };
  function itemMesh(typ) {
    if (typ === 'geschenk') return geschenk(0.7, 0.55, 0.7, pick([0xd32f2f, 0x2e7d32, 0x1565c0, 0x8e24aa]), pick([0xffd54a, 0xffffff]));
    if (typ === 'gold') { const p = geschenk(0.75, 0.6, 0.75, 0xffc107, 0xd32f2f); p.children[0].material = std(0xffc107, { m: 0.8, r: 0.25, e: 0x7a5200, ei: 0.6 }); return p; }
    if (typ === 'tuch') { const t = box(0.85, 0.05, 0.6, 0xf5f5f5, 0, 0, 0, { r: 1 }); t.rotation.z = 0.15; const gg = new THREE.Group(); gg.add(t); return gg; }
    if (typ === 'kohle') { const gg = new THREE.Group(); gg.add(new THREE.Mesh(new THREE.DodecahedronGeometry(0.33), std(0x1b1b1b, { r: 0.6, m: 0.3 }))); return gg; }
    const gg = new THREE.Group(); const gm = std(0x2e7d32, { r: 0.5 });
    gg.add(box(0.32, 0.8, 0.36, gm, 0, 0.25, 0)); gg.add(box(0.36, 0.24, 0.75, gm, 0, -0.27, 0.18)); gg.rotation.z = Math.PI / 2.3;
    return gg;
  }
  const items = [];
  let spawnT = 0.1, stiefelDa = false, combo = 0, maxCombo = 0, gefangen = 0, verpasst = 0, zielX = 0, tastatur = false, lastPx = c.ptr.x;
  const S = { scene, camera: cam, score: 0, over: false };
  const mult = () => (combo >= 10 ? 3 : combo >= 5 ? 2 : 1);
  S.status = () => (mult() > 1 ? `Kombo ×${mult()}` : '');

  S.update = (dt, t) => {
    t1.blink(dt); t2.blink(dt); k1(dt); k2(dt); sn(dt);
    wt.offset.y += dt * (0.25 + t * 0.003);
    if (!dt) return;
    // Steuerung
    const kl = c.keys.has('ArrowLeft') || c.keys.has('a'), kr = c.keys.has('ArrowRight') || c.keys.has('d');
    if (kl || kr) { tastatur = true; zielX += (kr - kl) * 10 * dt; }
    if (Math.abs(c.ptr.x - lastPx) > 0.002) { tastatur = false; lastPx = c.ptr.x; }
    if (!tastatur) zielX = c.ptr.x * 4.2;
    zielX = clamp(zielX, -2.9, 2.9);
    const dx = zielX - gr.position.x;
    gr.position.x += clamp(dx, -16 * dt, 16 * dt);
    // Neue Teile
    spawnT -= dt;
    if (spawnT <= 0) {
      spawnT = Math.max(0.42, 1.05 - t * 0.0085) * rnd(0.7, 1.3);
      let typ;
      const r = Math.random();
      if (!stiefelDa && t > 15 && Math.random() < 0.04) { typ = 'stiefel'; stiefelDa = true; }
      else typ = r < 0.48 ? 'geschenk' : r < 0.56 ? 'gold' : r < 0.78 ? 'tuch' : 'kohle';
      const mesh = itemMesh(typ); scene.add(mesh);
      items.push({ typ, mesh, x: rnd(-2.8, 2.8), z: -40, phase: rnd(0, 6), v: (7 + t * 0.1) * (typ === 'gold' ? 1.25 : 1), done: false, hoch: 0 });
    }
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      if (it.hoch > 0) {
        it.hoch += dt;
        it.mesh.position.x = gr.position.x; it.mesh.position.y += dt * 6; it.mesh.scale.setScalar(Math.max(0.01, 1 - it.hoch * 3));
        if (it.hoch > 0.33) { entsorgen(scene, it.mesh); items.splice(i, 1); }
        continue;
      }
      it.z += it.v * dt;
      it.mesh.position.set(it.x + Math.sin(it.phase + it.z * 0.3) * 0.08, 0.12 + Math.sin(it.phase + it.z) * 0.05, it.z);
      it.mesh.rotation.y += dt * 0.8;
      if (!it.done && it.z >= 0.9) {
        it.done = true;
        const T = TYPEN[it.typ];
        if (Math.abs(it.x - gr.position.x) < 0.85) {
          it.hoch = 0.001;
          if (it.typ === 'kohle') { S.score += T.p; combo = 0; c.pop(T.text, it.mesh.position, '#ff7675'); c.sfx('bad'); }
          else {
            combo++; gefangen++; maxCombo = Math.max(maxCombo, combo);
            const p = T.p * mult(); S.score += p;
            c.pop(it.typ === 'stiefel' ? T.text : `+${p}`, it.mesh.position, it.typ === 'gold' || it.typ === 'stiefel' ? '#ffd54a' : '#55efc4');
            c.sfx(it.typ === 'gold' || it.typ === 'stiefel' ? 'gold' : 'good');
            if (it.typ === 'stiefel') { c.badge('stiefel'); c.toast('👢 Jupps linker Gummistiefel! Der rechte ist noch im Pumpwerk.'); }
          }
          zinken.forEach((z, k) => { z.rotation.z = (k ? 1 : -1) * 0.05; });
          setTimeout(() => zinken.forEach((z, k) => { z.rotation.z = (k ? 1 : -1) * 0.25; }), 150);
        } else if (it.typ === 'tuch') {
          S.score -= 10; combo = 0; verpasst++;
          c.pop('−10 Feuchttuch in der Pumpe!', it.mesh.position, '#ff7675'); c.sfx('bad');
        } else if (it.typ !== 'kohle') {
          combo = 0; verpasst++;
          c.pop('weg …', it.mesh.position, '#b2bec3');
        }
      }
      if (it.z > 9) { entsorgen(scene, it.mesh); items.splice(i, 1); }
    }
  };
  S.ende = () => [`${gefangen} Teile gefischt, ${verpasst} verpasst`, `Längste Kombo: ${maxCombo}`];
  return S;
}

// ------------------------------------------------------------------ 2  Glühweinwelle im Pumpwerk
export function pegelSpiel(c) {
  const scene = new THREE.Scene(); nacht(scene, 20, 60); licht(scene);
  const cam = new THREE.PerspectiveCamera(50, 1, 0.1, 200);
  cam.position.set(4.2, 2.6, 12.5); cam.lookAt(4.2, 1.6, 0);
  const beton = std(0xa4a9ad, { r: 0.9 });
  scene.add(box(7, 0.4, 3.8, beton, 0, -0.2, 0));
  scene.add(box(7, 4.2, 0.4, beton, 0, 1.9, -1.7));
  for (const s of [-1, 1]) scene.add(box(0.4, 4.2, 3.8, beton, s * 3.3, 1.9, 0));
  const glas = box(6.2, 4, 0.05, std(0xaee4ff, { t: true, op: 0.12, r: 0.1 }), 0, 1.9, 1.55); scene.add(glas);
  // Erdreich und Schnee oben
  scene.add(box(30, 0.5, 6, 0xf4f8fb, 0, 4.25, -1, { r: 1 }));
  scene.add(box(30, 4.2, 0.5, 0x5b4636, 0, 1.9, -2.2, { r: 1 }));
  // Pegelskala
  const sk = document.createElement('canvas'); sk.width = 128; sk.height = 512;
  const g = sk.getContext('2d'); g.fillStyle = '#f5f6fa'; g.fillRect(0, 0, 128, 512);
  const yv = (h) => 512 - h / 4 * 512;
  g.fillStyle = '#55efc4aa'; g.fillRect(0, yv(2.0), 128, yv(1.2) - yv(2.0));
  g.fillStyle = '#d63031'; g.fillRect(0, yv(2.8) - 3, 128, 6);
  g.fillStyle = '#2d3436'; g.font = 'bold 22px Arial';
  for (let h = 0; h <= 4.001; h += 0.5) { g.fillRect(0, yv(h) - 1.5, h % 1 ? 30 : 50, 3); if (h % 1 === 0) g.fillText(`${h} m`, 58, yv(h) + 8); }
  const skt = new THREE.CanvasTexture(sk); skt.colorSpace = THREE.SRGBColorSpace;
  const skala = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 4), new THREE.MeshBasicMaterial({ map: skt }));
  skala.position.set(1.2, 2.0, -1.48); scene.add(skala);
  // Wasser
  const wg = new THREE.BoxGeometry(6.18, 1, 3.0); wg.translate(0, 0.5, 0);
  const wMat = std(0x5d7a4a, { t: true, op: 0.82, r: 0.25 });
  const wasser = new THREE.Mesh(wg, wMat); wasser.position.set(0, 0, 0); scene.add(wasser);
  // Zulauf
  const rohr = std(0x7f8c8d, { m: 0.6, r: 0.4 });
  const zul = cyl(0.3, 0.3, 2.4, rohr, -3.4, 3.2, 0, 16); zul.rotation.z = Math.PI / 2; scene.add(zul);
  const strahl = cyl(0.25, 0.25, 1, std(0x6d8a5a, { t: true, op: 0.75 }), -2.25, 0, 0, 12); scene.add(strahl);
  const zs = schild('Zulauf', { w: 1.4, h: 0.4, fs: 70 }); zs.position.set(-2.6, 3.85, 0.8); scene.add(zs);
  // Notüberlauf
  const ueb = cyl(0.22, 0.22, 1.4, rohr, 3.6, 2.8, 0.4, 16); ueb.rotation.z = Math.PI / 2; scene.add(ueb);
  const uebStr = cyl(0.18, 0.1, 2.8, std(0x6d8a5a, { t: true, op: 0.8 }), 4.3, 1.4, 0.4, 10); uebStr.visible = false; scene.add(uebStr);
  const us = schild('Notüberlauf → Schwierbach', { w: 2.6, h: 0.35, bg: '#c0392b', fg: '#fff', fs: 44 }); us.position.set(4.6, 3.35, 0.4); scene.add(us);
  // Pumpen im Trockenraum rechts
  const pumpen = [];
  for (let i = 0; i < 2; i++) {
    const x = 5.2 + i * 1.7;
    const gp = new THREE.Group(); gp.position.set(x, 0, 0.3);
    gp.add(cyl(0.45, 0.45, 0.7, 0x1e5fa8, 0, 0.45, 0, 20, { m: 0.3, r: 0.5 }));
    gp.add(cyl(0.38, 0.38, 0.9, 0x2d3436, 0, 1.25, 0, 20, { m: 0.4, r: 0.5 }));
    const rad = new THREE.Group(); rad.position.y = 1.78;
    for (let k = 0; k < 4; k++) { const b = box(0.7, 0.03, 0.12, 0xdfe6e9); b.rotation.y = k * Math.PI / 4; rad.add(b); }
    gp.add(rad);
    const lampe = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), std(0x636e72, { e: 0x000000 }));
    lampe.position.set(0, 2.0, 0); gp.add(lampe);
    const ls = schild(i ? 'P-002' : 'P-001', { w: 1, h: 0.32, fs: 80 }); ls.position.set(0, 2.45, 0); gp.add(ls);
    const saug = cyl(0.12, 0.12, 2.6 - i * 0 + i * 1.7, rohr, -(1.3 + i * 0.85), 0.35, 0, 10); saug.rotation.z = Math.PI / 2; gp.add(saug);
    scene.add(gp); pumpen.push({ rad, lampe });
  }
  scene.add(box(5, 0.3, 3, 0xbdc3c7, 6, -0.15, 0.3));
  const t1 = tanne(2.2); t1.g.position.set(-5.2, 4.5, -1.5); scene.add(t1.g);
  const kette = lichterkette(scene, new THREE.Vector3(-3.4, 4.05, 1.6), new THREE.Vector3(3.4, 4.05, 1.6), 16);
  const sn = schnee(scene, 24, 10, 10, 500, 0);

  // Steuerung im HUD
  c.hud.innerHTML = `
    <div class="pg">
      <div class="pgBar"><div class="pgBand"></div><div class="pgRot"></div><div class="pgLvl" id="pgLvl"></div></div>
      <div class="pgCtl">
        <div class="pgRow"><b>P-001</b> Frequenzumrichter <span id="pgF">50 %</span></div>
        <div class="pgRow"><button class="btn" id="pgMinus">−</button><input type="range" id="pgSl" min="0" max="100" value="50"><button class="btn" id="pgPlus">+</button></div>
        <div class="pgRow"><b>P-002</b> <button class="btn" id="pgP2">AUS</button> <span class="klein">Leertaste</span></div>
        <div class="pgRow">Pegel <b id="pgH" style="font-size:20px">–</b></div>
        <div class="pgRow klein">Zulauf <b id="pgQin">–</b> L/s · Pumpen <b id="pgQout">–</b> L/s</div>
      </div>
    </div>`;
  const el = (id) => c.hud.querySelector('#' + id);
  let f1 = 0.5, p2soll = false, p2 = 0, h = 1.6, halten = 0;
  const sl = el('pgSl');
  sl.oninput = () => { f1 = sl.value / 100; };
  const p2btn = el('pgP2');
  const p2tog = () => { p2soll = !p2soll; c.sfx('click'); };
  p2btn.onclick = p2tog;
  for (const [id, d] of [['pgMinus', -1], ['pgPlus', 1]]) {
    const b = el(id);
    b.onpointerdown = (e) => { e.preventDefault(); halten = d; };
    b.onpointerup = b.onpointerleave = () => { halten = 0; };
  }

  const Q1MAX = 55, Q2 = 40, A = 250;
  const EREIGNISSE = [
    { text: '📢 Der Weihnachtsmarkt schließt – Glühweinwelle im Anmarsch!', amp: 52, dauer: 6, gw: true },
    { text: '🦆 Nach dem Gänsebraten spült die ganze Stadt ab!', amp: 34, dauer: 10 },
    { text: '🌙 Stille Nacht – alle schlafen, kaum Zulauf.', amp: -26, dauer: 9 },
    { text: '❄️ Tauwetter – Schneeschmelze läuft zu.', amp: 22, dauer: 15 },
    { text: '🎁 Ein Wichtel spült Geschenkpapier – kurzer Schwall!', amp: 46, dauer: 3 },
    { text: '🎅 Der Weihnachtsmann duscht nach der Tour. Lange.', amp: 28, dauer: 8 },
  ];
  const aktiv = [];
  let naechstes = 5, letztes = null, imBand = 0, ueberlauf = 0, trocken = 0, zeit = 0;
  const huelle = (e, t) => {
    const a = t - e.t0 - 2; if (a < 0) return 0;
    if (a < 1.5) return a / 1.5;
    if (a < 1.5 + e.dauer) return 1;
    return Math.max(0, 1 - (a - 1.5 - e.dauer) / 2);
  };
  const S = { scene, camera: cam, score: 0, over: false };
  S.status = () => (h >= 2.8 ? '⚠ Notüberlauf!' : h <= 0.3 ? '⚠ Trockenlauf!' : h >= 1.2 && h <= 2.0 ? '✓ im Sollbereich' : '');
  S.onKey = (k) => { if (k === ' ') p2tog(); };
  S.update = (dt, t) => {
    t1.blink(dt); kette(dt); sn(dt);
    if (c.keys.has('ArrowUp') || c.keys.has('w')) f1 += 0.5 * dt;
    if (c.keys.has('ArrowDown') || c.keys.has('s')) f1 -= 0.5 * dt;
    f1 = clamp(f1 + halten * 0.5 * dt, 0, 1);
    if (dt) {
      zeit += dt;
      if (t >= naechstes) {
        let e; do { e = pick(EREIGNISSE); } while (e === letztes);
        letztes = e; aktiv.push({ ...e, t0: t }); c.toast(e.text); c.sfx('alarm');
        naechstes = t + e.dauer * 0.6 + rnd(6, 10);
      }
    }
    let qin = 32 + 8 * Math.sin(t / 6), gw = 0;
    for (const e of aktiv) { const k = huelle(e, t); qin += e.amp * k; if (e.gw) gw = Math.max(gw, k); }
    qin = Math.max(4, qin);
    p2 = clamp(p2 + (p2soll ? 1 : -1) * dt / 1.5, 0, 1);
    const laeuft1 = f1 > 0.02 && h > 0.05, laeuft2 = p2 > 0 && h > 0.05;
    const qout = (laeuft1 ? Q1MAX * f1 : 0) + (laeuft2 ? Q2 * p2 : 0);
    h = clamp(h + (qin - qout) / A * dt, 0, 3.4);
    if (dt) {
      if (h >= 1.2 && h <= 2.0) { imBand += dt; S.score += dt * (10 + 5 * (1 - Math.abs(h - 1.6) / 0.4)); }
      if (h >= 2.8) { ueberlauf += dt; S.score -= dt * 25; if (Math.random() < dt * 2) c.sfx('bad'); }
      if (h <= 0.3 && (laeuft1 || laeuft2)) { trocken += dt; S.score -= dt * 15; }
      if (p2soll) S.score -= dt;
    }
    // Darstellung
    wasser.scale.y = Math.max(0.01, h);
    wMat.color.setHex(0x5d7a4a).lerp(new THREE.Color(0x8e2a3a), gw * 0.8);
    strahl.material.color.copy(wMat.color);
    const r = 0.06 + qin * 0.0035;
    strahl.scale.set(r / 0.25, Math.max(0.05, 3.2 - h), r / 0.25);
    strahl.position.y = h + (3.2 - h) / 2;
    uebStr.visible = h >= 2.8;
    pumpen[0].rad.rotation.y += dt * 25 * (laeuft1 ? f1 : 0);
    pumpen[1].rad.rotation.y += dt * 25 * (laeuft2 ? p2 : 0);
    pumpen[0].lampe.material.emissive.setHex(laeuft1 ? 0x00e676 : 0x000000);
    pumpen[1].lampe.material.emissive.setHex(laeuft2 ? 0x00e676 : p2soll ? 0xffab00 : 0x000000);
    el('pgLvl').style.bottom = (h / 3.4 * 100) + '%';
    el('pgH').textContent = h.toFixed(2).replace('.', ',') + ' m';
    el('pgF').textContent = Math.round(f1 * 100) + ' %';
    if (document.activeElement !== sl) sl.value = Math.round(f1 * 100);
    el('pgQin').textContent = Math.round(qin);
    el('pgQout').textContent = Math.round(qout);
    p2btn.textContent = p2soll ? (p2 < 1 ? 'läuft an …' : 'EIN') : 'AUS';
    p2btn.classList.toggle('on', p2soll);
  };
  S.ende = () => {
    const anteil = zeit ? imBand / zeit : 0;
    if (ueberlauf === 0 && trocken === 0 && anteil >= 0.85) c.badge('trocken');
    return [`${Math.round(anteil * 100)} % der Zeit im Sollbereich`, `Überlauf ${Math.round(ueberlauf)} s · Trockenlauf ${Math.round(trocken)} s`];
  };
  return S;
}

// ------------------------------------------------------------------ 3  Möwenalarm an der Nachklärung
export function moewenSpiel(c) {
  const scene = new THREE.Scene(); nacht(scene, 35, 90); licht(scene);
  const cam = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
  cam.position.set(0, 8, 19); cam.lookAt(0, 3.2, 0);
  const boden = new THREE.Mesh(new THREE.CircleGeometry(80, 48), std(0xeef3f8, { r: 1 })); boden.rotation.x = -Math.PI / 2; boden.position.y = 0.6; scene.add(boden);
  const wand = new THREE.Mesh(new THREE.CylinderGeometry(14.6, 14.6, 1.4, 64, 1, true), std(0xa4a9ad)); wand.position.y = 0.3; scene.add(wand);
  const rand = new THREE.Mesh(new THREE.RingGeometry(14, 14.6, 64), std(0xbfc4c8)); rand.rotation.x = -Math.PI / 2; rand.position.y = 1.0; scene.add(rand);
  const wasser = new THREE.Mesh(new THREE.CircleGeometry(14, 64), std(0x2f5a55, { r: 0.15, m: 0.2 })); wasser.rotation.x = -Math.PI / 2; wasser.position.y = 0.8; scene.add(wasser);
  const mitte = cyl(1.8, 2.0, 1.6, 0xb0b5b9, 0, 1.0, 0, 24); scene.add(mitte);
  const tisch = cyl(2.2, 2.2, 0.15, 0x8d6e63, 0, 1.85, 0, 24); scene.add(tisch);
  const bruecke = new THREE.Group(); scene.add(bruecke);
  bruecke.add(box(13, 0.5, 1.4, 0x95a5a6, 7.6, 1.6, 0, { m: 0.4, r: 0.5 }));
  bruecke.add(box(13, 0.6, 0.06, 0xf1c40f, 7.6, 2.15, 0.68)); bruecke.add(box(13, 0.6, 0.06, 0xf1c40f, 7.6, 2.15, -0.68));
  const tb = tanne(2.2); tb.g.position.set(12.5, 1.85, 0); bruecke.add(tb.g);
  // Lebkuchen auf dem Tisch
  const stern = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.22 : 0.48, a = i / 10 * Math.PI * 2 + Math.PI / 2; i ? stern.lineTo(Math.cos(a) * r, Math.sin(a) * r) : stern.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  const sternGeo = new THREE.ExtrudeGeometry(stern, { depth: 0.14, bevelEnabled: false });
  const lebk = [];
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2;
    const m = new THREE.Mesh(sternGeo, std(0x8b5a2b, { r: 0.8 }));
    m.rotation.x = -Math.PI / 2; m.position.set(Math.cos(a) * 1.35, 1.95, Math.sin(a) * 1.35);
    const guss = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.03, 4, 5), std(0xffffff)); guss.position.z = 0.15; m.add(guss);
    scene.add(m); lebk.push({ m, da: true });
  }
  const tafel = schild('Lebkuchen für die Belegschaft – Finger weg, Möwen!', { w: 6, h: 0.55, fs: 34 }); tafel.position.set(0, 3.6, 0); scene.add(tafel);
  const sn = schnee(scene, 50, 22, 40, 900, 0.6, 0, -4);

  function moeweMesh(gold) {
    const g = new THREE.Group();
    const weiss = gold ? std(0xffd54a, { m: 0.7, r: 0.3, e: 0x7a5200, ei: 0.5 }) : std(0xf5f6fa);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.35, 14, 10), weiss); b.scale.set(0.8, 0.75, 1.6); g.add(b);
    const k = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 8), weiss); k.position.set(0, 0.22, 0.55); g.add(k);
    const s = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.3, 8), std(0xffb300)); s.rotation.x = Math.PI / 2; s.position.set(0, 0.18, 0.86); g.add(s);
    const mz = muetze(); mz.scale.setScalar(0.8); mz.position.set(0, 0.4, 0.5); g.add(mz);
    const fl = [];
    for (const sd of [-1, 1]) {
      const p = new THREE.Group(); p.position.set(sd * 0.22, 0.1, 0);
      const w = box(1.1, 0.04, 0.45, gold ? 0xffca28 : 0xb2bec3); w.position.x = sd * 0.55; p.add(w); g.add(p); fl.push(p);
    }
    const hit = new THREE.Mesh(new THREE.SphereGeometry(1.25, 8, 6), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
    g.add(hit); g.scale.setScalar(1.4);
    return { g, fl, hit };
  }
  function schlittenMesh() {
    const g = new THREE.Group();
    g.add(box(1.8, 0.6, 1, 0xc62828, 0, 0, 0, { r: 0.4 }));
    g.add(box(2.2, 0.08, 0.08, 0xffd54a, 0, -0.4, 0.4)); g.add(box(2.2, 0.08, 0.08, 0xffd54a, 0, -0.4, -0.4));
    const sack = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), std(0x8d6e63)); sack.position.set(-0.4, 0.5, 0); g.add(sack);
    const wm = muetze(); wm.scale.setScalar(1.3); wm.position.set(0.4, 0.55, 0); g.add(wm);
    for (const dx of [2.2, 3.6]) {
      const r = new THREE.Group(); r.position.x = dx;
      r.add(box(1.0, 0.45, 0.4, 0x6d4c41)); r.add(box(0.3, 0.35, 0.3, 0x6d4c41, 0.55, 0.35, 0));
      const nase = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), std(0xff1744, { e: 0xff1744, ei: 1.5 })); nase.position.set(0.72, 0.38, 0); r.add(nase);
      g.add(r);
    }
    const hit = new THREE.Mesh(new THREE.SphereGeometry(2.6, 8, 6), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
    hit.position.x = 1.4; g.add(hit);
    return { g, hit };
  }
  const moewen = [], baelle = [];
  let spawnT = 1.2, schlittenT = rnd(12, 18), schlitten = null, wuerfe = 0, treffer = 0, gestohlen = 0, zeit = 0;
  const ray = new THREE.Raycaster();
  const S = { scene, camera: cam, score: 0, over: false };
  S.status = () => `Lebkuchen: ${'⭐'.repeat(lebk.filter((l) => l.da).length)}`;

  function wurf(ziel) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), std(0xffffff, { r: 1 }));
    const von = cam.position.clone().add(new THREE.Vector3(0.8, -1.5, -1));
    b.position.copy(von); scene.add(b);
    baelle.push({ b, von, ziel: ziel.clone(), t: 0 });
  }
  S.onDown = () => {
    if (S.over) return;
    wuerfe++; c.sfx('throw');
    ray.setFromCamera(new THREE.Vector2(c.ptr.x, c.ptr.y), cam);
    const ziele = moewen.filter((m) => m.zustand === 'fliegt').map((m) => m.o.hit);
    if (schlitten) ziele.push(schlitten.o.hit);
    const hits = ray.intersectObjects(ziele, false);
    if (!hits.length) { wurf(ray.ray.at(30, new THREE.Vector3())); return; }
    const obj = hits[0].object;
    if (schlitten && obj === schlitten.o.hit) {
      wurf(hits[0].point);
      S.score -= 30; c.pop('−30 Doch nicht den Weihnachtsmann!', schlitten.o.g.position, '#ff7675'); c.sfx('bad');
      schlitten.getroffen = true; return;
    }
    const m = moewen.find((x) => x.o.hit === obj);
    wurf(m.o.g.position);
    treffer++;
    const frueh = m.o.g.position.distanceTo(m.ziel.m.position) > 9;
    const p = (m.gold ? 30 : 10) + (frueh ? 5 : 0);
    S.score += p; m.zustand = 'flieht'; m.flucht = 0;
    c.pop(`+${p}${frueh ? ' früh!' : ''}`, m.o.g.position, m.gold ? '#ffd54a' : '#55efc4'); c.sfx(m.gold ? 'gold' : 'good');
  };
  S.update = (dt, t) => {
    tb.blink(dt); sn(dt, 0.6);
    bruecke.rotation.y += dt * 0.12;
    if (!dt) return;
    zeit = t;
    const uebrig = lebk.filter((l) => l.da);
    spawnT -= dt;
    if (spawnT <= 0 && uebrig.length) {
      spawnT = Math.max(0.55, 1.6 - t * 0.018) * rnd(0.7, 1.2);
      const gold = Math.random() < 0.08;
      const o = moeweMesh(gold);
      const seite = Math.random() < 0.5 ? -1 : 1;
      o.g.position.set(seite * rnd(17, 23), rnd(6, 11), rnd(-22, 6));
      scene.add(o.g);
      moewen.push({ o, gold, ziel: pick(uebrig), v: (4 + t * 0.07) * (gold ? 1.4 : 1) * rnd(0.85, 1.15), ph: rnd(0, 6), zustand: 'fliegt' });
    }
    for (let i = moewen.length - 1; i >= 0; i--) {
      const m = moewen[i], g = m.o.g;
      m.ph += dt * 14;
      m.o.fl.forEach((f, k) => { f.rotation.z = (k ? -1 : 1) * Math.sin(m.ph) * 0.6; });
      if (m.zustand === 'fliegt') {
        if (!m.ziel.da) { const u = lebk.filter((l) => l.da); if (u.length) m.ziel = pick(u); }
        const ziel = m.ziel.m.position.clone(); ziel.y += 0.3;
        const d = ziel.clone().sub(g.position); const dist = d.length();
        d.normalize();
        const quer = new THREE.Vector3(-d.z, 0, d.x).multiplyScalar(Math.sin(m.ph * 0.12) * 2.2 * Math.min(1, dist / 8));
        g.position.addScaledVector(d, m.v * dt).addScaledVector(quer, dt);
        g.lookAt(ziel);
        if (dist < 0.8 && m.ziel.da) {
          m.ziel.da = false; m.zustand = 'klaut'; m.flucht = 0; gestohlen++;
          const beute = m.ziel.m; scene.remove(beute); beute.position.set(0, -0.35, 0.3); g.add(beute);
          S.score -= 15; c.pop('−15 Lebkuchen geklaut!', g.position, '#ff7675'); c.sfx('bad');
          if (!lebk.some((l) => l.da)) { S.over = true; c.toast('Alle Lebkuchen weg! Die Möwen feiern.'); }
        }
      } else {
        m.flucht += dt;
        g.position.y += dt * (m.zustand === 'flieht' ? 9 : 5);
        g.position.x += dt * (g.position.x >= 0 ? 6 : -6);
        if (m.zustand === 'flieht') g.rotation.z += dt * 10;
        if (m.flucht > 2.5) { entsorgen(scene, g); moewen.splice(i, 1); }
      }
    }
    // Schlitten
    schlittenT -= dt;
    if (!schlitten && schlittenT <= 0) {
      const o = schlittenMesh(); const r = Math.random() < 0.5 ? 1 : -1;
      o.g.position.set(-38 * r, rnd(12, 15), rnd(-12, -4)); o.g.rotation.y = r > 0 ? 0 : Math.PI;
      scene.add(o.g); schlitten = { o, r, getroffen: false };
      c.sfx('bell');
    }
    if (schlitten) {
      schlitten.o.g.position.x += schlitten.r * dt * 13;
      if (schlitten.getroffen) schlitten.o.g.rotation.x += dt * 4;
      if (Math.abs(schlitten.o.g.position.x) > 40) { entsorgen(scene, schlitten.o.g); schlitten = null; schlittenT = rnd(12, 18); }
    }
    for (let i = baelle.length - 1; i >= 0; i--) {
      const b = baelle[i]; b.t += dt / 0.18;
      b.b.position.lerpVectors(b.von, b.ziel, Math.min(1, b.t)); b.b.position.y += Math.sin(Math.min(1, b.t) * Math.PI) * 1.2;
      if (b.t >= 1) { entsorgen(scene, b.b); baelle.splice(i, 1); }
    }
  };
  S.ende = () => {
    const quote = wuerfe ? treffer / wuerfe : 0;
    const bonusQ = treffer >= 5 ? Math.round(200 * quote * quote) : 0;
    const rest = lebk.filter((l) => l.da).length, bonusL = rest * 25;
    S.score += bonusQ + bonusL;
    if (quote >= 0.9 && treffer >= 15) c.badge('scharf');
    return [`${treffer} Treffer bei ${wuerfe} Würfen (${Math.round(quote * 100)} %) → Bonus ${bonusQ}`, `${rest} Lebkuchen gerettet → Bonus ${bonusL}`];
  };
  return S;
}

// ------------------------------------------------------------------ 4  Geschenketurm am Faulturm
export function turmSpiel(c) {
  const scene = new THREE.Scene(); nacht(scene, 30, 80); licht(scene);
  const cam = new THREE.PerspectiveCamera(50, 1, 0.1, 200);
  const H = 1, FAULTURM = 20;
  const boden = new THREE.Mesh(new THREE.CircleGeometry(70, 48), std(0xeef3f8, { r: 1 })); boden.rotation.x = -Math.PI / 2; scene.add(boden);
  const ei = new THREE.Mesh(new THREE.SphereGeometry(4.5, 32, 20), std(0xb0bec5, { r: 0.5, m: 0.2 }));
  ei.scale.set(1, FAULTURM / 9, 1); ei.position.set(-12, FAULTURM / 2, -10); scene.add(ei);
  const fs = schild('Faulturm · 20 m', { w: 3.6, h: 0.7, fs: 70 }); fs.position.set(-12, FAULTURM + 1.4, -10); scene.add(fs);
  const linie = box(14, 0.06, 0.06, std(0xffd54a, { e: 0xffd54a, ei: 1 }), -5, FAULTURM, -5); linie.rotation.y = -0.55; scene.add(linie);
  scene.add(box(5, 0.6, 5, 0x9aa0a6, 0, -0.3 + 0.0, 0));
  const tt = tanne(4); tt.g.position.set(7, 0, -6); scene.add(tt.g);
  const sn = schnee(scene, 30, 26, 30, 800, 0, -4, -4);
  const FARBEN = [0xd32f2f, 0x2e7d32, 0xf9a825, 0x1565c0, 0x8e24aa, 0xef6c00];

  function block(w, d, n) {
    const g = new THREE.Group();
    const farbe = FARBEN[n % FARBEN.length];
    g.add(box(w, H, d, farbe, 0, 0, 0, { r: 0.55 }));
    const bm = std(n % 2 ? 0xffffff : 0xffd54a, { r: 0.4, m: 0.2 });
    g.add(box(w * 1.01, H * 1.01, Math.min(0.25, d * 0.2), bm));
    g.add(box(Math.min(0.25, w * 0.2), H * 1.01, d * 1.01, bm));
    return g;
  }
  const turm = [{ x: 0, z: 0, w: 4, d: 4, y: -0.5 }];
  const fallend = [];
  let akt = null, achse = 'x', richtung = 1, combo = 0, maxCombo = 0, perfekt = 0, ueberFaulturm = false, endeIn = -1, camY = 4;
  const S = { scene, camera: cam, score: 0, over: false };
  S.status = () => `Höhe ${turm.length - 1} m${combo >= 2 ? ` · Perfekt ×${combo}` : ''}`;
  function neuerBlock() {
    const top = turm[turm.length - 1];
    achse = achse === 'x' ? 'z' : 'x';
    const n = turm.length;
    const g = block(top.w, top.d, n); scene.add(g);
    akt = { g, x: top.x, z: top.z, w: top.w, d: top.d, y: top.y + H, n };
    akt[achse] = -7; richtung = 1;
    g.position.set(akt.x, akt.y, akt.z);
  }
  function faellt(x, y, z, w, d, n) {
    const g = block(w, d, n); g.position.set(x, y, z); scene.add(g);
    fallend.push({ g, vy: 0, vr: rnd(-2, 2) });
  }
  neuerBlock();
  S.onDown = () => {
    if (!akt || S.over || endeIn >= 0) return;
    const top = turm[turm.length - 1];
    const gr = achse === 'x' ? 'w' : 'd';
    const delta = akt[achse] - top[achse];
    const groesse = top[gr];
    const ueber = groesse - Math.abs(delta);
    if (ueber <= 0) {
      faellt(akt.g.position.x, akt.y, akt.g.position.z, akt.w, akt.d, akt.n);
      entsorgen(scene, akt.g); akt = null; endeIn = 1.2; c.sfx('bad');
      c.toast('Daneben! Der Turm ist fertig.');
      return;
    }
    let neu = { x: akt.x, z: akt.z, w: akt.w, d: akt.d, y: akt.y };
    if (Math.abs(delta) <= 0.14) {
      neu[achse] = top[achse]; combo++; perfekt++;
      const p = 10 + 15 + Math.min(combo, 5) * 5;
      S.score += p; c.pop(`Perfekt! +${p}`, new THREE.Vector3(neu.x, neu.y + 0.8, neu.z), '#ffd54a'); c.sfx('gold');
      if (combo >= 5) c.badge('perfekt');
    } else {
      combo = 0;
      neu[gr] = ueber; neu[achse] = top[achse] + delta / 2;
      const s = Math.sign(delta);
      const fx = achse === 'x' ? top.x + s * (groesse / 2 + Math.abs(delta) / 2) : akt.x;
      const fz = achse === 'z' ? top.z + s * (groesse / 2 + Math.abs(delta) / 2) : akt.z;
      faellt(fx, akt.y, fz, achse === 'x' ? Math.abs(delta) : akt.w, achse === 'z' ? Math.abs(delta) : akt.d, akt.n);
      S.score += 10; c.pop('+10', new THREE.Vector3(neu.x, neu.y + 0.8, neu.z), '#55efc4'); c.sfx('good');
    }
    maxCombo = Math.max(maxCombo, combo);
    entsorgen(scene, akt.g);
    const g = block(neu.w, neu.d, akt.n); g.position.set(neu.x, neu.y, neu.z); scene.add(g);
    turm.push(neu);
    if (!ueberFaulturm && turm.length - 1 >= FAULTURM) {
      ueberFaulturm = true; S.score += 100; c.badge('faulturm');
      c.toast('🎉 Höher als der Faulturm! +100'); c.sfx('bell');
    }
    neuerBlock();
  };
  S.onKey = (k) => { if (k === ' ' || k === 'Enter') S.onDown(); };
  S.update = (dt, t) => {
    tt.blink(dt);
    const hoehe = turm[turm.length - 1].y;
    camY += (hoehe + 5 - camY) * Math.min(1, dt * 2 || 0);
    if (!dt) camY = hoehe + 5;
    cam.position.set(14, camY + 5, 17); cam.lookAt(0, camY - 1.5, 0);
    sn(dt, Math.max(0, camY - 12));
    if (akt && dt) {
      const v = Math.min(11, 4.5 + (turm.length - 1) * 0.18);
      akt[achse] += richtung * v * dt;
      if (akt[achse] > 7) { akt[achse] = 7; richtung = -1; }
      if (akt[achse] < -7) { akt[achse] = -7; richtung = 1; }
      akt.g.position.set(akt.x, akt.y, akt.z);
    }
    for (let i = fallend.length - 1; i >= 0; i--) {
      const f = fallend[i]; f.vy -= 20 * dt; f.g.position.y += f.vy * dt; f.g.rotation.z += f.vr * dt;
      if (f.g.position.y < -15) { entsorgen(scene, f.g); fallend.splice(i, 1); }
    }
    if (endeIn >= 0) { endeIn -= dt; if (endeIn < 0) S.over = true; }
  };
  S.ende = () => [`Turmhöhe ${turm.length - 1} m${ueberFaulturm ? ' – höher als der Faulturm!' : ''}`, `${perfekt}× perfekt, beste Serie ${maxCombo}`];
  return S;
}
