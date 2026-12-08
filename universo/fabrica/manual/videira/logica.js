// ---------- VIDEIRA · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const TODAS_F = []; COPA.traverse(o => { if (o.userData && o.userData.b) TODAS_F.push(o); });
const RAIZ_MAIN = RAIZ_C.filter((_, k) => k % 3 === 0);
const COR_VERDE = new THREE.Color(0x5fae3a), COR_SECA = new THREE.Color(0x8a5a2a), COR_UVA = new THREE.Color(0x4e1a5e), COR_UVA_VERDE = new THREE.Color(0x9cc455), COR_UVA_ROSA = new THREE.Color(0xb04a78), COR_RAMO = new THREE.Color(0x7a5634), COR_RAMO_SECO = new THREE.Color(0x4a3a2c);
// rotas da seiva: trechos de curva; fim = até onde vai no último trecho
const rota = (segs, fim = 1) => { const L = segs.map(c => c.getLength()); L[L.length - 1] *= fim; return { segs, L, tot: L.reduce((a, b) => a + b, 0), fim }; };
const R_L = rota([TR, AL, PL]), R_R = rota([TR, AR, PR]), R_C = rota([TR, SC0, SC1]), R_TOCO = rota([TR, SC0]), R_T = rota([TR]);
const R_L1 = rota([TR, AL], .35), R_L2 = rota([TR, AL], .75), R_R1 = rota([TR, AR], .35), R_R2 = rota([TR, AR], .75);
const LANES = [-.13, -.045, .045, .13];
function naRota(r, f, off, zTr) { let s = f * r.tot;
  for (let q = 0; q < r.segs.length; q++) { const c = r.segs[q], Lq = r.L[q]; if (s <= Lq || q === r.segs.length - 1) { const full = c.getLength(); const u = cl(s / full, 0, q === r.segs.length - 1 ? r.fim : 1);
      const p = c.getPointAt(u); if (q === 0) { const d = c.getTangentAt(u), L = Math.hypot(d.x, d.y) || 1; p.x -= d.y / L * off; p.y += d.x / L * off; p.z = ZT + zTr; } else p.z += .1; return p; } s -= Lq; } }
function poeTesoura(alvo, open, rz, ry, chegada, esc) { TESOURA.visible = chegada > .01; if (!TESOURA.visible) return;
  TESOURA.rotation.set(0, ry, rz); TESOURA.scale.setScalar(esc);
  const dir = V(Math.cos(rz), Math.sin(rz), 0); TESOURA.position.copy(alvo).sub(dir.multiplyScalar(.3 * esc)).add(V(.5 * (1 - chegada), .9 * (1 - chegada), .22));
  LAMINAS[0].rotation.z = .5 * open; LAMINAS[1].rotation.z = -.5 * open; }
