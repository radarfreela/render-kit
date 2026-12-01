// ---------- TELHADO · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS = [...Array(4)].map(() => { const g = seta(); MUNDO.add(g); return g; });
const feito = (t, i, i0, a, b) => i < i0 ? 0 : i === i0 ? seg(t, i0, a, b) : 1;        // 0 antes da fala i0, cresce no trecho a..b, 1 depois
const aceso = (t, i, i0, p) => i === i0 && t > tAbs(i0, p) - .25;                     // a peça apresentada acende a partir da palavra do nome
const brilha = (mat, on, t, cor = 0xffa21f) => { mat.emissive.setHex(cor); mat.emissiveIntensity = on ? .45 + .35 * Math.sin(t * 7) : 0; };
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const tabua = i < 2 ? (i === 0 ? seg(t, 0, .05, .75) : 1) : i === 2 ? 1 - seg(t, 2, 0, .12) : 0;
  const podre = i === 1 ? seg(t, 1, .3, .85) : i === 2 ? 1 : 0;
  const poca = i === 1 ? seg(t, 1, .05, .4) : i === 2 ? 1 - seg(t, 2, 0, .1) : 0;
  const pingo = i === 1 && L > .45 ? 1 : 0, pocaIn = i === 1 ? seg(t, 1, .55, 1) : i === 2 ? 1 - seg(t, 2, 0, .1) : 0;
  const inclina = i === 2 ? seg(t, 2, .1, .42) : i === 3 ? 1 : 0, cede = i === 3 ? seg(t, 3, .3, .62) : 0, painelSome = i === 3 ? seg(t, 3, .75, .97) : 0;
  const escorre = i === 2 && L > .45 ? 1 : 0;
  const tes = i < 4 ? 0 : i === 4 ? L : 1, peso = i === 4 ? seg(t, 4, .7, .82) * (1 - seg(t, 4, .94, 1)) : 0;
  const ter = i < 5 ? 0 : i === 5 ? L : 1;
  const solta = i === 6 ? L : -1;
  const cai = i < 7 ? 0 : i === 7 ? L : 1, rip = i < 8 ? 0 : i === 8 ? L : 1, tel = i < 9 ? 0 : i === 9 ? L : 1;
  const vao = i === 10 && L > .3 ? 1 : 0;
  const massa = feito(t, i, 11, .04, .16), cum = i < 11 ? 0 : i === 11 ? L : 1;
  const beiral = i === 12 && L > .06 ? 1 : 0, buraco = i === 12 ? seg(t, 12, .35, .95) : i === 13 ? 1 - seg(t, 13, .5, .9) : 0;
  const calha = feito(t, i, 13, .05, .32), cond = feito(t, i, 13, .3, .44), corre = i === 13 && L > .44 ? 1 : 0;
  let forca = 0; if (i === 0) forca = .7 * seg(t, 0, .55, .85); else if (i === 1 || i === 2) forca = 1; else if (i === 3) forca = 1 - seg(t, 3, 0, .4);
  else if (i === 10) forca = seg(t, 10, .15, .4); else if (i === 11) forca = 1 - seg(t, 11, .5, .8); else if (i === 12 || i === 13) forca = 1;
  const fim = i >= 14 ? seg(t, 14, 0, .3) : 0;
  return { i, L, tabua, podre, poca, pingo, pocaIn, inclina, cede, painelSome, escorre, tes, peso, ter, solta, cai, rip, tel, vao, massa, cum, beiral, buraco, calha, cond, corre, forca, fim };
}
const SEQ = (v, k, n, a = .05, b = .6) => eo((v - a - (b - a) * k / n) / ((b - a) / n * 2.2));   // peça k de n entrando em sequência
const FOCO = [0, 0, 0, 0, 0, 0, .55, 0, .9, 1.2, 0, 0, 0, .9, 0, 0];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = eio((t - T0[i]) / 2.2); MUNDO.position.x = -lerp(k0, k1, i === 0 ? 1 : f); }
  MUNDO.rotation.y = t * .006 + (i === 15 ? (t - T0[15]) * .22 : 0);   // cancela o giro lento da câmera: o giro de cada fala vale o que está no CAMK
  // tábuas retas, poças, madeira apodrecendo
  TABUAS.forEach((m, k) => { const f = E.tabua < 1 && i === 0 ? SEQ(E.tabua, k, TABUAS.length, 0, .95) : E.tabua; m.visible = f > .01; m.position.y = HW + .03 + (1 - ebk(f)) * 2.5; m.scale.y = i === 2 ? Math.max(.01, f) : 1; });
  MAT_TABUA.color.setHex(0xc8955a).lerp(new THREE.Color(0x4f5a34), E.podre);
  POCAS.forEach((m, k) => { m.visible = E.poca > .01; m.scale.set(eo(E.poca - k * .05), eo(E.poca - k * .05) * 1.4, 1); });
  POCAS_IN.forEach(m => { m.visible = E.pocaIn > .01; m.scale.setScalar(.1 + .9 * eo(E.pocaIn)); });
  // painéis inclinados (2) que cedem sem apoio (3)
  PAINEIS.forEach(g => { g.visible = (i === 2 && E.inclina > 0) || (i === 3 && E.painelSome < .99); const dir = g.userData.dir;
    let y = lerp(HW + .03, YA, eio(E.inclina)), a = lerp(0, TH, eio(E.inclina)); y = lerp(y, HW - .08, E.cede); a = lerp(a, -.13, E.cede);
    y -= E.painelSome * 3; g.position.set(0, y, 0); g.rotation.set(0, dir > 0 ? 0 : Math.PI, -a); });
  brilha(MAT_PAINEL, aceso(t, i, 2, 'caimento'), t);
  // tesouras
  TESOURAS.forEach((g, k) => { const f = i === 4 ? SEQ(E.tes, k, 5, .04, .5) : E.tes; g.visible = f > .01; g.position.y = (1 - ebk(f)) * 3.2 - (k === 4 ? E.peso * .015 * Math.sin(t * 30) : 0); });
  brilha(MAT_TES, aceso(t, i, 4, 'tesoura'), t);
  // as duas águas: terças, caibros, ripas, telhas
  LADOS.forEach((Ld, s) => {
    Ld.ter.forEach((m, k) => { const q = s * 3 + k, f = i === 5 ? SEQ(E.ter, q, 6, .04, .5) : E.ter; m.visible = f > .01; m.position.z = (1 - eo(f)) * 9; });
    Ld.cai.forEach((m, k) => { const f = i === 7 ? SEQ(E.cai, k, 11, .04, .55) : E.cai; m.visible = f > .01; m.position.y = .13 + (1 - ebk(f)) * 1.6; });
    Ld.rip.forEach((m, k) => { const f = i === 8 ? SEQ(E.rip, k, 8, .04, .55) : E.rip; m.visible = f > .01; m.position.y = .1725 + (1 - ebk(f)) * 1.4; });
    Ld.tel.forEach((m, k) => { const f = i === 9 ? SEQ(E.tel, k, 7, .04, .78) : E.tel; m.visible = f > .01; m.position.y = .205 + (1 - ebk(f)) * 1.2; m.position.x = S_TEL[k] - (1 - eo(f)) * .3; });
  });
  brilha(MAT_TER, aceso(t, i, 5, 'tercas'), t); brilha(MAT_CAI, aceso(t, i, 7, 'caibros'), t); brilha(MAT_RIP, aceso(t, i, 8, 'ripas'), t);
  MAT_TEL.emissive.setHex(0xff8a3a); MAT_TEL.emissiveIntensity = i === 9 && L > .3 && L < .8 ? .12 + .1 * Math.sin(t * 6) : 0;
  // telha solta caindo no vão entre as terças (6)
  TELHA_SOLTA.visible = E.solta >= 0 && E.solta < .66; CACOS.forEach(m => m.visible = false);
  if (E.solta >= 0) { const s0 = lado(.7, .3, 1); const q = cl((E.solta - .3) / .35);
    if (E.solta < .66) { const p = E.solta < .1 ? V(s0.x, s0.y + (1 - eo(E.solta / .1)) * 1.4, 1.2) : V(s0.x - q * .2, s0.y - q * q * (s0.y - .12), 1.2); TELHA_SOLTA.position.copy(p); TELHA_SOLTA.rotation.set(q * 1.4, 0, -TH + q * 2.2); }
    else CACOS.forEach((m, k) => { const f = eo((E.solta - .66) / .2); m.visible = true; m.position.set(s0.x - .2 + Math.cos(k * 1.7) * f * .5, .1 + Math.sin(f * Math.PI) * .15 * (k % 2 + .5), 1.2 + Math.sin(k * 2.3) * f * .5); m.rotation.set(k, k * 2, f * 3); }); }
  // cumeeira
  MASSA.visible = E.massa > .01; MASSA.scale.set(1, Math.max(.01, E.massa), 1);
  CUMS.forEach((m, k) => { const f = i === 11 ? SEQ(E.cum, k, 12, .14, .66) : E.cum; m.visible = f > .01; m.position.y = YA + .2 + (1 - ebk(f)) * 1.8; });
  brilha(MAT_CUM, aceso(t, i, 11, 'cumeeira'), t);
  // calha e condutor
  CALHAS.forEach(m => { m.visible = E.calha > .01; m.position.z = (1 - eo(E.calha)) * 8; });
  CONDUTORES.forEach(m => { m.visible = E.cond > .01; m.scale.y = Math.max(.01, E.cond); m.position.y = YC - YC * E.cond / 2; });
  brilha(MAT_CAL, aceso(t, i, 13, 'calha'), t);
  MAT_BURACO.opacity = cl(E.buraco * 1.5); BURACOS.forEach((m, k) => { m.visible = E.buraco > .01; m.scale.setScalar(.2 + .8 * eo(E.buraco - k * .03)); });
  // boneco passando debaixo da beirada (12)
  BONECO.visible = i === 12; if (BONECO.visible) { BONECO.position.set(XC + .05, 0, lerp(1.5, -.3, eio(L))); BONECO.rotation.set(0, Math.PI, Math.sin(t * 12) * .05); }
  // gotas
  GOTAS.forEach((m, k) => { m.visible = false; const q = (t * .9 + k / GOTAS.length) % 1;
    if (E.pingo && k < 30) { const [x, z] = PINGOS[k % 3], f = ((t * 1.1 + k * .37) % 1); m.visible = true; m.position.set(x, HW - f * f * (HW - .1), z); return; }
    if (E.escorre && k < 48) { const dir = k % 2 ? 1 : -1, z = -2.5 + (k * .23) % 5; const f = (t * .55 + hs(k)) % 1; let p;
      if (f < .7) p = lado(f / .7 * SMAX, .07, dir); else { const e = lado(SMAX, .07, dir), g = (f - .7) / .3; p = V(e.x + dir * g * .3, e.y - g * g * e.y, 0); } m.visible = true; m.position.set(p.x, p.y, z); return; }
    if (E.vao && k < 36) { const f = (t * .8 + hs(k)) % 1; m.visible = true; m.position.set((hs(k + 1) - .5) * .32, 6 - f * 5.9, -2.4 + hs(k + 2) * 4.8); return; }
    if (E.beiral && k < 80) { const dir = k % 2 ? 1 : -1, f = (t * 1.1 + hs(k)) % 1; m.visible = true; m.position.set(dir * (XC - .02), 2.58 - f * f * 2.55, -2.6 + hs(k + 7) * 5.2); return; }
    if (E.corre && k < 70) { const dir = k % 2 ? 1 : -1, f = (t * .5 + hs(k)) % 1; m.visible = true;
      if (f < .6) m.position.set(dir * XC, YC - .04, lerp(-2.6, LZ / 2, f / .6)); else m.position.set(dir * XC, YC - (f - .6) / .4 * YC, LZ / 2 + .02); } });
  // setas: peça apresentada / força
  const alvo = i === 2 && aceso(t, i, 2, 'caimento') ? lado(1.3, .5, 1) : i === 4 && aceso(t, i, 4, 'tesoura') && E.peso < .01 ? V(-1.07, 3.6, 2.3) : i === 5 && aceso(t, i, 5, 'tercas') ? lado(1.25, .7, 1).add(V(0, 0, 1.6))
    : i === 6 && L < .32 && L > .08 ? lado(.7, 1.1, 1).add(V(0, 0, 1.2)) : i === 7 && aceso(t, i, 7, 'caibros') ? lado(1.3, .75, 1).add(V(0, 0, 1.56)) : i === 8 && aceso(t, i, 8, 'ripas') ? lado(1.6, .7, 1).add(V(0, 0, 1.6))
    : i === 10 && L > .12 ? V(0, YA + 1.05, 1.6) : i === 11 && aceso(t, i, 11, 'cumeeira') ? V(0, YA + 1.1, 1.6) : i === 13 && aceso(t, i, 13, 'calha') ? V(XC, YC + .85, 1.8) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .1, 0)); SETA_P.scale.setScalar(.55); }
  SETAS.forEach((g, k) => { g.visible = false; g.scale.setScalar(.7);
    if (i === 3 && L > .05 && L < .7 && k < 3) { g.visible = true; g.position.set(0, YA + .2 - E.cede * 1.1 + .25 + Math.abs(Math.sin(t * 6 + k)) * .12, -1.5 + k * 1.5); }
    if (i === 4 && E.peso > .01 && k < 1) { g.visible = true; g.position.set(0, YA + .1 + (1 - E.peso) * .5, 2.3); }
    if (i === 1 && L > .2 && L < .5 && k < 3) { g.visible = true; g.scale.setScalar(.5); g.position.set([-.8, .6, -.3][k], HW + .1 + Math.abs(Math.sin(t * 6 + k)) * .1, [-1.2, -.2, .9][k]); } });
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-2.4 + hs(k + 2) * 4.8, 1.2 + hs(k + 5) * 2.8, 2.7); m.scale.setScalar(Math.sin(f * Math.PI) * 1.3 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[17, 6.2, 2.2, .38], [10.5, 3.9, 2, .12], [15, 6.2, 2.6, -.4], [12, 4.8, 2.9, .08], [13.5, 3.6, 3, .04], [12.5, 6.4, 3, .7], [6.5, 3.4, 2.2, .12], [10, 6.6, 3.1, .55],
  [7.8, 5.8, 3.2, .3], [7, 3.9, 3.1, .07], [6.2, 4.7, 3.6, 0], [8, 7.2, 3.6, .3], [11.5, 2.6, 1.7, 1.15], [9, 3.4, 2, .5], [16, 6, 2.2, .5], [17, 6.5, 2.2, .3]];
const CEU0 = CEU.clone();
function fx(t, A) { const E = A.E, f = E.forca; S.background.copy(CEU0).lerp(CEU_CHUVA, f); S.fog.color.copy(S.background); sol.intensity = 2.6 - 1.3 * f + .5 * E.fim; hemi.intensity = 1.1 - .25 * f; chuva(t, f); }
