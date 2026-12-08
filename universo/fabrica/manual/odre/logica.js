// ---------- ODRE · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS_G = [...Array(8)].map(() => { const s = seta(); MUNDO.add(s); return s; });
const COR_NOVA = new THREE.Color(0xb07a45), COR_VELHA = new THREE.Color(0x6a4528);
const Y0 = V(0, 1, 0), QQ = new THREE.Quaternion();
const entre = (m, a, b) => { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).add(b).multiplyScalar(.5); m.scale.set(1, Math.max(.001, L), 1); m.quaternion.copy(QQ.setFromUnitVectors(Y0, d.normalize())); };
const GRAV = 5.5;
// queda com chão: mesa (|x|<4, |z|<2.1) ou piso
function voo(p0, v, dt) {
  const pos = t => V(p0.x + v.x * t, p0.y + v.y * t - .5 * GRAV * t * t, p0.z + v.z * t);
  const tAte = y => { const a = .5 * GRAV, b = -v.y, c = y - p0.y; const d = b * b - 4 * a * c; return d < 0 ? 1e9 : (-b + Math.sqrt(d)) / (2 * a); };
  let tl = tAte(MESA_Y + .03), pm = pos(tl); let fy = MESA_Y + .03;
  if (!(Math.abs(pm.x) < 4 && Math.abs(pm.z) < 2.1)) { tl = tAte(PISO_Y + .03); fy = PISO_Y + .03; }
  if (dt >= tl) { const p = pos(tl); p.y = fy; return [p, true]; } return [pos(dt), false];
}
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const tB = T0[9] + (FIM[9] - T0[9]) * .3;   // estouro
  return { i, L, tB };
}
// foco do quadro: o mundo anda pra peça ficar no centro [x, y]
const FOCO = [[0, ODRE_Y], [0, ODRE_Y], [0, ODRE_Y - .2], [0, ODRE_Y], [.4, ODRE_Y + .3], [0, ODRE_Y], [0, ODRE_Y], [0, ODRE_Y], [0, ODRE_Y], [0, ODRE_Y - .3],
  [1.3, ODRE_Y - .2], [1.3, ODRE_Y + .3], [1.3, ODRE_Y], [2.6, ODRE_Y], [2.6, ODRE_Y]];
