// Kleine Entdeckungen am Rand: Schwarze Bretter in den Pumpwerken, Gartenzwerg an der Bahnhofstraße,
// Möwen über der Anlage (eine fährt auf der Räumerbrücke NK2 mit), Ente in der Nachklärung.
// Keine Wirkung auf Simulation, Protokoll oder Bewertung.
import * as THREE from 'three';
import { makeInstFactory, textZeilen, insts } from './instrumente.js';

export function buildEaster(scene, h, opt = {}) {
  const { M, std } = h;
  const makeInst = makeInstFactory(scene, M);
  const noCol = (o) => { o.traverse((m) => { m.userData.noCol = true; }); return o; };
  const unsichtbar = (it) => { it.mesh.material = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }); return it; };
  const hand = (fs, bold = '') => `${bold}${fs}px "Comic Sans MS", "Segoe Print", cursive`;

  // ---------------------------------------------------------------- Schwarze Bretter
  function brettZeichnen(ZETTEL) {
    return (ctx, W, Hc) => {
      ctx.fillStyle = '#b5835a'; ctx.fillRect(0, 0, W, Hc);
      for (let k = 0; k < 260; k++) { ctx.fillStyle = k % 2 ? '#a2734c' : '#c49468'; ctx.fillRect((k * 97) % W, (k * 53) % Hc, W * 0.006, W * 0.006); }
      for (const n of ZETTEL) {
        ctx.save(); ctx.translate((n.x + n.w / 2) * W, (n.y + n.h / 2) * Hc); ctx.rotate(n.rot);
        const w = n.w * W, hh = n.h * Hc, fs = W * 0.03;
        ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(-w / 2 + 3, -hh / 2 + 4, w, hh);
        ctx.fillStyle = n.bg; ctx.fillRect(-w / 2, -hh / 2, w, hh);
        ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.arc(0, -hh / 2 + W * 0.018, W * 0.012, 0, 7); ctx.fill();
        ctx.fillStyle = '#222'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.font = hand(fs * 1.15, 'bold '); ctx.fillText(n.kopf, -w / 2 + w * 0.07, -hh / 2 + hh * 0.13, w * 0.86);
        ctx.font = hand(fs);
        textZeilen(ctx, n.z, -w / 2 + w * 0.07, -hh / 2 + hh * 0.13 + fs * 1.6, fs * 1.25, w * 0.86, hh / 2 - 4);
        ctx.restore();
      }
    };
  }
  function brett(id, ort, pos, rotY, ZETTEL) {
    const rahmen = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.72, 0.03), std(0x6d4c2f, { r: 0.8 }));
    const off = new THREE.Vector3(0, 0, -0.02).applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY);
    rahmen.position.set(pos[0] + off.x, pos[1], pos[2] + off.z); rahmen.rotation.y = rotY; scene.add(noCol(rahmen));
    const f = brettZeichnen(ZETTEL);
    makeInst(id, { name: `Schwarzes Brett ${ort}`, tag: 'Schwarzes Brett', pos, rotY, size: 0.94, aspect: 0.72, res: 512, detailW: 1024, detailAspect: 0.72, nolog: true,
      info: 'Aushänge der Belegschaft. Für die Aufgaben ohne Bedeutung.', draw: f, detail: f });
  }
  brett('pw_brett', 'Pumpwerk Talstraße', [-187, 1.6, 74.83], Math.PI, [
    { x: 0.04, y: 0.07, w: 0.40, h: 0.40, bg: '#fff59d', rot: -0.05, kopf: 'VERMISST', z: ['1 Gummistiefel, Gr. 46,', 'der linke.', 'Der rechte ist noch da.', '– Jupp'] },
    { x: 0.50, y: 0.05, w: 0.46, h: 0.46, bg: '#ffffff', rot: 0.03, kopf: 'Rufbereitschaft KW 50', z: ['Mo–Mi: P. Hosphor', 'Do–Fr: N. Itrat', 'Wochenende: A. Mmonium', 'Notfall: Gustav', '(Bahnhofstraße)'] },
    { x: 0.06, y: 0.53, w: 0.54, h: 0.42, bg: '#ffcdd2', rot: 0.04, kopf: 'Feuchttücher', z: ['gehören NICHT ins Klo!', 'Gezeichnet:', 'P-001 und P-002'] },
    { x: 0.65, y: 0.58, w: 0.31, h: 0.34, bg: '#c8e6c9', rot: -0.06, kopf: 'Kaffeekasse', z: ['3 € pro Woche', 'Schulden:', 'Jupp 9 €'] },
  ]);
  brett('po_brett', 'Pumpwerk Industriegebiet Ost', [218.75, 1.6, 22.83], Math.PI, [
    { x: 0.04, y: 0.06, w: 0.44, h: 0.42, bg: '#ffffff', rot: 0.04, kopf: 'Zu verschenken', z: ['1 Zopf, ca. 3 m,', 'frisch aus P-01.', 'Nur an Selbstabholer.'] },
    { x: 0.53, y: 0.06, w: 0.43, h: 0.42, bg: '#fff59d', rot: -0.04, kopf: 'Wer hat die Kekse', z: ['aus dem Schaltschrank', 'genommen?', 'Der Schrank ist', 'IP 54, nicht keksdicht!'] },
    { x: 0.05, y: 0.54, w: 0.52, h: 0.42, bg: '#c8e6c9', rot: -0.03, kopf: 'Weihnachtsfeier', z: ['Abwasserbetrieb', 'Fr 18.12., 14 Uhr', 'Wichteln bis 10 €', 'Treffpunkt: Faulturm'] },
    { x: 0.62, y: 0.55, w: 0.34, h: 0.40, bg: '#bbdefb', rot: 0.05, kopf: 'Ab 1.1.:', z: ['Messwerte NUR', 'mit Einheit!', '– Die Leitung'] },
  ]);

  // ---------------------------------------------------------------- Gartenzwerg Gustav an der Bahnhofstraße (neben dem Schaltschrank)
  const gx = -239.55, gz = 66.3;
  const zw = new THREE.Group(); zw.position.set(gx, 0, gz); zw.rotation.y = Math.PI * 0.92;
  const haut = std(0xf2c29b, { r: 0.7 }), weste = std(0xff7a00, { r: 0.6 }), hose = std(0x2e4a7a, { r: 0.7 }), weiss = std(0xf5f5f5, { r: 0.8 }), helm = std(0xffd31a, { r: 0.4 });
  const add = (par, geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; par.add(m); return m; };
  for (const s of [-1, 1]) { add(zw, new THREE.CylinderGeometry(0.035, 0.04, 0.12, 10), hose, s * 0.045, 0.06, 0); add(zw, new THREE.BoxGeometry(0.06, 0.03, 0.09), std(0x3b2a1a), s * 0.045, 0.015, 0.02); }
  add(zw, new THREE.CylinderGeometry(0.075, 0.1, 0.18, 14), weste, 0, 0.21, 0);
  for (const y of [0.17, 0.24]) add(zw, new THREE.CylinderGeometry(0.087, 0.093, 0.015, 14), std(0xdfe6e9, { r: 0.2, m: 0.6 }), 0, y, 0);
  add(zw, new THREE.BoxGeometry(0.05, 0.06, 0.03), std(0xf39c12), 0.08, 0.2, 0.05);
  add(zw, new THREE.SphereGeometry(0.006, 6, 6), new THREE.MeshBasicMaterial({ color: 0x2ecc71 }), 0.08, 0.215, 0.066);
  add(zw, new THREE.SphereGeometry(0.07, 16, 12), haut, 0, 0.36, 0);
  add(zw, new THREE.SphereGeometry(0.018, 8, 6), std(0xe8a07a), 0, 0.355, 0.068);
  const bart = add(zw, new THREE.ConeGeometry(0.06, 0.12, 14), weiss, 0, 0.29, 0.035); bart.rotation.x = Math.PI;
  add(zw, new THREE.SphereGeometry(0.078, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), helm, 0, 0.39, 0);
  add(zw, new THREE.CylinderGeometry(0.095, 0.095, 0.01, 18), helm, 0, 0.39, 0);
  for (const s of [-1, 1]) { const a = add(zw, new THREE.CylinderGeometry(0.022, 0.022, 0.13, 8), weste, s * 0.1, 0.22, 0.01); a.rotation.z = s * 0.35; }
  scene.add(zw);
  makeInst('ee_zwerg', { name: 'Gustav, Pumpwerksaufsicht APW-01 (seit 1987)', tag: 'Gustav', pos: [gx, 0.25, gz - 0.12], rotY: Math.PI, size: 0.4, aspect: 1.2, res: 64, detailW: 640, detailAspect: 0.62, nolog: true,
    info: 'Steht hier seit dem Bau des Sammelbeckens. Hat noch nie eine Unterweisung verpasst.',
    draw: () => {},
    detail: (ctx, W, Hc) => ausweis(ctx, W, Hc, [['Name', 'Gustav (Zwerg)'], ['Funktion', 'Pumpwerksaufsicht APW-01'], ['Im Dienst seit', '1987 (wie das Becken)'], ['Gaswarngerät', 'geprüft ✓'], ['Nase', 'abgehärtet']]) });
  unsichtbar(insts.ee_zwerg);
  function ausweis(ctx, W, Hc, rows) {
    ctx.fillStyle = '#eef3f8'; ctx.fillRect(0, 0, W, Hc); ctx.fillStyle = '#1f4e79'; ctx.fillRect(0, 0, W, Hc * 0.18);
    ctx.fillStyle = '#fff'; ctx.font = `bold ${W * 0.045}px Arial`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('DIENSTAUSWEIS · Kläranlage Schwierbach', W * 0.04, Hc * 0.09, W * 0.92);
    ctx.fillStyle = '#ffd31a'; ctx.beginPath(); ctx.arc(W * 0.17, Hc * 0.45, W * 0.09, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#f2c29b'; ctx.beginPath(); ctx.arc(W * 0.17, Hc * 0.48, W * 0.075, 0, 7); ctx.fill();
    ctx.fillStyle = '#f5f5f5'; ctx.beginPath(); ctx.moveTo(W * 0.11, Hc * 0.52); ctx.lineTo(W * 0.23, Hc * 0.52); ctx.lineTo(W * 0.17, Hc * 0.75); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ff7a00'; ctx.fillRect(W * 0.1, Hc * 0.75, W * 0.14, Hc * 0.13);
    rows.forEach(([k, v], i) => {
      const y = Hc * (0.3 + i * 0.13); ctx.font = `${W * 0.032}px Arial`; ctx.fillStyle = '#636e72'; ctx.fillText(k, W * 0.33, y);
      ctx.font = `bold ${W * 0.038}px Arial`; ctx.fillStyle = '#222'; ctx.fillText(v, W * 0.55, y, W * 0.42);
    });
  }
  function schild(ctx, W, Hc, titel, rows) {
    ctx.fillStyle = '#c9ccd0'; ctx.fillRect(0, 0, W, Hc); ctx.strokeStyle = '#7f8c8d'; ctx.lineWidth = W * 0.01; ctx.strokeRect(W * 0.03, W * 0.03, W * 0.94, Hc - W * 0.06);
    for (const [x, y] of [[0.06, 0.08], [0.94, 0.08], [0.06, 0.92], [0.94, 0.92]]) { ctx.fillStyle = '#7f8c8d'; ctx.beginPath(); ctx.arc(W * x, Hc * y, W * 0.015, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#222'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = `bold ${W * 0.055}px Arial`; ctx.fillText(titel, W * 0.09, Hc * 0.18, W * 0.82);
    rows.forEach(([k, v], i) => { const y = Hc * (0.33 + i * 0.105); ctx.font = `${W * 0.034}px Arial`; ctx.fillText(k, W * 0.09, y); ctx.font = `bold ${W * 0.036}px Arial`; ctx.fillText(v, W * 0.33, y, W * 0.6); });
  }

  // ---------------------------------------------------------------- Möwen
  const gefieder = std(0xf4f4f2, { r: 0.8 }), fluegel = std(0xb8c0c8, { r: 0.8 }), spitze = std(0x222222, { r: 0.8 }), schnabel = std(0xf1c40f, { r: 0.5 });
  function moewe(fliegt, par = scene) {
    const g = new THREE.Group();
    const k = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), gefieder); k.scale.set(1, 0.85, 2.2); g.add(k);
    const kopf = new THREE.Group(); kopf.position.set(0, 0.08, 0.2); g.add(kopf);
    kopf.add(new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), gefieder));
    const sn = new THREE.Mesh(new THREE.ConeGeometry(0.015, 0.07, 8), schnabel); sn.rotation.x = Math.PI / 2; sn.position.set(0, -0.005, 0.08); kopf.add(sn);
    for (const s of [-1, 1]) { const a = new THREE.Mesh(new THREE.SphereGeometry(0.008, 6, 4), spitze); a.position.set(s * 0.04, 0.015, 0.035); kopf.add(a); }
    const sw = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.12, 8), fluegel); sw.rotation.x = -Math.PI / 2; sw.position.set(0, 0.01, -0.25); g.add(sw);
    const fl = [];
    for (const s of [-1, 1]) {
      const p = new THREE.Group(); p.position.set(s * 0.06, 0.04, 0); g.add(p);
      const w = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.015, 0.16), fluegel); w.position.x = s * 0.27; p.add(w);
      const t = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.016, 0.12), spitze); t.position.x = s * 0.58; p.add(t);
      if (!fliegt) { p.rotation.y = s * 1.42; p.rotation.z = s * -0.12; p.position.set(s * 0.07, 0.05, 0.08); p.scale.set(0.62, 1, 0.9); }
      fl.push([p, s]);
    }
    if (!fliegt) for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.1, 6), schnabel); b.position.set(s * 0.035, -0.11, 0.02); g.add(b); }
    noCol(g); par.add(g);
    return { g, kopf, fl };
  }
  // Mitfahrerin auf der Räumerbrücke NK2 (Geländer außen)
  const br = opt.nkBruecke;
  let sitz = null;
  if (br) {
    sitz = moewe(false, br); sitz.g.scale.setScalar(1.3); sitz.g.position.set(15.3, (opt.nkHandlauf || 2.85) + 0.12, 0.65); sitz.g.rotation.y = Math.PI / 2;
    makeInst('ee_moewe', { name: 'Silbermöwe (Larus argentatus) auf der Räumerbrücke NK2', tag: 'Möwe', pos: [0, 0, 0], size: 0.7, aspect: 0.8, res: 64, detailW: 640, detailAspect: 0.62, nolog: true,
      info: 'Fährt jeden Tag mehrere Runden mit dem Räumer mit. Fahrkarte hat sie keine.',
      draw: () => {}, detail: (ctx, W, Hc) => schild(ctx, W, Hc, 'LARUS argentatus', MOEWE_ROWS) });
    unsichtbar(insts.ee_moewe);
  }
  const MOEWE_ROWS = [['Typ', 'Silbermöwe, flugfähig'], ['Baujahr', '2019'], ['Schutzart', 'IP 67 (wasserdicht, sehr)'], ['Fahrweise', 'Räumer, Halbbrücke'], ['Leistung', '≈ 1 Pommes/h'], ['Hersteller', 'Natur GmbH & Co. KG']];
  const FLUG = [0, 1, 2].map((i) => ({ m: moewe(true), cx: 70 + i * 14, cz: -40 + i * 12, r: 26 + i * 10, w: (0.12 + i * 0.03) * (i % 2 ? -1 : 1), ph: i * 2.1, hy: 16 + i * 5 }));
  const hit = [];
  for (const f of FLUG) {
    f.m.g.scale.setScalar(1.6);
    const s = new THREE.Mesh(new THREE.SphereGeometry(4, 8, 6), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
    s.userData.noCol = true; s.userData.egg = 'moewe'; scene.add(s); f.hit = s; hit.push(s);
  }

  // ---------------------------------------------------------------- Ente in der Nachklärung NK2 (Klarwasserzone zwischen Tauchwand und Ablaufrinne)
  const NK = opt.nk || { x: 102, z: -18, wl: 0.75, r: 14.15 };
  const ente = new THREE.Group(); noCol(ente); scene.add(ente);
  {
    const braun = std(0x8d6e4f, { r: 0.8 }), gruen = std(0x1e6b3a, { r: 0.4, m: 0.1 }), orange = std(0xf39c12, { r: 0.5 }), grau = std(0xb0aaa0, { r: 0.8 });
    const k = add(ente, new THREE.SphereGeometry(0.13, 14, 10), grau, 0, 0.06, 0); k.scale.set(0.85, 0.6, 1.4);
    const brust = add(ente, new THREE.SphereGeometry(0.09, 12, 8), braun, 0, 0.08, 0.12); brust.scale.set(1, 0.9, 0.8);
    const sch = add(ente, new THREE.ConeGeometry(0.05, 0.1, 8), std(0x3b3b3b), 0, 0.12, -0.2); sch.rotation.x = -Math.PI / 2.4;
    add(ente, new THREE.CylinderGeometry(0.035, 0.04, 0.1, 10), gruen, 0, 0.17, 0.16);
    add(ente, new THREE.SphereGeometry(0.065, 12, 10), gruen, 0, 0.25, 0.18);
    add(ente, new THREE.CylinderGeometry(0.037, 0.037, 0.012, 12), std(0xffffff), 0, 0.205, 0.165);
    const sn = add(ente, new THREE.BoxGeometry(0.05, 0.02, 0.07), std(0xe1c340, { r: 0.5 }), 0, 0.235, 0.26);
    for (const s of [-1, 1]) add(ente, new THREE.SphereGeometry(0.009, 6, 4), std(0x111111), s * 0.045, 0.265, 0.21);
    void orange; void sn;
  }
  makeInst('ee_ente', { name: 'Stockente (Anas platyrhynchos) in der Nachklärung NK2', tag: 'Ente', pos: [NK.x, NK.wl + 0.2, NK.z + NK.r], size: 0.5, aspect: 0.8, res: 64, detailW: 640, detailAspect: 0.62, nolog: true,
    info: 'Schwimmt nur, wo das Wasser klar ist. Solange sie bleibt, ist der Schlammspiegel in Ordnung.',
    draw: () => {}, detail: (ctx, W, Hc) => schild(ctx, W, Hc, 'Biologischer Ablaufsensor', [['Typ', 'Stockente (Erpel)'], ['Messgröße', 'Wohlbefinden'], ['Ergebnis', 'Klarwasser i. O.'], ['Kalibrierung', 'nie, nicht nötig'], ['Energiebedarf', '2 Brötchen/Tag'], ['Hersteller', 'Natur GmbH & Co. KG']]) });
  unsichtbar(insts.ee_ente);
  const enteHit = new THREE.Mesh(new THREE.SphereGeometry(2.5, 8, 6), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
  enteHit.userData.noCol = true; scene.add(enteHit); hit.push(enteHit); enteHit.userData.egg = 'ente';

  // ---------------------------------------------------------------- Animation
  let t = 0;
  const v = new THREE.Vector3();
  function update(dt) {
    t += dt;
    for (const f of FLUG) {
      const a = f.ph + t * f.w, x = f.cx + Math.cos(a) * f.r, z = f.cz + Math.sin(a) * f.r, y = f.hy + Math.sin(t * 0.7 + f.ph) * 2;
      f.m.g.position.set(x, y, z); f.m.g.rotation.y = -a + (f.w > 0 ? 0 : Math.PI); f.m.g.rotation.z = (f.w > 0 ? 1 : -1) * 0.25;
      const schlag = Math.sin(t * 1.3 + f.ph) > 0.4 ? Math.sin(t * 9 + f.ph) * 0.5 : 0.05;
      for (const [p, s] of f.m.fl) p.rotation.z = s * schlag;
      f.hit.position.copy(f.m.g.position);
    }
    if (sitz) {
      const kp = Math.sin(t * 0.6) > 0.7 ? 0.9 : Math.sin(t * 0.37) > 0.8 ? -0.7 : 0;
      sitz.kopf.rotation.y += (kp - sitz.kopf.rotation.y) * Math.min(1, dt * 6);
      sitz.g.getWorldPosition(v); const it = insts.ee_moewe; it.pos.copy(v); it.pos.y += 0.1; it.mesh.position.copy(it.pos);
    }
    // Ente paddelt gemächlich im Bogen auf der Nordseite (Richtung Rundgangs-Standpunkt)
    const a = Math.PI / 2 + 0.55 * Math.sin(t * 0.045), r = NK.r + 0.12 * Math.sin(t * 0.3);
    const ex = NK.x + Math.cos(a) * r, ez = NK.z + Math.sin(a) * r, da = 0.55 * 0.045 * Math.cos(t * 0.045);
    ente.position.set(ex, NK.wl + 0.01 * Math.sin(t * 2), ez);
    ente.rotation.y = Math.atan2(-Math.sin(a) * Math.sign(da || 1), Math.cos(a) * Math.sign(da || 1));
    const ie = insts.ee_ente; ie.pos.set(ex, NK.wl + 0.2, ez); ie.mesh.position.copy(ie.pos); enteHit.position.copy(ente.position);
  }

  // Klick in der Übersicht
  function pick(ray) { const h = ray.intersectObjects(hit, false)[0]; return h ? INFO[h.object.userData.egg] : null; }
  const INFO = {
    moewe: { name: 'Silbermöwe (Larus argentatus)', kks: 'Bj. 2019 · IP 67 · nicht Ex-geschützt',
      text: 'Kreist über den Becken und hält Ausschau nach Essbarem. Eine Kollegin fährt lieber auf der Räumerbrücke der Nachklärung mit.',
      rows: [['Flughöhe', 'nach Lust und Laune'], ['Wartung', 'keine, putzt sich selbst'], ['Hersteller', 'Natur GmbH & Co. KG']] },
    ente: { name: 'Stockente (Anas platyrhynchos)', kks: 'Biologischer Ablaufsensor · NK2',
      text: 'Schwimmt in der Klarwasserzone zwischen Tauchwand und Ablaufrinne. Solange sie bleibt, ist der Schlammspiegel in Ordnung.',
      rows: [['Messgröße', 'Wohlbefinden'], ['Kalibrierung', 'nie, nicht nötig'], ['Energiebedarf', '2 Brötchen/Tag']] },
  };
  return { update, pick };
}
