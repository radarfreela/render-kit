// ---------- NAVIO · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const vermelha = g => { g.traverse(o => { if (o.material) { o.material = o.material.clone(); o.material.color.setHex(0xd8262a); o.material.emissive.setHex(0xaa1010); } }); return g; };
const azul = g => { g.traverse(o => { if (o.material) { o.material = o.material.clone(); o.material.color.setHex(0x5ae0ff); o.material.emissive.setHex(0x2ab0e0); } }); return g; };
const SOBE = [0, 1, 2].map(() => { const g = azul(seta()); MUNDO.add(g); return g; }); const PESO = vermelha(seta()); MUNDO.add(PESO);
// metade da frente do casco com material próprio (some/aparece nos cortes)
const FRENTE_MATS = []; [FRENTE_N, CONVES[1]].forEach(o => o.traverse(m => { if (m.material) { m.material = m.material.clone(); m.material.transparent = true; FRENTE_MATS.push(m.material); } }));
const XF = [-1.6, -.62, .36, 1.34, 2.32];
function estado(t) {
  const i = fala(t), L = loc(t, i);
  let d = .55, roll = 0, pitch = 0, xN = 0;
  const carga = i < 5 ? 0 : i === 5 ? seg(t, 5, .05, .7) : 1;
  d = lerp(.55, .85, carga);
  if (i === 1) xN = -14 * (1 - eio(seg(t, 1, 0, .45)));
  let inunda = 0, compart = 0;
  if (i === 7) { inunda = seg(t, 7, .3, .95); d = lerp(.85, 2.3, eio(seg(t, 7, .4, 1))); pitch = -.13 * seg(t, 7, .35, 1); }
  if (i === 8) { compart = 1; inunda = seg(t, 8, .55, .9); d = .85 + .12 * inunda; pitch = -.03 * inunda; }
  if (i === 9) { const w = seg(t, 9, .35, .55); roll = .14 * Math.sin((t - T0[9]) * 2.2) * (1 - w) + 1.25 * Math.pow(seg(t, 9, .45, .95), 1.5); }
  if (i === 10) { const s = tAbs(10, 'enche'); roll = t < s + .6 ? .5 * Math.sin((t - T0[10]) * 2.4) * (1 - seg(t, 10, 0, .2)) * 0 : .42 * Math.sin((t - s - .6) * 2.6) * Math.exp(-(t - s - .6) * .9); }
  const torre = i === 9 ? seg(t, 9, .05, .35) : i === 10 ? 1 : 0;
  const desce = i === 10 ? seg(t, 10, .08, .4) : 0;
  const lastro = i < 10 ? 0 : i === 10 ? seg(t, 10, cl((tAbs(10, 'enche') - T0[10]) / (FIM[10] - T0[10])), .75) : 1;
  const frente = i === 2 || i === 7 || i === 8 || i === 10 ? 0 : i === 3 ? seg(t, 3, 0, .2) : i === 11 ? seg(t, 11, 0, .25) : (i === 9 ? seg(t, 9, 0, .2) : 1);
  const bloco = i === 2 ? 1 - seg(t, 2, .3, .55) : 0;
  const navio = i === 0 ? 0 : 1;
  const desl = i === 3 ? seg(t, 3, .08, .25) : i === 4 ? 1 - seg(t, 4, .55, .85) : 0;
  const deslY = i === 3 ? seg(t, 3, .35, .7) : i === 4 ? 1 - seg(t, 4, .1, .5) : 0;
  const sobe = i === 3 ? seg(t, 3, .72, .85) : i === 4 ? 1 : 0;
  const linha = i < 6 ? 0 : i === 6 ? seg(t, 6, .25, .6) : 1;
  const antep = i === 8 ? seg(t, 8, .05, .35) : 0;
  const anda = i < 12 ? 0 : i === 12 ? seg(t, 12, .1, .4) : 1;
  const leme = i === 12 ? .5 * Math.sin((t - T0[12]) * 1.3) * seg(t, 12, .45, .6) : 0;
  const fim = i >= 13 ? seg(t, 13, .1, .4) : 0;
  return { i, L, d, roll, pitch, xN, carga, inunda, compart, torre, desce, lastro, frente, bloco, navio, desl, deslY, sobe, linha, antep, anda, leme, fim };
}
const apontar = (g, alvo, dir, s, t) => { g.visible = !!alvo; if (!alvo) return; const b = Math.abs(Math.sin(t * 5)) * .1 * s / .5; g.scale.setScalar(s);
  if (dir === 'baixo') { g.rotation.set(0, 0, 0); g.position.copy(alvo).add(V(0, .1 * s + b, 0)); }
  else if (dir === 'cima') { g.rotation.set(0, 0, Math.PI); g.position.copy(alvo).add(V(0, -.1 * s - b, 0)); }
  else { g.rotation.set(0, 0, -Math.PI / 2); g.position.copy(alvo).add(V(.1 * s + b, 0, 0)); } };
