// ---------- CAMPO · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS_F = [...Array(4)].map(() => { const g = seta(); MUNDO.add(g); return g; });
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const traves = i === 0 ? seg(t, 0, .35, .65) : i <= 3 ? 1 : i < 9 ? 0 : i === 9 ? seg(t, 9, .6, .8) : 1;
  const chuva = i === 1 ? seg(t, 1, .4, .55) : i === 3 ? 1 : i === 8 ? (L < .9 ? 1 : 1 - seg(t, 8, .9, 1)) : 0;
  const lama = i === 1 ? seg(t, 1, .55, .8) : 0;
  const crown = i < 2 ? 0 : i === 2 ? seg(t, 2, .08, .5) : 1;
  const lago = i === 3 ? seg(t, 3, .25, .85) : 0;
  const valas = i < 4 ? 0 : i === 4 ? seg(t, 4, .04, .3) : 1;
  const drenos = i < 4 ? 0 : i === 4 ? seg(t, 4, .3, .6) : 1;
  const entope = i === 5 ? seg(t, 5, .25, .85) : 0;
  const brita = i < 6 ? 0 : i === 6 ? seg(t, 6, .05, .6) : 1;
  const areia = i < 7 ? 0 : i === 7 ? seg(t, 7, .05, .5) : 1;
  const grama = i < 9 ? 0 : i === 9 ? seg(t, 9, .05, .55) : 1;
  const careca = i === 10 ? seg(t, 10, .2, .75) : i === 11 ? 1 - seg(t, 11, .6, .95) : 0;
  const costura = i === 11 ? seg(t, 11, .08, .6) : i > 11 ? 1 : 0;
  const seco = i === 12 ? seg(t, 12, .1, .6) : i === 13 ? 1 - seg(t, 13, .45, .95) : 0;
  const asp = i < 13 ? 0 : 1;
  const fim = i >= 14 ? seg(t, 14, 0, .3) : 0;
  return { i, L, traves, chuva, lama, crown, lago, valas, drenos, entope, brita, areia, grama, careca, costura, seco, asp, fim };
}
const brilha = (mat, f, t, cor = 0xff7a1a, k = 1) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * k * (.45 + .35 * Math.sin(t * 7)); };
const espalha = (lista, f) => lista.forEach((m, k) => { const g = cl(f * (NSG + 2) - k); m.visible = g > .01; m.scale.y = Math.max(.01, ebk(g)); });
const FOCO = [[0, -14], [1, -8], [0, -2], [0, -14], [4, -1], [4.5, -.5], [3, -2], [3, -2], [3, -.5], [0, -10], [0, -5], [3, -.3], [0, -15], [7, -8], [0, -20], [0, -20]];
const nome = (i, p) => tAbs(i, p) - .15;
const corGrama = new THREE.Color(), SECA = new THREE.Color(0xb8a888), BRANCO = new THREE.Color(0xffffff);
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.set(-lerp(k0[0], k1[0], f), 0, -lerp(k0[1], k1[1], f)); }
  // terreno e caimento
  CUNHA.visible = E.crown > .01; CUNHA.scale.y = Math.max(.01, E.crown);
  CUNHA.material[1] = MUNDO.children[0].material[2] = E.lama > .5 ? MAT_LAMA : MAT_TERRA_TOPO;
  // valas e drenos
  VALAS.forEach(m => { m.visible = E.valas > .01; m.scale.y = Math.max(.01, E.valas); m.material[2] = m.material[4] = i >= 6 ? MAT_BRITA : MAT_VALA; });
  DRENOS.forEach((g, k) => { g.visible = E.drenos > .01; g.position.y = YD + (1 - eio(cl(E.drenos * 1.6 - k * .15))) * 3; g.terra.scale.setScalar(Math.max(.01, k === 3 ? E.entope : E.entope * .8)); g.terra.visible = i === 5; });
  MAT_DRENO_LUZ.opacity = i === 4 && t > nome(4, 'drenos') ? .55 + .35 * Math.sin(t * 7) : 0;
  // camadas
  espalha(BRITA, E.brita); espalha(AREIA, E.areia); espalha(GRAMADO, E.grama);
  brilha(MAT_BRITA, i === 6 && L > .6 ? 1 : 0, t, 0xffa21f, .3); brilha(MAT_AREIA, i === 7 && t > nome(7, 'base') ? 1 : 0, t, 0xffa21f, .35); brilha(MAT_GRAMA_F, i === 9 && t > nome(9, 'gramado') ? 1 : 0, t, 0xffd21f, .6);
  corGrama.copy(BRANCO).lerp(SECA, E.seco); MAT_GRAMA.color.copy(corGrama); MAT_GRAMA_F.color.copy(corGrama); MAT_GRAMA.emissive.setHex(0x8a6a1a); MAT_GRAMA.emissiveIntensity = .55 * E.seco;
  // água
  LAGO.visible = E.lago > .01; { const h = (CR + .45) * E.lago; LAGO.scale.y = Math.max(.01, h); LAGO.position.y = h / 2; }
  POCAS.forEach((m, k) => { const s = cl(E.lama * 1.5 - hs(k) * .5); m.visible = s > .01; m.scale.set((1 + hs(k) * 1.4) * s, (.7 + hs(k + 3)) * s, 1); });
  // traves (no chão antes das camadas; no gramado depois)
  const yBase = i < 4 ? yS(0, E.crown) : 0, off = i < 9 ? yBase - yF(0) : 0;
  [TRAVE1, TRAVE2].forEach(g => { g.visible = E.traves > .01; g.position.y = off + (1 - ebk(E.traves)) * 6; });
  // careca do goleiro e grama híbrida
  CARECA.visible = E.careca > .01; CARECA.scale.set(1.3 * E.careca, .8 * E.careca, 1);
  FIBRAS.visible = i >= 11; const nf = E.costura * SINT.length;
  SINT.forEach((m, k) => { m.visible = k < nf; }); RAIZ.forEach((m, k) => { const f = i > 11 ? 1 : seg(t, 11, .55 + k * .004, .8 + k * .003); m.visible = f > .01 && k < nf; m.scale.y = Math.max(.01, f); });
  brilha(MAT_SINT, i === 11 && t > nome(11, 'hibrida') ? 1 : 0, t, 0xffd21f, .8);
  COSTURA.visible = i === 11 && L < .66; if (COSTURA.visible) { const x = 1 + E.costura * 4.2; COSTURA.position.set(x, yF(x) + Math.abs(Math.sin(t * 16)) * .12, .1); }
  // aspersores
  ASP.forEach((g, k) => { const f = i < 13 ? 0 : i === 13 ? seg(t, 13, .05 + k * .03, .22 + k * .03) : 1; g.visible = i >= 9; g.position.y = yF(g.position.x) - .42 + .36 * ebk(f); g.rotation.y = f > .9 ? t * 3 : 0; });
  brilha(MAT_ASP, i === 13 && t > nome(13, 'aspersores') ? 1 : 0, t, 0xffa21f);
  LINHAS.visible = E.fim > .05;
  // gente jogando (0, 1, fim) e goleiro (10)
  const jogando = (i === 0 && L > .62) || (i === 1 && L < .6) || i >= 14, yJ = i >= 14 ? yF(0) : 0;
  JOG.forEach((g, k) => { g.visible = jogando; if (!jogando) return; const a = t * .7 + k * 1.6, x = Math.sin(a) * (2 + k * .8), z = -9 - k * 1.5 + Math.cos(a * 1.3) * 3; g.position.set(x, (i >= 14 ? yF(x) : 0) - .02, z); g.rotation.y = a + Math.PI / 2;
    g.pernas.forEach((p, s) => p.rotation.x = Math.sin(t * 12 + s * 3) * .6); });
  BOLA.visible = jogando; if (jogando) { const a = t * 1.1, x = Math.sin(a) * 3; BOLA.position.set(x, yJ + (i >= 14 ? yF(x) - yF(0) : 0) + .17 + Math.abs(Math.sin(t * 4)) * .4, -11 + Math.cos(a * 1.3) * 3); BOLA.rotation.set(t * 5, t * 3, 0); }
  GOLEIRO.visible = i === 10 || i >= 14; if (GOLEIRO.visible) { const x = Math.sin(t * 2.4) * 1.6; GOLEIRO.position.set(x, yF(x) - .02, -4.4); GOLEIRO.rotation.y = Math.PI; GOLEIRO.pernas.forEach((p, s) => p.rotation.x = Math.sin(t * 10 + s * 3) * .5); }
  // partículas
  POEIRA.forEach((m, k) => { m.visible = i === 1 && L < .55; if (!m.visible) return; const g = JOG[k % 4], q = (t * .7 + k / POEIRA.length) % 1; m.position.set(g.position.x + (hs(k) - .5) * 1.6, .2 + q * 1.4, g.position.z + (hs(k + 2) - .5) * 1.6); m.scale.setScalar(.6 + q * 1.6); m.material.opacity = .5 * Math.sin(q * Math.PI); });
  TERRINHA.forEach((m, k) => { m.visible = i === 5 && L > .1; if (!m.visible) return; const q = (t * .5 + k / TERRINHA.length) % 1, a = hs(k) * 6.28, r = .7 * (1 - q) + RD * .5; m.position.set(4.5 + Math.cos(a) * r, YD + Math.sin(a) * r, .05); });
  GOTAS.forEach((m, k) => { m.visible = false;
    if (i === 2 && L > .5) { m.visible = true; const q = (t * .4 + k / 80) % 1, s = k % 2 ? 1 : -1, x = s * (.4 + q * (HW - 1)); m.position.set(x, yS(x) + .08, -1 - hs(k) * 12); return; }
    if (i === 8 && L > .05) { m.visible = true; const q = (t * .35 + k / 80) % 1;
      if (k % 3) { const x0 = 1.2 + hs(k) * 6.4, xk = XD.reduce((a, b) => Math.abs(b - x0) < Math.abs(a - x0) ? b : a), y0 = yF(x0) + .3; m.position.set(lerp(x0, xk, eio(cl((q - .3) / .7))), lerp(y0, YD, q), .07); }
      else { const xk = [0, 4.5, 9][k % 9 % 3]; m.position.set(xk + (hs(k) - .5) * .1, YD - q * q * 1.6, .1 + q * 1.2); } return; }
    if (i === 13 && L > .25 && k < 64) { m.visible = true; const g = ASP[k % ASP.length], q = (t * .9 + k / 64) % 1, a = t * 3 + k, r = q * 5; m.position.set(g.position.x + Math.cos(a) * r, g.position.y + .5 + Math.sin(q * Math.PI) * 1.8, g.position.z + Math.sin(a) * r); } });
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set((hs(k + 2) - .5) * 20, 1.5 + hs(k + 5) * 5, -4 - hs(k + 9) * 30); m.scale.setScalar(Math.sin(f * Math.PI) * 1.8 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // setas de força
  SETAS_F.forEach(g => g.visible = false);
  if (i === 3 && L > .3) [0, 1, 2].forEach(k => { const g = SETAS_F[k]; g.visible = true; g.scale.setScalar(2); g.rotation.set(0, 0, 0); g.position.set((k - 1) * 5, 4 + Math.abs(Math.sin(t * 5 + k)) * .3, -8 - k * 3); });
  if (i === 2 && L > .5) [-1, 1].forEach((s, k) => { const g = SETAS_F[k]; g.visible = true; g.scale.setScalar(1.2); g.position.set(s * 3, CR * (1 - 3 / HW) + .9, .3); g.rotation.set(0, 0, s * 1.45); });
  if (i === 12 && L > .3) [0, 1].forEach(k => { const g = SETAS_F[k]; g.visible = true; g.scale.setScalar(1.6); g.rotation.set(0, 0, 0); g.position.set((k ? 4 : -4), yF(4) + 2.4 + Math.abs(Math.sin(t * 5 + k)) * .2, -12 - k * 4); });
  // seta da peça apresentada
  let alvo = null;
  if (i === 4 && t > nome(4, 'drenos')) alvo = V(4.5, YD + .25, .3);
  if (i === 7 && t > nome(7, 'base')) alvo = V(4.5, yS(4.5) + E_AREIA + .05, .3);
  if (i === 9 && t > nome(9, 'gramado')) alvo = V(4.5, yF(4.5) + .05, .3);
  if (i === 11 && t > nome(11, 'hibrida')) alvo = V(3, yF(3) + .45, .3);
  if (i === 13 && t > nome(13, 'aspersores')) alvo = V(7, yF(7) + .25, -8);
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .1, 0)); SETA_P.scale.setScalar(i === 11 ? .45 : .8); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[30, 6, 0, .15], [16, 4, .3, .3], [34, 3, -.3, 0], [28, 10, 0, .35], [13, 3, -.2, .25], [6, .6, -.4, .2], [12, 3.5, 0, .3], [11, 3, .4, -.25],
  [10, 1.5, .1, .05], [22, 8, .5, .3], [12, 5, .8, .2], [5, 1.8, 1.2, .15], [26, 10, 0, -.3], [9, 3, .9, .3], [44, 18, 0, .3], [48, 20, 0, -.3]];
function fx(t, A) { const E = A.E; chuva(t, E.chuva); S.background.copy(CEU).lerp(CEU_CHUVA, cl(E.chuva)); S.fog.color.copy(S.background); sol.intensity = 2.6 - 1.4 * E.chuva + .8 * E.seco; }
