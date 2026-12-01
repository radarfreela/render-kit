// ---------- ABELHA · animação fala a fala ----------
const SETAS = [...Array(3)].map(() => { const g = seta(); MUNDO.add(g); g.scale.setScalar(.4); return g; });
const SETA_P = seta(); MUNDO.add(SETA_P);
const ehFoco = c => c.l >= 1 && c.l <= 4 && c.c >= 3 && c.c <= 12;
const CEL1 = CELS.find(c => c.l === 2 && c.c === 6);
const ehRainha = c => c.l >= 7 && c.l <= 10 && c.c >= 14 && c.c <= 20;
const ehComp = c => c.l >= 8 && c.l <= 10 && c.c >= 12 && c.c <= 16;
FLOR_ALVO.updateMatrixWorld(true); const P_FLOR = new THREE.Vector3(); FLOR_ALVO.userData.cab.getWorldPosition(P_FLOR); P_FLOR.y += .25;
const P_ENTRADA = V(CX0 - .15, CY0 + .2, .2);
const C_VOO = new THREE.CatmullRomCurve3([P_FLOR.clone(), V(-6, 2.2, 1.5), V(-4, 1.4, 1.2), V(CX0 - 1, .2, .6), P_ENTRADA, V(-1.2, .5, .5), V(CEL1.x, CEL1.y, .45)]);
const mt = new THREE.Matrix4(), q0 = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0)), qc = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2)), vS = new THREE.Vector3(), vP = new THREE.Vector3();
const C_NEC = new THREE.Color(0xfffbe0), C_MEL = new THREE.Color(0xb85a00), C_ESTRAGA = new THREE.Color(0x9aa070), cc = new THREE.Color();
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const constroi = i < 7 ? 0 : i === 7 ? seg(t, 7, .25, .95) : 1;
  const mel = i < 5 ? 0 : i === 5 ? seg(t, 5, .15, .8) : i === 9 ? 1 - .45 * seg(t, 9, .3, .9) : i === 10 ? .55 + .45 * seg(t, 10, .2, .6) : 1;
  const tampa = i < 10 ? 0 : i === 10 ? seg(t, 10, .25, .85) : 1;
  const ovos = i < 12 ? 0 : i === 12 ? seg(t, 12, .5, 1) : 1;
  const fim = i >= 13 ? seg(t, 13, 0, .3) : 0;
  return { i, L, constroi, mel, tampa, ovos, fim };
}
const brilha = (mat, f, t, cor = 0xff7a1a) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const FOCO = [-6.2, 1.5, -4, -3.7, 3.5, 3.5, 4.6, 4.6, 6.0, 3.5, 3.5, 4.6, 6.5, 2, 2];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = eio((t - T0[i]) / 2.2); MUNDO.position.x = -lerp(k0, k1, i === 0 ? 1 : f); }
  FLORES.forEach((g, k) => g.rotation.z = Math.sin(t * .8 + k) * .04);
  // células
  CELS.forEach((c, k) => {
    let s = 1; if (c.l >= 6) s = cl(E.constroi * 9 - (c.l - 6) - (c.c / NC) * .8); if (i < 7 && c.l >= 6) s = 0;
    const z = -DZ / 2 + (1 - s) * -.0; vS.set(1, Math.max(.001, s), 1); vP.set(c.x, c.y, -DZ / 2 * s - (1 - s) * .0);
    mt.compose(vP.set(c.x, c.y, -DZ * s / 2), q0, vS.set(s || .001, Math.max(.001, s), s || .001)); PAREDES.setMatrixAt(k, mt);
    mt.compose(vP.set(c.x, c.y, -DZ + .01), qc, vS.set(s || .001, s || .001, 1)); FUNDOS.setMatrixAt(k, mt);
    // conteúdo: néctar → mel
    let h = 0; cc.copy(C_NEC);
    if (c === CEL1 && i === 1) { h = .75 * seg(t, 1, .05, .3); cc.copy(C_NEC).lerp(C_ESTRAGA, seg(t, 1, .4, .9)); }
    if (ehFoco(c) && ((i >= 3 && i <= 6) || (i >= 9))) { h = lerp(.85, .62, E.mel); cc.copy(C_NEC).lerp(C_MEL, E.mel); if (i === 3) h = .85; }
    if (ehFoco(c) && i === 9) { h = .62 + .15 * seg(t, 9, .3, .9); }
    if (i >= 11 && c.l < 6 && !ehFoco(c) && (c.c + c.l) % 3 !== 0) { h = .62; cc.copy(C_MEL); }
    mt.compose(vP.set(c.x, c.y, -DZ + h * DZ / 2), q0, vS.set(h > 0 ? 1 : .001, Math.max(.001, h * DZ), h > 0 ? 1 : .001)); CONTEUDO.setMatrixAt(k, mt); CONTEUDO.setColorAt(k, cc);
    // tampa de cera
    let tp = 0; if (ehFoco(c) && i >= 10) tp = cl(E.tampa * 1.6 - (c.c - 3) / 12 - (c.l - 1) / 10); if (i >= 11 && c.l < 6 && !ehFoco(c) && (c.c + c.l) % 3 !== 0 && (c.c + c.l) % 2) tp = 1;
    const ty = -.03 + (1 - eo(tp)) * .7; mt.compose(vP.set(c.x, c.y, ty), q0, vS.set(tp > .01 ? 1 : .001, 1, tp > .01 ? 1 : .001)); TAMPAS.setMatrixAt(k, mt);
    // ovos
    const ov = ehRainha(c) && (c.c + c.l) % 2 === 0 ? cl(E.ovos * 3 - (c.c - 14) / 6) : 0; mt.compose(vP.set(c.x, c.y, -DZ + .1), new THREE.Quaternion(), vS.setScalar(ov > .01 ? ov : .001)); OVOS.setMatrixAt(k, mt);
    // contorno aceso dos seis lados
    const lz = (i === 7 && L > .7 && c.l >= 6 && s > .9) || (i === 8 && ehComp(c) && L > .45) || (i === 5 && L > .75 && ehFoco(c)) ? 1 : 0;
    mt.compose(vP.set(c.x, c.y, .02), qc, vS.setScalar(lz ? 1 : .001)); LUZ_HEX.setMatrixAt(k, mt); });
  [PAREDES, FUNDOS, CONTEUDO, TAMPAS, OVOS, LUZ_HEX].forEach(m => m.instanceMatrix.needsUpdate = true); CONTEUDO.instanceColor.needsUpdate = true;
  LUZ_HEX.material.opacity = .55 + .35 * Math.sin(t * 7);
  brilha(MAT_TAMPA, i === 10 && L > .6 ? .8 : 0, t, 0xffd060); MAT_NECTAR.emissiveIntensity = i === 5 && L > .7 ? .4 + .2 * Math.sin(t * 7) : .2;
  // círculos × hexágonos (fala 8)
  { let n = 0; const mostra = i === 8 && L < .5; CELS.filter(ehComp).forEach((c, k) => { if (n >= 40) return; mt.compose(vP.set(c.x, c.y, .04), new THREE.Quaternion(), vS.setScalar(mostra ? 1 : .001)); CIRC.setMatrixAt(n, mt);
      mt.compose(vP.set(c.x + HX / 2, c.y + RH * .5, .05), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2)), vS.setScalar(mostra ? 1 : .001)); VAOS.setMatrixAt(n, mt); n++; });
    for (; n < 40; n++) { mt.compose(vP.set(0, 0, 0), new THREE.Quaternion(), vS.setScalar(.001)); CIRC.setMatrixAt(n, mt); VAOS.setMatrixAt(n, mt); } CIRC.instanceMatrix.needsUpdate = VAOS.instanceMatrix.needsUpdate = true;
    VAOS.material.opacity = .6 + .3 * Math.sin(t * 8); }
  // abelha principal
  HEROI.visible = i <= 3; bate(HEROI, t); HEROI.scale.setScalar(i === 1 ? 1.3 : 2.2);
  if (i === 0) { const f = seg(t, 0, .35, 1), p = C_VOO.getPointAt(cl(f)), p2 = C_VOO.getPointAt(cl(f + .01)); HEROI.position.copy(p).add(V(0, L < .35 ? Math.sin(t * 6) * .03 : 0, 0)); if (f > 0) HEROI.lookAt(p2), HEROI.rotateY(-Math.PI / 2); else HEROI.rotation.set(0, 0, .3); }
  if (i === 1) { HEROI.position.set(CEL1.x - .55, CEL1.y + .1, .45); HEROI.rotation.set(0, 0, -.3); }
  if (i === 2 || i === 3) { HEROI.position.set(-4 + Math.sin(t * .8) * .1, 2 + Math.sin(t * 1.3) * .08, 1); HEROI.rotation.set(0, -.3, Math.sin(t * 2) * .05); }
  GOTA.visible = (i === 0 && L > .3) || i === 2 || i === 3 || (i === 1 && L < .25);
  if (GOTA.visible) { if (i <= 1) GOTA.position.copy(HEROI.position).add(V(.6, -.15, 0)); else GOTA.position.copy(HEROI.position).add(V(.62, -.12, .2)); GOTA.scale.setScalar(i === 3 ? 1.4 : 1); if (i === 1) GOTA.position.lerp(V(CEL1.x, CEL1.y, .1), seg(t, 1, 0, .25)); }
  GOTA.material.color.setHex(0xfff6c0);
  ENZ.forEach((m, k) => { m.visible = i === 2 && L > .2; if (!m.visible) return; const a = t * 3 + k * .9, r = .3 * (1 - cl((L - .2) / .7) * .6); m.position.copy(GOTA.position).add(V(Math.cos(a) * r, Math.sin(a * 1.3) * r * .6, Math.sin(a) * r)); m.scale.setScalar(1 + .4 * Math.sin(t * 9 + k)); });
  brilha(ENZ[0].material, i === 2 && L > .6 ? 1 : 0, t, 0xc060ff);
  // água: dentro da gota (3), evaporando com o vento (4), voltando do ar (9)
  AGUA.forEach((m, k) => { m.visible = false; const q = (t * .4 + k / 40) % 1;
    if (i === 3 && k < 26) { m.visible = true; const a = k * 2.4 + t, r = hs(k) * .22; m.position.copy(GOTA.position).add(V(Math.cos(a) * r, Math.sin(k * 1.7 + t) * r, Math.sin(a) * r * .6 + .1)); m.scale.setScalar(.6); return; }
    if (i === 4 && L > .3) { m.visible = true; const c = CELS.filter(ehFoco)[k % 32]; m.position.set(c.x + q * (k % 2 ? 2.5 : -2.5), c.y + q * 1.6, .1 + q * .8); m.scale.setScalar(.9 * (1 - q)); return; }
    if (i === 9 && L > .2) { m.visible = true; const c = CELS.filter(ehFoco)[k % 32]; m.position.set(c.x + (1 - q) * 1.5 * Math.sin(k), c.y + (1 - q) * 1.5, .1 + (1 - q) * 1.0); m.scale.setScalar(.8); } });
  MOFO.forEach((m, k) => { m.visible = i === 1 && L > .45; if (!m.visible) return; const q = (t * .5 + k / 14) % 1; m.position.set(CEL1.x + (hs(k) - .5) * .3, CEL1.y + (hs(k + 2) - .5) * .3, -DZ + .75 * DZ * .85 + q * .4); });
  // operárias
  const vis = i >= 4 && i <= 13; OPERARIAS.forEach((g, k) => { g.visible = vis && (k < (i === 12 || i >= 13 ? 40 : i === 4 ? 16 : i === 7 ? 10 : 14)); if (!g.visible) return;
    let x, y, z = .28, rz = 0, ry = Math.PI / 2;
    if (i === 4 || i === 9) { const c = CELS.filter(ehFoco)[(k * 5) % 32]; x = c.x; y = c.y + .1; z = .4; ry = Math.PI / 2; rz = .3; }
    else if (i === 7) { const c = CELS[6 * NC + 3 + k * 2]; x = c.x + Math.sin(t + k) * .1; y = c.y - .25 + E.constroi * 3; z = .35; rz = -.4; }
    else if (i === 12 || i >= 13) { const a = t * (.3 + hs(k) * .4) + k; x = 4.5 + Math.cos(a) * (2 + hs(k + 1) * 4.5); y = 3.2 + Math.sin(a * 1.3) * (1.4 + hs(k + 2) * 1.8); z = .3 + hs(k + 3) * .4; ry = -a; }
    else { x = -1.2 + hs(k + 7) * 11 + Math.sin(t * .5 + k) * .3; y = .3 + hs(k + 8) * (i >= 8 ? 6 : 2.4) + Math.cos(t * .4 + k) * .2; rz = Math.sin(t + k) * .5; }
    g.position.set(x, y, z); g.rotation.set(0, ry, rz); bate(g, t + k, i === 4 || i === 9 ? 1.5 : .5); });
  RAINHA.visible = i >= 12; if (RAINHA.visible) { const f = seg(t, 12, .45, 1); const c = CELS.find(c => c.l === 8 && c.c === Math.round(14 + f * 6)); RAINHA.position.set(c ? c.x : 6.6, 8 * HY * 0 + (c ? c.y : 3.7) + .1, .45); RAINHA.rotation.set(0, Math.PI / 2, -.2); bate(RAINHA, t, .3); }
  brilha(MAT_LISTRA, i === 12 && L > .7 ? .35 : 0, t, 0xffd23a);
  VENTO.forEach((m, k) => { m.visible = i === 4 && L > .2; if (!m.visible) return; const q = (t * 1.2 + k / 40) % 1; m.position.set(-.5 + hs(k) * 8 + q * 3, .5 + hs(k + 1) * 2.2 + q * .3, .7 + hs(k + 2) * .5); m.material.opacity = .6 * Math.sin(q * Math.PI); });
  CERA.forEach((m, k) => { m.visible = i === 7 && L > .1; if (!m.visible) return; const g = OPERARIAS[k % 10], q = (t * .8 + k / 16) % 1; m.position.copy(g.position).add(V(-.25, -.1 - q * .5, .05)); m.rotation.set(t + k, k, 0); });
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01 || (i === 5 && L > .7); if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(i === 5 ? .2 + hs(k + 2) * 5 : -1 + hs(k + 2) * 11, i === 5 ? .5 + hs(k + 5) * 1.8 : .5 + hs(k + 5) * 6, .3); m.scale.setScalar(Math.sin(f * Math.PI) * 1.6); m.rotation.set(t, t * 1.3, 0); });
  // setas: 1 = estraga; 6 = onde guardar?; 9 = umidade entrando
  SETAS.forEach((g, k) => { g.visible = false; const q = Math.abs(Math.sin(t * 5 + k));
    if (i === 1 && L > .45 && k === 0) { g.visible = true; g.position.set(CEL1.x, CEL1.y + .55 + q * .08, .2); g.rotation.set(0, 0, 0); }
    if (i === 6 && L > .2) { g.visible = true; g.position.set(2 + k * 2.6, 3.4 + q * .12, .3); g.rotation.set(0, 0, 0); g.scale.setScalar(.55); }
    if (i === 9 && L > .2) { g.visible = true; g.position.set(.8 + k * 1.6, 2.6 + q * .1, .4); g.rotation.set(0, 0, 0); g.scale.setScalar(.45); } });
  const alvo = i === 2 && L > .65 ? GOTA.position.clone().add(V(0, .7, 0)) : i === 5 && L > .7 ? V(3.5, 2.45, .3) : i === 7 && L > .7 ? V(4.6, 6.8, .3) : i === 10 && L > .6 ? V(3.5, 2.45, .3) : i === 12 && L > .7 ? RAINHA.position.clone().add(V(0, .8, 0)) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .1, 0)); SETA_P.scale.setScalar(.45); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[8, 1.6, 1.3, .3], [5.5, 1.8, 1.0, .1], [3.6, 2.2, 2, .3], [2.4, 2.1, 2.0, .2], [9, 2.8, 1.5, -.1], [6, 1.8, 1.3, .15], [17, 4, 3.3, .1], [14, 5, 4.2, -.15],
  [5.5, 4, 4.0, 0], [6, 2, 1.3, -.15], [6.5, 2, 1.3, .1], [18, 4, 3.5, .25], [9.5, 4.5, 3.9, .1], [24, 4, 3, .3], [25, 5, 3, -.3]];
function fx(t, A) { }