function poeOdre(o, x, esc, velho, tremor, t) {
  o.G.visible = esc > .01; o.G.position.set(x + tremor * Math.sin(t * 47) * .03, ODRE_Y, 0); o.G.scale.setScalar(Math.max(.01, esc));
  o.G.rotation.z = tremor * Math.sin(t * 39) * .025;
  o.corpo.morphTargetInfluences[0] = velho; o.mat.color.copy(COR_NOVA).lerp(COR_VELHA, velho); o.mat.roughness = .75 + .2 * velho; if (AC) o.mat.bumpScale = 1.5 + 6 * velho;
}
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.set(-lerp(k0[0], k1[0], f), -lerp(k0[1], k1[1], f), 0); }
  // ---- odre principal ----
  let esc = 1, velho = 0, tremor = 0, cortado = false, vis = true;
  if (i === 0) { velho = 1; esc = 1.18; tremor = seg(t, 0, .72, .8) * (1 - seg(t, 0, .95, 1)); }
  else if (i === 1) { velho = 1; esc = 1.18 * (1 - seg(t, 1, 0, .18)); }
  else if (i === 2) { esc = ebk(seg(t, 2, .25, .5)); }
  else if (i === 3) { esc = 1 + .16 * Math.sin(Math.PI * 2 * cl((L - .05) / .25)) * (L > .05 && L < .55 ? 1 : 0) + .1 * Math.sin(Math.PI * 2 * cl((L - .3) / .25)) * (L > .3 && L < .55 ? 1 : 0); }
  else if (i === 4) { esc = 1 + .06 * seg(t, 4, .35, .7); }
  else if (i === 5) { esc = 1.06; cortado = true; }
  else if (i === 6) { esc = 1.06 + .16 * seg(t, 6, .1, .8); cortado = true; }
  else if (i === 7) { esc = 1.22; velho = seg(t, 7, .08, .6); }
  else if (i === 8) { esc = 1.22 + .03 * seg(t, 8, .4, 1); velho = 1; tremor = seg(t, 8, .5, .7); }
  else if (i === 9) { esc = 1.25; velho = 1; tremor = 1; vis = t < E.tB; }
  else vis = false;
  poeOdre(OD, 0, vis ? esc : 0, velho, tremor, t);
  CORTE.constant = cortado ? 0 : 1000; OD.tampaV.visible = OD.anel.visible = cortado;
  // cordas: patas e pescoço aparecem na hora que são ditos (fala 2)
  const tPat = tAbs(2, 'patas'), tPes = tAbs(2, 'pescoço');
  OD.patas.forEach(([m, n], k) => { n.visible = i !== 2 || t > tPat + k * .08; });
  OD.pescoco[1].visible = i !== 2 || t > tPes;
  // rachaduras
  RACHAS.forEach((m, k) => { m.material.opacity = i === 8 ? seg(t, 8, .55 + k * .04, .85 + k * .02) : i === 9 ? 1 : i === 0 ? .35 * seg(t, 0, .6, .9) : 0; m.visible = m.material.opacity > .01; });
  // pele aberta (fala 2)
  PELE.visible = i === 2 && L < .5; PELE.scale.setScalar(Math.max(.01, 1 - seg(t, 2, .28, .5))); PELE.position.y = MESA_Y + .02 + seg(t, 2, .28, .5) * .6;
  // jarro: fala 0 e 8 derramando no pescoço; fala 1 pesado na mesa
  const sOD = OD.G.scale.x, bico = V(1.55 * sOD, ODRE_Y + 1.05 * sOD, 0);
  const derrama = i === 0 ? seg(t, 0, .05, .25) * (1 - seg(t, 0, .7, .8)) : i === 8 ? seg(t, 8, .05, .2) * (1 - seg(t, 8, .45, .55)) : 0;
  if (i === 1) { JARRO.visible = true; JARRO.rotation.set(0, 0, 0); JARRO.scale.setScalar(1.35); const q = eo(seg(t, 1, .2, .4)); JARRO.position.set(0, MESA_Y + (1 - q) * 3, 0); }
  else if (derrama > .01) { JARRO.visible = true; JARRO.scale.setScalar(.8); JARRO.rotation.set(0, 0, -2.1 * derrama); JARRO.position.copy(bico).add(V(-1.205, 1.883 + (1 - derrama) * .6, 0)); }
  else JARRO.visible = false;
  const lip = V(.3, 1.92, 0).multiplyScalar(JARRO.scale.x).applyEuler(JARRO.rotation).add(JARRO.position);
  const jorro = (i === 0 && L > .22 && L < .7) || (i === 8 && L > .17 && L < .45);
  JATO.visible = JARRO.visible && jorro && derrama > .9; if (JATO.visible) entre(JATO, lip, bico.clone().add(V(0, .05, 0)));
  // uvas espremidas (fala 4)
  const tU = i === 4 ? 1 : 0; UVAS.visible = !!tU && L < .72; const esp = seg(t, 4, .12, .4);
  UVAS.position.set(bico.x, bico.y + 1.7 - esp * .5, 0); UVAS.scale.set(1 + esp * .5, Math.max(.2, 1 - esp * .7), 1 + esp * .5); UVAS.rotation.y = t * .3;
  if (i === 4 && L > .22 && L < .66) { JATO.visible = true; entre(JATO, V(bico.x, bico.y + 1.2 - esp * .5, 0), bico.clone().add(V(0, .05, 0))); }
  // leveduras e bolhas (falas 5–6, no corte)
  const levOn = i === 5 ? seg(t, 5, .2, .45) : i === 6 ? 1 : 0;
  LEV.forEach((m, k) => { m.visible = levOn > .01; const u = m.userData; m.position.set(u.x + Math.sin(t * 2 + k) * .03, u.y + Math.cos(t * 1.7 + k) * .03, .03); m.scale.setScalar(Math.max(.01, ebk(levOn)) * (1 + .15 * Math.sin(t * 6 + k)));
    m.rotation.z = t + k; m.material.emissiveIntensity = .3 + .3 * Math.max(0, Math.sin(t * 5 + k)); });
  const bolOn = i === 5 ? seg(t, 5, .4, .6) : i === 6 ? 1 : 0;
  BOLHAS.forEach((m, k) => { const l = LEV[k % LEV.length].userData, f = (t * (.25 + hs(k) * .2) + hs(k + 5)) % 1; m.visible = bolOn > .01;
    const top = (RY - .1) * Math.sqrt(Math.max(0, 1 - (l.x / (RX - .1)) ** 2)); m.position.set(l.x + Math.sin(f * 9 + k) * .04, lerp(l.y, top, f), .05); m.scale.setScalar(bolOn * (.6 + f * .8)); m.material.opacity = .85 * (1 - f * .4); });
  // setas de gás: 6 = de dentro do corte, empurrando a pele; 8 = em volta do odre velho
  SETAS_G.forEach((s, k) => { s.visible = false; const a = k / SETAS_G.length * Math.PI * 2 + .2, q = .5 + .5 * Math.sin(t * 6 + k), sc = OD.G.scale.x;
    if ((i === 6 && L > .1) || (i === 8 && L > .35 && L < .95)) { s.visible = true; const r = i === 6 ? .62 + .1 * q : 1.08 + .12 * q;
      s.position.set(Math.cos(a) * RX * r * sc, ODRE_Y + Math.sin(a) * RY * r * sc, i === 6 ? .25 : .6); s.rotation.set(0, 0, a + Math.PI / 2); s.scale.setScalar(i === 6 ? .5 : .55); } });
  // estouro: cacos e gotas (falas 9–12)
  const dt = t - E.tB, est = dt > 0 && i >= 9;
  const sumir = i === 12 ? seg(t, 12, .35, .9) : i > 12 ? 1 : 0;
  CACOS.forEach((m, k) => { m.visible = est && sumir < .99; if (!m.visible) return; const u = m.userData, dir = u.v.clone().normalize();
    const [p, ch] = voo(V(dir.x * RX * 1.25, ODRE_Y + dir.y * RY * 1.25, dir.z * RZ * 1.25), u.v, dt); m.position.copy(p);
    const tt = ch ? 1.2 : dt; m.rotation.set(u.w.x * tt, u.w.y * tt, u.w.z * tt); m.scale.set(RX * .55 * (1 - sumir), RY * .55 * (1 - sumir), RZ * .55 * (1 - sumir)); });
  GOTAS.forEach((m, k) => { m.visible = est && i <= 10; if (!m.visible) return; const u = m.userData, dir = u.v.clone().normalize();
    const [p, ch] = voo(V(dir.x * RX, ODRE_Y + dir.y * RY, dir.z * RZ), u.v, dt); m.position.copy(p); m.scale.set(ch ? 2.2 : 1, ch ? .25 : 1, ch ? 2.2 : 1); });
  const pc = est ? eo(dt / 1.2) * (1 - sumir) : 0; POCA.visible = pc > .01; POCA.scale.setScalar(Math.max(.01, pc * 1.7)); POCA2.visible = est && dt > .8 && sumir < .99; POCA2.scale.setScalar(Math.max(.01, eo((dt - .8) / 1.5) * 1.3 * (1 - sumir)));
  // odre novo ao lado (falas 10–14)
  const n2 = i === 10 ? ebk(seg(t, 10, .25, .55)) : i > 10 ? 1 : 0;
  poeOdre(OD2, 2.6, n2 * (1.06 + .03 * Math.sin(t * 2)), 0, 0, t);
  OD2.mat.emissive.setHex(0xffb040); OD2.mat.emissiveIntensity = i === 12 ? .25 * seg(t, 12, .1, .4) * (.7 + .3 * Math.sin(t * 6)) : 0;
  OD2.patas.forEach(([m, n]) => n.visible = true); OD2.pescoco[1].visible = true; OD2.tampaV.visible = OD2.anel.visible = false;
  // pergaminho (fala 11)
  const pg = i === 11 ? seg(t, 11, .05, .35) * (1 - seg(t, 11, .9, 1)) : 0; PERG.visible = pg > .01;
  if (PERG.visible) { desenhaPerg(); PERG.position.copy(C.position).multiplyScalar(.5).sub(MUNDO.position).add(V(0, Math.sin(t) * .04, 0)); PERG.scale.setScalar(.42); PERG.lookAt(C.position); const u = Math.max(.02, eio(pg));
    PERG_F.scale.set(u, 1, 1); PERG_F.material.map.offset.x = 0; ROLOS.forEach(r => r.position.set(r.userData.s * 2 * u, 0, .05)); }
  // poeira: 12 = jeito velho virando pó (marrom) ; 13–14 = brilho dourado no odre novo
  PO.forEach((m, k) => { const f = (t * .35 + hs(k)) % 1; let a = 0;
    if (i === 12 && L > .35) { a = seg(t, 12, .35, .6) * (1 - f); m.position.set((hs(k + 1) - .5) * 4, MESA_Y + f * 3, (hs(k + 2) - .5) * 3); }
    else if (i >= 13) { a = (k % 3 ? 1 : 0) * Math.sin(f * Math.PI) * seg(t, 13, 0, .3); m.position.set(2.6 + (hs(k + 1) - .5) * 4, MESA_Y + f * 4, (hs(k + 2) - .5) * 3); }
    m.material.opacity = a; m.visible = a > .01; m.rotation.set(t + k, t * 1.3, 0); });
  // seta da peça apresentada
  const alvo = i === 2 && L > .72 ? V(0, ODRE_Y + RY + .3, .3) : i === 4 && L > .72 ? V(0, ODRE_Y + RY * 1.06 + .3, .3) : i === 5 && L > .72 ? V(-.3, ODRE_Y + .55, .4)
    : i === 7 && L > .72 ? V(0, ODRE_Y + RY * 1.22 + .3, .3) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .15, 0)); SETA_P.scale.setScalar(.6); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[13.5, 2.2, .7, .25], [10, 1.5, 0, -.15], [9.5, 4, -.3, .1], [8.5, 1.2, 0, -.12], [9, 2, .6, .18], [5.2, .2, 0, 0], [7.5, .4, 0, .04], [8.5, 1.2, 0, .3],
  [8.5, 1, .2, -.2], [12, 2, 0, .1], [17, 2.2, 0, 0], [11, .8, .3, 0], [16, 1.8, 0, .15], [18, 4, 0, .3], [17, 3.5, 0, -.25]];
function fx(t, A) { const fl = .85 + .15 * Math.sin(t * 13) * Math.sin(t * 7.3); LUZ_L.intensity = 14 * fl; CHAMA.scale.set(1, .9 + .2 * fl, 1);  if (PRAT) PRAT.tremula(t); }
