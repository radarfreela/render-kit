// ---------- SAL · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const CAP_NORMAL = new THREE.Color(0xa47b52), CAP_LAVADO = new THREE.Color(0x857c70), CARNE_BOA = new THREE.Color(0xb8473a), CARNE_PODRE = new THREE.Color(0x7f8a50);
const FILE_BOM = new THREE.Color(0xf2916c), FILE_SECO = new THREE.Color(0xe07d5c);
const TPOS = V(TX, TY, TZ), CHAO_ESTRADA = V(RX, TR * TSY * .86 * .42, 2.6);
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const tJ = tAbs(11, 'jogado'), tP = tAbs(11, 'pisado');
  return { i, L, tJ, tP };
}
// foco do quadro: o mundo anda pra peça da fala ficar no centro [x, y, z]
const FOCO = [[0, 1.75, BZ], [.1, 1.25, BZ], [0, 0, -8], [-1, .2, -2.2], [TX, TY, TZ], [TX, TY, TZ], [-1.55, BY + .2, BZ + .1], [CUBAO_X, BY + .25, CUBAO_Z], [TX, TY, TZ], [TX, TY - .2, TZ],
  [.9, TY - .2, TZ], [RX, .7, 2.4], [2.2, .9, .6], [1, 1.2, -1], [1, 1.2, -1]];
