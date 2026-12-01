// ---------- PANELA DE PRESSÃO · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);                                   // aponta a peça apresentada
const SETAS_F = [...Array(4)].map(() => { const g = seta(); MUNDO.add(g); return g; });   // força da pressão
const WL = .62, YA = Y0 + .06;                                                // altura da água
const T_FRIO = .45, T_100 = 1.65, T_ALTO = 2.25;                              // coluna do termômetro (marcas na parede)
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const agua = i === 0 ? seg(t, 0, .1, .45) : 1;
  const jarra = i === 0 ? seg(t, 0, 0, .1) * (1 - seg(t, 0, .45, .55)) : 0;
  const despeja = i === 0 && L > .1 && L < .45 ? 1 : 0;
  const feijao = i === 0 ? seg(t, 0, .45, .72) : 1;
  let fogo = i === 0 ? seg(t, 0, .74, .8) : i <= 11 ? 1 : i === 12 ? 1 - seg(t, 12, .1, .16) : 0;
  const ferve = i === 0 ? 0 : i === 1 ? seg(t, 1, .05, .25) : i <= 11 ? 1 : i === 12 ? 1 - seg(t, 12, .15, .6) : 0;
  let termo = T_FRIO;
  if (i === 0) termo = lerp(T_FRIO, .9, seg(t, 0, .8, 1)); else if (i === 1) termo = lerp(.9, T_100, seg(t, 1, .08, .4)); else if (i <= 4) termo = T_100;
  else if (i === 5) termo = lerp(T_100, T_ALTO, seg(t, 5, .3, .65)); else if (i === 6) termo = T_ALTO + .25 * seg(t, 6, .1, .6); else if (i <= 11) termo = T_ALTO;
  else if (i === 12) termo = lerp(T_ALTO, 1.95, seg(t, 12, .2, 1)); else if (i === 13) termo = lerp(1.95, 1.1, seg(t, 13, 0, 1)); else termo = 1.1;
  const tampa = i < 2 ? 0 : i === 2 ? seg(t, 2, .05, .38) : 1;
  const trava = i < 2 ? 0 : i === 2 ? seg(t, 2, .42, .58) : 1;
  const preso = i === 2 ? seg(t, 2, .55, .7) : i >= 3 && i <= 13 ? 1 : 0;   // vapor dentro
  const fresta = i === 3 ? seg(t, 3, .05, .2) : i === 4 ? 1 - seg(t, 4, .45, .55) : 0;
  const borr = i < 4 ? 0 : i === 4 ? seg(t, 4, .2, .45) : 1;
  const ergue = i === 4 ? seg(t, 4, .03, .18) * (1 - seg(t, 4, .45, .58)) : 0;   // tampa sobe para receber a borracha
  const pressao = i === 5 ? seg(t, 5, .2, .5) : i === 6 ? 1 + .6 * seg(t, 6, .05, .4) : i === 7 ? 1 - .5 * seg(t, 7, .6, .9) : i === 8 ? .55 : i === 9 ? .55 + .6 * seg(t, 9, .4, .8) : i === 10 ? 1.15 : i === 11 ? 1.15 - .8 * seg(t, 11, .3, .6) : 0;
  const bomba = i === 6 ? seg(t, 6, .15, .5) : i === 9 ? .5 * seg(t, 9, .6, .95) : i === 10 ? .4 : i === 11 ? .4 * (1 - seg(t, 11, .25, .4)) : 0;
  const pino = i < 7 ? 0 : i === 7 ? seg(t, 7, .08, .3) : 1;
  const peso = i < 7 ? 0 : i === 7 ? seg(t, 7, .35, .55) : 1;
  const danca = i === 8 ? seg(t, 8, .05, .2) : i === 9 ? 1 - seg(t, 9, .35, .45) : i === 12 ? .7 : i === 13 ? .7 * (1 - seg(t, 13, .05, .55)) : 0;
  const caroco = i === 9 ? seg(t, 9, .08, .38) : i === 10 || i === 11 ? 1 : 0;
  const furo2 = i < 10 ? 0 : i === 10 ? seg(t, 10, .05, .18) : 1;
  const seg2 = i < 10 ? 0 : i === 10 ? seg(t, 10, .22, .45) : i === 11 ? 1 : 1;
  const estoura = i === 11 ? seg(t, 11, .25, .6) : 0;
  const jato2 = i === 11 && L > .27 && L < .85 ? 1 - seg(t, 11, .6, .85) : 0;
  const botao = i === 12 ? seg(t, 12, .03, .14) : i > 12 ? 1 : 0;
  const pessoa = i === 12 ? seg(t, 12, .15, .3) : i === 13 ? 1 : i === 14 ? 1 - seg(t, 14, .2, .5) : 0;
  const mao = i === 12 ? seg(t, 12, .32, .5) * (1 - seg(t, 12, .7, .85)) : i === 13 ? seg(t, 13, .55, .72) : i === 14 ? 1 - seg(t, 14, .15, .35) : 0;
  const abre12 = i === 12 ? seg(t, 12, .52, .6) * (1 - seg(t, 12, .7, .8)) : 0;
  const queima = i === 12 ? seg(t, 12, .56, .64) * (1 - seg(t, 12, .9, 1)) : 0;
  const gira = i === 13 ? seg(t, 13, .74, .86) : i === 14 ? 1 - seg(t, 14, 0, .2) : 0;
  const levanta = i === 13 ? seg(t, 13, .86, 1) : i === 14 ? 1 - seg(t, 14, .05, .22) : 0;
  const fim = i >= 14 ? seg(t, 14, .2, .45) : 0;
  return { i, L, agua, jarra, despeja, feijao, fogo, ferve, termo, tampa, trava, preso, fresta, borr, ergue, pressao, bomba, pino, peso, danca, caroco, furo2, seg2, estoura, jato2, botao, pessoa, mao, abre12, queima, gira, levanta, fim };
}
const brilha = (mat, f, t, cor = 0xffa21f) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const FOCO = [0, -.15, 0, .7, .35, -.55, 0, 0, 0, 0, -.5, -.35, 1.6, 1.0, 0, 0];
const PONTA_MAO = new THREE.Vector3(), OMBRO = new THREE.Vector3(), QA = new THREE.Quaternion();
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = eio((t - T0[i]) / 2.2); MUNDO.position.x = -lerp(k0, k1, i === 0 ? 1 : f); }
  // fogo
  CHAMAS.forEach((c, k) => { c.visible = E.fogo > .02; c.scale.set(1, E.fogo * (.8 + .4 * Math.abs(Math.sin(t * 13 + k * 1.7))), 1); });
  LUZ_FOGO.intensity = 1.2 * E.fogo;
  BOTAO.rotation.z = -E.botao * 1.4;
  // panela: tremendo quando vira "bomba"
  const tr = E.bomba; PANELA.position.set(Math.sin(t * 41) * .025 * tr, Math.abs(Math.sin(t * 33)) * .02 * tr, 0); PANELA.scale.set(1 + .035 * tr * Math.abs(Math.sin(t * 9)), 1, 1 + .035 * tr * Math.abs(Math.sin(t * 9)));
  MAT_PAN.emissive.setHex(0xff2a10); MAT_PAN.emissiveIntensity = tr * (.25 + .25 * Math.sin(t * 12));
  // água e feijão
  const h = Math.max(.001, WL * E.agua); AGUA.visible = E.agua > .01; AGUA.scale.y = h; AGUA.position.y = YA + h / 2;
  MAT_AGUA.emissive.setHex(0x2a7fd0); MAT_AGUA.emissiveIntensity = .15 * E.ferve;
  const inch = i === 5 ? seg(t, 5, .55, .95) : i > 5 ? 1 : 0;              // feijão incha e clareia quando cozinha
  MAT_FEIJAO.color.setHex(inch > .5 ? 0x8a3f2c : 0x6a2a1e);
  FEIJOES.forEach((m, k) => { const p = m.userData.p, d = cl(E.feijao * 1.6 - (k % 12) * .05); m.visible = d > 0;
    if (!m.visible) return; m.position.set(p.x * (d < 1 ? .4 : 1), lerp(2.7 + (k % 5) * .1, p.y, eo(d)), p.z);
    if (d >= 1) { m.position.y += Math.abs(Math.sin(t * 9 + k)) * .05 * E.ferve; m.rotation.x = hs(k) * 3 + t * E.ferve * 2; }
    m.scale.setScalar(1 + .35 * inch); });
  // jarra despejando
  JARRA.visible = E.jarra > .01; JARRA.position.set(.6, 2.3 + (1 - E.jarra) * 1.5, -.45); JARRA.rotation.set(0, 0, .95 * E.jarra);
  // tampa
  const yT = YT + (1 - eio(E.tampa)) * 2.2 + E.ergue * .55 + E.abre12 * .14 + E.levanta * .7;
  TAMPA.visible = E.tampa > .01; TAMPA.position.set(E.levanta * .25, yT, 0); TAMPA.rotation.set(0, E.gira * .3, E.abre12 * .08);
  TRAVAS.forEach((m, k) => { const s = k ? -1 : 1; m.position.x = s * lerp(.8, .93, E.trava); });
  BORRACHA.visible = E.borr > .01; BORRACHA.position.y = -.05 - (1 - eio(E.borr)) * 1.6; BORRACHA.scale.setScalar(1 + (1 - E.borr) * .2);
  brilha(MAT_BORR, i === 4 && L > .6 ? 1 : 0, t, 0xffb21f);
  // válvula (pino + peso) e válvula de segurança
  PINO.visible = E.pino > .01; PINO.scale.y = Math.max(.01, E.pino); PINO.position.y = .22 + .08 * E.pino;
  const dz = E.danca * Math.abs(Math.sin(t * 17)) * .06;
  PESO.visible = E.peso > .01; PESO.position.set(0, .45 + (1 - eo(E.peso)) * 1.6 + dz, 0); PESO.rotation.y = E.danca * Math.sin(t * 11) * .4;
  brilha(MAT_PESO, i === 7 && L > .62 ? 1 : 0, t);
  FURO2.visible = E.furo2 > .01; FURO2.scale.setScalar(Math.max(.01, E.furo2));
  const vSeg = E.seg2 > .01 && i !== 12 || i >= 12; SEGUR.visible = vSeg;
  if (i === 11) { const e = E.estoura; SEGUR.position.set(XS - e * .9, YS + .05 + Math.sin(e * Math.PI) * 1.1 + e * .2, ZS); SEGUR.rotation.set(e * 6, 0, e * 4); }
  else { const s2 = i >= 12 ? 1 : E.seg2; SEGUR.position.set(XS, YS + .05 + (1 - eo(s2)) * 1.4, ZS); SEGUR.rotation.set(0, 0, 0); }
  brilha(MAT_SEG, i === 10 && L > .6 ? 1 : 0, t, 0xff3a1a);
  // termômetro e relógio
  const tc = E.termo + (i === 1 && L > .45 ? Math.sin(t * 6) * .015 : 0); COLUNA.scale.y = tc; COLUNA.position.y = .05 + tc / 2;
  brilha(MAT_COL, (i === 1 && L > .4) || (i === 5 && L > .6) || i === 6 ? 1 : 0, t, 0xff2a10);
  const vel = i === 1 ? seg(t, 1, .55, 1) * 14 : i === 5 ? seg(t, 5, .75, 1) * 5 : 0;
  const giros = (T0[1] ? 0 : 0) + (i > 1 ? 14 : i === 1 ? 14 * seg(t, 1, .55, 1) : 0) + (i > 5 ? 5 : i === 5 ? 5 * seg(t, 5, .75, 1) : 0);
  P_MIN.rotation.z = -giros * Math.PI * 2 - .3; P_HORA.rotation.z = -giros * Math.PI * 2 / 12 - 1.2;
  // pessoa (mão na tampa, queimadura)
  PESSOA.visible = E.pessoa > .01; PESSOA.position.set(2.85 + (1 - E.pessoa) * 2.5 + E.queima * .45, .75, 1.5);
  CABECA.material.emissive.setHex(0xff2a10); CABECA.material.emissiveIntensity = E.queima * (.4 + .3 * Math.sin(t * 15));
  { BRACO.updateMatrixWorld(); OMBRO.set(-.2, .3, .1).add(PESSOA.position); const alvo = V(1.95 + MUNDO.position.x * 0 + E.levanta * .25, yT + .12, -.12), repouso = V(OMBRO.x - .6, OMBRO.y - .7, OMBRO.z + .2);
    PONTA_MAO.lerpVectors(repouso, alvo, eio(E.mao)); const d = PONTA_MAO.clone().sub(OMBRO); const len = d.length(); d.normalize();
    QA.setFromUnitVectors(V(-1, 0, 0), d); BRACO.quaternion.copy(QA); BRACO.scale.set(len / 1.25, 1, 1); }
  // gotas da jarra
  GOTAS.forEach((m, k) => { m.visible = E.despeja > 0; if (!m.visible) return; const q = (t * 1.4 + k / GOTAS.length) % 1; m.position.set(.05 + Math.sin(k * 3) * .03, 2.05 - q * (2.05 - (YA + h)), -.45 + Math.cos(k) * .03); });
  // bolhas da fervura
  BOLHAS.forEach((m, k) => { m.visible = E.ferve > .05 && E.agua > .5; if (!m.visible) return; const q = (t * (.6 + hs(k) * .5) + hs(k + 9)) % 1, a = Math.PI / 2 + hs(k + 2) * Math.PI, r = hs(k + 4) * .8;
    m.position.set(Math.sin(a) * r, YA + .05 + q * (h - .05), Math.min(-.06, Math.cos(a) * r)); m.scale.setScalar(.6 + q * .8 * (1 + .6 * E.pressao * 0)); });
  // vapor dentro da panela (preso) ou saindo pelo alto (sem tampa)
  const topoAgua = YA + h;
  VAP_IN.forEach((m, k) => { const aberto = i === 1 || (i === 0 && E.fogo > .5) || (i === 2 && L < .5);
    const dentro = E.preso > .01 || i === 2; m.visible = E.ferve > .05 && (aberto || dentro); if (!m.visible) return;
    const a = Math.PI / 2 + hs(k + 2) * Math.PI, r = .15 + hs(k + 6) * .72;
    if (aberto && !(i === 2 && L > .3)) { const q = (t * .35 + hs(k)) % 1; m.position.set(Math.sin(a) * r * (1 + q * .6) + Math.sin(t + k) * .1, topoAgua + q * 2.4, Math.min(-.05, Math.cos(a) * r)); m.material.opacity = .65 * (1 - q) * E.ferve; m.scale.setScalar(1 + q * 1.5); return; }
    const vivo = .9 + .5 * E.pressao, y = topoAgua + .04 + hs(k + 8) * (YT - topoAgua - .1);
    m.position.set(Math.sin(a) * r + Math.sin(t * 3 * vivo + k) * .07, y + Math.sin(t * 4 * vivo + k * 2) * .04, Math.min(-.06, Math.cos(a) * r + Math.cos(t * 3 + k) * .05));
    m.material.opacity = .55 + .25 * Math.min(1, E.pressao); m.scale.setScalar(.9 + .5 * Math.min(1.2, E.pressao)); });
  // vapor saindo: fresta (3–4), pino (8, 12, 13), segurança (11), no rosto (12)
  VAP_OUT.forEach((m, k) => { m.visible = false; const q = (t * 1.1 + k / VAP_OUT.length) % 1;
    if (E.fresta > .01) { m.visible = true; const s = k % 5 ? 1 : -1, zz = -.05 - (k % 4) * .08; const qq = (t * 1.6 + k / 13) % 1; m.position.set(s * (1.03 + qq * .55), YT + .04 + qq * .85 + Math.sin(k * 5) * .04, zz + qq * .55); m.scale.setScalar(.8 + qq * 1.6); m.material.color.setHex(0xdfefff); m.material.opacity = .95 * (1 - qq * .8) * E.fresta; return; }
    m.material.color.setHex(0xffffff);
    const sopro = (i === 8 && L > .15) || i === 10 && false ? 1 : i === 12 ? .8 : i === 13 ? E.danca / .7 : 0;
    if (sopro > .02 && k < 30) { m.visible = true; m.position.set(Math.sin(k * 5) * .08 * q, YT + .62 + dz + q * 1.6, Math.cos(k * 3) * .08 * q); m.scale.setScalar(.4 + q * 1.8); m.material.opacity = .8 * (1 - q) * sopro; return; }
    if (E.jato2 > .02) { m.visible = true; m.position.set(XS - q * .5, YS + YT + .05 + q * 2.4, ZS + Math.sin(k * 7) * .1 * q); m.scale.setScalar(.6 + q * 2.4); m.material.opacity = .85 * (1 - q) * E.jato2; return; }
    if (E.queima > .02 && k >= 30) { m.visible = true; const qq = (t * 1.6 + k / 20) % 1; m.position.lerpVectors(V(.95, YT + .08, -.3), V(PESSOA.position.x - .05, 1.85, 1.7), qq).add(V(0, Math.sin(k * 3) * .12, Math.cos(k) * .1)); m.scale.setScalar(.7 + qq * 1.4); m.material.opacity = .85 * (1 - qq * .7) * E.queima; } });
  // setas da pressão: empurram as paredes e a tampa por dentro
  SETAS_F.forEach((g, k) => { const p = Math.min(1.6, E.pressao); g.visible = p > .05 && E.tampa > .99; if (!g.visible) return; const pul = Math.abs(Math.sin(t * 6 + k)) * .08;
    const s = (.24 + .14 * p) * (1 + (E.bomba > .3 ? .25 * Math.sin(t * 14) : 0));
    g.scale.setScalar(s * 1.15); if (k < 2) { const sx = k ? 1 : -1; g.position.set(sx * (.62 + pul), YT - .32, .08); g.rotation.set(0, 0, sx * Math.PI / 2); }
    else { g.position.set(k === 2 ? -.3 : .3, YT - .52 + pul, .08); g.rotation.set(0, 0, Math.PI); } });
  // caroço de feijão subindo e entupindo o furinho
  const cr = FEIJOES[40]; if (E.caroco > .01 && i >= 9 && i <= 11) { const c = E.caroco; cr.position.set(lerp(.3, 0, c), lerp(topoAgua - .05, YT - .06, eo(c)), lerp(-.2, -.02, c)); cr.scale.setScalar(1.8); cr.material = MAT_FEIJAO; }
  // brilhos no fim
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-1.3 + hs(k + 2) * 2.6, .3 + hs(k + 5) * 1.8, .15); m.scale.setScalar(Math.sin(f * Math.PI) * 1.3 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // seta da peça apresentada
  const alvo = i === 4 && L > .6 ? V(.92, YT + .35, .05) : i === 7 && L > .6 ? V(0, YT + 1.0 + dz, 0) : i === 10 && L > .6 ? V(XS, YT + .75, ZS + .1) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .08, 0)); SETA_P.scale.setScalar(.42); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[6.6, 2.9, .9, .28], [8.6, 2.2, 1.35, .1], [6.4, 3.0, 1.0, -.12], [3.6, 2.3, 1.45, .25], [3.7, 2.2, 1.2, -.18], [7.6, 1.8, 1.3, .12], [6.2, 1.5, .85, -.22],
  [3.1, 2.4, 1.6, .06], [3.9, 2.1, 1.75, -.25], [4.6, 1.5, 1.05, .2], [3.4, 2.5, 1.45, -.15], [5.8, 2.1, 2.0, .1], [9.6, 2.5, 1.45, -.18], [7.6, 2.8, 1.5, -.22], [9.8, 3.8, 1.0, .35], [9.2, 3.2, 1.0, -.3]];
function fx(t, A) { }
