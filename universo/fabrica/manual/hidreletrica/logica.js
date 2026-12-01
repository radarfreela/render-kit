// ---------- HIDRELÉTRICA · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS = [...Array(4)].map(() => { const g = seta(); MUNDO.add(g); return g; });
const curva = pts => new THREE.CatmullRomCurve3(pts, false, 'catmullrom', .2);
const C_SAIDA = curva([V(XT, YTB - .2, ZTB + .1), V(XT, -.25, ZTB + .1), V(XT - .9, -.35, ZTB + .1), V(-8.4, -.25, ZTB + .1), V(-11, -.15, -.3), V(-14, -.12, -.3)]);
const C_TOPO = curva([V(XUP + .3, YCR + .2, -1.0), V(.3, YCR + .1, -1.0), V(-2, 3.6, -.9), V(XTO, .1, -.9), V(XTO - 1.5, -.1, -.7)]);
const C_VERT = curva([V(XUP + .3, YCV + .25, -4), V(.3, YCV + .1, -4), V(-2, 3.0, -4), V(XTO, .05, -4), V(XTO - 2, -.1, -4)]);
const C_LINHA = curva([V(-9.4, 2.4, -4.0), V(-10.2, 2.4, -4.7), ...XTORRES.map(x => V(x, 1 + 7 * .78 - .3, -4.7)), V(-46, 3.5, -3)]);
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const roda = i < 2 ? 1 : i === 2 ? 1 - seg(t, 2, 0, .25) : 0;
  const barr = i < 2 ? 0 : i === 2 ? seg(t, 2, .05, .4) : 1;
  let nres = YRIO; if (i === 3) nres = lerp(YRIO, NRES, seg(t, 3, 0, .7)); if (i >= 4) nres = NRES;
  if (i === 13) nres = lerp(NRES, YCR + .35, seg(t, 13, .1, .6)); if (i === 14) nres = lerp(YCR + .35, NRES, seg(t, 14, .25, .8));
  const cond = i < 5 ? 0 : i === 5 ? seg(t, 5, .05, .5) : 1;
  const fluxo = (i === 5 && L > .5) || (i >= 6);
  const turb = i < 6 ? 0 : i === 6 ? seg(t, 6, .05, .3) : 1;
  const eixo = i < 8 ? 0 : i === 8 ? seg(t, 8, .05, .25) : 1;
  const ger = i < 8 ? 0 : i === 8 ? seg(t, 8, .2, .45) : 1;
  const luz = i < 8 ? 0 : i === 8 ? seg(t, 8, .65, .75) : 1;
  const sub = i < 11 ? 0 : i === 11 ? seg(t, 11, .05, .35) : 1;
  const torres = i < 12 ? 0 : i === 12 ? seg(t, 12, .05, .55) : 1;
  const cidade = i < 12 ? 0 : i === 12 ? seg(t, 12, .55, .75) : 1;
  const chuvaF = i === 13 ? seg(t, 13, .05, .25) : i === 14 ? 1 - seg(t, 14, .5, .9) : 0;
  const comp = i < 14 ? 0 : i === 14 ? seg(t, 14, .15, .35) : 1;
  const fim = i >= 15 ? seg(t, 15, 0, .3) : 0;
  return { i, L, roda, barr, nres, cond, fluxo, turb, eixo, ger, luz, sub, torres, cidade, chuvaF, comp, fim };
}
const brilha = (mat, f, t, cor = 0xff7a1a) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const FOCO = [-2.2, -1.8, -1.5, 3, 2.8, -2, -6, -5.6, -6, -8, -8, -9.8, -22, -1, -1, -5, -5];
const tIni = k => T0[k] + (FIM[k] - T0[k]) * .3;
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = eio((t - T0[i]) / 2.2); MUNDO.position.x = -lerp(k0, k1, i === 0 ? 1 : f); }
  // roda d'água e lâmpada do poste
  RODA.visible = SUPORTE.visible = POSTE.visible = FIO_RODA.visible = E.roda > .01; RODA.scale.setScalar(Math.max(.01, E.roda)); SUPORTE.scale.y = Math.max(.01, E.roda);
  const vr = i === 0 ? .9 : i === 1 ? .22 : .1; RODA.rotation.z = t * vr;
  liga(FIO_RODA, V(-1.5, .75, -.1), V(-3.4, YRIO + 2.2, -.6));
  // barragem e água
  BARRAGEM.visible = E.barr > .01; BARRAGEM.scale.y = Math.max(.01, ebk(E.barr));
  brilha(CONC, i === 2 && L > .72 ? .7 : 0, t, 0xffa21f);
  ponha(AGUA_B, -60, XTO - .3, YLEITO, YRIO, -6.5, 0);
  ponha(AGUA_M, XTO - .3, XUP, YLEITO, E.barr < .3 ? YRIO : -9, -6.5, 0);
  ponha(AGUA_R, XUP, 60, YLEITO, E.nres, -40, 0);
  MAT_AGUA.emissive.setHex(0x2a7fd0); MAT_AGUA.emissiveIntensity = i === 3 && L > .7 ? .35 + .25 * Math.sin(t * 7) : 0;
  // conduto forçado
  CONDUTO.visible = GRADE.visible = E.cond > .01; CONDUTO.geometry.setDrawRange(0, Math.floor(E.cond * NCOND / 6) * 6);
  brilha(MAT_COND, i === 5 && L > .72 ? 1 : 0, t, 0xffa21f);
  // casa de força: turbina, eixo, gerador
  CASA.visible = E.barr > .5; TURB.visible = SUCCAO.visible = E.turb > .01; TURB.scale.setScalar(Math.max(.01, ebk(E.turb)));
  const giro = Math.max(0, t - tIni(6)) * 4.2; ROTOR_T.rotation.y = giro; ROTOR_G.rotation.y = giro;
  brilha(MAT_TURB, i === 6 && L > .7 ? 1 : 0, t, 0xffa21f);
  EIXO.visible = E.eixo > .01; { const y0 = YTB + .2, y1 = y0 + (2.45 - y0) * E.eixo; liga(EIXO, V(XT, y0, ZTB), V(XT, y1, ZTB)); }
  GER.visible = E.ger > .01; GER.scale.setScalar(Math.max(.01, ebk(E.ger)));
  brilha(MAT_COBRE, i === 8 && L > .75 ? 1 : 0, t, 0xffa21f);
  MAT_LAMP.emissiveIntensity = i <= 1 ? (i === 0 ? .55 + .15 * Math.sin(t * 9) : .12 + .1 * Math.max(0, Math.sin(t * 13))) : 1.4 * E.luz;
  MAT_LAMP.color.setHex(i === 7 ? 0x6b6b6b : 0xfff1b0);
  RAIOS.forEach((m, k) => { m.visible = E.ger > .9 && (i === 8 && L > .45 || i === 9); if (!m.visible) return; const a = hs(k) * 6.28 + t * 9, r = .7; m.position.set(XT + Math.cos(a) * r, 2.45 + (hs(k + 3) - .5) * .6, ZTB + Math.sin(a) * r * .3 + .4); m.rotation.set(t * 7 + k, 0, t * 5 + k); m.visible = m.visible && Math.sin(t * 23 + k * 3) > 0; });
  // subestação, torres, cidade
  SUB.visible = E.sub > .01; SUB.scale.setScalar(Math.max(.01, ebk(E.sub))); SUB.position.set(-10 * (1 - SUB.scale.x), 0, -4.7 * (1 - SUB.scale.x));
  brilha(MAT_TRAFO, i === 11 && L > .72 ? 1 : 0, t, 0xffa21f);
  CABO_GER.visible = i >= 10;
  TORRES.forEach((g, k) => { const f = cl(E.torres * XTORRES.length - k); g.visible = f > .01; g.scale.set(1, Math.max(.01, ebk(f)), 1); });
  FIOS.forEach(m => m.visible = cl(E.torres * XTORRES.length - m.userData.k) > .99);
  brilha(MAT_TORRE, i === 12 && L > .72 ? 1 : 0, t, 0xffa21f);
  MAT_JAN.emissiveIntensity = 1.2 * E.cidade;
  // água correndo: conduto → turbina → rio; por cima da barragem (13); vertedouro (14)
  const espalha = (m, c, q, k, s = .15) => { m.position.copy(c.getPointAt(cl(q))).add(V((hs(k) - .5) * s, (hs(k + 1) - .5) * s, (hs(k + 2) - .5) * s)); };
  AGUA_P.forEach((m, k) => { m.visible = false; const q = (t * .35 + k / 30) % 1;
    if (E.fluxo && k < 30) { m.visible = q < E.cond; espalha(m, CURVA_C, q, k); }
    else if (E.fluxo && k >= 30 && k < 50 && E.turb > .5) { m.visible = true; espalha(m, C_SAIDA, (t * .3 + k / 20) % 1, k, .3); }
    else if (k >= 50 && i === 13 && E.nres > YCR) { m.visible = true; espalha(m, C_TOPO, (t * .5 + k / 40) % 1, k, .8); m.position.z = -1.5 + hs(k + 7) * 1.0; }
    else if (k >= 50 && (i === 14 && E.comp > .5 || i >= 15)) { m.visible = true; espalha(m, C_VERT, (t * .55 + k / 40) % 1, k, .5); m.position.z = -5.9 + hs(k + 7) * 3.7; } });
  ESPUMA.forEach((m, k) => { m.visible = false; const q = (t * .5 + k / 60) % 1;
    if (i === 13 && E.nres > YCR) { m.visible = true; espalha(m, C_TOPO, q, k, 1.0); m.position.z = -1.5 + hs(k + 3) * 1.0; }
    if (i === 14 && E.comp > .5 || i >= 15) { m.visible = true; espalha(m, C_VERT, q, k, .7); m.position.z = -5.9 + hs(k + 3) * 3.7; } });
  // comportas do vertedouro
  COMPORTAS.forEach(g => g.position.y = YCV + 1.25 * E.comp);
  brilha(MAT_COMP, i === 14 && L > .72 ? 1 : 0, t, 0xffa21f);
  // energia: fraca e sumindo (10), forte depois da subestação (11+)
  ENERGIA.forEach((m, k) => { m.visible = false; const q = (t * .3 + k / 20) % 1;
    if (i === 10 && k < 20) { m.visible = q < .65; m.position.copy(CURVA_GER.getPointAt(q)); m.scale.setScalar(Math.max(.05, 1 - q * 1.4)); m.material.color.setHex(0xffe14a); }
    if (i >= 11 && k < 20) { m.visible = true; m.position.copy(CURVA_GER.getPointAt(q)); m.scale.setScalar(.8); }
    if (i >= 12 && k >= 20 && E.torres > .99) { m.visible = true; m.position.copy(C_LINHA.getPointAt((t * .12 + (k - 20) / 20) % 1)); m.scale.setScalar(1.8); } });
  // chuva
  chuva(t, E.chuvaF); CHUVA.position.set(-MUNDO.position.x * 0, 0, 0);
  // setas
  SETAS.forEach(g => g.visible = false);
  const setF = (k, x, y, z, rz, s = .5) => { const g = SETAS[k]; g.visible = true; g.position.set(x, y, z); g.rotation.set(0, 0, rz); g.scale.setScalar(s); };
  if (i === 1 && L > .2) { setF(0, .2, .35, .3, -Math.PI / 2, .35); }
  if (i === 4 && L > .1) { const b = Math.abs(Math.sin(t * 5)) * .1; setF(0, XUP + 1.0 + b, NRES - .9, .45, -Math.PI / 2, .45); setF(1, XUP + 1.3 + b, NRES - 3, .45, -Math.PI / 2, .75); setF(2, XUP + 1.6 + b, .5, .45, -Math.PI / 2, 1.05); }
  if (i === 7 && L > .25) setF(0, -5.0, 4.15 + Math.abs(Math.sin(t * 5)) * .1, -1.2, 0, .35);
  if (i === 13 && L > .5) { setF(0, .9, YCR + 1.4 + Math.abs(Math.sin(t * 6)) * .15, -1.0, Math.PI / 2 * 0 + Math.PI, .7); }
  // brilhos
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-10 + hs(k + 2) * 14, .5 + hs(k + 5) * 8, .3); m.scale.setScalar(Math.sin(f * Math.PI) * 1.5 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // seta da peça apresentada
  const alvo = i === 2 && L > .72 ? [V(.9, YCR + 1.4, -1.0), 0, .9] : i === 3 && L > .7 ? [V(7, NRES + 1.6, -3), 0, 1.0] : i === 5 && L > .72 ? [CURVA_C.getPointAt(.45).add(V(0, .95, 0)), 0, .6]
    : i === 6 && L > .7 ? [V(XT + 1.6, YTB, ZTB + .4), -Math.PI / 2, .5] : i === 8 && L > .75 ? [V(XT + 1.8, 2.45, ZTB + .3), -Math.PI / 2, .5]
    : i === 11 && L > .72 ? [V(-10.2, 3.7, -4.7), 0, .7] : i === 12 && L > .72 ? [V(XTORRES[1], 9.3, -4.7), 0, 1.0] : i === 14 && L > .72 ? [V(.9, YCR + 2.2, -4), 0, 1.0] : null;
  SETA_P.visible = !!alvo; if (alvo) { const b = Math.abs(Math.sin(t * 5)) * .12; SETA_P.position.copy(alvo[0]).add(alvo[1] ? V(b, 0, 0) : V(0, b, 0)); SETA_P.scale.setScalar(alvo[2]); SETA_P.rotation.set(0, 0, alvo[1]); }
  return { E };
}
// [distância, altura da câmera, alvo y, giro]
const CAMK = [[7, 1.8, .7, .25], [5.5, 1.4, .6, -.2], [22, 6, 3, .45], [26, 10, 3.5, .75], [14, 4.5, 3, .12], [15, 4, 2.2, .15], [5.5, 1.3, .7, .12], [6.5, 2.8, 2.4, .1], [5, 2.8, 2.3, .15],
  [9, 2, .3, -.3], [12, 5, 2.8, -.35], [10, 5, 2, -.4], [20, 10, 4, .5], [22, 7, 4.5, .35], [16, 15, 4.5, -.35], [32, 12, 3, .6], [34, 13, 3, -.5]];
const CEU_V = new THREE.Color(0xc4d2da);
function fx(t, A) { S.background.copy(CEU_V).lerp(CEU_CHUVA, A.E.chuvaF); S.fog.color.copy(S.background); NEBLINA.forEach((m, k) => m.position.x = -30 + k * 12 + Math.sin(t * .05 + k) * 3); }