const dentroTor = (k, G) => G.position.clone().add(TOR.cubos[k].userData.p.clone().multiply(G.scale));
function brilha(arr, cx, cy, cz, rx, ry, rz, forca, t, k0 = 0) {
  arr.forEach((m, k) => { const f = (t * (.8 + hs(k + k0) * .6) + hs(k + k0 + 3)) % 1, a = forca * Math.sin(f * Math.PI) ** 2;
    m.visible = a > .02; if (!m.visible) return; m.material.opacity = a; m.scale.set(.4 * (.5 + f), 1.6 * (.5 + f), .4 * (.5 + f)); m.rotation.y = t * 3 + k;
    m.position.set(cx + (hs(k + k0 + 11) - .5) * 2 * rx, cy + (hs(k + k0 + 12) - .5) * 2 * ry, cz + (hs(k + k0 + 13) - .5) * 2 * rz); }); }
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.set(-lerp(k0[0], k1[0], f), -lerp(k0[1], k1[1], f), -lerp(k0[2], k1[2], f)); }
  // ---- água: ondinhas e reflexos ----
  for (let k = 0; k < AGUA_P.count; k++) { const x = AGUA_Z0[k * 3], y = AGUA_Z0[k * 3 + 1]; AGUA_P.setZ(k, Math.sin(x * .35 + t * 1.4) * .06 + Math.cos(y * .5 + t * 1.1) * .05); }
  AGUA_P.needsUpdate = true; if (AC) AGUA.geometry.computeVertexNormals();
  BRILHO_AGUA.forEach((m, k) => { const f = (t * (.5 + hs(k) * .5) + hs(k + 9)) % 1; m.material.opacity = Math.sin(f * Math.PI) ** 3 * (i === 2 ? 1 : .7); m.visible = m.material.opacity > .02; });
  // ---- crostas de sal: finas no começo, crescem com a evaporação (fala 3) ----
  CROSTAS.forEach((g, k) => { const u = g.userData; const cr = i < 3 ? .3 : i === 3 ? lerp(.3, 1, seg(t, 3, .08 + u.f * .3, .3 + u.f * .3)) : 1;
    g.scale.set(u.s.x * cr, cr * (1 + .4 * (i === 3 ? seg(t, 3, .1, .6) : i > 3 ? 1 : 0)), u.s.z * cr); });
  // vapor subindo da água (fala 3)
  VAPOR.forEach((m, k) => { const on = i === 3 ? seg(t, 3, 0, .1) * (1 - seg(t, 3, .85, 1)) : i === 2 ? seg(t, 2, .8, 1) * .5 : 0; m.visible = on > .01; if (!m.visible) return;
    const f = (t * .35 + hs(k + 30)) % 1; m.position.set(-6 + hs(k + 31) * 11 + Math.sin(f * 6 + k) * .3, f * 4.5, -3.8 - hs(k + 32) * 6); m.scale.setScalar(.5 + f * 1.3); m.material.opacity = on * (AC ? .4 : .7) * Math.sin(f * Math.PI); });
  // ---- torrão principal ----
  const G = TOR.G; let tv = true, tesc = 1, corte = false, lav = 0, apag = 0; const pos = TPOS.clone(), rot = V(0, 0, 0); let cub = () => 1, sx = 1, sy = 1;
  if (i === 0) { rot.y = .5 * Math.sin(t * .7) * (1 - seg(t, 0, .4, .52)); corte = L > .52; cub = () => 1 - seg(t, 0, .72, .95); lav = seg(t, 0, .72, .95); }
  else if (i === 1) { tesc = 1 - seg(t, 1, 0, .16); cub = () => 0; lav = 1; }
  else if (i === 2 || i === 3) tv = false;
  else if (i === 4) { tesc = seg(t, 4, .25, .85); rot.y = (1 - tesc) * 2; }
  else if (i === 5) { corte = true; apag = cl((t - tAbs(5, 'esse') + .2) / .3); }
  else if (i === 6 || i === 7) { rot.y = .15 * Math.sin(t * .8); }
  else if (i === 8) { corte = true; cub = k => 1 - .45 * seg(t, 8, .3 + k * .018, .42 + k * .018); lav = .15 * seg(t, 8, .4, 1); }
  else if (i === 9) { corte = true; cub = k => .55 * (1 - seg(t, 9, .06 + k * .016, .3 + k * .016)); lav = .15 + .85 * seg(t, 9, .1, .75); }
  else if (i === 10) { cub = () => 0; lav = 1; rot.y = .2 * Math.sin(t * .8); }
  else if (i === 11) { cub = () => 0; lav = 1; const u = eio((t - (E.tJ - .45)) / .85); if (u > 0) { pos.copy(TPOS).lerp(CHAO_ESTRADA, u); pos.y += Math.sin(Math.PI * u) * 2.4; tesc = lerp(1, .42, u); rot.set(u * 5.2, u * 1.3, 0); }
    if (u >= 1) { const b = t - (E.tJ + .4); pos.y += Math.abs(Math.sin(b * 9)) * .25 * Math.max(0, 1 - b * 2.5); }
    const sm = eo((t - E.tP) / .12); if (t > E.tP) { sy = 1 - .85 * sm; sx = 1 + .35 * sm; pos.y = CHAO_ESTRADA.y * sy; } tv = t < E.tP + .22; }
  else tv = false;
  G.visible = tv && tesc > .01; G.position.copy(pos); G.rotation.set(rot.x, rot.y, rot.z); G.scale.set(Math.max(.01, tesc) * sx, Math.max(.01, tesc) * sy, Math.max(.01, tesc) * sx);
  CORTE.constant = corte ? G.position.z + MUNDO.position.z : 1000;
  if (SOMBRA_TOR) { const no = G.visible && G.position.distanceTo(TPOS) < .05; SOMBRA_TOR.visible = no || (TOR2.G.visible && i >= 13); SOMBRA_TOR.material.opacity = .55 * (no ? Math.min(1, G.scale.x) : Math.min(1, TOR2.G.scale.x)); }
  TOR.cap.visible = corte; TOR.terra.forEach(m => m.visible = corte); TOR.graos.forEach(m => m.visible = corte);
  TOR.capM.color.copy(CAP_NORMAL).lerp(CAP_LAVADO, lav).multiplyScalar(1 - .35 * apag);
  TOR.graos.forEach(m => m.material.color.setHex(0x8d8a85).multiplyScalar(1 - .3 * apag));
  TOR.cubos.forEach((m, k) => { const s = cub(k); m.visible = corte && s > .02; m.scale.setScalar(Math.max(.01, s) * (1 + (i === 5 ? .12 * apag * Math.sin(t * 7 + k) : 0)));
    m.material.emissiveIntensity = .35 + (i === 5 ? .9 * seg(t, 5, .15, .4) * (.7 + .3 * Math.sin(t * 6 + k)) : 0) + (i === 0 && L < .7 ? .3 : 0); });
  // ---- pedaços raspados da beira formando o torrão (fala 4) ----
  PEDACOS.forEach((m, k) => { m.visible = i === 4; if (!m.visible) return; const u = m.userData, a = .05 + hs(k + 40) * .5, f = seg(t, 4, a, a + .3);
    const fim = TPOS.clone().add(u.para.clone().multiplyScalar(.5 + .5 * tesc)); m.position.copy(u.de).lerp(fim, f); m.position.y += Math.sin(Math.PI * f) * 2.2; m.rotation.set(f * 6 + k, f * 4, 0);
    m.scale.setScalar(Math.max(.01, 1 - f * f)); m.visible = f < .99; });
  // ---- peixe, carne, filé ----
  const sPx = i === 0 ? 0 : i <= 3 ? 1 : i === 4 ? 1 - seg(t, 4, 0, .2) : 0; PEIXE.visible = sPx > .01; PEIXE.scale.setScalar(Math.max(.01, sPx));
  const sCa = i <= 3 ? 1 : i === 4 ? 1 - seg(t, 4, 0, .2) : i === 10 ? ebk(seg(t, 10, 0, .15)) : i === 11 ? 1 : 0; CARNE.visible = sCa > .01; CARNE.scale.setScalar(Math.max(.01, sCa));
  CARNE_M.color.copy(CARNE_BOA).lerp(CARNE_PODRE, i === 10 ? seg(t, 10, .6, .95) : i === 11 ? 1 : 0);
  // tigela salgando: fala 1 (peixe e carne), fala 12 (filé)
  let alvoT = null, pour = 0;
  if (i === 1) { const s2 = L > .52; alvoT = s2 ? V(CARNE.position.x, BY + .3, CARNE.position.z) : V(PEIXE.position.x, BY + .36, PEIXE.position.z); pour = s2 ? seg(t, 1, .55, .65) * (1 - seg(t, 1, .9, .97)) : seg(t, 1, .08, .18) * (1 - seg(t, 1, .42, .5)); }
  if (i === 12) { alvoT = V(FILE.position.x, BY + .25, FILE.position.z); pour = seg(t, 12, .04, .14) * (1 - seg(t, 12, .5, .58)); }
  TIGELA.visible = !!alvoT && pour > .01;
  if (TIGELA.visible) { TIGELA.rotation.set(0, 0, -1.05 * pour); TIGELA.position.copy(alvoT).add(V(-.55, 1.15 + (1 - pour) * .5, 0)); }
  const lip = V(.46, .36, 0).applyEuler(TIGELA.rotation).add(TIGELA.position);
  GRAOS.forEach((m, k) => { m.visible = TIGELA.visible && pour > .9; if (!m.visible) return; const f = (t * 1.5 + hs(k + 60)) % 1; m.position.set(lip.x + (hs(k + 61) - .5) * .12 + f * .05, lerp(lip.y, alvoT.y, f), lip.z + (hs(k + 62) - .5) * .2); m.rotation.set(t * 4 + k, k, 0); });
  const tS0P = T0[1] + (FIM[1] - T0[1]) * .2, tS0C = T0[1] + (FIM[1] - T0[1]) * .66, dS = (FIM[1] - T0[1]) * .008;
  SAL_P.forEach((m, k) => m.visible = i >= 1 && i <= 4 && t > tS0P + k * dS); SAL_C.forEach((m, k) => m.visible = i >= 1 && i <= 4 && t > tS0C + k * dS);
  const tS0F = T0[12] + (FIM[12] - T0[12]) * .16, dSF = (FIM[12] - T0[12]) * .01; SAL_F.forEach((m, k) => m.visible = i >= 12 && t > tS0F + k * dSF);
  // filé: cubos de sal caem em cima e puxam as gotas de água (fala 6)
  const cf = i === 6 ? 1 : 0; CUBOS_F.forEach((m, k) => { const a = .04 + k * .012, f = eo(seg(t, 6, a, a + .1)); m.visible = !!cf && f > 0; m.position.y = .3 + (1 - f) * 1.5; });
  GOTAS_F.forEach((m, k) => { m.visible = i === 6 && L > .2; if (!m.visible) return; const f = (t * .55 + hs(k + 70)) % 1, c = CUBOS_F[k % CUBOS_F.length].position;
    const lado = k % 3, de = lado === 0 ? V((hs(k + 71) - .5) * .9, .1 + hs(k + 72) * .1, .32) : lado === 1 ? V((hs(k + 71) - .5) * .9, .1 + hs(k + 72) * .1, -.32) : V((hs(k + 71) - .5) * .8, .25, (hs(k + 72) - .5) * .5);
    m.position.copy(de).lerp(V(c.x, .32, c.z), eio(f)); m.position.y += Math.sin(Math.PI * f) * .3; m.scale.setScalar(Math.max(.01, Math.sin(Math.PI * cl(f * 1.15)) * 1.3)); });
  const seca = i === 6 ? seg(t, 6, .25, .95) : 0; FILE.scale.set(1, 1 - .18 * seca, 1 - .06 * seca); FILE_M.color.copy(FILE_BOM).lerp(FILE_SECO, seca);
  // cubo grande derretendo na gota (fala 7)
  const cb = i === 7 ? ebk(seg(t, 7, 0, .15)) : 0, der = seg(t, 7, .42, .9);
  CUBAO.visible = i === 7 && der < .98; CUBAO.scale.set(Math.max(.01, cb * (1 - der)), Math.max(.01, cb * (1 - der) * (1 - .3 * der)), Math.max(.01, cb * (1 - der))); CUBAO.position.set(CUBAO_X, BY + .21 * CUBAO.scale.y, CUBAO_Z); CUBAO.rotation.y = .4;
  CUBAO.material.opacity = 1 - .4 * der;
  const gq = seg(t, 7, .2, .4); GOTAO.visible = i === 7 && L > .18 && L < .46; GOTAO.position.set(CUBAO_X, BY + .42 + (1 - gq) * 2.2 - (L > .4 ? (L - .4) * 4 : 0), CUBAO_Z); GOTAO.scale.set(1, 1.25, 1);
  POCA_C.visible = i === 7 && L > .4; POCA_C.scale.setScalar(Math.max(.01, .18 + .32 * seg(t, 7, .4, .95))); POCA_C.position.set(CUBAO_X, BY + .006, CUBAO_Z);
  // umidade entrando (fala 8)
  GOTAS_U.forEach((m, k) => { const kk = k % 28, a = .3 + kk * .018 - .2, f = seg(t, 8, a, a + .2); m.visible = i === 8 && f > 0 && f < 1; if (!m.visible) return;
    const alvo = dentroTor(kk, G), de = alvo.clone().add(V((hs(k + 80) - .5) * 2.4, (hs(k + 81) - .2) * 2, 1.3 + hs(k + 82))); m.position.copy(de).lerp(alvo, f); m.scale.setScalar(1 - .5 * f); });
  NEVOA.forEach((m, k) => { const on = i === 8 ? seg(t, 8, 0, .25) : i === 9 ? 1 - seg(t, 9, .7, 1) : 0; m.visible = on > .01; if (!m.visible) return;
    const f = (t * .12 + hs(k + 90)) % 1; m.position.set(TX + (hs(k + 91) - .5) * 5 + f * 1.5, BY + .2 + hs(k + 92) * 2.6, TZ + (hs(k + 93) - .5) * 3); m.scale.setScalar(1 + f); m.material.opacity = on * (AC ? .1 : .28) * Math.sin(Math.PI * f); });
  // água salgada escorrendo pelo corte e pingando (fala 9)
  const fundo = -TR * TSY * .78;
  ESCORRE.forEach((m, k) => { m.visible = i === 9 && L > .08; if (!m.visible) return; const c = TOR.cubos[(k * 5) % 28].userData.p, f = (t * .45 + hs(k + 100)) % 1;
    const y = lerp(c.y, fundo, f); if (f < .8) m.position.set(G.position.x + c.x * (1 - f * .3), G.position.y + y, G.position.z + .07); else m.position.set(G.position.x + c.x * .7, G.position.y + fundo - (f - .8) * 4.5, G.position.z + .25);
    m.scale.set(1, 1 + (f > .8 ? -.4 : .4), 1); });
  POCA.visible = i === 9 || i === 10; POCA.scale.set(Math.max(.01, (i === 9 ? seg(t, 9, .15, 1) : 1) * 1.1), Math.max(.01, (i === 9 ? seg(t, 9, .15, 1) : 1) * .7), 1); POCA.position.set(TX + .1, BY + .006, TZ + .5);
  // por fora parece sal, mas a carne estraga (fala 10)
  MIG_C.forEach((m, k) => { const f = seg(t, 10, .42 + k * .012, .55 + k * .012); m.visible = (i === 10 && f > 0) || i === 11; if (!m.visible) return;
    m.position.set(CARNE.position.x + (hs(k + 110) - .5) * .6, lerp(BY + 1.2, BY + .31, i === 11 ? 1 : f), CARNE.position.z + (hs(k + 111) - .5) * .45); });
  MOSCAS.forEach((g, k) => { const on = i === 10 ? seg(t, 10, .7, .85) : i === 11 ? 1 : 0; g.visible = on > .01; if (!g.visible) return; const a = t * (2.5 + hs(k) * 2) + k * 1.3;
    g.position.set(CARNE.position.x + Math.cos(a) * (.35 + hs(k + 1) * .25), BY + .45 + Math.sin(t * 5 + k) * .15 + hs(k + 2) * .3, CARNE.position.z + Math.sin(a) * (.3 + hs(k + 3) * .2)); g.rotation.y = -a;
    g.children[1].rotation.z = g.children[2].rotation.z = Math.sin(t * 60 + k) * .6; });
  // boneco que pisa (fala 11)
  BONECO.visible = i === 11; if (BONECO.visible) { const parar = E.tP - .5, zP = 2.6 - .36;
    let z, anda = 0; if (t < parar) { z = lerp(-5, zP, eio(cl((t - T0[11]) / (parar - T0[11])))); anda = 1; } else if (t < E.tP + .45) z = zP; else { z = zP + (t - E.tP - .45) * 2.2; anda = 1; }
    BONECO.position.set(RX - .05, 0, z); BONECO.rotation.y = 0;
    PERNAS[0].rotation.x = anda * Math.sin(t * 9) * .5; PERNAS[1].rotation.x = anda * -Math.sin(t * 9) * .5;
    if (!anda) { const sobe = seg(t, 11, 0, 1) * 0 + cl((t - parar) / .3), desce = cl((t - E.tP + .08) / .08); PERNAS[1].rotation.x = -1.25 * eo(sobe) + .8 * desce; PERNAS[0].rotation.x = .12; BONECO.position.y = .05 * eo(sobe) * (1 - desce); } }
  // migalhas cinzas do torrão pisado (fala 11 em diante)
  const tM = t - E.tP; const sumM = i >= 12 ? 0 : 0;
  MIGALHAS.forEach((m, k) => { m.visible = (i === 11 && tM > 0) || i >= 12; if (!m.visible) return; const f = i >= 12 ? 1 : eo(tM / .35), u = m.userData;
    m.position.set(CHAO_ESTRADA.x + u.d.x * f, .04 + Math.sin(Math.PI * cl(tM / .35)) * .25 * (i === 11 ? 1 : 0), CHAO_ESTRADA.z + u.d.z * f); m.rotation.set(k, k * 2, 0); m.scale.setScalar(1 + sumM); });
  // poeira cinza (pisada e fala 12)
  PO.forEach((m, k) => { let a = 0; const f = (t * .5 + hs(k + 120)) % 1;
    if (i === 11 && tM > 0) { const g2 = cl(tM / 1.2); a = .55 * (1 - g2); m.position.set(CHAO_ESTRADA.x + (hs(k + 121) - .5) * 1.8 * (.3 + g2), .1 + g2 * (.6 + hs(k + 122)), CHAO_ESTRADA.z + (hs(k + 123) - .5) * 1.4 * (.3 + g2)); m.scale.setScalar(.6 + g2 * 1.5); }
    else if (i === 12 && L > .5) { a = .5 * seg(t, 12, .5, .62) * Math.sin(Math.PI * f); m.position.set(CHAO_ESTRADA.x + (hs(k + 121) - .5) * 1.6 + f * .8, .05 + f * 1.4, CHAO_ESTRADA.z + (hs(k + 123) - .5) * 1.2); m.scale.setScalar(.6 + f); }
    m.material.opacity = a; m.visible = a > .01; });
  // segundo torrão, inteiro e bom (falas 13–14)
  const n2 = i === 13 ? ebk(seg(t, 13, .05, .3)) : i > 13 ? 1 : 0; TOR2.G.visible = n2 > .01; TOR2.G.position.copy(TPOS); TOR2.G.scale.setScalar(Math.max(.01, n2)); TOR2.G.rotation.y = t * .3;
  // brilhos: torrão bom (fala 0), crostas (falas 3 e 12), por fora "parece sal" (fala 10), torrão novo (13–14)
  if (i === 0) brilha(BRILHOS, TX, TY, TZ, 1.1, 1.2, 1.0, 1 - seg(t, 0, .45, .6), t);
  else if (i === 3) brilha(BRILHOS, -1, .4, -2.2, 5, .35, 1.3, seg(t, 3, .35, .6), t);
  else if (i === 10) brilha(BRILHOS, TX, TY, TZ, 1.0, 1.1, 1.0, 1 - seg(t, 10, .4, .55), t);
  else if (i === 12) brilha(BRILHOS, -1, .4, -2.2, 5, .35, 1.3, 1 - seg(t, 12, .5, .62), t);
  else if (i >= 13) brilha(BRILHOS, TX, TY, TZ, 1.1, 1.2, 1.0, seg(t, 13, .2, .4), t);
  else brilha(BRILHOS, 0, 0, 0, 1, 1, 1, 0, t);
  // pergaminho com a referência (fala 11)
  const pg = i === 11 ? seg(t, 11, .03, .22) * (1 - seg(t, 11, .94, 1)) : 0; PERG.visible = pg > .01;
  if (PERG.visible) { desenhaPerg(); PERG.position.copy(C.position).multiplyScalar(.5).sub(MUNDO.position).add(V(0, 1.2 + Math.sin(t) * .03, 0)); PERG.scale.setScalar(.3); PERG.lookAt(C.position); const u = Math.max(.02, eio(pg));
    PERG_F.scale.set(u, 1, 1); ROLOS.forEach(r => r.position.set(r.userData.s * 2 * u, 0, .05)); }
  // seta da peça apresentada
  const alvo = i === 2 && t > tAbs(2, 'esse') - .1 ? V(.5, 1.7, -10) : i === 5 && t > tAbs(5, 'esse') - .1 ? dentroTor(0, G).add(V(0, .14, .12)) : null;
  SETA_P.visible = !!alvo; if (alvo) { const sc = i === 2 ? 2.2 : .45; SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .15 * sc, 0)); SETA_P.scale.setScalar(sc); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[7.2, 1.0, 0, .22], [6.8, 3.4, 0, -.3], [17, 5, 1.6, .12], [7, 2.6, .1, -.75], [9.5, 2.4, .2, .55], [5.6, .35, 0, 0], [3.8, 1.7, 0, -.35], [3.4, 1.0, 0, .3],
  [5.6, .7, 0, -.12], [6.4, -.15, -.2, .1], [7.5, 1.1, 0, .45], [10, 2.0, .4, .7], [13, 3.6, 0, .4], [17, 5.5, .3, .3], [16.5, 5, .3, -.3]];
function fx(t, A) { const i = A.E.i; const hum = i === 8 ? seg(t, 8, 0, .3) : i === 9 ? 1 : i === 10 ? 1 - seg(t, 10, 0, .3) : 0;
  S.background.copy(CEU_SAL).lerp(CEU_UMIDO, hum); sol.intensity = AC ? SOL_A * (1 - .35 * hum) : 3.1 - .9 * hum; hemi.intensity = AC ? HEMI_A * (1 - .1 * hum) : 1.3 - .15 * hum; }
