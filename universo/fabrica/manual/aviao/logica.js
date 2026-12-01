// ---------- AVIÃO · animação fala a fala ----------
const SETAS = [...Array(4)].map(() => { const g = seta(); MUNDO.add(g); g.scale.setScalar(.6); return g; });
const SETA_P = seta(); MUNDO.add(SETA_P);
function vel(t) { const i = fala(t);
  return [lerp(0, 8, seg(t, 0, .2, 1)), 15, 15, 17, 7, lerp(7, 20, seg(t, 5, .3, .8)), 20, 20, 20, 20, 20, lerp(20, 8, seg(t, 11, 0, .6)), 8, lerp(8, 0, seg(t, 13, .45, 1)), 0, 0][i] ?? 0; }
const DESL = []; { let s = 0; for (let u = 0; u < FIM[FIM.length - 1] + 1; u += .05) { DESL.push(s); s += vel(u) * .05; } }
const desl = t => { const k = Math.max(0, t / .05), j = Math.floor(k); return DESL[Math.min(j, DESL.length - 1)] + (k - j) * .05 * vel(t); };
const md = (x, n) => ((x % n) + n) % n;
function estado(t) {
  const i = fala(t), L = loc(t, i);
  let chao = 0; if (i === 3) chao = -42 * seg(t, 3, .2, .85); if (i >= 4 && i <= 10) chao = -42; if (i === 11) chao = lerp(-42, -9, seg(t, 11, .1, 1)); if (i === 12) chao = lerp(-9, -2.2, seg(t, 12, 0, 1)); if (i === 13) chao = lerp(-2.2, 0, seg(t, 13, 0, .45));
  const asa = i < 2 ? 0 : i === 2 ? seg(t, 2, .1, .55) : 1;
  const turb = i < 5 ? 0 : i === 5 ? seg(t, 5, .05, .35) : 1;
  const cauda = i < 7 ? 0 : i === 7 ? seg(t, 7, .05, .4) : 1;
  const bal = i === 6 ? seg(t, 6, .1, .35) : i === 7 ? 1 - seg(t, 7, .35, .7) : 0;
  const ail = i === 9 ? Math.sin(seg(t, 9, .25, .95) * Math.PI) : 0;
  const prof = i === 10 ? Math.sin(seg(t, 10, .3, 1) * Math.PI * 2) : 0;
  const flap = i < 12 ? 0 : i === 12 ? seg(t, 12, .1, .5) : i === 13 ? 1 : i === 14 ? 1 - seg(t, 14, .2, .6) : 0;
  const cai = i === 4 ? seg(t, 4, .1, .7) * (1 - 0) : i === 5 ? 1 - seg(t, 5, .35, .8) : i === 11 ? .6 * seg(t, 11, .2, .7) : i === 12 ? .6 * (1 - seg(t, 12, .3, .8)) : 0;
  const sobe = i === 3 ? seg(t, 3, .15, .4) * (1 - seg(t, 3, .8, 1)) : 0;
  const fim = i >= 14 ? seg(t, 14, 0, .3) : 0;
  return { i, L, chao, asa, turb, cauda, bal, ail, prof, flap, cai, sobe, fim, v: vel(t), d: desl(t) };
}
const brilha = (mat, f, t, cor = 0xff7a1a) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const FOCO = [0, .4, 0, -.3, 0, .6, 0, -5.2, 3.3, 0, -5.2, 0, -1.4, 0, 0, 0];
const MAT_AIL = AILERONS[0].children[0].material, MAT_FLAP = FLAPS[0].children[0].material, MAT_PROF = PROFUNDORES[0].children[0].material;
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = eio((t - T0[i]) / 2.2); MUNDO.position.x = -lerp(k0, k1, i === 0 ? 1 : f); }
  // mundo passando: pista, nuvens
  CHAO.position.y = E.chao; CHAO.visible = E.chao > -41;
  FAIXAS.forEach((m, k) => m.position.x = md(-60 + k * 4 - E.d, 120) - 60);
  LUZES.forEach((m, k) => m.position.x = md(-80 + (k >> 1) * 8 - E.d, 160) - 80);
  MAR.position.y = Math.min(E.chao + 20, -12); MAR.visible = true; PUFS.forEach(b => b.position.x = md(b.userData.x0 - E.d * .6, 140) - 70);
  PERTO.forEach(g => { g.visible = E.chao < -20; g.position.set(md(g.userData.x0 - E.d * 1.1, 120) - 60, g.userData.y, g.userData.z); });
  // avião: balanço, mergulho, curva
  const b = E.bal; AVIAO.position.y = -1.6 * E.cai + 1.2 * E.sobe + Math.sin(t * 4) * .2 * b;
  AVIAO.rotation.set(Math.sin(t * 3.1) * .35 * b - .5 * E.ail, Math.sin(t * 2.3) * .4 * b, Math.sin(t * 2.7) * .25 * b + .16 * E.sobe - .12 * E.cai + .12 * E.prof);
  if (i >= 14 || (i === 13 && L > .45)) AVIAO.rotation.set(0, 0, 0);
  RODAS.visible = !(i >= 4 && i <= 10); RODAS.children.forEach(r => { if (r.userData.roda) r.rotation.y = -E.d * 2; });
  HELICE.visible = i < 5 || (i === 5 && L < .3); HELICE.rotation.x = t * (i === 0 ? 5 + 25 * L : 30); HELICE.scale.setScalar(i === 5 ? 1 - seg(t, 5, 0, .3) : 1);
  ASAS.forEach((g, k) => { const s = k ? -1 : 1; g.visible = E.asa > .01; g.position.z = s * (.85 + (1 - ebk(E.asa)) * 9); });
  brilha(MAT_ASA, i === 2 && L > .6 ? 1 : 0, t, 0xffa21f);
  TURBINAS.forEach((g, k) => { g.visible = E.turb > .01; g.position.y = -1.25 - (1 - ebk(E.turb)) * 3; g.userData.fan.rotation.x = t * 30; });
  brilha(MAT_TURB, i === 5 && L > .6 ? 1 : 0, t, 0xffa21f);
  CAUDA.visible = E.cauda > .01; CAUDA.position.x = XF0 - 1.6 - (1 - ebk(E.cauda)) * 8; brilha(MAT_CAUDA, i === 7 && L > .55 ? 1 : 0, t, 0xffa21f);
  AILERONS.forEach((a, k) => a.rotation.z = (k ? -1 : 1) * .55 * E.ail); brilha(MAT_AIL, i === 9 && L > .25 ? 1 : 0, t, 0xffa21f);
  PROFUNDORES.forEach(p => p.rotation.z = -.5 * E.prof); brilha(MAT_PROF, i === 10 && L > .3 ? 1 : 0, t, 0xffa21f);
  FLAPS.forEach(f => { f.position.x = lerp(-1.95, -2.6, E.flap); f.rotation.z = .55 * E.flap; }); brilha(MAT_FLAP, i === 12 && L > .5 ? 1 : 0, t, 0xffa21f);
  // ar sobre a asa (3, 13), jato das turbinas, linhas de velocidade, poeira
  const ay = AVIAO.position.y;
  AR.forEach((m, k) => { m.visible = (i === 3 || i === 12 || i === 13) && E.asa > .99; if (!m.visible) return; const q = (t * .7 + k / 60) % 1, z = 1.4 + (k % 6) * .8, cima = k % 3 !== 0;
    const x = lerp(3.4, -4.2, q), u = cl((1.0 - x) / 2.6); let y = -.55 + (cima ? .35 + .22 * Math.sin(Math.PI * Math.pow(u, .7)) : -.25);
    if (x < -1.6) y -= (-1.6 - x) * (i === 3 ? .5 : .7); m.position.set(x, y + ay, z); m.rotation.z = x < -1.6 ? .45 : 0; m.material.opacity = .85 * Math.sin(q * Math.PI); });
  JATO.forEach((m, k) => { m.visible = E.turb > .99 && i >= 5 && i <= 12; if (!m.visible) return; const q = (t * 1.6 + k / 40) % 1, s = k % 2 ? -1 : 1;
    if (k % 4 < 2) { m.position.set(2.8 - q * 1.6, -1.25 + ay + Math.cos(k * 2.4) * .4 * (1 - q), s * 2.8 + Math.sin(k * 2.4) * .4 * (1 - q)); m.scale.setScalar(.6); }
    else { m.position.set(-.4 - q * 6, -1.25 + ay + Math.cos(k) * .1 * q, s * 2.8 + Math.sin(k) * .1 * q); m.scale.setScalar(1 + q * 2); m.material.opacity = .6 * (1 - q); } });
  VEL.forEach((m, k) => { const f = cl(E.v / 20); m.visible = f > .05 && k < 30 * f; if (!m.visible) return; m.position.set(md(20 - (t * 30 + k * 9.7), 40) - 20, -2 + hs(k) * 5 + ay, -3 + hs(k + 3) * 9); });
  POEIRA.forEach((m, k) => { m.visible = (i === 1 || i === 2 || (i === 13 && L > .4 && L < .8)); if (!m.visible) return; const q = (t * 1.2 + k / 20) % 1; m.position.set(-1 - q * 6, -1.5 + q * .8, (hs(k) - .5) * 2); m.scale.setScalar(1 + q * 3); m.material.opacity = .45 * (1 - q); });
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-6 + hs(k + 2) * 12, -1 + hs(k + 5) * 4, -5 + hs(k + 7) * 10); m.scale.setScalar(Math.sin(f * Math.PI) * 1.8 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // setas: 1 = não sai do chão; 3 = sustentação; 4/11 = cai; 8 = curva
  SETAS.forEach((g, k) => { g.visible = false; const q = Math.abs(Math.sin(t * 5 + k));
    if (i === 1 && L > .35 && k < 2) { g.visible = true; g.position.set(k ? -1 : 1.8, 1.5 + q * .1, .4); g.rotation.set(0, 0, 0); g.scale.setScalar(.7); }
    if (i === 3 && L > .25 && E.asa > .99) { g.visible = true; g.position.set(-.3 - k * .2, .4 + q * .15 + ay, 1.6 + k * 1.1); g.rotation.set(0, 0, Math.PI); g.scale.setScalar(.75); }
    if ((i === 4 || i === 11) && L > .2 && k < 2) { g.visible = true; g.position.set(k ? -1.5 : 1.5, 1.8 + q * .1 + ay, .6); g.rotation.set(0, 0, 0); g.scale.setScalar(.7); }
    if (i === 8 && k < 2) { g.visible = true; g.position.set(4.5 + k * .9, .6 + ay, .3 + k * .9); g.rotation.set(0, 0, Math.PI / 2 + k * .6); g.scale.setScalar(.55); } });
  const alvo = i === 2 && L > .6 ? V(-.3, 1.0 + ay, 3.4) : i === 5 && L > .6 ? V(.6, .1 + ay, 2.8) : i === 7 && L > .55 ? V(XF0 - 2.4, 3.6 + ay, 0) : i === 9 && L > .35 ? V(-1.6, 1.0 + ay, 5.25)
    : i === 10 && L > .3 ? V(XF0 - 2.4, 1.6 + ay, 1.2) : i === 12 && L > .5 ? V(-1.9, .5 + ay, 2.4) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .12, 0)); SETA_P.scale.setScalar(.7); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[24, 2, -.2, .55], [20, .3, -.6, .8], [28, 7, -.3, 1.1], [15, 2.2, -.3, .35], [22, 3, -.5, .6], [12, -1.4, -1.2, .95], [25, 4, 0, .9], [13, 2.6, .9, -.6],
  [9, 2.8, .1, .25], [26, 8, 0, -1.25], [11, 3, .6, -.9], [22, 1.6, -.6, .5], [13, 5, -.6, .3], [24, 1.0, -.8, .65], [28, 4, -.2, .9], [30, 5, -.2, -.35]];
function fx(t, A) { }
