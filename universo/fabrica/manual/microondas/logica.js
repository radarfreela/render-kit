// ---------- MICRO-ONDAS · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS = [...Array(4)].map(() => { const g = seta(); MUNDO.add(g); return g; });
const brilha = (mat, f, t, cor = 0xffa21f) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
// ---- ondas: trens de contas que andam e refletem numa caixa ----
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = V(1, 1, 1), _p = V(0, 0, 0), _d = V(0, 0, 0), _n = V(0, 0, 0);
let NI = 0;
function trem(o, dir, len, t, cx, lim) {      // o: origem; dir: direção; len: comprimento visível; cx: caixa de reflexão {a: V, b: V} ou null; lim: até onde vai (cresce)
  _p.copy(o); _d.copy(dir).normalize(); const passo = .035, n = Math.min(Math.floor(Math.min(len, lim) / passo), 160);
  for (let k = 0; k < n && NI < NOND; k++) {
    _p.addScaledVector(_d, passo);
    if (cx) for (const e of ['x', 'y', 'z']) { if (_p[e] < cx.a[e]) { _p[e] = 2 * cx.a[e] - _p[e]; _d[e] *= -1; } if (_p[e] > cx.b[e]) { _p[e] = 2 * cx.b[e] - _p[e]; _d[e] *= -1; } }
    _n.set(-_d.y, _d.x, 0); if (_n.lengthSq() < .01) _n.set(0, 1, 0); _n.normalize();
    const s = k * passo, a = .055 * Math.sin(s / .3 * 6.283 - t * 14);
    _m.compose(V(_p.x + _n.x * a, _p.y + _n.y * a, _p.z + _n.z * a), _q, _s); ONDAS.setMatrixAt(NI, _m); ONDAS2.setMatrixAt(NI, _m); NI++; } }
