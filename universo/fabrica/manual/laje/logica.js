// ---------- LAJE · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS = [...Array(8)].map(() => { const g = seta(); MUNDO.add(g); return g; });
const PINGO_C = [...Array(30)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), M(0x8f908c))));     // concreto caindo
const aceso = (t, i, i0, p) => i === i0 && t > tAbs(i0, p) - .25;
const brilha = (mat, on, t, cor = 0xffa21f) => { mat.emissive.setHex(cor); mat.emissiveIntensity = on ? .45 + .35 * Math.sin(t * 7) : 0; };
const SEQ = (v, k, n, a = .05, b = .6) => eo((v - a - (b - a) * k / n) / ((b - a) / n * 2.2));
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const tabua = i === 0 ? seg(t, 0, .05, .8) : i === 1 ? 1 : i === 2 ? 1 - seg(t, 2, 0, .1) : 0;
  const podre = i === 1 ? seg(t, 1, .1, .6) : i === 2 ? 1 : 0, cupim = i === 1 && L < .75 ? 1 : 0, tijolo = i === 1 ? seg(t, 1, .55, .68) : 0, quebra = i === 1 ? seg(t, 1, .7, .86) : 0;
  const forma = i < 2 ? 0 : i === 2 ? seg(t, 2, .05, .28) : i < 9 ? 1 : i === 9 ? 1 - seg(t, 9, 0, .1) : 0;
  const conc = i < 2 ? 0 : i === 2 ? seg(t, 2, .35, .72) : i < 9 ? 1 : i === 9 ? 1 - seg(t, 9, 0, .1) : 0, despeja = i === 2 && L > .32 && L < .72 ? 1 : 0;
  let sag = 0; if (i === 3) sag = .34 * seg(t, 3, .15, .6); if (i === 4) sag = .34 * (1 - seg(t, 4, .3, .6)); if (i === 5) sag = .05 * seg(t, 5, .45, .8); if (i === 6) sag = .05 * (1 - seg(t, 6, .4, .7));
  if (i === 12) sag = .3 * seg(t, 12, .3, .62); if (i === 13) sag = .3 * (1 - seg(t, 13, 0, .14));
  const esc = i < 4 ? 0 : i === 4 ? L : i === 12 ? 1 - seg(t, 12, .08, .3) : i === 13 ? (L < .8 ? seg(t, 13, 0, .14) : 1 - seg(t, 13, .8, .95)) : i > 13 ? 0 : 1;
  const racha = i === 5 ? seg(t, 5, .55, .85) : i === 6 ? 1 - seg(t, 6, .5, .7) : i === 12 ? seg(t, 12, .5, .8) : i === 13 ? 1 - seg(t, 13, 0, .12) : 0;
  const transp = i === 6 ? seg(t, 6, 0, .2) : i === 7 ? 1 : i === 8 ? 1 - seg(t, 8, 0, .15) : 0;
  const ferro = i < 6 ? 0 : i === 6 ? seg(t, 6, .15, .55) : i < 9 ? 1 : i === 9 ? 1 - seg(t, 9, 0, .1) : 0;
  const parede = i === 8 ? seg(t, 8, .4, .8) : i === 9 ? 1 - seg(t, 9, 0, .15) : 0;
  const pre = i < 9 ? 0 : i === 9 ? L : 1;
  const sol = i === 10 ? seg(t, 10, 0, .25) : 0, rachaTopo = i === 10 ? seg(t, 10, .3, .9) : i === 11 ? 1 - seg(t, 11, 0, .15) : 0;
  let noite = 0, molha = 0, endurece = 1;
  if (i === 11) { const ph = L * 7; noite = Math.max(0, Math.sin(ph * Math.PI * 2 - Math.PI / 2)) * .85; molha = (ph % 1) < .45 && L < .98 ? 1 : 0; endurece = .25; }
  if (i === 13) { const q = cl((L - .15) / .6), ph = q * 21; noite = L > .15 && L < .75 ? Math.max(0, Math.sin(ph * Math.PI * 2 - Math.PI / 2)) * .8 : 0; endurece = .25 + .75 * q; }
  if (i === 12) endurece = .25;
  const fim = i >= 14 ? seg(t, 14, 0, .3) : 0;
  return { i, L, tabua, podre, cupim, tijolo, quebra, forma, conc, despeja, sag, esc, racha, transp, ferro, parede, pre, sol, rachaTopo, noite, molha, endurece, fim };
}
const CAPA0 = new THREE.Color(0xa9aaa6), CAPA_MOLHADA = new THREE.Color(0x6e706d), CAPA_SECA = new THREE.Color(0xd4d2c8);
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  MUNDO.rotation.y = t * .006 + (i === 15 ? (t - T0[15]) * .22 : 0);
  SAG = E.sag; curvarTudo();
  // tábuas, cupim, tijolos, quebra
  TABUAS.forEach((m, k) => { const f = i === 0 ? SEQ(E.tabua, k, TABUAS.length, 0, .95) : E.tabua, meio = k >= 4 && k <= 6; m.visible = f > .01;
    m.position.y = HW + .03 + (1 - ebk(f)) * 2.5 - (meio ? E.quebra * E.quebra * 2.7 : 0); m.rotation.set(0, 0, meio ? E.quebra * (k - 4.5) * .45 : 0); m.scale.y = i === 2 ? Math.max(.01, f) : 1; });
  MAT_TABUA.color.setHex(0xc8955a).lerp(new THREE.Color(0x4a4a2c), E.podre);
  CUPINS.forEach((m, k) => { m.visible = !!E.cupim; if (!m.visible) return; const z = -WZ + .18 + .37 * (k % 11); m.position.set(-2 + ((t * .35 + hs(k)) % 1) * 4, HW + .075, z + Math.sin(t * 3 + k) * .1); });
  TIJOLOS.forEach((m, k) => { m.visible = i === 1 && E.tijolo > 0; const x = (k % 3 - 1) * .52, z = .1 + (Math.floor(k / 3) % 2) * .26, y = HW + .06 + Math.floor(k / 6) * .13;
    m.position.set(x, y + (1 - eo(E.tijolo)) * 2.4 - E.quebra * E.quebra * 2.6, z); m.rotation.z = E.quebra * k * .4; });
  // fôrma e concreto
  FORMA.visible = E.forma > .01; FORMA.position.y = (1 - ebk(E.forma)) * 3; brilha(MAT_FORMA, aceso(t, i, 2, 'forma'), t);
  CONC.visible = E.conc > .01; CONC.scale.y = Math.max(.02, E.conc); CONC.position.y = HW + .04 + EL * CONC.scale.y / 2;
  MAT_CONC.opacity = 1 - .65 * E.transp; MAT_CONC.depthWrite = E.transp < .1;
  MAT_CONC.emissive.setHex(0x8aa0ff); MAT_CONC.emissiveIntensity = i === 7 && L < .5 ? .15 + .1 * Math.sin(t * 7) : 0;
  PINGO_C.forEach((m, k) => { m.visible = !!E.despeja; if (!m.visible) return; const f = (t * 1.2 + k / 30) % 1; m.position.set((k % 5 - 2) * .5 + Math.sin(k) * .1, HW + 3.2 - f * 3, (Math.floor(k / 5) % 3 - 1) * .7); });
  RACHA.visible = E.racha > .01; RACHA.scale.set(1, Math.max(.01, E.racha * 1.1), 1); RACHA.position.y = HW + .04 + sagAt(0);
  RACHA_P.forEach(g => { g.visible = E.parede > .01; g.scale.y = E.parede; g.position.x = Math.sign(g.position.x) * (WX - .08) + Math.sin(t * 40) * .004 * E.parede; });
  // armadura
  ARMADURA.visible = E.ferro > .01; ARMADURA.position.x = -(1 - eo(E.ferro)) * 7; brilha(MAT_FERRO, aceso(t, i, 6, 'armadura') || (i === 7 && L > .45), t, 0xff6a1a);
  // escoras
  ESCORAS.forEach((g, k) => { const f = i === 4 ? SEQ(E.esc, k, 6, .04, .5) : E.esc; g.visible = f > .01; g.scale.y = Math.max(.01, eo(f)) * g.userData.h; g.children[1].scale.y = 1 / g.scale.y;
    g.rotation.z = i === 12 ? (1 - f) * (k % 2 ? 1.3 : -1.3) : 0; g.scale.y = i === 12 ? g.userData.h : g.scale.y; g.position.y = i === 12 ? .07 : .07; });
  brilha(MAT_ESC, aceso(t, i, 4, 'escoras'), t);
  // laje pré-moldada
  PRE.visible = E.pre > .01;
  VIGOTAS.forEach((g, k) => { const f = i === 9 ? SEQ(E.pre, k, 7, .08, .38) : E.pre; g.visible = f > .01; g.position.y = (1 - ebk(f)) * 2.6; });
  BLOCOS.forEach((m, k) => { const f = i === 9 ? SEQ(E.pre, k, 48, .36, .68) : E.pre; m.visible = f > .01; m.position.y = HW + .07 + sagAt(m.userData.x) + (1 - ebk(f)) * 1.6; });
  const capa = i === 9 ? seg(t, 9, .7, .86) : E.pre; CAPA.visible = capa > .01; CAPA.scale.y = Math.max(.02, capa); CAPA.position.y = HW + .14 + .035 * CAPA.scale.y;
  const bPre = aceso(t, i, 9, 'laje'); brilha(MAT_VIG, bPre, t); brilha(MAT_EPS, bPre, t, 0xffd060);
  MAT_CAPA.color.copy(CAPA_MOLHADA).lerp(CAPA_SECA, E.endurece); if (E.molha) MAT_CAPA.color.lerp(CAPA_MOLHADA, .5); brilha(MAT_CAPA, aceso(t, i, 11, 'cura'), t, 0x4aa3ff);
  RACHAS_TOPO.forEach((m, k) => { m.visible = E.rachaTopo > .01; m.scale.x = cl(E.rachaTopo * 1.6 - k * .06); });
  // gotas da cura
  GOTAS.forEach((m, k) => { m.visible = !!E.molha; if (!m.visible) return; const f = (t * 1.3 + hs(k)) % 1; m.position.set((hs(k + 1) - .5) * 4, HW + 2.2 - f * 1.95, (hs(k + 2) - .5) * 3.4); });
  // setas
  const alvo = i === 2 && aceso(t, i, 2, 'forma') ? V(WX + .03, HW + 1.2, 1) : i === 4 && aceso(t, i, 4, 'escoras') ? V(1.2, HW - .5, .9) : i === 6 && aceso(t, i, 6, 'armadura') ? V(0, HW + .9, ZF)
    : i === 9 && aceso(t, i, 9, 'laje') ? V(.3, HW + .9, ZF - .2) : i === 11 && aceso(t, i, 11, 'cura') ? V(0, HW + 1.2, 0) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .1, 0)); SETA_P.scale.setScalar(.6); SETA_P.rotation.set(0, 0, 0); }
  SETAS.forEach((g, k) => { g.visible = false; g.rotation.set(0, 0, 0); g.scale.setScalar(.6);
    const baixo = (x, z, s = .7) => { g.visible = true; g.scale.setScalar(s); g.position.set(x, HW + .4 + Math.abs(Math.sin(t * 6 + k)) * .12 + sagAt(x), z); };
    if ((i === 3 && L > .08 && L < .75) || (i === 12 && L > .25 && L < .8)) { if (k < 3) baixo(-1 + k, ZF - .3); return; }
    if (i === 8 && L > .1 && L < .85) { if (k < 4) baixo(-1.5 + k, ZF - .3, 1); return; }
    const aperto = (i === 5 && L > .08 && L < .5) || i === 7, puxa = (i === 5 && L > .45) || (i === 7 && L > .3);
    if (k < 4 && (k < 2 ? aperto : puxa)) { const lado = k % 2 ? 1 : -1, topo = k < 2, y = HW + .04 + (topo ? EL + .14 : -.12) + sagAt(0), pul = Math.abs(Math.sin(t * 6)) * .1;
      g.visible = true; g.scale.setScalar(.45); g.rotation.z = topo ? -lado * Math.PI / 2 : lado * Math.PI / 2; g.position.set(lado * (topo ? .22 + pul : .55 + pul), y, ZF + .05); } });
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-2.4 + hs(k + 2) * 4.8, 1 + hs(k + 5) * 2.6, 2.1); m.scale.setScalar(Math.sin(f * Math.PI) * 1.3 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[15, 5.8, 2.2, .4], [8.5, 5.6, 2.8, .25], [13, 6.2, 2.6, .3], [11, 3.2, 2.6, .05], [10, 2.4, 1.8, .15], [6, 3.1, 2.95, .03], [6.6, 3.5, 2.95, .12], [6, 3.1, 2.95, -.05],
  [16, 3.4, 1.9, 0], [10, 6.4, 2.8, .45], [9, 7.6, 2.9, .3], [10.5, 6.6, 2.8, -.3], [10, 2.6, 2.3, .05], [12, 3.6, 2.3, .25], [16, 6, 2, .45], [17, 6.5, 2, .3]];
const CEU0 = new THREE.Color(0xf3a45f), NOITE = new THREE.Color(0x0d1838), QUENTE = new THREE.Color(0xffd27a);
sol.color.setHex(0xffc08a); sol.position.set(-9, 6, 7); hemi.color.setHex(0xffd9b8);
function fx(t, A) { const E = A.E; S.background.copy(CEU0).lerp(QUENTE, E.sol * .45).lerp(NOITE, E.noite); S.fog.color.copy(S.background);
  sol.intensity = (2.6 + E.sol * 1.2 + .5 * E.fim) * (1 - .8 * E.noite); hemi.intensity = 1.1 * (1 - .6 * E.noite); chuva(t, 0);
  const i = E.i, ciclo = i === 11 || (i === 13 && E.L > .15 && E.L < .75);
  SOL.visible = E.sol > .01 || (ciclo && E.noite < .5); SOL.position.set(9, 13 + (1 - E.sol) * 5, -30); SOL.scale.setScalar(i === 10 ? 1 + .1 * Math.sin(t * 6) : .8);
  LUA.visible = ciclo && E.noite > .5; LUA.position.set(-8, 12, -30); }
