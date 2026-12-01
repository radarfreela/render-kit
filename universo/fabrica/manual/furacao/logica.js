// ---------- FURACÃO · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
// setas deitadas (apontam no plano do mar): pai gira em y, filho aponta para +x
const SETAS_H = [...Array(10)].map(() => { const p = new THREE.Group(), g = seta(); p.add(g); g.visible = true; g.rotation.z = Math.PI / 2; MUNDO.add(p); p.visible = false; return p; });
const SETAS_V = [...Array(6)].map(() => { const g = seta(); MUNDO.add(g); g.visible = false; return g; });
const nome = (i, p) => tAbs(i, p) - .15;
const ang = t => .1 * t + .22 * Math.max(0, t - T0[5]) + .25 * Math.max(0, t - T0[6]);
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const quente = i === 0 ? seg(t, 0, .1, .8) : i <= 10 ? 1 : i === 11 ? 1 - seg(t, 11, .2, .8) : 0;
  const vapor = i === 1 ? seg(t, 1, .1, .5) : i >= 2 && i <= 5 ? 1 : i === 10 ? 1 : 0;
  const torre = i < 2 ? 0 : i === 2 ? seg(t, 2, 0, .55) : 1;
  const calor = i === 2 ? seg(t, 2, .5, .7) : 0;
  const entra = i === 3 ? seg(t, 3, .05, .3) : i === 4 ? 1 : i === 5 ? 1 - seg(t, 5, .5, .8) : i === 10 ? seg(t, 10, .3, .5) : 0;
  const curva = i < 4 ? 0 : i === 4 ? seg(t, 4, .3, .7) : 1;
  const giro = i < 4 ? 0 : i === 4 ? seg(t, 4, .45, 1) : 1;
  const tam = i < 5 ? .55 : i === 5 ? lerp(.55, 1, seg(t, 5, .2, .9)) : i === 11 ? 1 - .35 * seg(t, 11, .3, 1) : i >= 12 ? .65 - .2 * seg(t, 12, 0, .8) : 1;
  const parede = i < 5 ? 0 : i === 5 ? seg(t, 5, .5, 1) : 1;
  const desce = i === 8 ? seg(t, 8, .1, .35) : 0;
  const vel = i === 9 ? seg(t, 9, .1, .7) : 0;
  const terra = i === 11 ? seg(t, 11, .05, .7) : i >= 12 ? 1 : 0;
  const fim = i >= 12 ? seg(t, 12, .3, .7) : 0;
  return { i, L, quente, vapor, torre, calor, entra, curva, giro, tam, parede, desce, vel, terra, fim };
}
const FOCO = [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [6, 0], [10, 0], [10, 0]];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.set(-lerp(k0[0], k1[0], f), 0, -lerp(k0[1], k1[1], f)); }
  marTex.offset.set(t * .004, t * .002);
  // tempestade anda para a terra
  const cx = 11.5 * eio(E.terra); TEMP.position.x = cx;
  MAT_CALOR.opacity = E.quente * (.55 + .2 * Math.sin(t * 3)) * (i === 10 ? 1.4 : 1); CALOR.scale.setScalar(.6 + .7 * E.tam);
  // termômetro
  TERMO.visible = i === 0 || (i === 1 && L < .3); TERMO.position.set(.2, -.3, 2.6); TERMO.rotation.y = .25; TERMO.col.scale.y = .3 + 1.5 * eio(seg(t, 0, 0, .55));
  // vapor subindo do mar
  VAPOR.forEach((m, k) => { m.visible = E.vapor > .01 && E.terra < .3; if (!m.visible) return; const q = (t * .35 + hs(k)) % 1, a = hs(k + 2) * 6.28, r = .3 + hs(k + 4) * 2.6 * (.6 + .4 * E.tam);
    m.position.set(Math.cos(a + ang(t)) * r * (1 - q * .5), .2 + q * 3.6, Math.sin(a + ang(t)) * r * (1 - q * .5)); m.scale.setScalar((.6 + q * 1.2) * E.vapor); m.material.opacity = .75 * Math.sin(q * Math.PI); });
  CALORES.forEach((m, k) => { m.visible = E.calor > .01 && E.calor < .999 || (i === 2 && L > .5); if (!m.visible) return; const q = (t * .5 + hs(k)) % 1, a = hs(k + 1) * 6.28, r = .6 + hs(k + 3) * 1.4;
    m.position.set(Math.cos(a) * r, 3.6 + q * 3, Math.sin(a) * r); m.scale.setScalar(1 + q); m.material.opacity = .9 * (1 - q); });
  // nuvens: torre no centro → espiral com quatro braços
  const A = ang(t), tg = eio(E.giro), tw = eio(E.torre), sc = E.tam;
  PUFS.forEach((m, k) => { const s = m.s, aT = hs(k + 7) * 6.28, rT = .3 + hs(k + 9) * 1.3, yT = 3.2 + hs(k + 13) * 2.4;
    const aS = m.arm * Math.PI * 2 / BRACOS + s * 2.7 + A, rS = (2 + s * 7) * sc, yS = 3.4 + (1 - s) * 1.3 + Math.sin(k) * .3;
    const torreP = V(Math.cos(aT + A * .5) * rT, yT * (.3 + .7 * tw), Math.sin(aT + A * .5) * rT), espP = V(Math.cos(aS) * rS, yS, Math.sin(aS) * rS);
    m.position.lerpVectors(torreP, espP, tg); const esc = lerp(.55 + hs(k + 3) * .5, (.75 + (1 - s) * .9) * m.r0 * (.6 + .4 * sc) * 1.05, tg) * tw * (k < 60 || tg > .05 ? 1 : 0);
    m.scale.set(Math.max(.01, esc), Math.max(.01, esc * .6), Math.max(.01, esc)); m.visible = esc > .02; m.rotation.y = k; });
  PAREDE.forEach((m, k) => { const f = cl(E.parede * 1.4 - m.v * .4); m.visible = f > .01; if (!m.visible) return; const a = m.a + A * 1.6, r = (1.7 + m.v * .4) * sc, nivel = k % 3;
    m.position.set(Math.cos(a) * r, .9 + nivel * 1.8 * f, Math.sin(a) * r); m.scale.set(1.05 * sc, (1.1 + m.v * .6) * sc * f, 1.05 * sc); });
  MAT_PAR_LUZ.opacity = i === 7 && t > nome(7, 'parede') ? .7 + .3 * Math.sin(t * 7) : 0; PAR_LUZ.scale.setScalar(sc);
  MAT_OLHO.opacity = i === 8 && t > nome(8, 'olho') - .1 ? .75 + .25 * Math.sin(t * 7) : 0; OLHO_LUZ.scale.setScalar(1.5 * sc);
  // chuva embaixo das bandas
  GOTAS.forEach((m, k) => { m.visible = E.giro > .5 && E.fim < .5; if (!m.visible) return; const q = (t * 1.4 + hs(k)) % 1, a = hs(k + 1) * 6.28 + A, r = (2.3 + hs(k + 2) * 6) * sc;
    m.position.set(Math.cos(a) * r, 3.2 - q * 3.2, Math.sin(a) * r); });
  // vento: riscos e coqueiros dobrando; telhados voando quando chega na terra
  const forte = i === 9 ? E.vel : i === 11 ? seg(t, 11, .3, .6) : 0;
  VENTO.forEach((m, k) => { m.material.opacity = forte * .7; const q = (t * 1.8 + hs(k)) % 1, a = hs(k + 3) * 6.28 + A * 2, r = 2.5 + hs(k + 5) * 7;
    m.position.set(cx + Math.cos(a) * r, .6 + hs(k + 7) * 3, Math.sin(a) * r); m.rotation.y = -a + Math.PI / 2; m.scale.x = .5 + q; });
  COQUEIROS.forEach((g, k) => { const b = (i === 9 ? .25 * E.vel : 0) + forte * .55 * (i === 11 ? 1 : 0) + .04 * Math.sin(t * 2 + k); g.rotation.z = b + Math.sin(t * 9 + k) * .06 * forte; g.copa.rotation.z = b * .6; });
  TELHAS.forEach((tl, k) => { const q = i === 11 ? seg(t, 11, .55 + k * .05, .95) : i > 11 ? 1 : 0; tl.position.set(-q * 6 * (k % 2 ? 1 : .8), 1.05 + q * 5 - q * q * 2, q * (k - 1.5)); tl.rotation.set(q * 6, Math.PI / 4 + q * 4, q * 3); tl.visible = q < .98; });
  // velocímetro
  VELO.visible = i === 9; { const f = new THREE.Vector3(); C.getWorldDirection(f); const up = V(0, 1, 0); VELO.position.copy(C.position).add(f.multiplyScalar(10)).add(up.multiplyScalar(1.1)).sub(MUNDO.position); } VELO.scale.setScalar(1.1); VELO.lookAt(C.position.x - MUNDO.position.x, C.position.y, C.position.z); VELO.pont.rotation.z = Math.PI - Math.PI * .96 * eio(E.vel) + Math.sin(t * 20) * .02 * E.vel;
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(cx + (hs(k + 2) - .5) * 14, 1 + hs(k + 5) * 6, (hs(k + 7) - .5) * 10); m.scale.setScalar(Math.sin(f * Math.PI) * 3 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // setas: ar entrando na base (reto, depois em curva), ar subindo e descendo no olho
  SETAS_H.forEach(p => p.visible = false); SETAS_V.forEach(g => g.visible = false);
  if (E.entra > .01) SETAS_H.slice(0, 8).forEach((p, k) => { const a0 = k / 8 * Math.PI * 2 + (E.curva > 0 ? A * .5 : 0), q = (t * .5 + k * .37) % 1, r = lerp(5.5, 2.2, q);
    p.visible = true; const dv = .85 * eio(E.curva); p.position.set(Math.cos(a0) * r + cx, .5, Math.sin(a0) * r); p.rotation.set(0, Math.PI - a0 - dv, 0); p.scale.setScalar(.85 * Math.min(1, E.entra * 2)); });
  if ((i === 2 || i === 10) && L > .2) SETAS_V.slice(0, 3).forEach((g, k) => { g.visible = true; g.scale.setScalar(1.2); g.rotation.set(0, 0, Math.PI); const a = k / 3 * 6.28; g.position.set(Math.cos(a) * 1.4, 1.2 + ((t * 1.2 + k * .3) % 1) * 2.4, Math.sin(a) * 1.4 + 1); });
  if (i === 8 && E.desce > .01) SETAS_V.slice(0, 3).forEach((g, k) => { g.visible = true; g.scale.setScalar(1.1); g.rotation.set(0, 0, 0); const a = k / 3 * 6.28 + 1; g.position.set(Math.cos(a) * .5, 4.6 - ((t * 1.2 + k * .3) % 1) * 3.4, Math.sin(a) * .5); });
  // seta da peça apresentada
  let alvo = null, esc = 1.6;
  if (i === 6 && t > nome(6, 'bandas')) alvo = V(Math.cos(A + 2) * 6 * E.tam, 6.6, Math.sin(A + 2) * 6 * E.tam), esc = 2.4;
  if (i === 7 && t > nome(7, 'parede')) alvo = V(1.8, 7.8, 1.2);
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(cx, Math.abs(Math.sin(t * 5)) * .4, 0)); SETA_P.scale.setScalar(esc); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[11, 2.4, 1.8, .25], [12, 2.2, 2, .08], [15, 3.4, 3.2, .2], [18, 6, 1.4, .45], [12, 38, 0, .5], [14, 48, 0, .9], [12, 62, 0, 1.3], [26, 24, 3, 1.6],
  [4, 30, 0, 1.8], [24, 7, 6, .9], [28, 11, 2, .3], [26, 16, 1, .2], [24, 16, 1, -.2], [12, 46, 0, .5]];
function fx(t, A) { }