const CAIXA = { a: V(XC0 + .04, YC0 + .04, ZC0 + .04), b: V(XC1 - .04, YC1 - .04, ZC1 - .04) };
const CAIXA_PORTA = { a: V(XC0 + .04, YC0 + .04, ZC0 + .04), b: V(XC1 - .04, YC1 - .04, .76) };
const SAIDA = V(.42, 1.18, -.1);   // boca da guia de onda dentro da câmara
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const mag = i < 2 ? 0 : i === 2 ? seg(t, 2, .05, .3) : 1;
  const ligado = (i >= 1 && i <= 11) || (i === 12 && L < .35) || i === 13 && L < .4;
  const paredes = i === 5 ? 1 - seg(t, 5, 0, .15) : i === 6 ? seg(t, 6, .05, .45) : 1;
  const portaV = i >= 7 && i !== 9 && i !== 10 ? 1 : 0;
  const grade = i < 8 ? 0 : i === 8 ? seg(t, 8, .15, .45) : 1;
  const abre = 0;
  const gira = i >= 10 && i !== 11 && i !== 12;
  const quente = i === 4 ? seg(t, 4, .15, .8) : i >= 9 ? 1 : 0;
  const manchas = i === 9 ? seg(t, 9, .25, .55) : i === 10 ? 1 - seg(t, 10, .35, .95) : 0;
  return { i, L, mag, ligado, paredes, portaV, grade, abre, gira, quente, manchas };
}
const FOCO = [XF, -.35, .55, XZ, -.35, .3, -.35, -.35, -.35, -.35, -.35, .3, .45, -.1, -.2];
let ANG = 0, TANT = 0;
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = eio((t - T0[i]) / 2.2); MUNDO.position.x = -lerp(k0, k1, i === 0 ? 1 : (Math.abs(k1 - k0) > 10 ? 1 : f)); }
  PAINEL.visible = i >= 13; VISOR.visible = i >= 13 || i === 7 || i === 8 || i === 11 || i === 12; BOTOES.forEach(b => b.visible = VISOR.visible);
  LAT_D.material = LAT_D.material;
  // fala 0: fogo e carne gelada por dentro
  CHAMAS.forEach((c, k) => { c.visible = i === 0; c.scale.y = .8 + .4 * Math.abs(Math.sin(t * 9 + k)); });
  MAT_MIOLO.emissiveIntensity = .3 + .2 * Math.sin(t * 4);
  // magnetron
  MAG.visible = E.mag > .001; MAG.scale.setScalar(Math.max(.01, ebk(E.mag))); brilha(MAT_MAG, i === 2 && L > .55 ? 1 : 0, t);
  IMAS.forEach((m, k) => m.rotation.y = t * 3);
  // paredes da câmara e casco
  MAT_CAM.opacity = E.paredes; CAMARA.visible = E.paredes > .02; MAT_CAM.depthWrite = E.paredes > .9;
  const casco = E.paredes > .5; LAT_E.visible = FUNDO.visible = TETO.visible = casco; LAT_D.visible = casco && i !== 2 && i !== 12;
  brilha(MAT_CAM, i === 6 && L > .5 ? 1 : 0, t, 0xffc21f);
  // porta e grade
  PORTA.visible = E.portaV > 0; PORTA.rotation.y = -1.9 * eio(i === 11 ? seg(t, 11, .2, .55) : i === 12 ? (L < .55 ? 1 : 1 - seg(t, 12, .55, .9)) : 0);
  if (i === 12) PORTA.rotation.y = -.75 * (L < .2 ? seg(t, 12, 0, .2) : L < .55 ? 1 : 1 - seg(t, 12, .55, .85));
  GRADE.visible = E.grade > .01; MAT_GRADE.opacity = E.grade; brilha(MAT_GRADE, i === 8 && L > .55 ? 1 : 0, t, 0xffc21f);
  // travas: ganchos e chaves (botão afunda com a porta fechada)
  const fechada = Math.abs(PORTA.rotation.y) < .05;
  CHAVES.forEach(c => c.userData.b.position.z = fechada && PORTA.visible ? .05 : .13);
  brilha(MAT_TRAVA, i === 12 && L > .3 ? 1 : 0, t, 0xffc21f);
  const ligadoAgora = E.ligado && !(i === 12 && L > .2);
  MAT_LED.color.setHex(ligadoAgora ? 0x3aff7a : 0xff3a2a); MAT_LED.emissive.copy(MAT_LED.color);
  LUZ_CAM.intensity = ligadoAgora && i >= 1 ? 2.2 : (i >= 13 ? 1.2 : 0);
  // prato giratório
  const dt = Math.max(0, Math.min(.2, t - TANT)); TANT = t; if (E.gira) ANG += dt * 1.6; if (i < 10) ANG = 0; PRATO.rotation.y = ANG;
  if (i === 10) PRATO.rotation.y = (t - T0[10]) * 1.6; if (i >= 13) PRATO.rotation.y = (t - T0[13]) * 1.6;
  RODINHAS.forEach(r => r.rotation.x = PRATO.rotation.y * 4); brilha(MAT_PRATO, i === 10 && L > .5 ? 1 : 0, t, 0xffc21f);
  // comida quente (de dentro pra fora) e manchas quente/frio
  MAT_TOPO.emissiveIntensity = .55 * E.quente * (i === 9 ? .3 : 1); MAT_COMIDA.emissive.setHex(0xff5a1a); MAT_COMIDA.emissiveIntensity = .25 * E.quente * (i === 9 ? .3 : 1);
  MAT_QUENTE.opacity = .9 * E.manchas; MAT_FRIO.opacity = .9 * E.manchas;
  // zoom: gotinhas chacoalhando (3), vermelhas com calor (4 não; o calor aparece na câmara)
  ZOOM.visible = i === 3 || (i === 4 && L < .05) || (i === 2 && L > .97);
  MOLS.forEach((g, k) => { const j = i === 3 ? seg(t, 3, .05, .25) : 0; g.position.copy(g.userData.p).add(V(Math.sin(t * 47 + k) * .12 * j, Math.cos(t * 53 + k * 2) * .12 * j, 0));
    g.rotation.z = Math.sin(t * 41 + k * 3) * 1.2 * j + k; });
  MAT_O.color.setHex(0x3a8aff).lerp(new THREE.Color(0xff5a2a), i === 3 ? seg(t, 3, .6, 1) * .5 : 0); MAT_O.emissive.copy(MAT_O.color); MAT_O.emissiveIntensity = .25;
  // vapor: carne no fogo (0), comida quente (4, 10, 13)
  VAPOR.forEach((m, k) => { const onde = i === 0 ? 1 : (i === 4 && L > .3) || i === 10 || i >= 13 ? 2 : 0; m.visible = !!onde; if (!onde) return; const q = (t * .45 + k / 26) % 1;
    if (onde === 1) m.position.set(XF + (hs(k) - .5) * .7 + Math.sin(t + k) * .1 * q, .75 + q * 1.4, .2 + (hs(k + 2) - .5) * .4); else m.position.set(-.35 + (hs(k) - .5) * .6, .45 + q * .75, (hs(k + 2) - .5) * .4);
    m.scale.setScalar(.6 + q * 1.6); m.material.opacity = .5 * Math.sin(q * Math.PI); });
  // pessoa: 5 (a onda escapa e pega nela), 11 (abre a porta)
  PESSOA.visible = i === 5 || i === 11;
  PESSOA.position.set(i === 5 ? 2.3 : 1.45, 0, i === 5 ? 1.2 : 1.25); PESSOA.rotation.y = i === 5 ? -.6 : -.2;
  P_BRACO.rotation.set(i === 11 || i === 12 ? -1.2 : 0, 0, i === 11 || i === 12 ? -.4 : .1);
  const dor = (i === 5 && L > .4) || (i === 11 && L > .55) ? Math.abs(Math.sin(t * 8)) : 0; MAT_CAMISA.emissive.setHex(0xff2a1a); MAT_CAMISA.emissiveIntensity = dor * .7; MAT_PELE.emissive.setHex(0xff2a1a); MAT_PELE.emissiveIntensity = dor * .6;
  // ondas
  NI = 0; const tl = t - T0[i];
  if (i === 1) { for (let k = 0; k < 3; k++) trem(V(XC1 - .1, YC1 - .1, -.3 + k * .3), V(-1, -.9, .1), 2.4, t, CAIXA, tl * 1.4); }
  if (i === 2) { if (L > .3) { trem(V(.8, 1.05, -.1), V(0, 1, 0), .14, t, null, 9); trem(V(.8, 1.18, -.1), V(-1, 0, 0), .42, t, null, (tl - .5) * 1.4); for (let k = 0; k < 3; k++) trem(SAIDA, V(-1, -.8 + k * .3, .2 - k * .2), 2.6, t, CAIXA, (tl - .9) * 1.4); } }
  if (i === 4 || i === 6 || i === 9 || i === 10 || i === 13 && L < .4) { for (let k = 0; k < (i === 9 ? 2 : 4); k++) trem(SAIDA, i === 9 ? V(-1, -1.2 + k * .5, 0) : V(-1, -.7 + k * .35, .35 - k * .25), i === 6 ? 2.6 : 3.2, t, i === 6 && E.paredes < .7 ? null : CAIXA, i === 6 ? (tl - .1) * 1.6 : 99); }
  if (i === 5) { for (let k = 0; k < 5; k++) { const a = -.6 + k * .6; trem(SAIDA, V(Math.cos(a + 2.2), Math.sin(a) * .5, Math.sin(a + 2.2) + .6), 4.5, t, null, tl * 1.5); } }
  if (i === 7) { for (let k = 0; k < 3; k++) trem(SAIDA, V(-.4 + k * .3, -.3, 1), 3.2, t, null, tl * 1.3); }
  if (i === 8) { for (let k = 0; k < 3; k++) trem(SAIDA, V(-.4 + k * .3, -.3, 1), 3.2, t, E.grade > .5 ? CAIXA_PORTA : null, E.grade > .5 ? 99 : tl * 1.3); }
  if (i === 11 && L > .3) { for (let k = 0; k < 4; k++) trem(SAIDA, V(-.3 + k * .25, -.35, 1), 3.6, t, null, (tl - (T0[11] ? 0 : 0) - (FIM[11] - T0[11]) * .3) * 1.5); }
  if (i === 12 && L < .2) { for (let k = 0; k < 3; k++) trem(SAIDA, V(-.3 + k * .3, -.35, 1), 1.4, t, null, 9); }
  ONDAS.count = NI; ONDAS2.count = NI; ONDAS.instanceMatrix.needsUpdate = true; ONDAS2.instanceMatrix.needsUpdate = true;
  ONDAS.material.color.setHex(i === 5 || i === 7 || i === 11 ? 0xff3a5a : 0xff4ad0);
  // brilhos (13)
  BRILHOS.forEach((m, k) => { m.visible = i >= 13 && L > .3; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-1.6 + hs(k + 2) * 3.2, .2 + hs(k + 5) * 1.8, .9 + hs(k + 7) * .4); m.scale.setScalar(Math.sin(f * Math.PI) * 1.6); m.rotation.set(t, t * 1.3, 0); });
  // setas de aviso: 0 (miolo gelado), 5/11 (escapa), 9 (frio)
  SETAS.forEach((g, k) => { g.visible = false; g.rotation.set(0, 0, 0); g.scale.setScalar(.35); const q = Math.abs(Math.sin(t * 5 + k)) * .06;
    if (i === 0 && L > .5 && k === 0) { g.visible = true; g.position.set(XF, 1.25 + q, .4); }
    if ((i === 5 && L > .35 || i === 11 && L > .5) && k < 2) { g.visible = true; g.scale.setScalar(.45); g.position.set(PESSOA.position.x + (k ? .35 : -.35), 2.3 + q, PESSOA.position.z); }
    if (i === 9 && L > .55 && k < 2) { const mm = MANCHAS[k * 2 + 1]; mm.getWorldPosition(_p); MUNDO.worldToLocal(_p); g.visible = true; g.scale.setScalar(.28); g.position.set(_p.x, _p.y + .45 + q, _p.z); } });
  const alvo = i === 1 && L > .6 ? V(-.6, 1.05, .2) : i === 2 && L > .55 ? V(.8, 1.62, -.1) : i === 6 && L > .5 ? V(-1.15, 1.72, .3) : i === 8 && L > .55 ? V(-.4, 1.75, .85)
    : i === 10 && L > .5 ? V(-.35, .82, .5) : i === 12 && L > .3 ? V(.62, 1.32, .55) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .06, 0)); SETA_P.scale.setScalar(.38); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura da câmera, alvo y, giro]
const CAMK = [[4.2, 1.9, .65, -.25], [4.6, 1.5, .7, .1], [3.4, 1.6, .95, .35], [7, 1.2, 1.2, 0], [3.2, 1.3, .55, -.15], [8, 2.6, .8, .25], [4.8, 2.2, .75, -.35], [5.2, 1.3, .72, .3],
  [2.8, 1.1, .75, .12], [3, 2.5, .3, .05], [3.3, 2.2, .4, -.3], [6, 1.9, .9, -.45], [4.4, 1.7, .8, .62], [5, 1.7, .75, -.2], [9, 2.6, .9, .3]];
function fx(t, A) { }