const FOCO = [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [.6, 0, 0], [.4, 0, 0], [.8, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [-3.2, 0, 0], [0, 0, 0], [0, 0, 0]];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.set(-lerp(k0[0], k1[0], f), -lerp(k0[1], k1[1], f), -lerp(k0[2], k1[2], f)); }
  const bob = Math.sin(t * 1.4) * .04;
  PIV.visible = E.navio > .5; PIV.position.set(E.xN, bob, 0); PIV.rotation.set(E.roll, 0, E.pitch); NAVIO.position.y = -E.d;
  FRENTE_MATS.forEach(m => { m.opacity = E.frente; m.depthWrite = E.frente > .9; }); FRENTE_N.visible = CONVES[1].visible = E.frente > .02;
  const ar = i === 2 ? seg(t, 2, .45, .7) : 0; AR.visible = ar > .01; MAT_AR.opacity = .4 * ar; CONVES[0].visible = i !== 2;
  BOLHAS_AR.forEach((m, k) => { m.visible = ar > .3; if (m.visible) { m.position.copy(m.userData.p); m.position.y += Math.sin(t * 2 + k) * .05; } });
  // bloco maciço virando casca (2)
  BLOCO.visible = E.bloco > .01; BLOCO.material.transparent = true; BLOCO.material.opacity = E.bloco; BLOCO.position.set(.25, -E.d + HC / 2, 0); BLOCO.scale.setScalar(1 + .002);
  // barra de ferro afundando (0)
  { const tb = t - T0[0]; BARRA.visible = i === 0; const yb = tb < .45 ? 2.4 - 12 * tb * tb : Math.max(YF + .15, -.03 - (tb - .45) * 3.2); BARRA.position.set(0, yb, 0); BARRA.rotation.set(0, .3, tb > .45 ? Math.min(.5, (tb - .45) * .4) : 0); }
  // contêineres e pilha alta
  CONT.forEach((m, k) => { const q = cl(E.carga * 1.5 - k / CONT.length * .9); m.visible = q > .01; if (!m.visible) return; m.position.copy(m.userData.p); m.position.y += (1 - eio(q)) * 4; });
  TORRE.forEach((m, c) => { m.visible = E.torre > .01; if (!m.visible) return; const q = cl(E.torre * 1.6 - c * .1);
    const alto = V(.4, HC + .9 + c * .47 + (1 - eio(q)) * 4, 0), baixo = V(-1.5 + (c >> 1) * 1.15, .58 + (c % 2) * .48 - .2 * 0, 0); baixo.y = .62 + (c % 2 ? .0 : 0); baixo.x = -2.3 + c * .95; baixo.y = .62;
    m.position.lerpVectors(alto, baixo, eio(E.desce)); m.scale.set(E.desce > .5 ? .8 : 1, 1, E.desce > .5 ? .9 : 1); });
  // anteparas e inundação
  ANTEPARAS.forEach((m, k) => { m.visible = E.compart > .01 && E.antep > .01 || (i === 8); m.scale.y = Math.max(.01, i === 8 ? E.antep : 0); m.position.y = .36 + (HC - .36) * m.scale.y / 2; });
  MAT_INUNDA.color.setHex(0x2a8ad0);
  { const on = E.inunda > .01; INUNDA.visible = on; if (on) { const x0 = E.compart ? XANT[2] + .04 : -LC / 2 + .12, x1 = E.compart ? XANT[3] - .04 : LC / 2 - .02, h = Math.max(.01, E.inunda * (HC - .25));
      INUNDA.scale.set(x1 - x0, h, 1); INUNDA.position.set((x0 + x1) / 2, TH + h / 2, 0); } }
  FURO.visible = i === 7 || i === 8; FURO.position.set(1.1, .22, -MB + TH + .01); FURO.rotation.set(0, 0, 0);
  JATO.forEach((m, k) => { const on = (i === 7 && L > .2 && L < .9) || (i === 8 && L > .5 && L < .9); m.visible = on; if (!on) return; const q = (t * 1.5 + k / JATO.length) % 1;
    m.position.set(1.1 + (hs(k) - .5) * .2 * q, .22 + Math.sin(q * 2) * .15 * q, -MB + .1 + q * 1.1); });
  // lastro (água no fundo duplo)
  LASTRO.visible = E.lastro > .01; LASTRO.scale.y = Math.max(.01, E.lastro); LASTRO.position.y = TH + (.34 - TH) * E.lastro / 2;
  MAT_LASTRO.emissiveIntensity = i === 10 && L > .7 ? .6 + .3 * Math.sin(t * 8) : .3;
  // linha d'água pintada
  LINHA.visible = DISCO_LD.visible = E.linha > .01 && E.frente > .5; LINHA.scale.x = Math.max(.01, E.linha); LINHA.position.set(-LC / 2 + LC * E.linha / 2, .85, MB + .012); DISCO_LD.position.set(.8, .85, MB + .014);
  MAT_LINHA.color.setHex(i === 6 && L > .6 && Math.sin(t * 8) > 0 ? 0xffd21f : 0xffffff);
  // água deslocada ("montanha de água") e empuxo
  DESLOC.visible = E.desl > .01; MAT_DESLOC.opacity = .6 * E.desl; { const h = Math.max(.05, E.d); DESLOC.scale.set(1, h, 1); DESLOC.position.set(.25, -h / 2 + E.deslY * (h + 2.2) + .002, 0); }
  SOBE.forEach((g, k) => { g.visible = E.sobe > .01; if (!g.visible) return; const pul = Math.abs(Math.sin(t * 4 + k)) * .12; g.scale.setScalar((i === 4 ? .9 : .7) * E.sobe); g.rotation.set(0, 0, Math.PI); g.position.set(-2.2 + k * 2.2, -E.d - 1.25 + pul, .3); });
  PESO.visible = i === 1 && L > .3 || i === 4; if (PESO.visible) { PESO.scale.setScalar(i === 4 ? .6 : .9); PESO.rotation.set(0, 0, 0); PESO.position.set(E.xN + .3, HC - E.d + 1.6 + Math.abs(Math.sin(t * 4)) * .1, .3); }
  // hélice, leme, navegando
  HELICE.rotation.x = -(t - T0[12]) * 9 * E.anda; LEME.rotation.y = E.leme; MAT_LEME.emissive.setHex(0xffb21f); MAT_LEME.emissiveIntensity = i === 12 && L > .72 ? .5 + .3 * Math.sin(t * 8) : 0;
  PIV.rotation.y = E.leme * .15 * (i === 12 ? 1 : 0);
  ESPUMAS.forEach((m, k) => { const p = m.userData.p; const x = ((p.x - t * (.3 + 2.5 * E.anda) + 30) % 60 + 60) % 60 - 30; m.position.set(x, .02, p.z); m.material.opacity = .45 + .35 * Math.sin(t * 2 + k); });
  BOLHAS.forEach((m, k) => { m.visible = false; const q = (t * .9 + hs(k)) % 1;
    if (i === 0 && t - T0[0] > .45) { m.visible = true; m.position.set(BARRA.position.x + (hs(k + 1) - .5) * .5, BARRA.position.y + q * Math.max(.3, -BARRA.position.y), (hs(k + 2) - .5) * .4); m.material.opacity = .8 * (1 - q); }
    else if (E.anda > .1) { m.visible = true; m.position.set(-LC / 2 - .3 - q * 4, -E.d + .42 + (hs(k + 1) - .5) * .4 * (1 + q), (hs(k + 2) - .5) * .5 * (1 + q)); m.material.opacity = .8 * (1 - q) * E.anda; } });
  RESPINGOS.forEach((m, k) => { m.visible = false; const tb = t - T0[0];
    if (i === 0 && tb > .4 && tb < 1.6) { m.visible = true; const q = (tb - .4) / 1.2, a = hs(k) * Math.PI * 2, v = .8 + hs(k + 1) * 1.4; m.position.set(Math.cos(a) * v * q, Math.max(.02, v * 2.2 * q - 3.5 * q * q), Math.sin(a) * v * q * .6); }
    if (i === 9 && L > .3 && L < .6) { m.visible = true; const q = (t * 1.2 + hs(k)) % 1; m.position.set(-2.5 + hs(k + 3) * 6, .2 + q * 1.4, 1.2 - q * .6); } });
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-4 + hs(k + 2) * 8, .4 + hs(k + 5) * 3, 1.8); m.scale.setScalar(Math.sin(f * Math.PI) * 1.6 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // seta da peça apresentada
  let a1 = null, d1 = 'baixo', s1 = .55;
  if (i === 2 && L > .6) a1 = V(.6, -E.d + HC + .05, -MB + .05);
  else if (i === 4 && L > .6) { a1 = V(.25, -E.d - .1, .3); d1 = 'cima'; s1 = 0; }
  else if (i === 6 && L > .6) a1 = V(1.6, .85 - E.d + .1, MB + .05);
  else if (i === 8 && L > .5) a1 = V(XANT[1], -E.d + HC + .05, -.4);
  else if (i === 10 && L > .72) a1 = V(-1.0, -E.d + .45, .3);
  else if (i === 12 && L > .72) a1 = V(-LC / 2 - .8, -E.d + 1.0, 0);
  apontar(SETA_P, s1 ? a1 : null, d1, s1, t);
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[10, 1.4, -.5, .25], [19, 3.6, .6, .55], [14, 6.5, .2, .35], [17, 2.0, .9, .28], [17, 2.4, 1.0, .35], [15, 4.4, 1.3, .6], [10, 1.1, .1, .22], [14, 3.4, -.2, .3],
  [13, 4.0, .2, .25], [13, 2.4, .9, 1.3], [12.5, 3.8, .2, .95], [14, 2.2, .3, -.6], [9, .2, -.5, -.85], [18, 3.4, 1.0, .5], [20, 5.2, 1.0, -.3]];
function fx(t, A) { }
