// ---------- SUBMARINO · animação fala a fala ----------
const SETAS = [...Array(10)].map(() => { const g = seta(); MUNDO.add(g); g.scale.setScalar(.5); return g; });
const SETA_P = seta(); MUNDO.add(SETA_P);
const SURF = 1.3, PISO = -18;
SUP.position.y = SURF; AREIA.position.y = PISO; FUNDO.position.y = PISO; NAVIO.position.y = SURF + .2; RAIOS.forEach(m => m.position.y = SURF - 13);
function prof(t) { const i = fala(t), L = loc(t, i);
  if (i <= 2) return 0; if (i === 3) return 8 * seg(t, 3, .35, 1); if (i === 4 || i === 5) return 8; if (i === 6) return lerp(8, 2, seg(t, 6, .3, 1));
  if (i === 7) return lerp(2, 14, seg(t, 7, 0, .4)); if (i >= 8 && i <= 12) return 14; if (i === 13) return lerp(14, 1.4, seg(t, 13, 0, .45)); return 1.4; }
function vel(t) { const i = fala(t); return i < 10 ? 0 : i === 10 ? 4 * seg(t, 10, .3, .7) : i <= 13 ? 4 : 1.5; }
const DESL = []; { let s = 0; for (let u = 0; u < FIM[FIM.length - 1] + 1; u += .05) { DESL.push(s); s += vel(u) * .05; } }
const desl = t => { const k = Math.max(0, t / .05), j = Math.floor(k); return DESL[Math.min(j, DESL.length - 1)] + (k - j) * .05 * vel(t); };
const md = (x, n) => ((x % n) + n) % n;
function estado(t) {
  const i = fala(t), L = loc(t, i);
  let lb = 0, lc = 0;                                         // água nos tanques (baixo, cima)
  if (i === 3) { lb = seg(t, 3, .15, .5); lc = seg(t, 3, .45, .8); } if (i === 4 || i === 5) { lb = lc = 1; }
  if (i === 6) { lc = 1 - seg(t, 6, .1, .45); lb = 1 - seg(t, 6, .35, .8); } if (i === 7) { lb = seg(t, 7, 0, .25); lc = seg(t, 7, .1, .35); } if (i >= 8 && i <= 12) { lb = lc = 1; }
  if (i === 13) { lc = 1 - seg(t, 13, 0, .25); lb = 1 - seg(t, 13, .1, .4); }
  const entra = (i === 3 && L > .1 && L < .85) || (i === 7 && L < .38) ? 1 : 0;
  const sai = (i === 6 && L > .08 && L < .85) || (i === 13 && L < .42) ? 1 : 0;
  const garrafas = i < 5 ? 0 : i === 5 ? seg(t, 5, .05, .35) : 1;
  const esmaga = i === 7 && L > .4 ? seg(t, 7, .4, .6) : 0;
  const grosso = i < 8 ? 0 : i === 8 ? seg(t, 8, .35, .7) : 1;
  const pressao = (i === 7 && L > .4) || i === 8 ? 1 : 0;
  const helice = i < 10 ? 0 : i === 10 ? seg(t, 10, .05, .3) : 1;
  const escuro = i < 11 ? 0 : i === 11 ? seg(t, 11, .05, .4) : i === 12 ? 1 : i === 13 ? 1 - seg(t, 13, 0, .5) : 0;
  const sonar = i === 12 && L > .1 ? 1 : 0;
  const peri = i < 13 ? 0 : i === 13 ? seg(t, 13, .45, .75) : i === 14 ? 1 - seg(t, 14, .6, 1) : 0;
  const fim = i >= 14 ? seg(t, 14, 0, .3) : 0;
  return { i, L, D: prof(t), d: desl(t), lb, lc, entra, sai, garrafas, esmaga, grosso, pressao, helice, escuro, sonar, peri, fim };
}
const brilha = (mat, f, t, cor = 0xff7a1a) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const FOCO = [-1.5, -1.5, -.6, -.6, -1.5, -1.5, -.6, -1, 0, -1.5, -6.0, -1, 2, 1.4, -1.5, -1.5];
const NEVOA = new THREE.Color(0x0a2c44), NEVOA_ESC = new THREE.Color(0x041626);
const bandaAgua = (m, f) => { const { y0, y1 } = m.userData, h = (y1 - y0) * cl(f); m.visible = h > .005; m.scale.y = Math.max(.001, h); m.position.y = y0 + h / 2; };
const bandaAr = (m, f) => { const { y0, y1 } = m.userData, h = (y1 - y0) * cl(1 - f); m.visible = h > .005; m.scale.y = Math.max(.001, h); m.position.y = y1 - h / 2; };
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = eio((t - T0[i]) / 2.2); MUNDO.position.x = -lerp(k0, k1, i === 0 ? 1 : f); }
  // profundidade: o mundo sobe quando o submarino desce
  AMB.position.y = E.D; const fundo = cl(E.D / 14);
  hemi.intensity = lerp(1.3, .75, fundo) * (1 - .35 * E.escuro); sol.intensity = lerp(1.8, .8, fundo) * (1 - .45 * E.escuro);
  S.fog.color.copy(NEVOA).lerp(NEVOA_ESC, .4 * fundo + .5 * E.escuro); S.fog.far = lerp(95, 70, fundo) - 15 * E.escuro;
  LUZ_SUB.intensity = E.escuro * 60;
  { const p = SUP.geometry.attributes.position; for (let k = 0; k < p.count; k++) p.setZ(k, SUP_POS[k * 3 + 2] + Math.sin(SUP_POS[k * 3] * .35 + t * 1.2) * .18 + Math.cos(SUP_POS[k * 3 + 1] * .3 + t) * .12); p.needsUpdate = true; }
  [...PEDRAS, ...CORAL, ...ALGAS].forEach(m => { m.position.x = md(m.userData.x0 - E.d, 120) - 60; }); ALGAS.forEach((m, k) => m.rotation.z = Math.sin(t * .8 + k) * .12);
  RAIOS.forEach((m, k) => { m.position.x = md(m.userData.x0 - E.d * .3, 72) - 36; m.material.opacity = (.07 + .03 * Math.sin(t * .7 + k)) * (1 - .8 * fundo) * (1 - E.escuro); });
  NAVIO.position.x = md(14 - E.d * .2, 80) - 30;
  PEIXES.forEach((g, k) => { const u = g.userData; g.position.set(md(u.x0 + t * u.v - E.d, 40) - 20, u.y + Math.sin(t + k) * .2 - E.D * 0 + (u.y < 0 ? 0 : 0), u.z); g.rotation.y = 0; g.children[1].rotation.y = Math.sin(t * 9 + k) * .4; });
  // submarino: boia, balança, esmaga
  SUB.position.y = (i <= 2 ? Math.sin(t * 1.3) * .06 : 0); SUB.rotation.z = (i === 3 ? -.06 * seg(t, 3, .3, .6) : 0) + (i === 6 ? .06 * seg(t, 6, .3, .6) : 0) + (i === 13 ? .07 * seg(t, 13, 0, .3) * (1 - seg(t, 13, .4, .6)) : 0);
  const sq = 1 - .1 * E.esmaga * (i === 7 ? (.6 + .4 * Math.sin(t * 9)) : 0); EXT.scale.set(1, sq, 1); PRES.scale.set(1, i === 7 ? 1 - .12 * E.esmaga * (.6 + .4 * Math.sin(t * 9)) : 1, 1);
  brilha(MAT_EXT, i === 7 && L > .45 ? .5 : 0, t, 0xff3a1a);
  ESP.forEach(b => b.scale.y = .06 + .2 * E.grosso); brilha(MAT_PRES, i === 8 && L > .6 ? 1 : 0, t, 0xffa21f); MAT_PRES.color.setHex(E.grosso > .5 ? 0xa86a3a : 0x8a9098);
  // tanques de lastro
  bandaAgua(LAS_B, E.lb); bandaAgua(LAS_C, E.lc); bandaAr(AR_B, E.lb); bandaAr(AR_C, E.lc);
  MAT_TQ_LUZ.opacity = (i === 2 && L > .5) ? .28 + .14 * Math.sin(t * 7) : 0; brilha(MAT_AR_T, (i === 1 && L > .3) ? .5 : 0, t, 0xffffff);
  VALVS.forEach((v, k) => { v.rotation.y = (E.entra || E.sai) ? .8 : 0; }); brilha(MAT_VALV, i === 3 && L < .4 ? 1 : 0, t, 0xffa21f);
  GARRAFAS.visible = E.garrafas > .01; GARRAFAS.position.y = (1 - ebk(E.garrafas)) * 3; brilha(MAT_GARRAFA, (i === 5 && L > .55) || (i === 6 && L < .4) ? 1 : 0, t, 0x9aff6a);
  HELICE.visible = E.helice > .01; HELICE.scale.setScalar(Math.max(.01, ebk(E.helice))); HELICE.rotation.x = i >= 10 ? t * 8 * cl(vel(t) / 4 + .2) : 0; brilha(MAT_HEL, i === 10 && L > .55 ? 1 : 0, t, 0xffa21f);
  brilha(MAT_SONAR, i === 12 && L > .55 ? 1 : 0, t, 0x6af0ff);
  PERI.visible = E.peri > .01; { const h = .1 + (SURF + E.D + .9 - (RO + 1.1)) * eio(E.peri); PERI.userData.tubo.scale.y = Math.max(.1, h); PERI.userData.cab.position.y = h; PERI.userData.cab.rotation.y = Math.sin(t * .8) * .8; }
  brilha(MAT_PERI, i === 13 && L > .7 ? 1 : 0, t, 0xffa21f);
  TELA.material.color.setHex(i === 12 ? (Math.sin(t * 6) > 0 ? 0xffd25a : 0x3aff9a) : 0x3aff9a);
  // água entrando/saindo, ar subindo pelos respiros, bolhas da hélice
  JORRO.forEach((m, k) => { m.visible = E.entra || E.sai; if (!m.visible) return; const q = (t * 1.4 + k / 40) % 1, v = VALVS[(k % 4) * 2]; const x = v.position.x + (k % 3 - 1) * .06;
    if (E.entra) m.position.set(x, -RO - .6 + q * .65, -.2); else m.position.set(x, -RO - q * .8, -.2 + (k % 2) * .1); m.material.color.setHex(E.entra ? 0x6fd0ff : 0x6fd0ff); });
  BOLHAS.forEach((m, k) => { m.visible = false; const q = (t * .6 + k / 60) % 1;
    if (E.entra && k < 24) { const v = VALVS[(k % 4) * 2 + 1]; m.visible = true; m.position.set(v.position.x + Math.sin(k) * .1, RO + q * 3, -.2 + Math.cos(k) * .1); return; }
    if (E.sai && k < 24) { m.visible = true; m.position.set(X0 + .9 + (k % 4) * 2.1, -RO - .2 - q * 1.2, -.2 + (k % 3) * .1); m.scale.setScalar(1.4); return; }
    if (i >= 10 && E.helice > .9 && k >= 24) { m.visible = true; const kk = k - 24; m.position.set(X0 - 3.6 - q * 6, Math.sin(kk * 2.4) * .5 * q + Math.sin(t * 3 + kk) * .05, Math.cos(kk * 2.4) * .5 * q); m.scale.setScalar(.6 + q); return; }
    if (i <= 1 && k < 10) { m.visible = true; m.position.set(-6 + hs(k) * 12, -3 + q * 4, -2 - hs(k + 2) * 3); } });
  // sonar: ondas saem do nariz, ecos voltam
  ONDAS.forEach((m, k) => { m.visible = E.sonar > 0; if (!m.visible) return; const f = (t * .5 + k / 5) % 1; m.position.set(X1 + 1.2, 0, 0); m.scale.setScalar(.5 + f * 14); m.material.opacity = .35 * (1 - f); });
  ECOS.forEach((m, k) => { m.visible = E.sonar > 0 && L > .35; if (!m.visible) return; const f = (t * .5 + k / 3) % 1, alvo = k === 0 ? NAVIO.position.clone().add(V(0, E.D, 0)) : V(X1 + 10 + k * 3, PISO + E.D + 1, -4);
    m.position.copy(alvo); m.scale.setScalar(.3 + f * 5); m.material.opacity = .4 * (1 - f); });
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-8 + hs(k + 2) * 14, -2 + hs(k + 5) * 4, .5 + hs(k + 7) * 2); m.scale.setScalar(Math.sin(f * Math.PI) * 1.6 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // setas: 1 = boia; 4 = como subir?; 7–8 = pressão em volta; 9 = parado
  SETAS.forEach((g, k) => { g.visible = false; const q = Math.abs(Math.sin(t * 5 + k));
    if (i === 1 && L > .2 && k < 3) { g.visible = true; g.position.set(-3 + k * 2.6, -RO - 1.6 - q * .15, .3); g.rotation.set(0, 0, Math.PI); g.scale.setScalar(.6); }
    if (i === 4 && L > .3 && k < 2) { g.visible = true; g.position.set(-1 + k * 2, RO + 2.4 + q * .15, .3); g.rotation.set(0, 0, Math.PI); g.scale.setScalar(.6); }
    if (E.pressao) { const a = k / 10 * 6.28, r = (i === 8 ? RO + .55 : RO + .5) + q * .12; g.visible = true; const x = -5 + (k % 5) * 2.2; const s = k < 5 ? 1 : -1; g.position.set(x, s * (r + .35), .35); g.rotation.set(0, 0, s > 0 ? 0 : Math.PI); g.scale.setScalar(.55); }
    if (i === 9 && k < 1) { g.visible = true; g.position.set(X1 + 2.6 + q * .2, 0, .2); g.rotation.set(0, 0, Math.PI / 2); g.scale.setScalar(.5); } });
  const alvo = i === 2 && L > .5 ? V(-.2, RO + .9, .2) : i === 5 && L > .55 ? V(X0 + 2.8, 1.25, -.3) : i === 8 && L > .6 ? V(.6, RI + .7, .2) : i === 10 && L > .55 ? V(X0 - 3.3, 1.6, 0)
    : i === 12 && L > .55 ? V(X1 + 1.1, 1.3, 0) : i === 13 && L > .7 ? V(1.4, SURF + E.D + 1.9, -.2) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .12, 0)); SETA_P.scale.setScalar(.6); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[34, 0, .3, .35], [30, 0, .2, .2], [20, .4, 0, .1], [24, -1, -.3, .25], [30, 1.5, 0, .5], [12, .8, .4, .15], [22, -.8, -.3, .3], [26, 2, 0, -.3],
  [15, .4, 0, .15], [30, 1.4, 0, .6], [15, .8, 0, -1.0], [26, 1, 0, .5], [34, 2.5, -.5, .7], [22, .6, 1.8, .35], [32, .6, .3, .5], [34, .8, .3, -.4]];
function fx(t, A) { }
