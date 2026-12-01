// ---------- FOSSA · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS = [...Array(3)].map(() => { const g = seta(); MUNDO.add(g); g.scale.setScalar(.5); return g; });
const caminho = pts => { const L = [0]; for (let k = 1; k < pts.length; k++) L.push(L[k - 1] + pts[k].distanceTo(pts[k - 1])); return { pts, L, tot: L[L.length - 1] }; };
const no = (c, q) => { const d = cl(q) * c.tot; let k = 1; while (k < c.L.length - 1 && c.L[k] < d) k++; const f = (d - c.L[k - 1]) / ((c.L[k] - c.L[k - 1]) || 1); return new THREE.Vector3().lerpVectors(c.pts[k - 1], c.pts[k], cl(f)); };
const C_ENT = caminho(P_ENT), C_ENT0 = caminho(P_ENT.slice(0, 3).concat([V(F0 + .1, Y_ENT - .05, ZT)])), C_SAI = caminho(P_SAI), C_GS = caminho(P_GS);
const Q_SAI_MEIO = (P_SAI[0].distanceTo(P_SAI[1]) + P_SAI[1].distanceTo(P_SAI[2])) / C_SAI.tot;     // até a beira do filtro
const Q_GS_MEIO = .62;
const C_GAS_VOLTA = caminho([V(F0 + .6, NV_F + .1, -.6), V(F0 + .35, -.95, ZT), ...P_ENT.slice(0, 4).reverse(), V(XV, .8, -.5)]);
const C_RESP = caminho([V(XRP, NV_F + .1, -.6), V(XRP, 0, -.6), V(XRP, TOPO_R, -.6)]);
const C_FILTRO = caminho([...P_SAI.slice(1), V(G0 + .7, GY0 + .3, -.4), V((G0 + G1) / 2, GY0 + .5, -.5), V((G0 + G1) / 2 + .2, -.6, -.6), V(G1 - .3, Y_GS + .05, ZT), ...P_GS.slice(1)]);
const XT = 2.3, ZTR = -2.9;
const MANG_PTS = [V(XT + 2.15, 1.1, ZTR + .3), V(XT + 1.4, .3, ZTR + .9), V(1.2, .25, -1.2), V(.35, .35, -.8), V(.35, -.4, -.7), V(.35, -1.9, -.7)];
MANG.geometry.dispose(); MANG.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(MANG_PTS), 80, .06, 8, false);
const C_MANG = caminho(new THREE.CatmullRomCurve3(MANG_PTS).getSpacedPoints(40).reverse());
const LY0 = FY0 + EPF;                                  // fundo interno da fossa
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const ent0 = i === 0 ? seg(t, 0, .05, .3) : i === 1 ? 1 : i === 2 ? 1 - seg(t, 2, .05, .15) : 0;
  let bruto = 0; if (i === 0) bruto = seg(t, 0, .35, 1) * .5; if (i === 1) bruto = .5 + .5 * seg(t, 1, 0, .4); if (i === 2) bruto = 1 - seg(t, 2, 0, .14);
  const poca = i === 1 ? seg(t, 1, .32, .7) : i === 2 ? 1 - seg(t, 2, 0, .14) : 0;
  const mancha = i === 1 ? seg(t, 1, .3, .9) : i === 2 ? 1 - seg(t, 2, 0, .14) : 0;
  const fossa = i < 2 ? 0 : i === 2 ? seg(t, 2, .14, .45) : 1;
  const laje = i < 2 ? 0 : i === 2 ? seg(t, 2, .45, .6) : 1;
  const ent = i < 2 ? 0 : i === 2 ? seg(t, 2, .55, .62) : 1;
  const encheu = i < 2 ? 0 : i === 2 ? seg(t, 2, .62, .95) : 1;
  let lodo = 0, gord = 0; if (i === 3) { lodo = .35 * seg(t, 3, .08, .5); gord = .12 * seg(t, 3, .5, .85); } if (i > 3) { lodo = .35; gord = .12; }
  if (i === 12) lodo = .35 + .75 * seg(t, 12, .1, .85); if (i === 13) lodo = 1.1 - 1.02 * seg(t, 13, .5, .95); if (i > 13) lodo = .08;
  const claro = i < 3 ? 0 : i === 3 ? seg(t, 3, .2, .9) : 1;
  const sai = i < 4 ? 0 : i === 4 ? seg(t, 4, .05, .4) * Q_SAI_MEIO : i < 9 ? Q_SAI_MEIO : i === 9 ? lerp(Q_SAI_MEIO, 1, seg(t, 9, .3, .42)) : 1;
  const pinga = (i === 4 && L > .4) || i === 8 || (i === 9 && L < .3) ? 1 : 0;
  const bact = i === 5 ? seg(t, 5, .05, .3) : i === 9 && L > .55 ? 1 : 0;
  const bolhas = i === 5 && L > .35 ? 1 : 0;
  const gasVolta = i === 6 ? seg(t, 6, .02, .2) : i === 7 ? 1 - seg(t, 7, .05, .3) : 0;
  const resp = i < 7 ? 0 : i === 7 ? seg(t, 7, .05, .4) : 1;
  const gasResp = (i === 7 && L > .4) || i === 8 ? 1 : 0;
  const filtro = i < 9 ? 0 : i === 9 ? seg(t, 9, .04, .28) : 1;
  const pedras = i < 9 ? 0 : i === 9 ? seg(t, 9, .22, .55) : 1;
  const aguaG = i < 9 ? 0 : i === 9 ? seg(t, 9, .4, .7) : 1;
  const passaFiltro = (i === 9 && L > .45) || i === 10 || i === 11 ? 1 : 0;
  const gs = i < 10 ? 0 : i === 10 ? seg(t, 10, .05, .4) * Q_GS_MEIO : i === 11 ? lerp(Q_GS_MEIO, 1, seg(t, 11, .25, .35)) : 1;
  const pingaGS = i === 10 && L > .4 ? 1 : 0;
  const sumid = i < 11 ? 0 : i === 11 ? seg(t, 11, .03, .28) : 1;
  const infiltra = i === 11 && L > .4 ? 1 : 0;
  const umido = i < 11 ? 0 : i === 11 ? seg(t, 11, .45, .95) : 1;
  const truck = i < 13 ? 0 : i === 13 ? seg(t, 13, 0, .3) : 1;
  const tampaAbre = i === 13 ? seg(t, 13, .3, .4) * (1 - seg(t, 13, .93, 1)) : 0;
  const mang = i === 13 ? seg(t, 13, .36, .5) * (1 - seg(t, 13, .95, 1)) : 0;
  const suga = i === 13 && L > .5 && L < .95 ? 1 : 0;
  const fim = i >= 14 ? seg(t, 14, 0, .3) : 0;
  return { i, L, ent0, bruto, poca, mancha, fossa, laje, ent, encheu, lodo, gord, claro, sai, pinga, bact, bolhas, gasVolta, resp, gasResp, filtro, pedras, aguaG, passaFiltro, gs, pingaGS, sumid, infiltra, umido, truck, tampaAbre, mang, suga, fim };
}
const brilha = (mat, f, t, cor = 0xff7a1a) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const FOCO = [-2.7, -.6, -.6, -.6, .9, -.8, -3.5, -2.0, 1.6, 2.7, 4.0, 5.2, -.6, 1.2, -.8, -.8];
const C_SUJO = new THREE.Color(0x6e5a30), C_CLARO = new THREE.Color(0xa7b8a8);
const lvl = (m, x0, x1, y0, h) => { m.visible = h > .005; if (!m.visible) return; m.scale.set(x1 - x0, h, 1); m.position.x = (x0 + x1) / 2; m.position.y = y0 + h / 2; };
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = eio((t - T0[i]) / 2.2); MUNDO.position.x = -lerp(k0, k1, i === 0 ? 1 : f); }
  // buraco: esgoto bruto enchendo, poça e mancha
  lvl(BRUTO, F0 + .03, F1 - .03, FY0 + .35, E.bruto * (-.02 - (FY0 + .35)));
  POCA.visible = E.poca > .01; POCA.scale.setScalar(.1 + 1.6 * eo(E.poca));
  MANCHA.visible = E.mancha > .01; MANCHA.position.set(-.6, -1.2, .01); MANCHA.scale.set(3.4 + 4 * E.mancha, 2.6 + 2.6 * E.mancha, 1); MANCHA.material.opacity = Math.min(1, E.mancha * 1.4);
  cresce(CANO_ENT0, E.ent0); cresce(CANO_ENT, E.ent);
  // fossa: paredes sobem do fundo, laje desce
  FOSSA.visible = E.fossa > .01; FOSSA.scale.y = Math.max(.01, E.fossa); FOSSA.position.y = FY0 * (1 - E.fossa);
  F_LAJE.visible = E.laje > .01; F_LAJE.position.y = (1 - ebk(E.laje)) * 3;
  TAMPA_F.position.y = .05 + E.tampaAbre * .5; TAMPA_F.position.x = .35 + E.tampaAbre * .7; ARO_F.position.copy(TAMPA_F.position).add(V(0, .06, 0));
  brilha(MAT_CONC, (i === 2 && L > .78) ? 1 : 0, t, 0xffa21f);
  // camadas dentro da fossa
  const topo = lerp(LY0, NV_F, E.encheu), hL = Math.min(E.lodo, topo - LY0), hG = Math.min(E.gord, topo - LY0 - hL);
  const x0 = F0 + EPF + .01, x1 = F1 - EPF - .01;
  lvl(LODO, x0, x1, LY0, E.fossa > .9 ? hL : 0); lvl(GORD, x0, x1, topo - hG, E.fossa > .9 ? hG : 0); lvl(MEIO, x0, x1, LY0 + hL, E.fossa > .9 ? Math.max(0, topo - LY0 - hL - hG) : 0);
  MEIO.material.color.copy(C_SUJO).lerp(C_CLARO, E.claro * .75);
  brilha(LODO.material, (i === 3 && L > .25 && L < .6) ? 1 : 0, t, 0xff8a1f); brilha(GORD.material, i === 3 && L > .6 ? 1 : 0, t, 0xffd21f); brilha(MEIO.material, i === 4 && L > .1 && L < .5 ? 1 : 0, t, 0x6ac8ff);
  // saída, filtro, sumidouro
  cresce(CANO_SAI, E.sai); cresce(CANO_GS, E.gs);
  FILTRO.visible = E.filtro > .01; FILTRO.scale.y = Math.max(.01, E.filtro); FILTRO.position.y = GY0 * (1 - E.filtro);
  PEDRAS.forEach((p, k) => { const d = cl(E.pedras * 1.5 - hs(k) * .5); p.visible = d > .001; if (!p.visible) return; p.position.copy(p.userData.alvo); p.position.y += (1 - eo(d)) * 3; });
  lvl(AGUA_G, G0 + EPF + .01, G1 - EPF - .01, GY0 + EPF, E.aguaG * (Y_GS - .05 - GY0 - EPF)); AGUA_G.position.z = (IZ0 + IZ1) / 2;
  const fs = i === 9 && L > .7 ? 1 : 0; brilha(AGUA_G.material, fs * .6, t, 0xffa21f);
  SUMID.visible = E.sumid > .01; SUMID.scale.y = Math.max(.01, E.sumid); SUMID.position.y = SY0 * (1 - E.sumid) * 0 + (1 - E.sumid) * -1.5;
  AGUA_S.visible = E.sumid > .99 && (i > 11 || L > .45); AGUA_S.scale.y = .35; AGUA_S.position.y = SY0 + .2;
  TAMPAO.visible = E.sumid < .02; TAMPAO_G.visible = E.filtro < .02; UMIDO.visible = E.umido > .01; UMIDO.scale.set(2.2 + 2.2 * E.umido, 3 + 1.4 * E.umido, 1); UMIDO.material.opacity = .45 * E.umido;
  SUMID.children.forEach(c => { if (c.material && c.material.map) { c.material.emissive = c.material.emissive || new THREE.Color(); } });
  // caminhão limpa-fossa
  CAMINHAO.visible = E.truck > .01; CAMINHAO.position.set(lerp(15, XT, eo(E.truck)), 0, ZTR);
  CAMINHAO.children.filter(c => c.geometry && c.geometry.type === 'CylinderGeometry' && c.position.y < .4).forEach(r => r.rotation.y = -t * 6 * (E.truck < .99 ? 1 : 0));
  MANG.visible = E.mang > .01; MANG.geometry.setDrawRange(0, Math.floor(E.mang * 80) * 8 * 6);
  // partículas de esgoto
  SUJ.forEach((m, k) => { m.visible = false; const q = (t * .45 + k / 40) % 1;
    if (i === 0 && L > .3 || i === 1 && L < .5) { m.visible = true; const p = no(C_ENT0, q * 1.15); if (q * 1.15 > 1) p.y -= (q * 1.15 - 1) * 4; m.position.copy(p); return; }
    if ((i === 2 && L > .62) || (i >= 3 && i <= 12 && k < 14)) { if (i > 3 && k >= 8) return; m.visible = true; const p = no(C_ENT, q); m.position.copy(p);
      if (q > .97) m.position.y -= (q - .97) * 8; return; }
    if (i === 3 && k >= 14) { m.visible = true; const f = (t * .25 + k / 26) % 1; m.position.set(x0r(k), lerp(NV_F - .1, LY0 + .05 + hs(k) * .2, eo(f)), -.3 - hs(k + 3) * .9); return; }
    if (E.suga && k >= 14) { m.visible = true; m.position.copy(no(C_MANG, (t * .5 + k / 26) % 1)); return; }
    if (E.pinga && k >= 30) { m.visible = true; const f = (t * 1.2 + k / 10) % 1, p = no(C_SAI, E.sai); m.position.set(p.x + (k % 3 - 1) * .03, p.y - f * .9, ZT); m.material.color.setHex(0x7a6a3e); } });
  function x0r(k) { return F0 + EPF + .1 + hs(k + 11) * (F1 - F0 - 2 * EPF - .2); }
  // água mais limpa: sai da fossa (4), passa pelo filtro (9–11), cai no sumidouro e entra na terra (11)
  LIMPA.forEach((m, k) => { m.visible = false; const q = (t * .35 + k / 30) % 1;
    if ((i >= 4 && i <= 8) && k < 18) { const qq = q * E.sai; if (E.sai < .05) return; m.visible = true; m.position.copy(no(C_SAI, qq)); m.material.color.setHex(0x8a7a52); return; }
    if (E.passaFiltro) { const qmax = i === 10 ? .5 + .4 * Q_GS_MEIO * .5 : 1; m.visible = true; const p = no(C_FILTRO, q * qmax); m.position.copy(p); const c = new THREE.Color(0x8a7a52).lerp(new THREE.Color(0x9ad0e6), cl((p.y - GY0) / 1.6) * (p.x > G0 ? 1 : 0)); m.material.color.copy(c);
      if (i === 11 && q > .9 && k < 20) { const f = (q - .9) / .1; m.position.set(SX + Math.cos(k * 2.4) * f * (SR + .8), SY0 + .4 + hs(k) * 1.4, -.5 + Math.sin(k * 2.4) * .3); m.material.color.setHex(0x9ad0e6); } return; }
    if (E.pingaGS && k >= 20) { m.visible = true; const f = (t * 1.1 + k / 10) % 1, p = no(C_GS, E.gs); m.position.set(p.x, p.y - f * .9, ZT); } });
  if (E.infiltra) LIMPA.forEach((m, k) => { if (k < 22) return; m.visible = true; const f = (t * .4 + k / 8) % 1, a = Math.PI * (.15 + (k % 8) / 8 * .7); m.position.set(SX + Math.cos(a) * (SR * .9 + f * 1.4), SY0 + .5 + (k % 4) * .5, -Math.sin(a) * .5); m.material.color.setHex(0x9ad0e6); });
  // bactérias e bolhas de gás
  BACT.forEach((b, k) => { b.visible = E.bact > .01; if (!b.visible) return; b.scale.setScalar(2 * E.bact * (1 + .2 * Math.sin(t * 6 + k)));
    if (i === 9) b.position.set(G0 + EPF + .15 + hs(k + 5) * (G1 - G0 - .5), GY0 + .5 + hs(k + 6) * 1.2, -.08 - hs(k + 7) * .3);
    else b.position.set(F0 + EPF + .2 + hs(k + 5) * (F1 - F0 - .6) + Math.sin(t * 2 + k) * .05, LY0 + .08 + hs(k + 6) * (.3 + .5 * (k % 3 === 0)), -.08 - hs(k + 7) * .2); b.rotation.set(t * 2 + k, k, t + k); });
  BOLHAS.forEach((b, k) => { b.visible = E.bolhas > 0; if (!b.visible) return; const f = (t * .5 + k / 16) % 1; b.position.set(F0 + EPF + .3 + hs(k + 30) * (F1 - F0 - .7), lerp(LY0 + .3, NV_F - .02, f), -.1 - hs(k) * .3); });
  // gás: volta pela casa (6), sobe pelo respiro (7–8); fedor do buraco (1)
  GAS.forEach((m, k) => { m.visible = false; const ph = (t * .2 + k / 40) % 1;
    if (i === 1 && L > .55) { m.visible = true; m.position.set(-.6 + Math.sin(k * 3) * 1.2 * ph, .1 + ph * 2.2, -.9 + Math.cos(k * 5) * .6 * ph); m.material.opacity = .55 * (1 - ph); return; }
    if (E.gasVolta > .01) { m.visible = true; const p = no(C_GAS_VOLTA, ph * 1.1); if (ph * 1.1 > 1) p.add(V(Math.sin(k * 7) * (ph - .9) * 6, (ph - .9) * 6, Math.cos(k * 5) * (ph - .9) * 2)); m.position.copy(p);
      if (k % 4 === 0 && ph > .6) m.position.set(-6.6 + Math.sin(k) * (ph - .6) * 2, .1 + (ph - .6) * 4, -.8); m.material.opacity = .6 * E.gasVolta; return; }
    if (E.gasResp && E.resp > .9) { m.visible = true; const p = no(C_RESP, ph * 1.1); if (ph * 1.1 > 1) p.add(V(Math.sin(k * 7) * (ph - .9) * 5, (ph - .9) * 3, Math.cos(k * 5) * (ph - .9) * 2)); m.position.copy(p); m.material.opacity = .6; } });
  // respiro
  { const h = Math.max(.01, TOPO_R * E.resp); RESP.visible = E.resp > .01; RESP.scale.y = h; RESP.position.set(XRP, h / 2, -.6); CHAPEU.visible = E.resp > .99; CHAPEU.position.set(XRP, TOPO_R + .1, -.6); }
  brilha(MAT_RESP, i === 7 && L > .55 ? 1 : 0, t, 0xffa21f);
  // setas: 1 = esgoto vaza na terra; 8 = água suja pingando; 10 = sem destino; 12 = lodo subindo
  SETAS.forEach((g, k) => { g.visible = false; const q = (t * .6 + k / 3) % 1;
    if (i === 1 && L > .35) { g.visible = true; const a = [-2.4, -.6, 1.3][k]; g.position.set(-.6 + (k - 1) * 1.9, -1.5 + q * .2, .1); g.rotation.set(0, 0, [-.9, Math.PI / 2 + 1.57, .9][k] * 0 + (k - 1) * 1.2); }
    if (i === 12 && L > .2) { g.visible = true; g.position.set(F0 + .5 + k * .8, LY0 + .3 + E.lodo + q * .25, .1); g.rotation.set(0, 0, Math.PI); g.scale.setScalar(.45); }
    if ((i === 8 || i === 10) && k === 0) { g.visible = true; const p = i === 8 ? no(C_SAI, E.sai) : no(C_GS, E.gs); g.position.set(p.x, p.y + .9 + Math.abs(Math.sin(t * 5)) * .1, .1); g.rotation.set(0, 0, 0); g.scale.setScalar(.5); } });
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-7 + hs(k + 2) * 13, -2.6 + hs(k + 5) * 5, .3); m.scale.setScalar(Math.sin(f * Math.PI) * 1.6 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // seta da peça apresentada
  const alvo = i === 2 && L > .75 ? V((F0 + F1) / 2, .9, -.3) : i === 3 && L > .25 && L < .6 ? V(-.6, LY0 + .9, .1) : i === 7 && L > .55 ? V(XRP + .02, TOPO_R + .95, -.6)
    : i === 9 && L > .72 ? V((G0 + G1) / 2, .8, -.4) : i === 11 && L > .55 ? V(SX, .9, -.3) : i === 13 && L > .7 ? V(XT, 3.2, ZTR) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .1, 0)); SETA_P.scale.setScalar(i === 13 ? 1.1 : i === 3 ? .45 : .7); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[12.5, 1.6, -.1, .12], [9, 2.3, -.5, -.15], [8.4, 1.0, -.9, .1], [7, -.4, -1.4, -.08], [6.8, .1, -1.0, .12], [5.6, -1.1, -1.8, .05], [12.5, 1.8, .2, -.1],
  [14, 2.4, 1.3, .15], [5.2, -.3, -1.0, -.12], [6.8, -.4, -1.2, .1], [6.2, -.1, -.8, -.1], [7.8, -.6, -1.5, .12], [6, -.7, -1.4, -.1], [13.5, 3.0, .1, .25], [22, 3.5, -.2, .2], [23, 4, -.2, -.35]];
function fx(t, A) { if (A.E.i === 12) { const f = Math.sin(t * 4) * .5 + .5; S.background.copy(CEU).lerp(new THREE.Color(0x1a2a4a), f * .5 * seg(t, 12, .1, .3) * (1 - seg(t, 12, .85, 1))); } else S.background.copy(CEU); }
