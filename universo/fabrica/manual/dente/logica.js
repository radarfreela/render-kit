// ---------- DENTE / CÁRIE · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS = [...Array(2)].map(() => { const g = seta(); MUNDO.add(g); g.scale.setScalar(.45); return g; });
// lugares das bactérias em cima da coroa (pousadas no esmalte)
const POUSO = [...Array(14)].map((_, k) => { const u = k / 13, x = -1.9 + u * 3.8, y = 2.5 + .9 * Math.sin(Math.PI * u) * (Math.abs(x) > .4 ? 1 : .55) + .25; return V(x * 1.05, y, .45 + (k % 3) * .25); });
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const bact = i < 3 ? (i === 0 ? seg(t, 0, .05, .3) * .6 : 0) : i === 3 ? seg(t, 3, 0, .3) : i <= 9 ? 1 : i === 10 ? 1 - seg(t, 10, .35, .8) : 0;
  const acucar = i === 0 ? 1 - seg(t, 0, .5, .8) : i === 4 ? 1 : 0;
  const acido = i === 4 ? seg(t, 4, .45, .7) : i === 5 || i === 6 ? 1 : 0;
  const placa = i === 5 ? seg(t, 5, .05, .5) : i >= 6 && i <= 9 ? 1 : i === 10 ? 1 - seg(t, 10, .3, .75) : 0;
  // cárie: 0 nada, ~.33 só no esmalte, ~.66 na dentina, 1 na polpa
  const carie = i === 6 ? seg(t, 6, .3, .9) * .33 : i === 7 ? .33 : i === 8 ? .33 + seg(t, 8, .2, .6) * .33 : i === 9 ? .66 + seg(t, 9, .05, .4) * .34 : i === 10 ? 1 - seg(t, 10, 0, .2) : 0;
  const dor = i === 8 ? seg(t, 8, .55, .7) * .55 : i === 9 ? .6 + .4 * seg(t, 9, .3, .5) : 0;
  const escova = i === 10 ? seg(t, 10, .2, .95) : 0;
  const fluor = i === 11 ? seg(t, 11, .1, .6) : i >= 12 ? .5 : 0;
  const fim = i >= 12 ? seg(t, 12, 0, .3) : 0;
  return { i, L, bact, acucar, acido, placa, carie, dor, escova, fluor, fim };
}
const FOCO = [[0, 1.6], [0, 1.2], [0, 0], [0, 2.2], [0, 2.4], [0, 2.4], [0, 2.4], [0, 2.4], [0, 1.9], [0, 1.2], [0, 2.4], [0, 2.0], [0, .6], [0, .2]];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.0); MUNDO.position.set(-lerp(k0[0], k1[0], f), -lerp(k0[1], k1[1], f), 0); }
  DENTE.rotation.y = Math.sin(t * .4) * .06;
  // camadas apresentadas
  const pis = (a) => a ? .6 + .4 * Math.sin(t * 7) : 0;
  LIN_ESM.material.opacity = pis(i === 0 && L > .55); LIN_DEN.material.opacity = pis(i === 1 && L > .5); LIN_POL.material.opacity = pis(i === 2 && L > .5);
  MAT_ESM.emissiveIntensity = i === 0 && L > .55 ? .25 + .15 * Math.sin(t * 7) : i === 11 || (i >= 12) ? .35 * E.fluor + .1 * Math.sin(t * 5) * E.fluor : 0;
  MAT_DENT.emissiveIntensity = i === 1 && L > .5 ? .25 + .12 * Math.sin(t * 7) : 0;
  MAT_POL.emissiveIntensity = (i === 2 && L > .3 ? .25 + .15 * Math.sin(t * 6) : 0) + E.dor * (.5 + .4 * Math.sin(t * 12));
  MAT_NERVO.color.setHex(E.dor > .1 ? 0xff3040 : 0xffe060);
  // dor
  MAT_DOR.opacity = E.dor * (.5 + .5 * Math.sin(t * 14)); DORES.forEach((m, k) => m.scale.setScalar(.9 + .15 * Math.sin(t * 10 + k)));
  ANEIS_DOR.forEach((a, k) => { const f = ((t * 1.4) + k * .5) % 1; a.material.opacity = E.dor * .6 * (1 - f); a.scale.setScalar(1 + f * 1.6); });
  // cárie
  const c = E.carie; CARIE.visible = CARIE_B.visible = c > .01;
  if (CARIE.visible) { const r = c < .33 ? .05 + c / .33 * .3 : c < .66 ? .35 + (c - .33) / .33 * .45 : .8 + (c - .66) / .34 * .15, cy = c < .33 ? 2.75 : c < .66 ? 2.75 - (c - .33) / .33 * .35 : 2.4 - (c - .66) / .34 * .45;
    const sy = c < .66 ? 1 : 1 + (c - .66) / .34 * .5; CARIE.position.y = CARIE_B.position.y = cy; CARIE.scale.set(r, r * sy, 1); CARIE_B.scale.set(r, r * sy, 1); }
  // placa
  MAT_PLACA.opacity = .78 * E.placa;
  // bactérias
  BACTS.forEach((g, k) => { g.visible = E.bact > .01 && (i >= 3 || k < 4); if (!g.visible) return; let p = POUSO[k].clone();
    if (i === 0) p = V(-2.6 + k * 1.7, 3.6 + Math.sin(t * 2 + k) * .2, 1.2);
    if (i === 9 && k < 4) { const f = seg(t, 9, .1, .5); p.lerp(V(-.3 + k * .2, 1.25 + (k % 2) * .25, .3), f); }
    if (i === 10) { const f = E.escova; p.add(V(0, f * 5 * (k % 2 ? 1 : .7), 1.5 * f)); }
    g.position.copy(p).add(V(0, Math.abs(Math.sin(t * 4 + k)) * .15, 0)); const comendo = (i === 4 && L > .25) || (i === 0 && L > .5); const s = Math.max(.01, eo(E.bact)) * (comendo ? 1 + .12 * Math.sin(t * 12 + k) : 1) * (i === 9 && k < 4 ? .6 : .82);
    g.scale.setScalar(s); g.rotation.set(0, Math.sin(t + k) * .4, Math.sin(t * 2 + k) * .15); g.userData.boca.scale.y = comendo ? .4 + .6 * Math.abs(Math.sin(t * 12 + k)) : 1; });
  // açúcar caindo / doce
  ACUCAR.forEach((m, k) => { m.visible = E.acucar > .01; if (!m.visible) return; const f = (t * .45 + hs(k)) % 1; const x = -2.4 + hs(k + 3) * 4.8;
    m.position.set(x, lerp(7.5, 3.0, f), .6 + hs(k + 9) * .6); if (i === 4 && f > .8) m.scale.setScalar((1 - (f - .8) / .2) * E.acucar); else m.scale.setScalar(E.acucar); m.rotation.set(t * 2 + k, t + k, 0); });
  // ácido saindo das bactérias e encostando no esmalte
  ACIDOS.forEach((m, k) => { m.visible = E.acido > .01; if (!m.visible) return; const f = (t * .6 + k / 20) % 1, b = POUSO[k % 14]; m.position.set(b.x + Math.sin(k) * .2, b.y + .2 - f * .55, b.z + .2); m.scale.setScalar(E.acido * (1 - f * .4)); });
  // gelo e bala na fala da dor
  const dd = i === 8 && L > .6 ? seg(t, 8, .6, .75) : 0; GELO.visible = dd > .01; BALA.visible = dd > .01;
  GELO.position.set(-1.6, 4.6 - .4 * dd, 1.2); GELO.scale.setScalar(Math.max(.01, ebk(dd))); GELO.rotation.set(t * .8, t, 0);
  BALA.position.set(1.6, 4.6 - .4 * dd, 1.2); BALA.scale.setScalar(Math.max(.01, ebk(dd))); BALA.rotation.set(0, t, Math.sin(t * 3) * .3);
  // escova varrendo a coroa
  ESCOVA.visible = E.escova > .01 && E.escova < .99; if (ESCOVA.visible) { const f = E.escova; ESCOVA.position.set(-3.0 + Math.sin(f * Math.PI * 5) * 2.2, 3.85 + Math.sin(f * Math.PI * 5) * .2, .9); ESCOVA.rotation.set(0, 0, -.12 * Math.sin(f * Math.PI * 5)); }
  // flúor
  FLUOR.forEach((m, k) => { m.visible = i === 11 && L > .05 && L < .8; if (!m.visible) return; const f = (t * .7 + hs(k)) % 1, a = k / 26 * Math.PI * 2; m.position.set(Math.cos(a) * (3.4 - 1.3 * f), 2.2 + Math.sin(a) * (2.2 - .9 * f), .5); m.scale.setScalar(1 - f * .6); m.rotation.set(t * 3, t * 2, 0); });
  ESCUDO.material.opacity = i === 11 ? .35 * E.fluor * (.6 + .4 * Math.sin(t * 5)) : 0;
  // ácido batendo e voltando no escudo (fala 11)
  if (i === 11 && L > .55) ACIDOS.forEach((m, k) => { if (k > 8) return; m.visible = true; const f = (t * .8 + k / 9) % 1, x = -1.6 + k * .4; m.position.set(x, 4.6 - Math.sin(f * Math.PI) * 1.1, .6); m.scale.setScalar(.9); });
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-3.2 + hs(k + 2) * 6.4, -1 + hs(k + 5) * 5.5, .8); m.scale.setScalar(Math.sin(f * Math.PI) * 1.8 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // setas: 7 = cárie só no esmalte; 9 = chegou no nervo
  SETAS.forEach((g, k) => { g.visible = false; const q = Math.abs(Math.sin(t * 5 + k));
    if (i === 7 && L > .2 && k === 0) { g.visible = true; g.position.set(.75, 3.4 + q * .12, .5); g.rotation.set(0, 0, .5); g.scale.setScalar(.4); }
    if (i === 9 && L > .35 && k < 2) { g.visible = true; g.position.set(k ? .9 : -.9, 2.1 + q * .12, .5); g.rotation.set(0, 0, k ? .6 : -.6); g.scale.setScalar(.4); } });
  const alvo = i === 0 && L > .55 ? V(-1.65, 3.55, .5) : i === 1 && L > .5 ? V(-1.15, 1.6, .5) : i === 2 && L > .5 ? V(0, 1.95, .5) : i === 5 && L > .45 ? V(1.15, 4.35, .7) : i === 6 && L > .6 ? V(0, 3.35, .5) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .12, 0)); SETA_P.scale.setScalar(.5); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[17, 1, 0, .15], [13, 1, 0, -.12], [13, .5, 0, .1], [12, 1.5, 0, -.15], [9, 1, 0, .12], [10, 1.5, 0, -.1], [7.5, 1, 0, .05], [7, .5, 0, -.08],
  [9, 1, 0, .1], [12, .5, 0, -.12], [11, 1.5, 0, .1], [11, 1, 0, -.1], [17, 1.5, 0, .2], [20, 2, 0, -.25]];
function fx(t, A) { }
