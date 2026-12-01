// ---------- CHUVEIRO ELÉTRICO · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const MOLA_C = new Mola(A0, AM), MOLA_L = new Mola(AM, A1);
function estado(t) {
  const i = fala(t), L = loc(t, i);
  // água entrando (enche) e saindo pelo crivo
  let enche = 1, jorro = 1;
  if (i === 4) { enche = 1 - seg(t, 4, 0, .22); jorro = 1 - seg(t, 4, 0, .15); }
  if (i === 5) { enche = seg(t, 5, .42, .62); jorro = seg(t, 5, .5, .65); }
  if (i === 6) { const sem = seg(t, 6, .34, .44) * (1 - seg(t, 6, .6, .66)); enche = 1 - .9 * sem; jorro = L > .62 ? .22 : 1 - sem; }
  // resistência ligada (calor) e cor da água que sai
  const res = i < 2 ? 0 : i === 2 ? seg(t, 2, .12, .5) : 1;
  let liga = i < 2 ? 0 : i === 2 ? seg(t, 2, .55, .65) : 1;
  if (i === 4) liga = 1 - seg(t, 4, .74, .78);
  if (i === 5) liga = seg(t, 5, .62, .7);
  if (i === 6) liga = 1 - seg(t, 6, .36, .42) + (L > .62 ? 0 : 0);
  if (i === 6 && L > .62) liga = 0;
  let quente = i < 3 ? 0 : i === 3 ? seg(t, 3, .25, .6) : 1;
  if (i === 4) quente = 1 - seg(t, 4, 0, .2); if (i === 5) quente = seg(t, 5, .65, .9); if (i === 6) quente = L < .36 ? 1 : 1 - seg(t, 6, .36, .5);
  if (i === 7) quente = 1.4; if (i === 10 || i === 11) quente = .9;
  const seco = i === 4 ? seg(t, 4, .25, .72) : 0;                              // resistência sem água: vermelha, branca
  const queimou = i === 4 && L > .76 ? 1 : 0;
  const diaf = i < 5 ? 0 : i === 5 ? seg(t, 5, .05, .3) : 1;
  let estufa = i < 5 ? 0 : i === 5 ? seg(t, 5, .42, .6) : i === 6 ? (L < .34 ? 1 : L < .62 ? 1 - seg(t, 6, .34, .42) : .25) : 1;
  if (i === 4) estufa = 0;
  const chave = i < 8 ? 0 : i === 8 ? seg(t, 8, .08, .35) : 1;
  const deriv = i < 8 ? 0 : i === 8 ? seg(t, 8, .3, .5) : 1;
  const modo = i === 9 ? (L < .5 ? 1 : -1) : 0;                               // 1 = inverno (pedaço curto), -1 = verão
  const choque = i === 10 ? seg(t, 10, .3, .4) * (1 - seg(t, 10, .9, 1)) : 0;
  const terra = i < 11 ? 0 : i === 11 ? seg(t, 11, .05, .42) : 1;
  const haste = i < 11 ? 0 : i === 11 ? seg(t, 11, .3, .55) : 1;
  const vaza = i === 11 ? seg(t, 11, .55, .62) * (1 - seg(t, 11, .95, 1)) : 0;
  const fino = i < 2 ? 0 : i === 2 ? seg(t, 2, 0, .12) : i <= 12 ? 1 : i === 13 ? 1 - seg(t, 13, .05, .2) : 0;
  const esquenta = i === 12 ? seg(t, 12, .15, .55) : 0, fogo = i === 12 ? seg(t, 12, .5, .65) : i === 13 ? 1 - seg(t, 13, 0, .15) : 0;
  const grosso = i < 13 ? 0 : i === 13 ? seg(t, 13, .15, .5) : 1;
  const disj = i === 13 ? seg(t, 13, .55, .62) : 0;
  const frio = i === 0 ? seg(t, 0, .5, .9) * .3 : i === 1 ? 1 : 0;
  const calor = i === 7 ? seg(t, 7, .1, .4) : 0;
  const fim = i >= 14 ? seg(t, 14, .15, .4) : 0;
  return { i, L, enche, jorro, res, liga, quente, seco, queimou, diaf, estufa, chave, deriv, modo, choque, terra, haste, vaza, fino, esquenta, fogo, grosso, disj, frio, calor, fim };
}
const brilha = (mat, f, t, cor = 0xffa21f) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const FOCO = [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [.3, .55], [-.55, -.1], [-.6, -.1], [0, 0], [0, 0]];
const cGota = new THREE.Color(), CFRIA = new THREE.Color(0x5ab4ff), CQUENTE = new THREE.Color(0xffa070);
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.set(-lerp(k0[0], k1[0], f), 0, -lerp(k0[1], k1[1], f)); }
  // água dentro do chuveiro
  const hA = .19 * E.enche; AGUA_CH.visible = hA > .004; AGUA_CH.scale.y = Math.max(.001, hA); AGUA_CH.position.y = YC - .085 + hA / 2;
  cGota.copy(CFRIA).lerp(CQUENTE, cl(E.quente)); MAT_AGUA.color.copy(cGota); MAT_GOTA.color.copy(cGota); MAT_GOTA.emissive.copy(cGota).multiplyScalar(.5);
  // resistência: cresce, esquenta, fica vermelha sem água, queima
  const faixa = (m, f) => m.geometry.setDrawRange(0, Math.floor(cl(f) * m.geometry.index.count / 3) * 3); faixa(RES_CURTA, E.res * 2.6); faixa(RES_LONGA, E.res * 1.6 - .6);
  RES_CURTA.visible = RES_LONGA.visible = E.res > .01; TERM.forEach((m, k) => m.visible = E.res > .9 && (k !== 1 || E.deriv > .5)); TERM[1].scale.y = Math.max(.01, E.deriv);
  RES_PEDACO.visible = E.queimou > 0;
  let calC = E.liga, calL = E.liga; if (E.modo === 1) { calC = 1.5; calL = 0; } else if (E.modo === -1) { calC = .55; calL = .55; }
  const corC = E.seco > .5 ? 0xfff0c0 : 0xff3a10;
  [[MAT_RES_C, calC], [MAT_RES_L, calL]].forEach(([m, c]) => { m.emissive.setHex(E.seco > .6 ? 0xffe8b0 : 0xff3a10); m.emissiveIntensity = (c * (.55 + .15 * Math.sin(t * 9)) + E.seco * 1.6) * (E.queimou ? 0 : 1); });
  if (i === 2 && L > .62) { MAT_RES_C.emissive.setHex(0xffa21f); MAT_RES_L.emissive.setHex(0xffa21f); MAT_RES_C.emissiveIntensity = MAT_RES_L.emissiveIntensity = .6 + .4 * Math.sin(t * 7); }
  // diafragma e contatos
  DIAF.visible = DIAF_BASE.visible = HASTE_D.visible = PONTE.visible = E.diaf > .01; CONTATOS.forEach(m => m.visible = E.diaf > .01);
  const yD = YC + .075; DIAF.position.y = DIAF_BASE.position.y = yD; const sd = Math.max(.01, ebk(E.diaf)); DIAF_BASE.scale.set(sd, 1, sd); DIAF.scale.set(sd, .08 + .45 * E.estufa, sd);
  const yP = yD + .012 + .028 * E.estufa; HASTE_D.position.set(0, yP - .012, 0); PONTE.position.set(0, yP + .004, 0);
  brilha(MAT_DIAF, i === 5 && L > .62 ? 1 : 0, t, 0xffb21f);
  const fecha = E.diaf > .99 && E.estufa > .9; COBRE.emissive.setHex(0xffd21f); COBRE.emissiveIntensity = fecha && i === 6 && L < .34 ? .6 + .4 * Math.sin(t * 20) : 0;
  // chave verão/inverno
  CHAVE.visible = E.chave > .01; CHAVE.scale.setScalar(Math.max(.01, ebk(E.chave))); CHAVE.rotation.x = E.modo === 1 ? .7 : E.modo === -1 ? -.7 : 0;
  brilha(MAT_CHAVE, i === 8 && L > .6 ? 1 : 0, t, 0xffb21f);
  // fios
  FIO_FINO.forEach(m => { m.visible = E.fino > .01; m.scale.setScalar(1); }); FIO_FINO.forEach(m => m.geometry.setDrawRange(0, Math.floor(cl(E.fino) * m.geometry.index.count / 3) * 3));
  MAT_FINO.emissive.setHex(0xff2a00); MAT_FINO.emissiveIntensity = E.esquenta * (.8 + .3 * Math.sin(t * 11));
  FIO_GROSSO.forEach(m => { m.visible = E.grosso > .01; m.geometry.setDrawRange(0, Math.floor(cl(E.grosso) * m.geometry.index.count / 3) * 3); });
  FIO_TERRA.visible = E.terra > .01; FIO_TERRA.geometry.setDrawRange(0, Math.floor(cl(E.terra) * FIO_TERRA.geometry.index.count / 3) * 3);
  brilha(MAT_TERRA, i === 11 && L > .62 ? 1 : 0, t, 0x7aff5a);
  HASTE.visible = E.haste > .01; HASTE.scale.y = Math.max(.01, E.haste); HASTE.position.y = -.2 - .7 * E.haste;
  DISJ[3].children[0].material.emissive.setHex(0xffb21f); DISJ[3].children[0].material.emissiveIntensity = E.disj * (.5 + .4 * Math.sin(t * 7));
  // pessoa: frio (treme, azul), calor (vermelha), choque (pisca)
  PESSOA.position.x = Math.sin(t * 38) * .012 * E.frio + Math.abs(Math.sin(t * 9)) * 0; PESSOA.position.y = E.calor * Math.abs(Math.sin(t * 8)) * .05;
  PELE.emissive.setHex(E.choque > .1 ? 0xffe14a : E.frio > .1 ? 0x3a7fff : 0xff3a1a); PELE.emissiveIntensity = E.choque > .1 ? E.choque * (.6 + .35 * Math.sin(t * 30)) : E.frio > .1 ? .35 * E.frio : .4 * E.calor;
  // gotas que saem do crivo e caem na pessoa
  GOTAS.forEach((m, k) => { const furo = FUROS_CR[k % FUROS_CR.length]; m.visible = E.jorro > .02 && (k / GOTAS.length) < E.jorro + .05; if (!m.visible) return;
    const q = (t * .9 + hs(k + 3)) % 1, yb = YC - .1;
    if (q < .4) m.position.set(furo.x * (1 + q * 2), lerp(yb, 1.74, (q / .4) ** 1.6), furo.z * (1 + q) + .01);
    else { const f = (q - .4) / .6, s = furo.x >= 0 ? 1 : -1; m.position.set(furo.x * 1.8 + s * (.1 + f * .22), 1.74 - f ** 1.4 * 1.72, .22 + furo.z); } });
  // água correndo por dentro
  GOTAS_IN.forEach((m, k) => { m.visible = E.enche > .2 && E.jorro > .1; if (!m.visible) return; const q = (t * 1.2 + k / GOTAS_IN.length) % 1, a = Math.PI / 2 + hs(k) * Math.PI, r = .015 + hs(k + 1) * .06;
    m.position.set(Math.sin(a) * r * Math.min(1, q * 3), YC + .13 - q * .21, Math.min(-.004, Math.cos(a) * r * Math.min(1, q * 3))); });
  // vapor (água quente) e fumaça (resistência seca, fio pegando fogo)
  VAPOR.forEach((m, k) => { const v = cl(E.quente - .25) * E.jorro + (i >= 14 ? .6 : 0); m.visible = v > .05; if (!m.visible) return; const q = (t * .25 + hs(k)) % 1;
    m.position.set((hs(k + 2) - .5) * .6 + Math.sin(t + k) * .05, .9 + q * 1.4, .1 + hs(k + 5) * .3); m.scale.setScalar(1 + q * 2); m.material.opacity = .45 * (1 - q) * Math.min(1, v); });
  FUMACA.forEach((m, k) => { const fum = E.seco > .5 ? 1 : E.fogo; m.visible = fum > .05; if (!m.visible) return; const q = (t * .4 + k / FUMACA.length) % 1;
    const base = E.seco > .5 ? V(Math.sin(k) * .04, YR + .01, -.02) : V(-.25 - (k % 6) * .12, YC + .36, ZW + .04);
    m.position.copy(base).add(V(Math.sin(t * 2 + k) * .02, q * (E.seco > .5 ? .25 : .5), q * .05)); m.scale.setScalar((1 + q * 3) * (E.seco > .5 ? 1 : 2.5)); m.material.opacity = .6 * (1 - q) * fum; });
  FOGOS.forEach((m, k) => { m.visible = E.fogo > .05; if (!m.visible) return; m.position.set(-.18 - k * .085, YC + .385, ZW + .03); m.scale.set(1, E.fogo * (.7 + .5 * Math.abs(Math.sin(t * 12 + k * 2))), 1); });
  // faíscas: corrente correndo na resistência; vazamento pelo fio terra
  FAISCAS.forEach((m, k) => { m.visible = false; const q = (t * .7 + k / FAISCAS.length) % 1;
    const corre = (i === 2 && L > .55) || (i === 9) || (i === 6 && L < .34 && E.diaf > .99) || i === 3;
    if (!corre || E.res < .99) return; m.visible = true;
    if (E.modo === 1) m.position.copy(MOLA_C.getPoint(q)); else m.position.copy(q < .38 ? MOLA_C.getPoint(q / .38) : MOLA_L.getPoint((q - .38) / .62)); });
  FAISCAS_G.forEach((m, k) => { m.visible = E.vaza > .05 || E.choque > .1; if (!m.visible) return; const q = (t * .35 + k / FAISCAS_G.length) % 1;
    if (E.choque > .1) { const qq = (t * 1.5 + k / FAISCAS_G.length) % 1; m.position.set((hs(k) - .5) * .12, lerp(YC - .1, 1.7, qq), .03 + hs(k + 2) * .05); m.scale.setScalar(.45); return; } m.scale.setScalar(1); m.position.copy(C_TERRA.getPoint(q)); });
  ANEIS.forEach((m, k) => { m.visible = E.vaza > .05; if (!m.visible) return; const q = (t * .7 + k / 4) % 1; m.position.y = -.4 - k * .3; m.scale.setScalar(1 + q * 5); m.material.opacity = .8 * (1 - q) * E.vaza; m.rotation.x = Math.PI / 2; });
  // raios do choque: do chuveiro, pela água, até a cabeça
  RAIOS.forEach((ln, k) => { ln.visible = E.choque > .1 && Math.sin(t * 40 + k * 2) > -.3; if (!ln.visible) return; const p = ln.geometry.attributes.position;
    for (let q = 0; q < 9; q++) { const f = q / 8; p.setXYZ(q, (hs(q + k * 9 + Math.floor(t * 20)) - .5) * .06 * (q % 8 ? 1 : 0) + (k - 1) * .03, lerp(YC - .1, 1.72, f), .02); } p.needsUpdate = true; });
  // neve (frio) e brilhos (fim)
  NEVE.forEach((m, k) => { m.visible = E.frio > .1; if (!m.visible) return; const q = (t * .15 + hs(k)) % 1; m.position.set((hs(k + 3) - .5) * 1.6 + Math.sin(t + k) * .05, 2.6 - q * 2.6, .25 + hs(k + 8) * .5); m.rotation.set(t, t * 1.2, 0); });
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set((hs(k + 2) - .5) * 1, .4 + hs(k + 5) * 2, .35); m.scale.setScalar(Math.sin(f * Math.PI) * 1.3 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // seta da peça apresentada
  let alvo = null, esc = .05, rz = 0;
  if (i === 2 && L > .6) alvo = V(0, YR + .07, .05);
  if (i === 5 && L > .6) { alvo = V(-.16, YD() + 0, .02); rz = Math.PI / 2; }
  if (i === 8 && L > .6) { alvo = V(.21, YC + .07, 0); rz = -Math.PI / 2; }
  if (i === 11 && L > .6) { alvo = V(.84, 1.3, ZW + .08); rz = -Math.PI / 2; esc = .3; }
  if (i === 13 && L > .58) { alvo = V(-1.01, 1.66, ZW + .12); esc = .12; }
  function YD() { return yD; }
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(rz ? V(-Math.sign(rz) * Math.abs(Math.sin(t * 5)) * esc * .3, 0, 0) : V(0, Math.abs(Math.sin(t * 5)) * esc * .3, 0)); SETA_P.scale.setScalar(esc); SETA_P.rotation.set(0, 0, rz); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[2.2, 1.95, 1.9, .3], [2.5, 1.75, 1.75, -.25], [.95, 2.27, 2.22, .14], [1.35, 2.05, 2.05, -.2], [.85, 2.3, 2.22, .26], [.78, 2.33, 2.26, -.12], [1.05, 2.25, 2.2, .2],
  [3.1, 1.9, 1.5, .28], [.9, 2.3, 2.23, -.3], [1.0, 2.26, 2.21, .15], [3.0, 1.75, 1.6, -.2], [7.0, 1.4, .4, .38], [2.6, 2.15, 2.0, .15], [2.9, 1.95, 1.9, -.15], [4.2, 1.85, 1.3, .32], [4.0, 1.9, 1.3, -.3]];
function fx(t, A) { }
