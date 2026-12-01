// ---------- RUA · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS_F = [...Array(5)].map(() => { const g = seta(); MUNDO.add(g); return g; });   // força / peso
const caminho = pts => { const L = [0]; for (let k = 1; k < pts.length; k++) L.push(L[k - 1] + pts[k].distanceTo(pts[k - 1])); return { pts, L, tot: L[L.length - 1] }; };
const no = (c, q) => { const d = cl(q) * c.tot; let k = 1; while (k < c.L.length - 1 && c.L[k] < d) k++; const f = (d - c.L[k - 1]) / ((c.L[k] - c.L[k - 1]) || 1); return new THREE.Vector3().lerpVectors(c.pts[k - 1], c.pts[k], cl(f)); };
const YS = Y_ASF + .17, XS = RW - .3;
const C_SARJ = caminho([V(XS, YS, -16), V(XS, YS, -1.2), V(MF0 + .15, YS - .05, ZBL / 2 - .2)]);
const C_BOCA = caminho([V(XS, YS, -9), V(XS, YS, -1.1), V(MF0 + .2, YS - .05, -.5), V(4.4, .3, -.25), V(4.4, YBL + .3, -.25), V(XBL1 + .2, YBL + RC, -.12), V(RIO0 + .25, YBL + RC, -.12), V(RIO0 + .7, Y_AGUA_RIO - .1, -.2), V(RIO0 + 1.6, Y_AGUA_RIO - .05, -.4)]);
const zMaq = p => -.5 - (LEN + 3) * Math.pow(cl(p), 1.35);          // máquina andando para longe da câmera
const feito = (zm, k) => cl((-zm - 1.2 - SL * k) / SL);               // quanto do segmento k já ficou para trás da máquina
const yCoroa = x => CROWN * cl(1 - Math.abs(x) / RW);
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const mato = i === 0 ? 1 - seg(t, 0, .18, .5) : 0;
  const molhado = i === 1 ? seg(t, 1, .05, .3) : 0;
  const chuva = i === 1 ? 1 - seg(t, 1, .9, 1) : i === 9 ? seg(t, 9, 0, .15) : i === 10 ? .75 : i === 11 ? .8 : i === 12 ? .5 * (1 - seg(t, 12, .3, .7)) : 0;
  const zRolo2 = i === 2 ? zMaq(seg(t, 2, .04, .78)) : 99;
  const zEsp = i === 6 ? zMaq(seg(t, 6, .04, .62)) : 99, zVib = i === 7 ? zMaq(seg(t, 7, .04, .62)) : 99, zRolo8 = i === 8 ? zMaq(seg(t, 8, .04, .82)) : 99;
  const zRolo4 = i === 4 ? zMaq(seg(t, 4, .3, .56)) : 99;
  const base = i < 4 ? 0 : i === 4 ? seg(t, 4, .02, .3) : 1;
  const coroa = i < 10 ? 0 : i === 10 ? seg(t, 10, .12, .45) : 1;
  const pocas = i === 9 ? seg(t, 9, .15, .7) : i === 10 ? 1 - seg(t, 10, .2, .5) : 0;
  const beira = i === 11 ? seg(t, 11, .05, .5) : i === 12 ? 1 - seg(t, 12, .4, .9) : 0;
  const calcada = i === 11 ? seg(t, 11, .45, .95) : i === 12 ? 1 - seg(t, 12, .35, .75) : 0;
  const sarj = i < 12 ? 0 : i === 12 ? seg(t, 12, .05, .32) : 1;
  const grade = i < 12 ? 0 : i === 12 ? seg(t, 12, .55, .75) : 1;
  const boca = i < 13 ? 0 : i === 13 ? seg(t, 13, 0, .2) : 1;
  const fim = i >= 14 ? seg(t, 14, 0, .3) : 0;
  return { i, L, mato, molhado, chuva, zRolo2, zRolo4, zEsp, zVib, zRolo8, base, coroa, pocas, beira, calcada, sarj, grade, boca, fim };
}
const brilha = (mat, f, t, cor = 0xff7a1a) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const anda = (g, x, y, z, ry, giro) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, ry, 0); g.rodas.forEach(r => { if (r.isGroup) r.rotation.x = giro; }); };
// foco [x, z] de cada fala: o MUNDO desliza para pôr a ação no centro da câmera
const FOCO = [[0, -12], [-1.2, -7], [.8, -4], [-1.2, -9], [1.4, -2], [-1.4, -7], [.9, -4], [1, -3.5], [0, -7], [0, -7], [0, -.5], [3.6, -3], [3.2, -3], [6, -1], [0, -11], [0, -11]];
const nome = (i, p) => tAbs(i, p) - .15;
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.set(-lerp(k0[0], k1[0], f), 0, -lerp(k0[1], k1[1], f)); }
  // mato e terra
  MATO.forEach((m, k) => { const s = cl(E.mato * 1.6 - hs(k + 4) * .6); m.visible = s > .01; m.scale.set(s, s * .7, s); });
  GRAMA_PISTA.visible = E.mato > .01; GRAMA_PISTA.scale.x = Math.max(.01, E.mato);
  const comp = k => i < 2 ? 0 : i === 2 ? feito(E.zRolo2, k) : 1;
  SUB.forEach((m, k) => { const c = comp(k) > .5; m.material[2] = c ? MAT_COMP : i === 1 ? (E.molhado > .5 ? MAT_MOLHADA : MAT_SOLTA) : MAT_SOLTA; if (k === 0) m.material[4] = c ? MAT_COMP_F : MAT_SOLTA_F; m.scale.y = c ? .93 : 1; });
  brilha(MAT_COMP_F, i === 2 && t > nome(2, 'subleito') ? 1 : 0, t);
  // base de brita: cai do alto e assenta, perto da câmera primeiro
  BASE.forEach((m, k) => { const f = i < 4 ? 0 : i === 4 ? cl(E.base * (NS + 3) - k) : 1; m.visible = f > .01; m.position.y = (1 - ebk(f)) * 2.2; m.scale.y = Math.max(.01, f) * (i === 4 && feito(E.zRolo4, k) < .5 ? 1.12 : 1); });
  brilha(MAT_BRITA_F, i === 4 && t > nome(4, 'base') && L < .82 ? 1 : 0, t);
  // imprimação: o caminhão espalha o líquido preto
  IMP.forEach((m, k) => { const f = i < 6 ? 0 : i === 6 ? feito(E.zEsp, k) : 1; m.visible = f > .01; m.scale.y = Math.max(.01, f); });
  brilha(MAT_IMP, i === 6 && t > nome(6, 'imprima') ? 1 : 0, t, 0xffa21f);
  // asfalto: a vibroacabadora deixa a massa quente; o rolo aperta (8)
  ASF.forEach((m, k) => { const f = i < 7 ? 0 : i === 7 ? feito(E.zVib, k) : 1; m.visible = f > .01; const solto = i === 7 || (i === 8 && feito(E.zRolo8, k) < .5); m.scale.y = Math.max(.01, f) * (solto ? 1.25 : 1); });
  const quente = i === 7 ? 1 : i === 8 ? 1 - seg(t, 8, .5, 1) : 0; MAT_ASF.emissive.setHex(0xff5a10); MAT_ASF.emissiveIntensity = quente * (.04 + .02 * Math.sin(t * 5));
  brilha(MAT_ASF_F, i === 7 && t > nome(7, 'asfalto') ? 1 : 0, t);
  FUROS.forEach(m => { const k = Math.floor(-m.position.z / SL); m.visible = (i === 7 && feito(E.zVib, k) > .9) || (i === 8 && feito(E.zRolo8, k) < .5); m.position.y = Y_IMP + (Y_ASF - Y_IMP) * 1.25 + .012; });
  // abaulamento
  COROA.visible = E.coroa > .01; COROA.scale.y = Math.max(.01, ebk(E.coroa)); MAT_COROA_LUZ.opacity = i === 10 && L > .45 ? .45 + .3 * Math.sin(t * 7) : 0; COROA_LUZ.scale.y = COROA.scale.y;
  FAIXAS.forEach(m => m.visible = E.fim > .2);
  // poças no meio da pista (9) e água na beira / calçada (11)
  POCAS.forEach((m, k) => { const s = cl(E.pocas * 1.4 - hs(k) * .4); m.visible = s > .01; m.position.y = Y_ASF + .012; m.scale.set((1.1 + hs(k) * .8) * s, (.6 + hs(k + 3) * .5) * s, 1); });
  const yTopo = Y_ASF + yCoroa(RW - .35) * E.coroa;
  AGUA_BEIRA.forEach(m => { m.visible = E.beira > .01; const h = (MF_TOPO + .03 - yTopo) * E.beira; m.scale.y = Math.max(.01, h); m.position.y = yTopo + h / 2; });
  POCA_CAL.forEach(m => { m.visible = E.calcada > .01; m.scale.x = Math.max(.01, E.calcada); });
  // sarjeta, grade, boca de lobo
  SARJ.forEach(m => { m.visible = E.sarj > .01; m.position.y = Y_ASF - .14 - (1 - ebk(E.sarj)) * .8; });
  brilha(SARJ[1].material[4], i === 12 && t > nome(12, 'sarjeta') ? 1 : 0, t);
  GRADE.visible = E.grade > .01; GRADE.scale.setScalar(Math.max(.01, ebk(E.grade)));
  BOCA.visible = E.boca > .01; BOCA.position.y = -(1 - eo(E.boca)) * 4;
  brilha(MAT_GRADE, i === 13 && t > nome(13, 'boca') ? 1 : 0, t, 0xffa21f);
  // máquinas e carros
  [CARRO, CARRO2, CARRO3, CAMINHAO, ROLO, ESPARG, VIBRO].forEach(g => g.visible = false);
  if (i === 0 && L > .5) { const z = lerp(-36, -7, eo(seg(t, 0, .5, 1))); anda(CARRO, -1.6, 0, z, Math.PI, z / .34); CARRO.rotation.z = Math.sin(t * 9) * .02; }
  if (i === 1) { const afunda = seg(t, 1, .3, .62) * .3; anda(CARRO, -1.6, -afunda, -7, Math.PI, t * 14); CARRO.rotation.z = Math.sin(t * 13) * .03 * seg(t, 1, .3, .5); }
  if (i === 2) anda(ROLO, 0, 0, E.zRolo2, 0, 0);
  if (i === 3) { const z = lerp(-36, -8.5, eo(seg(t, 3, .03, .55))), afunda = seg(t, 3, .45, .75) * .38; anda(CAMINHAO, -1.6, -afunda, z, Math.PI, z / .52); CAMINHAO.rotation.x = -afunda * .2;
    SULCO.forEach(m => { m.visible = true; m.position.z = z - 2.6; m.scale.y = Math.max(.01, (z - 2.6 + 36) * seg(t, 3, .3, .5)); m.position.y = .01; }); } else SULCO.forEach(m => m.visible = false);
  if (i === 4 && L > .28 && L < .6) anda(ROLO, 0, Y_BASE, E.zRolo4, 0, 0);
  if (i === 5) { const z = lerp(-34, -6.5, eo(seg(t, 5, .03, .7))); anda(CARRO2, -1.6, Y_BASE, z, Math.PI, z / .34); }
  if (i === 6) anda(ESPARG, 0, Y_BASE, E.zEsp, 0, 0);
  if (i === 7) anda(VIBRO, 0, Y_IMP, E.zVib, 0, 0);
  if (i === 8) anda(ROLO, 0, Y_IMP + (Y_ASF - Y_IMP) * 1.0, E.zRolo8, 0, 0);
  if (i >= 14) { const y = Y_ASF + yCoroa(1.6) - .02; const z1 = -((t * 5) % 44) + 2, z2 = -40 + ((t * 4.2 + 17) % 44), z3 = -((t * 5 + 22) % 44) + 2;
    anda(CARRO, 1.6, y, z1, 0, -z1 / .34); anda(CARRO2, -1.6, y, z2, Math.PI, z2 / .34); anda(CARRO3, 1.6, y, z3, 0, -z3 / .34); }
  // partículas
  const zc = CARRO.position.z, z5 = CARRO2.position.z;
  LAMA.forEach((m, k) => { m.visible = i === 1 && L > .32; if (!m.visible) return; const q = (t * 1.4 + k / LAMA.length) % 1, s = k % 2 ? 1 : -1; m.position.set(-1.6 + s * .9 + (hs(k) - .5) * .3, .2 + Math.sin(q * Math.PI) * 1.1 - .3 * seg(t, 1, .3, .62), zc - 1.3 - q * 1.8); });
  PEDRAS.forEach((m, k) => { m.visible = i === 5 && L > .1 && L < .75; if (!m.visible) return; const q = (t * 1.6 + k / PEDRAS.length) % 1, s = k % 2 ? 1 : -1; m.position.set(-1.6 + s * .85 + (hs(k) - .5) * .5, Y_BASE + .1 + Math.sin(q * Math.PI) * (.6 + hs(k + 2) * .6), z5 - 1.3 - q * 2.4); m.rotation.set(t * 3 + k, t * 2, 0); });
  PRETO.forEach((m, k) => { m.visible = i === 6 && E.zEsp > -LEN; if (!m.visible) return; const q = (t * 2.2 + k / PRETO.length) % 1; m.position.set((hs(k) - .5) * 3.4, .45 - q * (.45 - .02) + Y_BASE, E.zEsp + 2.75 + (hs(k + 5) - .5) * .2); });
  VAPOR.forEach((m, k) => { const zz = -1 - hs(k + 2) * 14, kk = Math.floor(-zz / SL); const ok = (i === 7 && feito(E.zVib, kk) > .9) || (i === 8 && L < .9); m.visible = ok; if (!ok) return;
    const q = (t * .35 + hs(k)) % 1; m.position.set((hs(k + 7) - .5) * 6.4, Y_ASF + .1 + q * 1.6, zz); m.scale.setScalar(.5 + q * 1.3); m.material.opacity = .45 * Math.sin(q * Math.PI) * (i === 8 ? 1 - L : 1); });
  GOTAS.forEach((m, k) => { m.visible = false;
    if (i === 10 && L > .42 && k < 40) { m.visible = true; const q = (t * .55 + k / 40) % 1, s = k % 2 ? 1 : -1, x = s * (.3 + q * (RW - .7)); m.position.set(x, Y_ASF + yCoroa(x) * E.coroa + .06, -.6 - hs(k) * 10); return; }
    if ((i === 12 && L > .32 && L < .78) && k < 50) { m.visible = true; m.position.copy(no(C_SARJ, (t * .3 + k / 50) % 1)).add(V(0, 0, 0)); m.position.x += (hs(k) - .5) * .25; return; }
    if (i >= 13 && k < 60) { m.visible = i === 13 ? L > .15 : true; m.position.copy(no(C_BOCA, (t * .16 + k / 60) % 1)); m.position.x += (hs(k) - .5) * .15; } });
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set((hs(k + 2) - .5) * 8, 1 + hs(k + 5) * 3, -2 - hs(k + 9) * 12); m.scale.setScalar(Math.sin(f * Math.PI) * 1.6 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // setas de força
  SETAS_F.forEach(g => g.visible = false);
  if (i === 1 && L > .35) [0, 1].forEach(k => { const g = SETAS_F[k]; g.visible = true; g.scale.setScalar(.8); g.position.set(-1.6 + (k ? .95 : -.95), 2.1 + Math.abs(Math.sin(t * 5)) * .15, -7 + 1.3); g.rotation.set(0, 0, 0); });
  if (i === 3 && L > .5) [0, 1, 2].forEach(k => { const g = SETAS_F[k]; g.visible = true; g.scale.setScalar(1); g.position.set(-1.6 + (k - 1) * .95, 3.6 + Math.abs(Math.sin(t * 5 + k)) * .15, CAMINHAO.position.z - .5); g.rotation.set(0, 0, 0); });
  if (i === 4 && L > .82) { const a = SETAS_F[0]; a.visible = true; a.scale.setScalar(1.1); a.position.set(1.5, Y_BASE + .15 + Math.abs(Math.sin(t * 5)) * .1, .15); a.rotation.set(0, 0, 0);
    [-1, 0, 1].forEach((s, k) => { const g = SETAS_F[k + 1]; const f = seg(t, 4, .84 + k * .03, .95); g.visible = f > .01; g.scale.setScalar(.55 * f); g.position.set(1.5 + s * .25, -.02, .12); g.rotation.set(0, 0, s * .75); }); }
  if (i === 9 && L > .35) [0, 1].forEach(k => { const g = SETAS_F[k]; g.visible = true; g.scale.setScalar(.8); g.position.set((k ? .8 : -.8), Y_ASF + 1 + Math.abs(Math.sin(t * 5 + k)) * .15, -4 - k * 3.6); g.rotation.set(0, 0, 0); });
  if (i === 10 && L > .5) [-1, 1].forEach((s, k) => { const g = SETAS_F[k]; g.visible = true; g.scale.setScalar(.7); g.position.set(s * 1.2, Y_ASF + CROWN + .45, .3); g.rotation.set(0, 0, s * 1.3); });
  // seta da peça apresentada
  const alvo = i === 2 && t > nome(2, 'subleito') ? V(2.1, .05, .35) : i === 4 && t > nome(4, 'base') && L < .82 ? V(2.1, Y_BASE + .05, .35) : i === 6 && t > nome(6, 'imprima') ? V(2.1, Y_IMP + .05, .35)
    : i === 7 && t > nome(7, 'asfalto') ? V(2.1, Y_IMP + (Y_ASF - Y_IMP) * 1.25 + .05, .35) : i === 12 && t > nome(12, 'sarjeta') ? V(XS, Y_ASF + .17, .35) : i === 13 && t > nome(13, 'boca') ? V(MF0 + .1, MF_TOPO + .15, ZBL / 2 - .2) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .1, 0)); SETA_P.scale.setScalar(.75); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[22, 7, 0, .12], [8, 3, .4, -.25], [9, 3, -.15, .14], [13, 4.5, .8, -.2], [8.5, 2.6, .1, .15], [8, 2.4, .6, -.3], [11, 4.2, .2, .15], [10, 3.8, .3, .12],
  [12, 4.5, .4, -.12], [12, 6.5, 0, .05], [9, 1.05, .6, 0], [9, 3.6, .5, .15], [8.5, 3.4, .4, .1], [15.5, 1.6, -.6, .3], [22, 7, .6, .22], [24, 8, .6, -.25]];
const CINZA_CHUVA = new THREE.Color(0x6f7890), BRANCO_C = new THREE.Color(0xffffff), NEVOA = new THREE.Color(0xf2a070);
function fx(t, A) { const E = A.E; chuva(t, E.chuva); const c = cl(E.chuva * 1.2); CEU_ESFERA.material.color.copy(BRANCO_C).lerp(CINZA_CHUVA, c); S.fog.color.copy(NEVOA).lerp(CINZA_CHUVA, c); sol.intensity = 2.3 - 1.3 * E.chuva; }
