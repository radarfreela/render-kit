// ---------- ELEVADOR · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);                                   // aponta a peça apresentada
const SETAS = [...Array(4)].map(() => { const g = seta(); MUNDO.add(g); return g; });   // forças (peso, movimento, batida)
const NV = 9.4;                                                             // cabine no y = c → contrapeso com a base em NV - c
function estado(t) {
  const i = fala(t), L = loc(t, i);
  // altura da cabine (piso) e do caixote
  let cy = 5, cx = 7.5;
  if (i === 0) cx = 4 + 3.5 * seg(t, 0, .12, .95) + .1 * Math.sin(L * 40) * (L > .12 && L < .95 ? 1 : 0);
  if (i === 1) cx = 7.5 - .6 * seg(t, 1, .2, .3) - 1.9 * seg(t, 1, .5, .9);
  if (i === 2) cy = lerp(5, 6, seg(t, 2, .5, .95));
  if (i === 3) cy = 6 + .4 * seg(t, 3, .2, .9) + .03 * Math.sin(t * 30) * (L > .2 && L < .9 ? 1 : 0);
  if (i === 4) cy = 6.4;
  if (i === 5) cy = 6.4 + 2.6 * seg(t, 5, .05, .45) - 6 * seg(t, 5, .55, .95);
  if (i === 6) cy = lerp(3, 4.5, L);
  if (i === 7) cy = lerp(4.5, 5.5, L);
  if (i === 8) cy = 5.5 - 1.6 * cl((L - .3) / .7) ** 2;
  if (i === 9) cy = lerp(6, 7, L);
  if (i === 10) { const q = cl((L - .05) / .55); cy = 7 - 2.4 * q * q; }
  if (i === 11) cy = 4.6;
  if (i === 12) cy = L < .4 ? lerp(4.6, -.12, eio(L / .4) ** 1.4) : L < .5 ? lerp(-.12, -.32, eo((L - .4) / .1)) : lerp(-.32, 0, eio((L - .5) / .2));
  if (i === 13) cy = 9 * seg(t, 13, 0, .28);
  if (i === 14) cy = 9 - 6 * seg(t, 14, .2, .6);
  if (i >= 15) cy = 3;
  const cabo = i < 2 ? 0 : i === 2 ? seg(t, 2, .38, .5) : (i === 8 && L > .3) || (i === 10 && L > .05) || i === 11 ? 0 : 1;   // cabos da cabine inteiros
  const quebra = i === 8 ? cl((L - .3) / .25) : i === 10 ? cl((L - .05) / .25) : 0;
  let cwb = NV - cy; if (i === 8 && L > .3) cwb = NV - 5.5; if ((i === 10 && L > .05) || i === 11) cwb = NV - 7;
  const cp = i < 4 ? 0 : i === 4 ? seg(t, 4, .1, .45) : 1;
  const caixote = i < 2 ? 1 : i === 2 ? 1 - seg(t, 2, 0, .18) : 0;
  const cab = i < 2 ? 0 : i === 2 ? seg(t, 2, .05, .25) : 1;
  const maq = i < 2 ? 0 : i === 2 ? seg(t, 2, .15, .38) : 1;
  const balanca = i === 6 ? 1 : i === 7 ? 1 - seg(t, 7, .2, .5) : 0;
  const trilho = i < 7 ? 0 : i === 7 ? seg(t, 7, .05, .45) : 1;
  const gov = i < 9 ? 0 : i === 9 ? seg(t, 9, .05, .3) : 1;
  const trava_gov = i === 10 ? seg(t, 10, .28, .32) : 0;
  const alav = i === 10 ? seg(t, 10, .35, .45) : i === 11 ? 1 : i === 12 ? 1 - seg(t, 12, 0, .1) : 0;
  const garra = i < 10 ? 0 : i === 10 ? seg(t, 10, .3, .4) : 1;
  const aperta = i === 10 ? seg(t, 10, .45, .55) : i === 11 ? 1 : i === 12 ? 1 - seg(t, 12, 0, .1) : 0;
  const faisca = i === 10 && L > .5 && L < .66 ? 1 : 0;
  const mola = i < 12 ? 0 : i === 12 ? seg(t, 12, 0, .3) : 1;
  const porta1 = i === 13 ? seg(t, 13, .3, .45) : i === 14 ? (1 - seg(t, 14, 0, .15)) + seg(t, 14, .66, .85) : i >= 15 ? 1 : 0;
  const porta3 = i < 2 ? 1 : i === 2 ? 1 - seg(t, 2, 0, .2) : 0;
  const portaCab = i === 14 ? seg(t, 14, .66, .85) : i >= 15 ? 1 : 0;
  const trava = i < 14 ? 0 : i === 14 ? seg(t, 14, .1, .25) : 1;
  const solta = i < 14 ? 0 : i === 14 ? seg(t, 14, .6, .66) : 1;
  const fim = i >= 15 ? seg(t, 15, 0, .3) : 0;
  return { i, L, cy, cx, cabo, quebra, cwb, cp, caixote, cab, maq, balanca, trilho, gov, trava_gov, alav, garra, aperta, faisca, mola, porta1, porta3, portaCab, trava, solta, fim };
}
const brilha = (mat, f, t, cor = 0xff7a1a) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const FOCO = [-1.0, -1.0, .6, .3, 1.1, .3, 0, .6, 0, -.95, .7, .2, .1, -.9, -.8, -.4, -.4];
let angGov = 0, tGov = -1;
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = eio((t - T0[i]) / 2.2); MUNDO.position.x = -lerp(k0, k1, i === 0 ? 1 : f); }
  // caixote na corda + quem puxa (andar de cima)
  CAIXOTE.visible = E.caixote > .01; CAIXOTE.position.set(0, E.cx, ZC); CAIXOTE.scale.setScalar(Math.max(.01, E.caixote));
  SACOS.forEach(m => m.visible = i === 0); GENTE_CX.visible = i >= 1;
  ROLD.visible = PUXA.visible = i <= 1; SUOR.forEach(m => m.visible = false);
  { const px = i === 0 ? -2.3 + .08 * Math.sin(L * 40) : -2.3 + .7 * seg(t, 1, .5, .9); PUXA.position.set(px, FY[3], ZC); PUXA.rotation.set(0, 0, i === 0 ? .22 : lerp(.22, -.35, seg(t, 1, .45, .7)));
    const mao = V(px + .5 * Math.cos(PUXA.rotation.z) + .4, FY[3] + 1.05, ZC);
    const pts = [[V(0, E.cx + .9, ZC), V(0, 10.71, ZC)], [V(-.14, 10.85, ZC), mao], [mao, V(px - .5, FY[3] + .04, ZC + .3)]];
    CORDA.forEach((m, k) => { m.visible = PUXA.visible; if (m.visible) liga(m, ...pts[k]); });
    if (i === 1 && L > .35) SUOR.forEach((m, k) => { m.visible = true; const q = (t * 1.3 + k / 5) % 1; m.position.set(px + (k - 2) * .08, FY[3] + 1.75 - q * .5, ZC + .25); }); }
  // cabine
  CAB.visible = E.cab > .01; CAB.scale.setScalar(Math.max(.01, ebk(E.cab)));
  const sw = E.balanca * Math.sin(L * Math.PI * 6); CAB.position.set(.26 * sw, E.cy, ZC); CAB.rotation.set(0, 0, -.05 * sw);
  PASSAG.visible = i >= 2;
  PATINS.forEach(m => m.visible = E.trilho > .9);
  GARRAS.forEach(m => { m.visible = E.garra > .01; m.scale.setScalar(Math.max(.01, ebk(E.garra))); m.position.z = m.userData.z + m.userData.s * (.12 - .065 * E.aperta); });
  brilha(MAT_GARRA, (i === 10 && L > .5) || i === 11 ? 1 : 0, t, 0xffa21f);
  ALAV.visible = HASTE_G.visible = E.gov > .5; ALAV.position.y = 2.62 + .14 * E.alav; ALAV.rotation.z = -.07 * E.alav;
  { const a = V(1.0, ALAV.position.y - .02, -.45), b = V(1.0, -.32, -.45); liga(HASTE_G, a, b); }
  brilha(MAT_ALAV, i === 10 && L > .33 && L < .6 ? 1 : 0, t, 0xff3a1a);
  // máquina de tração
  MAQ.visible = E.maq > .01; MAQ.position.y = (1 - ebk(E.maq)) * 4;
  const ycab = E.cy; POLIA.rotation.z = -ycab / RP;
  MOTOR.position.x = XP + (i === 3 && L > .2 && L < .9 ? Math.sin(t * 70) * .02 : 0);
  if (i === 3) { MAT_MOTOR.emissive.setHex(0xff2a10); MAT_MOTOR.emissiveIntensity = seg(t, 3, .2, .7) * (.5 + .4 * Math.sin(t * 9)); }
  else if (i === 5 && L > .5) brilha(MAT_MOTOR, .5, t, 0x3aff7a); else brilha(MAT_MOTOR, i === 2 && L > .72 ? 1 : 0, t, 0xffa21f);
  brilha(MAT_POLIA, i === 2 && L > .72 ? 1 : 0, t, 0xffa21f);
  // contrapeso
  CP.visible = E.cp > .01; CP.position.set(XCP, E.cwb + (1 - ebk(E.cp)) * 6, ZPOL + .3);
  brilha(MAT_CP, i === 4 && L > .7 ? 1 : 0, t, 0xffa21f);
  // cabos: lado da cabine (x = 0) e do contrapeso (x = 1.35)
  const topoCab = E.cy + 2.75, yMaq = MAQ.position.y;
  CABOS_C.forEach((m, k) => { const z = ZCB[k], yb = lerp(YPOL + yMaq, topoCab, E.cabo); m.visible = E.maq > .5 && E.cabo > .01 && E.cab > .5;
    if (m.visible) liga(m, V(0, yb, z), V(0, YPOL + yMaq, z)); });
  CABOS_P.forEach((m, k) => { const z = ZCB[k]; m.visible = E.maq > .5; if (!m.visible) return; const yb = CP.visible ? CP.position.y + HCP : YPOL + yMaq - 1.2; liga(m, V(XCP, yb, z), V(XCP, YPOL + yMaq, z)); });
  ARCOS.forEach(m => { m.visible = E.maq > .5; m.position.y = YPOL + yMaq; });
  // cabo arrebentando: pedaço de cima chicoteia pra cima, pedaço de baixo cai em cima da cabine
  PONTAS.forEach((m, k) => { m.visible = E.quebra > 0 && E.quebra < 1 || (i === 8 && L > .3) || (i === 10 && L > .05) || i === 11; if (!m.visible) return; const z = ZCB[k % 3], q = E.quebra;
    if (k < 3) { const yb = lerp(topoCab + 2.2, YPOL - .9, eo(q)); liga(m, V(Math.sin(t * 20 + k) * .15 * (1 - q), yb, z), V(0, YPOL, z)); }
    else { const a = V(0, topoCab, z), b = V(.9 * eo(q), topoCab + 1.6 * (1 - eo(q)) + .05, z + .1 * k); liga(m, a, b); } });
  // trilhos
  TRILHOS.forEach(g => { g.visible = E.trilho > .01; g.scale.y = Math.max(.001, ALTURA_TRILHO * E.trilho); });
  brilha(MAT_TRILHO, i === 7 && L > .7 ? 1 : 0, t, 0xffa21f);
  // limitador de velocidade (gira com a cabine; trava na queda)
  GOV.visible = RODA_FUNDO.visible = CABO_GA.visible = CABO_GB.visible = CABO_GC.visible = E.gov > .01;
  GOV.position.y = YG + (1 - ebk(E.gov)) * 2.5;
  if (!(i === 10 && L > .3) && i !== 11) angGov = E.cy / RG; RODA_G.rotation.x = angGov;
  if (i === 10 && L > .28 || i === 11) { MAT_GOV.emissive.setHex(0xff1a10); MAT_GOV.emissiveIntensity = Math.sin(t * 10) > 0 ? .9 : .3; } else brilha(MAT_GOV, i === 9 && L > .68 ? 1 : 0, t, 0xffa21f);
  if (GOV.visible) { const yl = E.cy + ALAV.position.y, zf = ZG, zt = ZG - 2 * RG, ytop = GOV.position.y;
    liga(CABO_GA, V(XG, ytop, zf), V(XG, yl, zf)); liga(CABO_GC, V(XG, yl, zf), V(XG, YP + .35, zf)); liga(CABO_GB, V(XG, ytop, zt), V(XG, YP + .35, zt)); }
  FAISCAS.forEach((m, k) => { m.visible = E.faisca > 0; if (!m.visible) return; const q = (t * 2.5 + hs(k)) % 1, s = k % 2 ? 1 : -1, zr = ZT[k % 2];
    m.position.set(XT + s * .1 + s * q * .7 * hs(k + 3), E.cy - .45 + q * .5 * hs(k + 5) - q * q * .6, ZC + zr + (hs(k + 7) - .5) * .5); });
  // para-choques
  MOLAS.forEach(g => { g.visible = E.mola > .01; const top = E.cy - .3, comp = cl((YP + .98 - top) / .8) * (E.mola > .99 ? 1 : 0), sy = Math.max(.01, ebk(E.mola)) * (1 - comp);
    g.userData.mola.scale.y = sy; g.userData.topo.position.y = .95 * sy + .12 * (1 - sy) * 0 + (sy < 1 ? .0 : 0); g.userData.topo.position.y = .12 + .83 * sy; g.scale.x = g.scale.z = Math.max(.01, ebk(E.mola)); });
  brilha(MAT_MOLA, i === 12 && L > .68 ? 1 : 0, t, 0xffa21f);
  // portas dos andares e da cabine
  PORTAS.forEach((p, k) => { const ab = k === 1 ? E.porta1 : k === 3 ? E.porta3 : 0; p.g.position.z = (ZA0 + ZA1) / 2 - .72 * cl(ab); });
  CAB_PORTA.position.z = .05 - .72 * E.portaCab;
  // trava da porta
  TRAVA.visible = E.trava > .01; TRAVA.scale.setScalar(Math.max(.01, ebk(E.trava))); GANCHO.rotation.x = E.solta * .9;
  if (E.solta > .5) { MAT_TRAVA.color.setHex(0x2fbf4f); MAT_TRAVA.emissive.setHex(0x1f9f3f); MAT_TRAVA.emissiveIntensity = i === 14 ? .5 + .3 * Math.sin(t * 7) : .2; }
  else { MAT_TRAVA.color.setHex(0xd8342c); brilha(MAT_TRAVA, i === 14 && L > .2 ? 1 : 0, t, 0xff2a10); }
  RAMPA.visible = i >= 14;
  // pessoa esperando no andar 1
  ESPERA.visible = i >= 13;
  if (i === 13) { ESPERA.position.set(lerp(-3.3, -1.55, seg(t, 13, .4, .75)), FY[1], (ZA0 + ZA1) / 2); ESPERA.rotation.set(0, 0, -.42 * seg(t, 13, .72, .9) + Math.sin(t * 9) * .03 * (L > .8 ? 1 : 0)); }
  if (i === 14) { const x = L < .2 ? lerp(-1.55, -2.2, seg(t, 14, 0, .15)) : lerp(-2.2, -.3, seg(t, 14, .84, 1)); ESPERA.position.set(x, FY[1] + (x > -1 ? E.cy - 3 : 0), (ZA0 + ZA1) / 2); ESPERA.rotation.set(0, 0, 0); }
  if (i >= 15) { ESPERA.position.set(-.3, E.cy, (ZA0 + ZA1) / 2); ESPERA.rotation.set(0, 0, 0); }
  PERIGO.material.opacity = i === 13 && L > .35 ? .25 + .2 * Math.sin(t * 9) : 0;
  // setas de força
  SETAS.forEach(g => g.visible = false);
  const setF = (k, x, y, z, rz, s = .6) => { const g = SETAS[k]; g.visible = true; g.position.set(x, y, z); g.rotation.set(0, 0, rz); g.scale.setScalar(s); };
  if (i === 1 && L > .2) { setF(0, 0, E.cx + 1.6 + Math.abs(Math.sin(t * 6)) * .15, ZC + .4, 0, .7); setF(1, -.45, E.cx + 1.4 + Math.abs(Math.sin(t * 6 + 1)) * .15, ZC + .4, 0, .55); }
  if (i === 3 && L > .15) { setF(0, -.3, E.cy + 3.2 + Math.abs(Math.sin(t * 6)) * .15, ZC + .4, 0, .75); setF(1, .3, E.cy + 3.2 + Math.abs(Math.sin(t * 6 + 1)) * .15, ZC + .4, 0, .75); }
  if (i === 5) { const sobe = L < .5, a = L > .05 && L < .45 || L > .55 && L < .95;
    if (a) { setF(0, 0, E.cy + (sobe ? 3.6 : -.9), ZC + .5, sobe ? Math.PI : 0, .7); setF(1, XCP, E.cwb + (sobe ? -.9 : HCP + 1.2), -.1, sobe ? 0 : Math.PI, .7); } }
  if (i === 6) { const s = Math.sign(sw); if (Math.abs(sw) > .8) setF(0, s * 1.35, E.cy + 1.3, ZC + .5, s > 0 ? Math.PI / 2 : -Math.PI / 2, .5); }
  if ((i === 8 && L > .35) || (i === 10 && L > .08 && L < .55)) setF(0, 0, E.cy - 1.1 - Math.abs(Math.sin(t * 6)) * .2, ZC + .6, 0, .8);
  if (i === 13 && L > .5) setF(0, -.55, 3.2 - Math.abs(Math.sin(t * 5)) * .3, ZC + .3, 0, .8);
  // brilhos no fim
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-1 + hs(k + 2) * 3, 1 + hs(k + 5) * 11, .3); m.scale.setScalar(Math.sin(f * Math.PI) * 1.5 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // seta da peça apresentada
  const alvo = i === 2 && L > .72 ? [V(XP, YPOL + RP + .45, ZPOL + .3), 0, .7] : i === 4 && L > .7 ? [V(XCP, E.cwb + HCP + .25, -.2), 0, .55] : i === 7 && L > .72 ? [V(XT + .3, E.cy + 3.3, ZC + .6), 0, .5]
    : i === 9 && L > .68 ? [V(XG, YG + RG + .15, ZG - RG), 0, .45] : i === 10 && L > .75 ? [V(XT + .45, E.cy - .42, ZC + .55), -Math.PI / 2, .45]
    : i === 12 && L > .7 ? [V(-.75, YP + .55, ZC + .3), Math.PI / 2, .45] : i === 14 && L > .2 && L < .62 ? [V(XW + .05, FY[1] + 2.25, ZA1 - .1), 0, .35] : null;
  SETA_P.visible = !!alvo; if (alvo) { const b = Math.abs(Math.sin(t * 5)) * .1; SETA_P.position.copy(alvo[0]).add(alvo[1] ? V(b, 0, 0) : V(0, b, 0)); SETA_P.scale.setScalar(alvo[2]); SETA_P.rotation.set(0, 0, alvo[1]); }
  return { E };
}
// [distância, altura da câmera, alvo y, giro]
const CAMK = [[14, 9, 7.6, .2], [11, 9.5, 7.8, .3], [7.5, 13.2, 12.0, .15], [11, 11, 9.4, -.2], [11, 6, 5, .35], [22, 9, 6.6, .2], [6.5, 5.5, 4.9, -.1], [7.5, 6.8, 6.2, .55],
  [8.5, 8, 6.6, .1], [4.8, 12.6, 11.7, -1.1], [6.5, 6, 5.3, .05], [15, 8.5, 6.8, .2], [6.5, .6, -.3, .2], [8, 4.6, 3.1, .25], [8.5, 4.8, 3.8, .2], [23, 9, 6.5, .35], [24, 9.5, 6.5, -.3]];
function fx(t, A) { }
