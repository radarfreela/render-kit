// ---------- POÇO · animação fala a fala ----------
const SETAS_AGUA = [...Array(4)].map(() => { const g = seta(); g.scale.setScalar(.55); return g; });   // água do lençol indo para o poço
const SETA_PECA = seta();                                                                                // aponta a peça apresentada
const piscaCor = new THREE.Color();
function estado(t) {
  const i = fala(t);
  const cava = i === 0 ? seg(t, 0, .08, .78) : 1;                                   // 0..1 profundidade cavada
  const aguaVem = i === 0 ? seg(t, 0, .78, .98) : 1;
  const lencol = i === 1 ? seg(t, 1, .05, .3) * (1 - seg(t, 1, .9, 1)) : 0;
  const desaba = i === 2 ? seg(t, 2, .15, .85) : i === 3 ? 1 - seg(t, 3, .05, .25) : 0;
  const anel = k => i < 3 ? 0 : i === 3 ? seg(t, 3, .1 + k * .1, .24 + k * .1) : 1;
  const furos = i === 4 ? seg(t, 4, .2, .5) : 0;
  const turva = i === 5 ? seg(t, 5, .1, .5) : i === 6 ? 1 - seg(t, 6, .55, .9) : 0;
  const pedras = i < 6 ? 0 : i === 6 ? seg(t, 6, .05, .4) : 1;
  const areia = i < 6 ? 0 : i === 6 ? seg(t, 6, .38, .55) : 1;
  const chove = i === 7 ? seg(t, 7, 0, .2) : i === 8 ? 1 - seg(t, 8, .85, 1) : 0;
  const sujaChuva = i === 7 ? seg(t, 7, .45, .9) * .7 : i === 8 ? .7 * (1 - seg(t, 8, .3, .8)) : 0;
  const mureta = i < 8 ? 0 : i === 8 ? seg(t, 8, .05, .3) : 1;
  const piso = i < 8 ? 0 : i === 8 ? seg(t, 8, .28, .5) : 1;
  const tampa = i < 8 ? 0 : i === 8 ? seg(t, 8, .55, .7) : i === 11 ? 1 - seg(t, 11, 0, .12) : i === 12 ? seg(t, 12, .02, .12) : 1;
  const fossa = i < 9 ? 0 : i === 9 ? seg(t, 9, 0, .15) : 1;
  const pluma = i === 9 ? seg(t, 9, .3, .95) : i === 10 ? 1 - seg(t, 10, .25, .55) : 0;
  const longe = i < 10 ? 0 : i === 10 ? seg(t, 10, .1, .55) : 1;
  const regua = i === 10 ? seg(t, 10, .5, .7) : 0;
  const balde = i === 11 ? 1 : 0;
  const bomba = i < 12 ? 0 : i === 12 ? seg(t, 12, .05, .35) : 1;
  const cano = i < 12 ? 0 : i === 12 ? seg(t, 12, .3, .6) : 1;
  const bombeia = i < 12 ? 0 : i === 12 ? seg(t, 12, .6, .75) : i === 13 ? (loc(t, 13) < .45 || loc(t, 13) > .82 ? 1 : 0) : 1;
  const enche = i < 12 ? 0 : i === 12 ? seg(t, 12, .65, 1) : 1;
  const baixa = i === 13 ? seg(t, 13, .15, .45) * (1 - seg(t, 13, .78, .95)) : 0;
  const boia = i < 13 ? 0 : i === 13 ? seg(t, 13, 0, .12) : 1;
  const sol = i === 14 ? seg(t, 14, 0, .3) : i === 15 ? 1 : 0;
  return { i, cava, aguaVem, lencol, desaba, anel, furos, turva, pedras, areia, chove, sujaChuva, mureta, piso, tampa, fossa, pluma, longe, regua, balde, bomba, cano, bombeia, enche, baixa, boia, sol };
}
const AZUL = new THREE.Color(0x3a9be0), MARROM = new THREE.Color(0x7a5a34), VERDE_SUJO = new THREE.Color(0x6b7a3a);
function aplica(t) {
  const E = estado(t), i = E.i;
  // buraco sendo cavado
  const fundoCavado = -E.cava * DW, hF = Math.max(.001, fundoCavado + DW);
  TERRA_FILL.visible = E.cava < 1; TERRA_FILL.scale.y = hF; TERRA_FILL.position.set(0, -DW + hF / 2, -RP / 2);
  const tf = TERRA_FILL.material[4].map; tf.repeat.set(RP * 2 / 6, hF / PROF); tf.offset.set(0, (-DW + PROF) / PROF);
  MONTE.visible = i <= 2 || i === 0; MONTE.scale.set(.3 + E.cava * .9, .1 + E.cava * 1.1, .3 + E.cava * .9); MONTE.position.y = MONTE.scale.y / 2;
  if (i > 2) MONTE.visible = false;
  // filtro e areia: o fundo útil sobe
  const fundoUtil = -DW + E.pedras * .32 + E.areia * .22;
  PEDRAS.forEach((m, k) => { const f = cl(E.pedras * 1.4 - hs(k) * .4); m.visible = f > 0; if (!m.visible) return; m.position.set(m.alvo.x, lerp(2.5, m.alvo.y, eo(f)), m.alvo.z); m.rotation.set(f * 4 + k, f * 3, 0); });
  AREIA.visible = E.areia > .01; AREIA.scale.y = Math.max(.01, E.areia); AREIA.position.y = -DW + .32 + .11 * E.areia;
  // nível da água
  let nivel = E.aguaVem > 0 ? lerp(-DW, NA_AGUA, E.aguaVem) : -DW - 1;
  nivel -= E.baixa * .9; if (i === 11) nivel += Math.sin(t * 3) * .02;
  const fundoAgua = Math.max(-DW, fundoUtil - .05), hA = Math.max(.001, nivel - fundoAgua), rA = E.anel(0) > .99 ? RI - .02 : RP - .02;
  [AGUA, AGUA_F, AGUA_TOPO].forEach(m => m.visible = nivel > -DW + .02);
  AGUA.scale.set(rA, hA, rA); AGUA.position.y = fundoAgua + hA / 2; AGUA_F.scale.set(rA, hA, 1); AGUA_F.position.set(0, fundoAgua + hA / 2, .005);
  AGUA_TOPO.scale.setScalar(rA); AGUA_TOPO.position.y = nivel + .002;
  const suja = Math.max(E.desaba, E.turva, E.sujaChuva, E.pluma * .8);
  MAT_AGUA.color.copy(AZUL).lerp(E.pluma > E.turva && E.pluma > E.desaba ? VERDE_SUJO : MARROM, suja); MAT_AGUA.opacity = .72 + suja * .22;
  // lençol freático (fala 1): chuva atravessa a terra e a faixa azul acende
  BRILHO_LENCOL.material.opacity = E.lencol * (.22 + Math.sin(t * 4) * .08);
  INFILTRA.forEach((m, k) => { m.visible = E.lencol > .05; if (!m.visible) return; const q = (t * .35 + hs(k)) % 1, x = (hs(k + 3) - .5) * 9; m.position.set(x + Math.sin(q * 9 + k) * .1, -.2 - q * 4.3, .03); m.material.opacity = 1; });
  SETAS_AGUA.forEach((g, k) => { const on = i === 1 && loc(t, 1) > .45 || i === 4 && E.furos > .3; g.visible = on; if (!on) return; const lado = k % 2 ? 1 : -1, q = (t * .6 + k * .25) % 1;
    g.rotation.set(0, 0, lado * Math.PI / 2); g.position.set(lado * (3.6 - q * 2.1), -4.5 - (k > 1 ? .6 : 0), .25); });
  // desabamento (fala 2)
  TORROES.forEach((m, k) => { const f = cl(E.desaba * 1.6 - hs(k + 1) * .6); m.visible = f > 0 && i <= 3; if (!m.visible) return; const r = RP - .1;
    m.position.set(Math.sin(m.a) * r * (1 - f * .5), lerp(m.y0, -DW + .15 + hs(k) * .3, eio(f)), Math.cos(m.a) * r * (1 - f * .5)); m.rotation.set(f * 6 + k, f * 4, 0); });
  MONTE_FUNDO.visible = E.desaba > .3; MONTE_FUNDO.scale.y = Math.max(.01, E.desaba * .6); MONTE_FUNDO.position.y = -DW + MONTE_FUNDO.scale.y / 2;
  PAREDE.position.x = i === 2 ? Math.sin(t * 30) * .01 * E.desaba : 0;
  // anéis descendo e assentando
  ANEIS.forEach((g, k) => { const f = E.anel(k); g.visible = f > .001; g.position.y = lerp(g.y0 + 7.5, g.y0, ebk(f)); g.rotation.y = 0; });
  FUROS.forEach(({ f }) => { f.material.color.setHex(E.furos > .1 ? 0x0e2a44 : 0x1b1d20); f.scale.setScalar(1 + E.furos * Math.max(0, Math.sin(t * 6)) * .5); });
  // sujeira girando na água (falas 2, 5 e 7)
  SUJEIRA.forEach((m, k) => { m.visible = suja > .15 && nivel > -DW + .1; if (!m.visible) return; const a = Math.PI / 2 + hs(k) * Math.PI + t * (.4 + hs(k + 2) * .4), r = .15 + hs(k + 4) * (rA - .25);
    const desce = i === 6 ? seg(t, 6, .55, .9) : 0; m.position.set(Math.sin(a) * r, lerp(fundoAgua + .1 + hs(k + 6) * (hA - .2), fundoUtil + .02, desce) + Math.sin(t * 2 + k) * .05, Math.cos(a) * r - .02); });
  // chuva escorrendo para a boca do poço (7) e sendo desviada pelo piso (8)
  ENXURRADA.forEach((m, k) => { m.visible = E.chove > .3 && (i === 7 || i === 8); if (!m.visible) return; const q = (t * .4 + hs(k)) % 1, a = Math.PI / 2 + hs(k + 3) * Math.PI;
    if (i === 7) { const r = lerp(3.4, RP * .9, q); m.position.set(Math.sin(a) * r, q > .92 ? -(q - .92) * 30 : .04, Math.cos(a) * r); }
    else { const r = E.piso > .9 ? lerp(RP + .3, 3.4, q) : lerp(3.4, RP * .9, q); m.position.set(Math.sin(a) * r, .2 - (r - RP) * .06, Math.cos(a) * r); } });
  // proteção sanitária
  MURETA.visible = E.mureta > .01; MURETA.scale.y = Math.max(.01, eo(E.mureta)); MURETA.position.y = 0;
  PISO.visible = E.piso > .01; PISO.scale.set(.4 + .6 * eo(E.piso), 1, .4 + .6 * eo(E.piso)); PISO.position.y = .08;
  TAMPA.visible = E.tampa > .01; TAMPA.position.set(0, .7 + .05 + (1 - eo(E.tampa)) * 2.2, i === 11 ? (1 - E.tampa) * -1.6 : 0);
  // fossa e esgoto atravessando a terra
  FOSSA.visible = E.fossa > .01; FOSSA.position.set(lerp(-3.1, -5.6, eio(E.longe)), (1 - eo(E.fossa)) * 3, 0);
  PLUMA.forEach((m, k) => { const f = cl(E.pluma * 1.5 - hs(k) * .5); m.visible = f > .01; if (!m.visible) return; const ini = V(FOSSA.position.x + (hs(k + 2) - .5) * 1.2, -2.3, 0), fim = V(-RP + .25 + (hs(k + 4) - .5) * .6, -4.4 + (hs(k + 6) - .5) * .8, 0);
    m.position.set(lerp(ini.x, fim.x, f) + Math.sin(t * 2 + k) * .12, lerp(ini.y, fim.y, f) + Math.sin(f * 5 + k) * .3, .035); m.scale.setScalar(.6 + f * .9); m.material.opacity = .85 * (i === 10 ? 1 - seg(t, 10, .25, .55) : 1); });
  REGUA.visible = E.regua > .01; if (REGUA.visible) { const xa = FOSSA.position.x + .8, xb = -RP - .1, L = (xb - xa) * eo(E.regua); REGUA.position.set(xa, .9, .05); REGUA.l.scale.x = Math.max(.01, L); REGUA.l.position.x = L / 2; REGUA.pe.position.x = .1; REGUA.pd.position.x = L - .1; }
  // balde puxado na corda (fala 11)
  const xb0 = 1.55; BONECO.visible = i === 0 || i === 11; PA.visible = i === 0; BALDE.visible = i === 11; CORDA.visible = i === 11; SUOR.forEach(m => m.visible = false);
  if (i === 0) { const cav = Math.sin(t * 7); BONECO.position.set(-1.35, 0, -.9); BONECO.rotation.set(0, .9, .08 * cav); PA.position.set(-.55, .2 + Math.max(0, cav) * .25, -.6); PA.rotation.set(0, 0, .5 + cav * .35); }
  if (i === 11) { const ciclo = (t * .45) % 1, sobe = ciclo < .8 ? eio(ciclo / .8) : 1 - (ciclo - .8) / .2, yb = lerp(nivel + .05, .95, sobe);
    BONECO.position.set(xb0, .1, -1.15); BONECO.rotation.set(0, -1.3, Math.sin(t * 9) * .1); BALDE.position.set(.15, yb, -.35);
    const cp = CORDA.geometry.attributes.position; cp.setXYZ(0, .15, yb + .15, -.35); cp.setXYZ(1, xb0 - .2, 1.2, -1.0); cp.needsUpdate = true;
    if (loc(t, 11) > .55) SUOR.forEach((m, k) => { m.visible = true; const q = (t * 1.4 + k / 5) % 1; m.position.set(xb0 + (k - 2) * .07, 1.5 - q * .45, -.9); }); }
  // bomba submersa + cano até a caixa d'água
  const yBomba = fundoUtil + .45; BOMBA.visible = E.bomba > .01; BOMBA.position.set(.12, lerp(3.5, yBomba, eo(E.bomba)), -.38); BOMBA.luz.material.color.setHex(E.bombeia > .5 ? 0x39ff6a : 0xff3030);
  const casaCx = CASA.position.x + Math.cos(CASA.rotation.y) * .5, casaCz = CASA.position.z - Math.sin(CASA.rotation.y) * .5, topoCano = 1.25;
  const hV = (topoCano - (yBomba + .4)) * E.cano; CANO_V.visible = E.cano > .01; CANO_V.scale.y = Math.max(.01, hV); CANO_V.position.set(.12, topoCano - hV / 2, -.38);
  const dx = casaCx - .12, lenH = Math.hypot(dx, casaCz + .38), fH = cl(E.cano * 2 - 1);
  CANO_H.visible = fH > .01; CANO_H.scale.y = Math.max(.01, lenH * fH); CANO_H.position.set(.12 + dx * fH / 2, topoCano, -.38 + (casaCz + .38) * fH / 2); CANO_H.rotation.set(0, Math.atan2(-(casaCz + .38), dx), Math.PI / 2);
  CANO_C.visible = fH > .99; CANO_C.scale.y = 3.2 - topoCano; CANO_C.position.set(casaCx, (3.2 + topoCano) / 2, casaCz);
  GOTAS_CANO.forEach((m, k) => { m.visible = E.bombeia > .5 && E.cano > .99 && i >= 12; if (!m.visible) return; const q = (t * .45 + k / GOTAS_CANO.length) % 1, L1 = topoCano - yBomba, L2 = lenH, L3 = 3.2 - topoCano, d = q * (L1 + L2 + L3);
    if (d < L1) m.position.set(.12, yBomba + .4 + d, -.38); else if (d < L1 + L2) { const f = (d - L1) / L2; m.position.set(.12 + dx * f, topoCano, -.38 + (casaCz + .38) * f); } else m.position.set(casaCx, topoCano + d - L1 - L2, casaCz); });
  CAIXA.scale.setScalar(1 + (E.bombeia > .5 && i >= 12 ? Math.sin(t * 6) * .01 : 0));
  // boia: flutua no nível da água, presa por um fio acima da bomba
  BOIA.visible = E.boia > .01; const yBoia = Math.max(nivel, yBomba + .55); BOIA.position.set(-.3, yBoia, -.45); BOIA.scale.setScalar(ebk(E.boia));
  FIO_BOIA.visible = BOIA.visible; { const fp = FIO_BOIA.geometry.attributes.position; fp.setXYZ(0, .12, yBomba + .38, -.38); fp.setXYZ(1, -.3, yBoia, -.45); fp.needsUpdate = true; }
  // seta que aponta a peça apresentada ("esse é o ...")
  const alvo = i === 1 && loc(t, 1) > .55 ? V(-2.6, -4.1, .3) : i === 3 && loc(t, 3) > .75 ? V(-RP - .1, -1.6, .3) : i === 6 && loc(t, 6) > .5 ? V(-.4, -DW + .9, .3) : i === 8 && loc(t, 8) > .72 ? V(-1.6, 1.4, .2)
    : i === 12 && loc(t, 12) > .7 ? V(.12, yBomba + 1.05, -.2) : i === 13 && loc(t, 13) < .5 ? V(-.3, yBoia + .55, -.3) : null;
  SETA_PECA.visible = !!alvo; if (alvo) { SETA_PECA.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .15, 0)); SETA_PECA.scale.setScalar(i === 8 || i === 3 ? .9 : .6); SETA_PECA.rotation.set(0, 0, 0); }
  SOL.visible = E.sol > .01; SOL.material.opacity = E.sol; SOL.scale.setScalar(.3 + .7 * ebk(E.sol));
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[13, 1.4, -1.6, .3], [11, -2.6, -4.2, .12], [10, .2, -2.2, .2], [14, 2.4, -1.8, .25], [7.5, -3.6, -4.4, .06], [7.5, -3.2, -4.2, -.12], [8, -3, -4.4, -.18],
  [10, 4.4, -.2, .45], [9, 3.4, .2, .5], [22, 2.5, -1.2, -.05], [31, 7, 2, -.05], [8, 1.8, 0, -.3], [17, 3.4, -.2, -.55], [7, -3.3, -4, .08], [20, 5.5, .8, -.6], [22, 6.5, .8, -.75]];
function fx(t, A) {
  const { E } = A, forca = E.chove; chuva(t, forca * .8);
  S.background.copy(CEU).lerp(CEU_CHUVA, forca * .85); S.fog.color.copy(S.background); sol.intensity = 2.6 - forca * 1.6; hemi.intensity = 1.1 - forca * .4;
}