function cai(g, p0, alvo, rotZ, q, rx = 0) { const qq = q * q; g.position.set(lerp(p0.x, alvo.x, q), lerp(p0.y, alvo.y, qq), lerp(p0.z, alvo.z, q)); g.rotation.set(rx * q, 0, rotZ * eo(q)); }
function estado(t) { const i = fala(t), L = loc(t, i); return { i, L }; }
// foco do quadro: o mundo anda pra peça ficar no centro [x, y]
const FOCO = [[0, 1.9], [-2.0, 3.0], [0, -1.6], [0, 1.2], [0, 2.6], [0, 1.2], [1.2, 2.3], [-.15, 3.0], [-1.3, .4], [-1.9, 2.5], [0, 2.4], [-1.0, 2.0], [0, 2.0], [0, 1.0], [0, 1.0]];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.set(-lerp(k0[0], k1[0], f), -lerp(k0[1], k1[1], f), 0); }
  MUNDO.rotation.y = i === 14 ? -(t - T0[14]) * .1 : 0;
  // folhas balançando ao vento da manhã
  TODAS_F.forEach(f => { const u = f.userData; f.rotation.z = u.z0 + .07 * Math.sin(t * 1.6 + u.k * 1.3); u.b.rotation.y = .1 * Math.sin(t * 1.1 + u.k); });
  // ---- raízes (crescem na fala 2) ----
  const gr = i < 2 ? 0 : i === 2 ? 1 : 1;
  RAIZES.forEach((m, k) => { const main = k % 3 === 0, p = i < 2 ? 0 : i === 2 ? (main ? seg(t, 2, .02 + (k / 3) * .02, .4) : seg(t, 2, .25, .55)) : 1; m.visible = p > .01;
    const n = m.geometry.index.count; m.geometry.setDrawRange(0, Math.floor(n * p / 3) * 3); });
  MAT_RAIZ.emissiveIntensity = i === 2 ? .45 * seg(t, 2, .55, .7) * (.6 + .4 * Math.sin(t * 6)) : 0;
  AGUA_S.forEach((m, k) => { m.scale.setScalar(.8 + .3 * Math.sin(t * 4 + k)); m.visible = i >= 2; });
  AGUA_R.forEach((m, k) => { const on = i === 2 ? seg(t, 2, .4, .55) : 0; m.visible = on > .01; if (!m.visible) return; const c = RAIZ_MAIN[k % RAIZ_MAIN.length], f = (t * .3 + hs(k + 7)) % 1;
    let p; if (f < .75) { p = c.getPointAt(1 - f / .75); p.z = .09; } else { p = TR.getPointAt((f - .75) / .25 * .45); p.z = ZT + .26; } m.position.copy(p); m.scale.setScalar(on * (f > .95 ? (1 - f) * 20 : 1)); });
  // ---- tronco: corte (falas 0 no fim e 5) ----
  const cortado = (i === 0 && L > .72) || (i === 5 && L > .08);
  CORTE_T.constant = cortado ? ZT : 1000; FACE_T.visible = cortado; CANOS.forEach(m => m.visible = cortado);
  MAT_CANO.emissiveIntensity = i === 5 ? .3 + .6 * seg(t, 5, .6, .75) * (.6 + .4 * Math.sin(t * 7)) : .3;
  MAT_TRONCO.emissive.setHex(0xffa040); MAT_TRONCO.emissiveIntensity = i === 3 ? .35 * seg(t, 3, .05, .2) * (1 - seg(t, 3, .9, 1)) * (.6 + .4 * Math.sin(t * 5)) : 0;
  ANEL.visible = i === 3 && L < .5; if (ANEL.visible) { const u = seg(t, 3, .03, .42); const p = TR.getPointAt(u); ANEL.position.copy(p); ANEL.rotation.x = Math.PI / 2; ANEL.material.opacity = .9 * (1 - seg(t, 3, .38, .48)); ANEL.scale.setScalar(1 + .1 * Math.sin(t * 9)); }
  COPA.position.y = i === 3 ? .07 * Math.sin((t - T0[3]) * 9) * seg(t, 3, .4, .45) * (1 - seg(t, 3, .45, .6)) : 0;
  // ---- ramos: rebrotam na fala 4 ----
  const gR = i === 4 ? seg(t, 4, .04, .5) : 1;
  [RAMO_L, RAMO_R].forEach(m => { const n = m.geometry.index.count; m.geometry.setDrawRange(0, Math.floor(n * Math.max(.001, gR) / 3) * 3); });
  MAT_RAMO.emissive.setHex(0xffb040); MAT_RAMO.emissiveIntensity = i === 4 ? .4 * seg(t, 4, .62, .72) * (.6 + .4 * Math.sin(t * 6)) : 0; MAT_RAMO_C.emissive.setHex(0xffb040); MAT_RAMO_C.emissiveIntensity = MAT_RAMO.emissiveIntensity;
  const pop = u => i === 4 ? ebk(cl((gR - u) / .12)) : 1;
  FOLHAS_L.concat(FOLHAS_R).forEach(f => f.scale.setScalar(Math.max(.001, pop(f.userData.u))));
  // cachos: tamanho por ano (11 cresce), cor (6 amadurece na direita)
  const escAno = i < 11 ? 1 : i === 11 ? 1 + .55 * seg(t, 11, .05, .5) : 1.55;
  const amad = i === 6 ? seg(t, 6, .3, .9) : 1;
  CACHOS_L.forEach(c => c.scale.setScalar(Math.max(.001, escAno * pop(c.userData.u + .08))));
  CACHOS_R.forEach(c => c.scale.setScalar(Math.max(.001, escAno * pop(c.userData.u + .08) * (i === 6 ? .5 + .5 * amad : 1))));
  if (amad < .5) MAT_UVA_R.color.copy(COR_UVA_VERDE).lerp(COR_UVA_ROSA, amad * 2); else MAT_UVA_R.color.copy(COR_UVA_ROSA).lerp(COR_UVA, amad * 2 - 1);
  const ext = i < 11 ? 0 : i === 11 ? ebk(seg(t, 11, .35, .7)) : 1; CACHOS_EXTRA.forEach((c, k) => { c.visible = ext > .01; c.scale.setScalar(Math.max(.001, ext * (k < 2 ? 1.3 : 1.05))); });
  const brilho = i === 10 ? .25 * seg(t, 10, .5, .7) : i === 11 ? .25 * (1 - seg(t, 11, .6, 1)) : i === 6 ? .3 * seg(t, 6, .5, .7) * (1 - seg(t, 6, .9, 1)) : 0;
  MAT_UVA_L.emissiveIntensity = (i === 6 ? 0 : brilho) * (.6 + .4 * Math.sin(t * 6)); MAT_UVA_R.emissiveIntensity = brilho * (.6 + .4 * Math.sin(t * 6));
  // folha da ponta acende quando a seiva chega (fala 1)
  MAT_FOLHA_P.emissive.setHex(0x60ff40); MAT_FOLHA_P.emissiveIntensity = i === 1 ? .35 * seg(t, 1, .4, .55) * (.5 + .5 * Math.sin(t * 6)) : 0;
  // ---- ramo de cima: cresce (4), é cortado e cai (7), seca e queima (8), some (9) ----
  const tSnip = .3, qC = i === 7 ? seg(t, 7, tSnip + .02, .62) : i > 7 ? 1 : 0;
  RAMO_C.visible = i < 9 || (i === 9 && L < .3);
  const queima = i === 9 ? seg(t, 9, 0, .3) : 0;
  RAMO_C.scale.setScalar(Math.max(.001, (i === 4 ? ebk(cl((gR - .3) / .3)) : 1) * (1 - queima)));
  cai(RAMO_C, PC, V(-2.05, .14, -1.1), -Math.PI / 2, qC, 0);
  if (i === 7 && qC > .97) RAMO_C.position.y += .06 * Math.abs(Math.sin((L - .62) * 30)) * (1 - seg(t, 7, .62, .75));
  const seca = i === 8 ? seg(t, 8, .05, .6) : i > 8 ? 1 : 0;
  MAT_FOLHA_C.color.copy(COR_VERDE).lerp(COR_SECA, seca); MAT_RAMO_C.color.copy(COR_RAMO).lerp(COR_RAMO_SECO, seca);
  FOLHAS_C.forEach(f => { f.userData.b.scale.set(1 - .3 * seca, 1 - .45 * seca, 1); f.userData.b.rotation.x = -.35 - seca * .9; });
  CACHO_C.scale.setScalar(1 - .45 * seca); MAT_UVA_C.color.copy(COR_UVA).lerp(new THREE.Color(0x2a1a20), seca);
  const fogo = i === 8 ? seg(t, 8, .62, .82) : i === 9 ? 1 - seg(t, 9, .1, .35) : 0;
  FOGO.visible = fogo > .01; FOGO.position.set(-.5, 0, -1.1);
  // ---- pontas: poda (9 esquerda, 10 direita) ----
  const qL = i === 9 ? seg(t, 9, .48, .68) : i > 9 ? 1 : 0, qR = i === 10 ? seg(t, 10, .2, .38) : i > 10 ? 1 : 0;
  const somePonta = i === 11 ? seg(t, 11, 0, .25) : i > 11 ? 1 : 0;
  const pPonta = i === 4 ? ebk(cl((gR - .92) / .1)) : 1;
  cai(PONTA_L, PONTA_L.userData.p0, V(-2.0, .1, ZT + .3), 1.0, qL, .3); cai(PONTA_R, PONTA_R.userData.p0, V(2.0, .1, ZT + .3), -1.0, qR, .3);
  PONTA_L.visible = PONTA_R.visible = somePonta < .99; PONTA_L.scale.setScalar(Math.max(.001, pPonta * (1 - somePonta))); PONTA_R.scale.setScalar(Math.max(.001, pPonta * (1 - somePonta)));
  // tesoura
  TESOURA.visible = false;
  if (i === 7) poeTesoura(PC, 1 - seg(t, 7, tSnip - .04, tSnip), Math.PI, .0, seg(t, 7, .02, .22) * (1 - seg(t, 7, .55, .7)), 1.3);
  else if (i === 9) poeTesoura(PONTA_L.userData.p0, 1 - seg(t, 9, .4, .47), -Math.PI / 2, .9, seg(t, 9, .05, .3), 1.0);
  else if (i === 10) poeTesoura(PONTA_R.userData.p0, 1 - seg(t, 10, .12, .19), -Math.PI / 2, -.9, seg(t, 10, 0, .1) * (1 - seg(t, 10, .45, .6)), 1.3);
  if (i === 7 && TESOURA.visible) TESOURA.rotation.x = .45;
  // ---- seiva ----
  let rotas = [], n = 0, vel = .22, zTr = .25;
  if (i === 0) { rotas = [R_L, R_R, R_C]; n = L > .1 ? 60 : 0; }
  else if (i === 1) { rotas = [R_L]; n = 30; vel = .3; }
  else if (i === 3) { rotas = [R_L, R_R, R_C]; n = L > .4 ? 60 : 0; }
  else if (i === 4) { rotas = [R_L, R_R, R_C]; n = L > .55 ? 60 : 0; }
  else if (i === 5) { rotas = [R_T]; n = L > .2 ? 90 : 0; zTr = .03; vel = .35; }
  else if (i === 6) { rotas = [R_R1, R_R2]; n = 50; vel = .3; }
  else if (i === 7) { rotas = L < tSnip ? [R_C] : [R_TOCO]; n = 45; vel = .3; }
  else if (i === 9) { rotas = L < .47 ? [R_L] : [R_L1, R_L2]; n = 40; vel = .3; }
  else if (i === 10) { rotas = L < .19 ? [R_R, R_L1, R_L2] : [R_L1, R_L2, R_R1, R_R2]; n = 70; vel = .3; }
  else if (i === 11 || i >= 13) { rotas = [R_L1, R_L2, R_R1, R_R2]; n = 60; }
  if (i === 0 && cortado) zTr = .03;
  SEIVA.forEach((m, k) => { m.visible = k < n && rotas.length > 0; if (!m.visible) return; const r = rotas[k % rotas.length], f = (t * vel * (5.5 / r.tot) * .9 + hs(k + 3)) % 1;
    m.position.copy(naRota(r, f, LANES[k % 4], zTr)); m.scale.setScalar(f > .9 ? (1 - f) * 10 : 1); });
  // ---- placa (fala 12) ----
  const pg = i === 12 ? seg(t, 12, .05, .3) * (1 - seg(t, 12, .92, 1)) : 0; PERG.visible = pg > .01;
  if (PERG.visible) { desenhaPerg(); PERG.position.copy(C.position).multiplyScalar(.5).sub(MUNDO.position).add(V(0, Math.sin(t) * .04, 0)); PERG.scale.setScalar(.42); PERG.lookAt(C.position); const u = Math.max(.02, eio(pg));
    PERG_F.scale.set(u, 1, 1); ROLOS.forEach(r => r.position.set(r.userData.s * 2 * u, 0, .05)); }
  // ---- pólen dourado (11, 13, 14) ----
  PO.forEach((m, k) => { const f = (t * .25 + hs(k)) % 1; let a = 0;
    if (i === 11 || i >= 13 || i === 0) { a = Math.sin(f * Math.PI) * (i === 0 ? .6 : 1); m.position.set((hs(k + 1) - .5) * 6, .2 + f * 4.5, (hs(k + 2) - .5) * 2.5 + ZT); }
    m.material.opacity = a; m.visible = a > .01; m.rotation.set(t + k, t * 1.3, 0); });
  // ---- seta da peça apresentada ----
  let alvo = null, rz = 0;
  const depois = (fi, p) => i === fi && t > tAbs(fi, p) - .15;
  if (depois(2, 'raiz')) { const p = RAIZ_MAIN[3].getPointAt(.55); alvo = V(p.x, p.y + .55, .35); }
  else if (depois(3, 'videira')) { const p = TR.getPointAt(.55); alvo = V(p.x - .85, p.y, ZT + .35); rz = Math.PI / 2; }
  else if (depois(4, 'ramos')) { const p = AL.getPointAt(.5); alvo = V(p.x, p.y + 1.05, ZT + .3); }
  else if (depois(5, 'seiva')) { alvo = V(-.85, 1.3, ZT + .3); rz = Math.PI / 2; }
  else if (depois(9, 'poda') && TESOURA.visible) { alvo = TESOURA.position.clone().add(V(0, 1.05, 0)); }
  SETA_P.visible = !!alvo; if (alvo) { const b = Math.abs(Math.sin(t * 5)) * .15; SETA_P.position.copy(alvo).add(rz ? V(-b, 0, 0) : V(0, b, 0)); SETA_P.scale.setScalar(.6); SETA_P.rotation.set(0, 0, rz); }
  return { E, fogo };
}
// [distância, altura, alvo y, giro]
const CAMK = [[11.5, 1.6, 0, .85], [6.5, .9, 0, -.3], [10.5, .8, 0, .12], [8.5, .6, 0, -.45], [11, 2.6, 0, -.85], [6.2, .2, 0, 0], [6.5, 1.0, 0, .45], [6.5, .5, 0, .25],
  [6.0, 2.2, 0, .35], [5.5, .7, 0, -.35], [11, 2.2, 0, .9], [6.5, .4, 0, -.15], [12, 1.8, 0, .75], [16, 3.6, 0, .55], [15.5, 3.2, 0, .2]];
function fx(t, A) { const f = A.fogo || 0; LUZ_F.intensity = 10 * f * (.8 + .2 * Math.sin(t * 17));
  CHAMAS.forEach((m, k) => { const fl = .75 + .25 * Math.sin(t * (11 + k) + k * 2) * Math.sin(t * 7.3 + k); m.scale.set(f, Math.max(.001, f * fl * (1 + hs(k) * .5)), f); m.position.y = .25 * f * fl; }); }
