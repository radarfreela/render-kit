// ---------- VULCÃO · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS_F = [...Array(6)].map(() => { const g = seta(); MUNDO.add(g); return g; });
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const bolhas = i === 1 ? seg(t, 1, 0, 1) : i === 2 ? seg(t, 2, 0, .3) : 0;
  const camara = i < 2 ? 0 : i === 2 ? seg(t, 2, .1, .55) : 1;
  const gas = i === 3 ? seg(t, 3, .1, .4) : i === 4 ? 1 : i === 5 ? 1 - seg(t, 5, .5, .9) : 0;
  const racha = i === 4 ? seg(t, 4, .45, .95) : i === 5 ? 1 - seg(t, 5, .1, .4) : 0;
  const chamine = i < 5 ? 0 : i === 5 ? seg(t, 5, .1, .6) : 1;
  const erup = i === 6 ? seg(t, 6, .35, .55) : i >= 7 && i <= 8 ? 1 : i === 11 ? 1 - seg(t, 11, .6, 1) : i >= 13 ? .25 : 0;
  const lava = i < 7 ? 0 : i === 7 ? seg(t, 7, 0, .7) : i <= 10 ? 1 : i === 11 ? 1 - seg(t, 11, .6, .9) : 0;
  const explode = i === 9 ? seg(t, 9, .45, .6) : i === 10 ? 1 : i === 11 ? 1 - seg(t, 11, 0, .3) : 0;
  const nuvem = i === 9 ? seg(t, 9, .5, 1) * .35 : i === 10 ? lerp(.35, 1, seg(t, 10, 0, .8)) : i === 11 ? 1 - seg(t, 11, 0, .4) : 0;
  const camadas = i < 11 ? 0 : i === 11 ? seg(t, 11, .3, 1) * 3 : 3;
  const cone = i === 12 ? seg(t, 12, .2, .5) * (1 - seg(t, 12, .9, 1)) : 0;
  const fim = i >= 13 ? seg(t, 13, 0, .3) : 0;
  return { i, L, bolhas, camara, gas, racha, chamine, erup, lava, explode, nuvem, camadas, cone, fim };
}
const brilha = (mat, f, t, cor = 0xff7a1a, k = 1) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * k * (.45 + .35 * Math.sin(t * 7)); };
const FOCO = [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, -4], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, -10], [0, -10]];
const nome = (i, p) => tAbs(i, p) - .15;
const parabola = (p0, v, g, q) => V(p0.x + v.x * q, p0.y + v.y * q - g * q * q, p0.z + v.z * q);
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.set(-lerp(k0[0], k1[0], f), 0, -lerp(k0[1], k1[1], f)); }
  // magma do fundo pulsa; brilha quando é apresentado
  MAT_MAGMA.emissiveIntensity = 1.2 + .25 * Math.sin(t * 3) + (i === 0 && t > nome(0, 'magma') ? .6 + .4 * Math.sin(t * 7) : 0);
  ondaFundo.position.x = Math.sin(t * .6) * 3;
  // bolhas subindo
  BOLHAS.forEach((m, k) => { const f = cl(E.bolhas * 1.4 - hs(k) * .4); m.visible = (i === 1 || i === 2) && f > .001 && f < .999; if (!m.visible) return; const x0 = (hs(k + 2) - .5) * 30, y = lerp(YC0 + 16, -10, eio(f));
    m.position.set(lerp(x0, (hs(k + 4) - .5) * 8, eio(f)), y, .05); const r = .9 + hs(k + 3) * 1.4; m.scale.set(r * (1 + .12 * Math.sin(t * 4 + k)), r * (1 - .1 * Math.sin(t * 4 + k)), 1); });
  // câmara magmática
  CAMARA.visible = E.camara > .01; CAMARA.scale.set(10 * eio(E.camara) * (1 + .03 * Math.sin(t * 2)) + .01, 4.6 * eio(E.camara) * (1 + E.racha * .12) + .01, 1);
  CAMARA.material.emissiveIntensity = 1.35 + .3 * E.gas * Math.sin(t * 9) + E.racha * .5;
  MAT_CAM_LUZ.opacity = i === 2 && t > nome(2, 'camara') ? .7 + .3 * Math.sin(t * 7) : 0; CAM_LUZ.scale.copy(CAMARA.scale);
  GAS.forEach((m, k) => { m.visible = E.gas > .01 && E.camara > .5; if (!m.visible) return; const q = (t * (.25 + E.racha * .5) + k / GAS.length) % 1, a = hs(k) * 6.28, r = .2 + hs(k + 3) * .75;
    m.position.set(Math.cos(a) * r * 9 * CAMARA.scale.x / 10, -10 + lerp(-3.6, 3.8, q) * CAMARA.scale.y / 4.6, .07); m.scale.setScalar((.5 + hs(k + 7) * .8) * E.gas * (1 + E.racha * .5)); });
  RACHAS.forEach((g, k) => { const f = cl(E.racha * 1.4 - k * .08); g.visible = f > .01; g.tubo.geometry.setDrawRange(0, Math.floor(f * 24) * 24); });
  // chaminé
  CHAMINE.visible = E.chamine > .01; CHAMINE.scale.y = Math.max(.01, 26.2 * eio(E.chamine)); CHAMINE_PAREDE.visible = CHAMINE.visible; CHAMINE_PAREDE.scale.y = CHAMINE.scale.y / 26.2 + .001;
  brilha(CHAMINE.material, 1, t, 0xff7a1a, i === 5 && t > nome(5, 'chamine') ? 2.2 : 1.5);
  LAGO_LAVA.visible = E.chamine > .95; brilha(LAGO_LAVA.material, 1, t, 0xff6a10, 1.6);
  MAT_CRAT.opacity = i === 8 && t > nome(8, 'cratera') ? .7 + .3 * Math.sin(t * 7) : 0;
  // lava pela encosta
  LAVAS.forEach((m, k) => { const f = cl(E.lava * 1.3 - k * .1); m.visible = f > .01; m.geometry.setDrawRange(0, Math.floor(f * 80) * 48); });
  brilha(MAT_LAVA, 1, t, 0xff7a1a, i === 7 && t > nome(7, 'lava') ? 2.2 : 1.5);
  // camadas novas: aparecem quentes e esfriam
  CAMADAS.forEach((g, k) => { const f = cl(E.camadas - k); g.visible = f > .01; g.scale.y = Math.max(.01, eio(cl(f * 2))); const frio = cl(f * 1.6 - .4); MAT_CAMADA[k].color.setHex(frio > .9 ? [0x2f2a28, 0x3a3432, 0x26221f][k] : 0xff6a10).lerp(new THREE.Color(0x2f2a28), frio);
    MAT_CAMADA[k].emissiveIntensity = 1.3 * (1 - frio); });
  CONE_LINHA.material.opacity = E.cone;
  // fonte de lava, bombas e cinza
  const topo = V(0, 24, 0);
  FONTE.forEach((m, k) => { m.visible = E.erup > .05 && i !== 9 && i !== 10; if (!m.visible) return; const q = (t * .7 + k / FONTE.length) % 1, a = hs(k) * Math.PI, h = (10 + hs(k + 2) * 10) * E.erup;
    m.position.copy(parabola(topo, V(Math.cos(a) * 9 * E.erup, h * 1.6, -Math.abs(Math.sin(a)) * 6), h * .9, q)); m.position.y = Math.max(m.position.y, 18); });
  BOMBAS.forEach((m, k) => { m.visible = E.explode > .01 && i <= 10; if (!m.visible) return; const q = (t * .45 + k / BOMBAS.length) % 1, a = hs(k) * Math.PI;
    m.position.copy(parabola(topo, V(Math.cos(a) * 38, 70 + hs(k + 3) * 30, -Math.abs(Math.sin(a)) * 20), 85, q)); m.rotation.set(t * 3 + k, t * 2, 0); });
  CINZA.forEach((m, k) => { m.visible = E.nuvem > .01; if (!m.visible) return; const f = hs(k), alt = 26 + f * 120 * E.nuvem, larg = 4 + f * f * 55 * E.nuvem;
    const a = hs(k + 3) * 6.28; m.position.set(Math.cos(a) * larg * hs(k + 5) + Math.sin(t * .3 + k) * 2, alt + Math.sin(t * .5 + k) * 1.5, -Math.abs(Math.sin(a)) * larg * hs(k + 5) - 4); m.scale.setScalar((3 + f * 12) * Math.min(1, E.nuvem * 2.5)); m.rotation.set(t * .1 + k, k, 0); });
  FUMACA.forEach((m, k) => { m.visible = E.erup > .01 && E.nuvem < .2; if (!m.visible) return; const q = (t * .12 + k / FUMACA.length) % 1; m.position.set(Math.sin(k * 3) * 2 + q * 18, 26 + q * 40, -4 - q * 8); m.scale.setScalar(3 + q * 9); m.material.opacity = .5 * Math.sin(q * Math.PI) * Math.max(.4, E.erup); });
  // avião que dá meia-volta (10)
  AVIAO.visible = i === 10; if (AVIAO.visible) { const q = seg(t, 10, 0, 1), vira = seg(t, 10, .45, .75); const ang = Math.PI * vira; const x = lerp(-70, -24, eio(cl(q / .55))) - (q > .55 ? (q - .55) * 90 : 0) * vira;
    AVIAO.position.set(x, 95 + 6 * Math.sin(vira * Math.PI), -40 + 30 * Math.sin(vira * Math.PI)); AVIAO.rotation.set(Math.sin(vira * Math.PI) * .6, ang, 0); }
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set((hs(k + 2) - .5) * 90, 5 + hs(k + 5) * 40, 4); m.scale.setScalar(Math.sin(f * Math.PI) * 2.4 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  LUZ_LAVA.intensity = (E.erup + E.lava) * 160;
  // setas de força
  SETAS_F.forEach(g => { g.visible = false; g.rotation.set(0, 0, 0); });
  const S2 = (k, x, y, esc, rz = 0) => { const g = SETAS_F[k]; g.visible = true; g.scale.setScalar(esc); g.position.set(x, y, .3); g.rotation.set(0, 0, rz); };
  if (i === 1 && L > .1) [0, 1, 2].forEach(k => S2(k, (k - 1) * 9, YC0 + 22 + ((t * 2 + k) % 3), 3, Math.PI));
  if (i === 4 && L > .1) [0, 1, 2, 3].forEach(k => S2(k, (k - 1.5) * 4.5, -6.4 + Math.abs(Math.sin(t * 6 + k)) * .5, 2, Math.PI));
  if (i === 9 && L > .45) [0, 1].forEach(k => S2(k, (k ? 5 : -5), 34 + ((t * 8 + k * 4) % 10), 4, Math.PI));
  // seta da peça apresentada
  let alvo = null, esc = 3;
  if (i === 0 && t > nome(0, 'magma')) alvo = V(0, YC0 + 18, .4);
  if (i === 2 && t > nome(2, 'camara')) alvo = V(0, -5, .4);
  if (i === 5 && t > nome(5, 'chamine')) alvo = V(2.6, 8, .4), esc = 2.4;
  if (i === 7 && t > nome(7, 'lava')) alvo = V(-15, 14.5, .6);
  if (i === 8 && t > nome(8, 'cratera')) alvo = V(0, 26, .4);
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .6, 0)); SETA_P.scale.setScalar(esc); SETA_P.rotation.set(0, 0, i === 5 ? Math.PI / 2 : 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[36, -32, -34, .1], [52, -22, -24, .08], [34, -8, -9, .1], [18, -8, -9.5, -.15], [48, -2, -2, .12], [72, 5, 6, .08], [64, 22, 26, .18], [72, 18, 14, .5],
  [30, 31, 23, .25], [100, 34, 38, .15], [170, 55, 62, .2], [78, 12, 10, .05], [105, 18, 8, 0], [125, 36, 14, .4], [135, 42, 16, -.2]];
function fx(t, A) { }
