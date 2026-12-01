// ---------- PONTE · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS_F = [...Array(10)].map(() => { const g = seta(); MUNDO.add(g); return g; });
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const tronco = i === 0 ? seg(t, 0, .1, .5) : i === 1 ? 1 : 0;
  const quebra = i === 1 ? seg(t, 1, .45, .75) : 0;
  const pilar = i < 2 ? 0 : i === 2 ? seg(t, 2, .05, .45) : i === 3 ? 1 : i === 4 ? 1 - seg(t, 4, 0, .25) : 0;
  const reta = i === 2 ? seg(t, 2, .4, .65) : i === 3 ? 1 : i === 4 ? 1 - seg(t, 4, 0, .25) : 0;
  const mastro = i < 4 ? 0 : i === 4 ? seg(t, 4, .2, .7) : 1;
  const pista = i < 5 ? 0 : i === 5 ? seg(t, 5, .05, .55) : i <= 8 ? 1 : i === 9 ? 1 - seg(t, 9, 0, .15) : i === 10 ? seg(t, 10, .05, .85) : 1;
  const tras = i < 8 ? 0 : i === 8 ? seg(t, 8, .05, .5) : i === 9 ? 1 - seg(t, 9, 0, .15) : i === 10 ? seg(t, 10, .05, .85) : 1;
  const tomba = i === 7 ? seg(t, 7, .2, .7) : i === 8 ? 1 - seg(t, 8, .3, .6) : 0;
  const icar = i === 9 ? seg(t, 9, .15, 1) : 0;
  const calor = i === 11 ? seg(t, 11, .1, .5) : 0;
  const junta = i < 12 ? 0 : i === 12 ? seg(t, 12, .05, .3) : 1;
  const vento = i === 13 ? seg(t, 13, .05, .3) : i === 14 ? 1 - seg(t, 14, .45, .8) : 0;
  const amort = i < 14 ? 0 : i === 14 ? seg(t, 14, .05, .4) : 1;
  const fim = i >= 15 ? seg(t, 15, 0, .3) : 0;
  return { i, L, tronco, quebra, pilar, reta, mastro, pista, tras, tomba, icar, calor, junta, vento, amort, fim };
}
const brilha = (mat, f, t, cor = 0xff7a1a, k = 1) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * k * (.45 + .35 * Math.sin(t * 7)); };
const FOCO = [[10, -6], [10, -6], [10, -4], [6, -6], [-14, -6], [-2, -6], [-2, -6], [-14, -6], [-20, -6], [8, -6], [-6, -6], [28, -6], [31, -6], [0, -6], [19, -6], [2, -6], [2, -6]];
const nome = (i, p) => tAbs(i, p) - .15;
const vA = new THREE.Vector3(), vB = new THREE.Vector3();
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.set(-lerp(k0[0], k1[0], f), 0, -lerp(k0[1], k1[1], f)); }
  // tronco: cai atravessado e quebra no meio
  TRONCO.forEach((g, k) => { g.visible = E.tronco > .01; g.position.y = YB + .5 + (1 - eio(E.tronco)) * 10; g.rotation.z = -.9 * eio(E.quebra); });
  // pilares e pista reta
  PILARES.forEach((m, k) => { const f = cl(E.pilar * 1.6 - k * .3); m.visible = f > .01; m.position.y = YROCHA - (1 - eio(f)) * 18; SAPATAS[k].visible = m.visible; SAPATAS[k].position.y = m.position.y + .6; });
  MAT_PILAR_LUZ.opacity = i === 2 && t > nome(2, 'pilares') ? .35 + .25 * Math.sin(t * 7) : 0;
  PISTA_RETA.visible = E.reta > .01 && i < 9 || (i === 9 && E.icar > .01);
  if (i === 9) { const lev = eio(seg(t, 9, .15, .55)), cai = seg(t, 9, .62, .9); PISTA_RETA.position.set((RIO0 + RIO1) / 2, YP - EP / 2 + lev * 6 - cai * 2, ZP); PISTA_RETA.rotation.z = cai * .12; }
  else { PISTA_RETA.position.set((RIO0 + RIO1) / 2, YP - EP / 2 + (1 - eio(E.reta)) * 14, ZP); PISTA_RETA.rotation.z = 0; }
  // mastro sobe; tomba com cabos só de um lado (7)
  MASTRO.visible = E.mastro > .01; MASTRO.scale.y = Math.max(.01, ebk(E.mastro)); MASTRO.rotation.z = -.22 * eio(E.tomba);
  brilha(MAT_MASTRO, i === 4 && t > nome(4, 'mastro') ? 1 : 0, t, 0xffa21f, .6);
  // pista em segmentos
  const nP = E.pista * PISTA.length;
  PISTA.forEach((g, k) => { const s = g.seg; let f; if (i === 10) f = cl(nP - k); else f = i >= 5 && i <= 8 ? (s.lado > 0 ? cl(E.pista * 1.3) : (i >= 8 ? cl(E.tras * 1.3) : 0)) : E.pista; g.visible = f > .01; g.position.y = YP - EP / 2 - (1 - eio(f)) * (i === 10 ? 0 : 8); g.scale.x = i === 10 ? Math.max(.01, eio(f)) : 1;
    if (i === 10) g.position.x = s.lado > 0 ? s.x0 + (s.x1 - s.x0) * Math.max(.01, eio(f)) / 2 : s.x1 - (s.x1 - s.x0) * Math.max(.01, eio(f)) / 2; else g.position.x = (s.x0 + s.x1) / 2;
    const dil = s.lado > 0 ? E.calor * .02 * (s.x0 - XM) : 0; g.position.x += dil; g.meio.material[2] = MAT_PISTA; });
  brilha(MAT_CONC, i === 10 && t > nome(10, 'segmentos') ? 1 : 0, t, 0xffa21f, .35);
  // cabos
  const topoM = (p) => { vA.copy(p).sub(V(XM, YM0, ZP)); vA.y *= MASTRO.scale.y; vA.applyAxisAngle(V(0, 0, 1), MASTRO.rotation.z); return vA.add(V(XM, YM0, ZP)).clone(); };
  const balanco = (k) => E.vento * Math.sin(t * 9 + k) * .9 * (1 - E.amort * .9);
  FRENTE.forEach((c, k) => { const g = c.seg.g; let vis = i >= 5 && i !== 9 && MASTRO.visible; if (i === 5) vis = k < E.pista * FRENTE.length * 1.2; if (i === 10) vis = g.visible && g.scale.x > .9; c.m.visible = vis; if (!vis) return;
    const pe = c.pe.clone(); pe.x += c.seg.lado > 0 ? E.calor * .02 * (c.seg.x0 - XM) : 0; const top = topoM(c.topo); const mid = V(0, 0, balanco(k)); ligar(c.m, top, pe.add(mid)); });
  TRAS.forEach((c, k) => { const vis = (i === 8 && k < E.tras * TRAS.length * 1.3) || (i === 10 && c.seg.g.visible && c.seg.g.scale.x > .9) || i >= 11; c.m.visible = vis; if (vis) ligar(c.m, topoM(c.topo), c.pe); });
  TRAS_BLOCO.forEach((c, k) => { const vis = (i === 8 && k < E.tras * 5) || i >= 10; c.m.visible = vis; if (vis) ligar(c.m, topoM(c.topo), c.pe); });
  BLOCO.visible = i >= 8; BLOCO.position.y = YB + 2 - (i === 8 ? (1 - eio(seg(t, 8, 0, .25))) * 12 : 0);
  MAT_CABO.emissive.setHex(0xffa21f); MAT_CABO.emissiveIntensity = i === 5 && t > nome(5, 'estais') ? .5 + .3 * Math.sin(t * 7) : 0;
  // amortecedores
  AMORT.forEach((m, k) => { const c = FRENTE[k]; m.visible = E.amort > .01 && c.m.visible; if (!m.visible) return; const top = topoM(c.topo), d = top.clone().sub(c.pe).normalize(); m.position.copy(c.pe).addScaledVector(d, 1.6); m.quaternion.setFromUnitVectors(V(0, 1, 0), d); m.scale.setScalar(Math.max(.01, ebk(cl(E.amort * 1.5 - k * .08)))); });
  brilha(MAT_AMORT, i === 14 && L > .45 ? 1 : 0, t, 0xffd21f);
  // junta de dilatação e trinca
  const yJ = YP - .02, abre = E.junta > .01 ? .35 + .3 * Math.sin(t * 1.6) : 0;
  JUNTA_A.visible = JUNTA_B.visible = E.junta > .01; JUNTA_A.position.set(XFIM - .1 - abre / 2, yJ, 0); JUNTA_B.position.set(XFIM + .1 + abre / 2, yJ, 0); JUNTA_A.scale.setScalar(Math.max(.01, ebk(E.junta))); JUNTA_B.scale.copy(JUNTA_A.scale);
  brilha(MAT_JUNTA, i === 12 && t > nome(12, 'junta') ? 1 : 0, t, 0xffa21f);
  TRINCA.visible = i === 11 && L > .55; TRINCA.scale.y = TRINCA.visible ? eo(seg(t, 11, .55, .75)) : 1;
  // barco (3: bate no pilar; fim: passa por baixo)
  BARCO.visible = i === 3 || i >= 15; if (BARCO.visible) { const z = i === 3 ? lerp(-60, ZP - 13.5, eo(seg(t, 3, 0, .55))) + (L > .55 ? Math.sin((L - .55) * 30) * .4 * (1 - L) : 0) : -70 + ((t * 4) % 50); BARCO.position.set(5, -.6, z); BARCO.rotation.set(0, 0, i === 3 && L > .55 ? Math.sin(t * 8) * .03 : 0); }
  // guindaste (9)
  GUIND.visible = i === 9; if (GUIND.visible) { GUIND.position.set(RIO0 - 6, YB, ZP - 7); GUIND.rotation.y = 0; const cai = seg(t, 9, .62, .9); GUIND.rotation.z = -cai * .35; GUIND.lanca.rotation.z = -.06 - cai * .1;
    MUNDO.updateMatrixWorld(true); [-1, 1].forEach((s, k) => { const pt = V(s > 0 ? 25 : 12, 0, 0).applyMatrix4(GUIND.lanca.matrixWorld); MUNDO.worldToLocal(pt); const pe = PISTA_RETA.position.clone().add(V(s * 7, EP / 2, 0)); CABOS_G[k].visible = true; ligar(CABOS_G[k], pt, pe); }); }
  else CABOS_G.forEach(m => m.visible = false);
  // pessoa no tronco (0–1), carros no fim
  PESSOA.visible = i <= 1 && E.tronco > .95; if (PESSOA.visible) { const x = i === 0 ? lerp(RIO0 - 2, 6, seg(t, 0, .55, 1)) : lerp(6, 10, seg(t, 1, 0, .45)); PESSOA.position.set(x, YB + 1.05 - (i === 1 ? eio(E.quebra) * 4 : 0), ZP); PESSOA.rotation.y = Math.PI / 2; }
  CARROS.forEach((g, k) => { g.visible = i >= 15; if (!g.visible) return; const s = k % 2 ? 1 : -1, x = s > 0 ? XANC + ((t * 7 + k * 14) % 66) : XFIM + 6 - ((t * 7 + k * 14) % 66); g.position.set(x, YP, ZP + s * 1); g.rotation.y = s > 0 ? 0 : Math.PI; });
  // partículas
  LASCAS.forEach((m, k) => { m.visible = i === 1 && L > .45 && L < .95; if (!m.visible) return; const q = (L - .45) / .5; m.position.set(10 + (hs(k) - .5) * 1.2 + (hs(k + 1) - .5) * 6 * q, YB + .4 + Math.sin(q * Math.PI) * 2 * hs(k + 2) - q * q * 6, ZP + (hs(k + 3) - .5) * 3 * q); m.rotation.set(t * 4 + k, k, t * 2); });
  VENTO.forEach((m, k) => { m.visible = E.vento > .05; if (!m.visible) return; const q = (t * .6 + k / VENTO.length) % 1; m.position.set(-25 + q * 60, 10 + hs(k) * 22, ZP + 3 + hs(k + 3) * 4); m.material.opacity = .6 * Math.sin(q * Math.PI) * E.vento; });
  ONDAS_CALOR.forEach((m, k) => { m.visible = E.calor > .05 && i === 11; if (!m.visible) return; const q = (t * .5 + k / 16) % 1; m.position.set(14 + hs(k) * 16, YP + .4 + q * 2.5, ZP + (hs(k + 2) - .5) * 3); m.material.opacity = .6 * Math.sin(q * Math.PI); m.rotation.y = Math.PI / 2; });
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-20 + hs(k + 2) * 50, 8 + hs(k + 5) * 22, ZP + 3); m.scale.setScalar(Math.sin(f * Math.PI) * 1.8 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  SOL_DISCO.visible = i === 11; SOL_DISCO.scale.setScalar(1 + .08 * Math.sin(t * 4));
  // setas de força
  SETAS_F.forEach(g => { g.visible = false; g.rotation.set(0, 0, 0); g.quaternion.identity(); });
  const S2 = (k, p, dir, esc = 2.2) => { const g = SETAS_F[k]; g.visible = true; g.scale.setScalar(esc); g.position.copy(p); g.quaternion.setFromUnitVectors(V(0, -1, 0), dir.clone().normalize()); };
  if (i === 1 && L < .55) S2(0, V(10, YB + 4 + Math.abs(Math.sin(t * 5)) * .4, ZP), V(0, -1, 0));
  if (i === 6) { const q = (t * .5) % 1; [0, 1, 2].forEach(k => { const c = FRENTE[3 + k * 2]; if (!c) return; S2(k, c.pe.clone().add(V(0, 2.2, 0)), V(0, -1, 0), 1.6);
      const top = topoM(c.topo), p = c.pe.clone().lerp(top, (q + k * .2) % 1); S2(3 + k, p.add(V(0, 0, 1.2)), top.clone().sub(c.pe), 1.4); });
    S2(6, V(XM, YM0 + 6 + (1 - (t * .5) % 1) * 18, ZP + 2.2), V(0, -1, 0), 2.2); }
  if (i === 7 && L > .15) S2(0, V(XM + 6, YM1 - 4, ZP + 1.5), V(1, -.25, 0), 2.4);
  if (i === 11 && L > .45) { S2(0, V(XFIM - 2, YP + .4, ZP + 2.6), V(1, 0, 0), 1.3); }
  // seta da peça apresentada
  let alvo = null, esc = 2;
  if (i === 2 && t > nome(2, 'pilares')) alvo = V(10, YP + 3, ZP);
  if (i === 4 && t > nome(4, 'mastro')) alvo = V(XM + 3.2, YM1 - 6, ZP), esc = 2.4;
  if (i === 5 && t > nome(5, 'estais')) alvo = FRENTE[4].pe.clone().lerp(topoM(FRENTE[4].topo), .45).add(V(0, 1.5, 0));
  if (i === 10 && t > nome(10, 'segmentos')) alvo = V(16, YP + 2.2, ZP);
  if (i === 12 && t > nome(12, 'junta')) alvo = V(XFIM, YP + .3, ZP), esc = .8;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .3, 0)); SETA_P.scale.setScalar(esc); SETA_P.rotation.set(0, 0, i === 4 ? -Math.PI / 2 * 0 : 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[62, 16, 4, .55], [32, 10, 4, .35], [44, 6, -1, .15], [36, 14, 2, .65], [56, 12, 17, .3], [60, 16, 15, .55], [56, 14, 15, .45], [50, 14, 17, .2],
  [52, 14, 15, -.3], [54, 16, 12, .4], [58, 16, 14, .5], [24, 10, 7, .45], [8, 9.5, 7, .35], [44, 18, 15, .55], [12, 11, 9, .5], [74, 22, 12, .6], [78, 24, 12, .2]];
function fx(t, A) { const E = A.E; sol.intensity = 2.6 + 1.2 * E.calor; }
