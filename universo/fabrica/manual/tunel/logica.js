// ---------- TÚNEL · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS_F = [...Array(6)].map(() => { const g = seta(); MUNDO.add(g); return g; });
const ZA = k => -.8 - SL * k;                                       // posição da cambota k
const naParede = (s, lado) => { s = cl(s); if (s < .6) { const a = Math.PI / 2 - (Math.PI / 2) * (s / .6); return V(lado * Math.cos(a) * (RT - .5), YC + Math.sin(a) * (RT - .5), 0); } return V(lado * (RT - .5), YC * (1 - (s - .6) / .4), 0); };
const tangente = (s, lado) => naParede(s + .01, lado).sub(naParede(s - .01, lado)).normalize();
function frente(t, i) {                                             // posição da frente de escavação (z negativo)
  if (i === 0) return -LT * eio(seg(t, 0, .12, .75));
  if (i === 1) return -LT;
  if (i === 2) { const u = seg(t, 2, .08, .95) * 3, k = Math.min(2, Math.floor(u)), f = u - k; return -SL * (k + eio(cl(f / .5))); }
  if (i === 3) return lerp(-4.8, -17.6, eio(seg(t, 3, .05, .9)));
  if (i === 4) return -17.6;
  if (i === 5) return lerp(-17.6, -LT, Math.pow(seg(t, 5, .05, .95), 1.6));
  return -LT;
}
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const zF = frente(t, i);
  const entulho = i === 1 ? seg(t, 1, .22, .7) : 0;
  const zSpray = i === 6 ? lerp(-1, -24, seg(t, 6, .06, .8)) : 99;
  const proj = i < 6 ? 0 : i === 6 ? 1 : 1;
  const cunha = i === 7 ? seg(t, 7, .2, .6) : i > 7 ? 1 : 0;
  const tir = i < 8 ? 0 : i === 8 ? 1 : 1;
  const agua = i === 9 ? seg(t, 9, .15, .85) : i === 10 ? 1 - seg(t, 10, .55, .95) : 0;
  const zManta = i < 10 ? 99 : i === 10 ? lerp(-1, -49, seg(t, 10, .04, .5)) : -99;
  const dreno = i < 10 ? 0 : i === 10 ? seg(t, 10, .42, .6) : 1;
  const zRev = i < 11 ? 99 : i === 11 ? lerp(-1, -49, seg(t, 11, .04, .55)) : -99;
  const piso = i < 11 ? 0 : i === 11 ? seg(t, 11, .5, .75) : 1;
  const fumaca = i === 12 ? seg(t, 12, .1, .8) : i === 13 ? 1 - seg(t, 13, .5, .98) : 0;
  const vent = i < 13 ? 0 : i === 13 ? seg(t, 13, .05, .45) : 1;
  const fim = i >= 14 ? seg(t, 14, 0, .3) : 0;
  return { i, L, zF, entulho, zSpray, proj, cunha, tir, agua, zManta, dreno, zRev, piso, fumaca, vent, fim };
}
const brilha = (mat, f, t, cor = 0xff7a1a) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const brilhaGrande = (mat, f, t, cor) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.16 + .12 * Math.sin(t * 7)); };
const FOCO = [[0, 0], [0, 0], [0, -2], [0, -4], [0, 0], [0, -6], [0, -5], [0, 0], [0, 0], [0, -6], [0, -4], [0, -4], [0, -4], [0, -4], [0, 0], [0, 0]];
const nome = (i, p) => tAbs(i, p) - .15;
const v0 = new THREE.Vector3();
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.set(-lerp(k0[0], k1[0], f), 0, -lerp(k0[1], k1[1], f)); }
  // frente de escavação e luz do outro lado
  const zF = E.zF; TAMPAO.visible = zF > -LT + .05; TAMPAO.position.z = -LT; TAMPAO.scale.z = Math.max(.01, LT + zF); LUZ_FIM.visible = !TAMPAO.visible;
  // cambotas: aparecem logo atrás da frente (a partir da fala 2)
  CAMB.forEach((m, k) => { const f = i < 2 ? 0 : cl((ZA(k) - .9 - zF) / 1.1); m.visible = f > .01; m.scale.set(1, Math.max(.01, ebk(f)), 1); });
  brilha(MAT_ACO, i === 3 && t > nome(3, 'cambotas') ? 1 : i === 4 ? .6 : 0, t);
  // camadas
  PROJ.forEach((m, k) => { const z = -SL * (k + .5); m.visible = i > 6 || (i === 6 && z > E.zSpray); });
  brilhaGrande(MAT_PROJ, i === 6 && t > nome(6, 'projetado') - .35 ? 1 : 0, t, 0xffa21f);
  MANTA.forEach((m, k) => { m.visible = -SL * (k + .5) > E.zManta; }); brilhaGrande(MAT_MANTA, i === 10 && t > nome(10, 'drenagem') ? 1 : 0, t, 0xff9a1a);
  REVEST.forEach((m, k) => { m.visible = -SL * (k + .5) > E.zRev; }); brilhaGrande(MAT_REV, i === 11 && t > nome(11, 'revestimento') ? 1 : 0, t, 0xffa21f);
  DRENOS.forEach(m => { m.visible = E.dreno > .01 && i < 11; m.scale.set(1, Math.max(.01, E.dreno), 1); m.position.z = -24 * E.dreno; }); brilha(MAT_DRENO, i === 10 && t > nome(10, 'drenagem') ? 1 : 0, t, 0xffd21f);
  PISO.visible = E.piso > .01; PISO.position.y = -(1 - eo(E.piso)) * .6;
  // cunha de rocha solta e tirantes
  CUNHA.position.y = -.45 * eio(E.cunha); FRESTA.visible = E.cunha > .01;
  TIRANTES.forEach((g, k) => { const f = i < 8 ? 0 : i === 8 ? seg(t, 8, .12 + k * .05, .3 + k * .05) : 1; g.visible = f > .01; g.barra.scale.y = Math.max(.01, 5.2 * f); });
  brilha(MAT_TIR, i === 8 && t > nome(8, 'tirantes') ? 1 : 0, t, 0xffd21f);
  // água no piso
  AGUA_PISO.visible = E.agua > .01; { const h = .55 * E.agua; AGUA_PISO.scale.y = Math.max(.01, h); AGUA_PISO.position.y = h / 2 + .01; }
  // ventiladores
  VENTS.forEach((g, k) => { const f = i < 13 ? 0 : i === 13 ? seg(t, 13, .05 + k * .04, .3 + k * .04) : 1; g.visible = f > .01; g.position.y = 6.5 + (1 - ebk(f)) * 1.2; g.scale.setScalar(Math.max(.01, f)); g.helice.rotation.z = f > .9 ? t * 14 : 0; });
  brilha(MAT_VENT, i === 13 && t > nome(13, 'ventila') ? 1 : 0, t, 0xffa21f);
  // máquinas
  ESCAV.visible = (i === 0 && L < .78) || i === 2 || i === 3; if (ESCAV.visible) { ESCAV.position.set(0, 0, zF + 7.4); BRACO.rotation.x = -.12; ANTEBR.rotation.x = .1 + Math.sin(t * 22) * .05; }
  BOMBA.visible = i === 6 && L < .85; if (BOMBA.visible) { BOMBA.position.set(-1, 0, E.zSpray + 8); LANCA.rotation.set(.55, .25 * Math.sin(t * 1.5), 0); BICO.rotation.x = -.3; }
  // carros
  CARROS.forEach(g => g.visible = false);
  if (i === 12) [0, 1, 2].forEach(k => { const g = CARROS[k], z = 10 - ((t * 5 + k * 15) % 56); g.visible = true; g.position.set(2.2, .2, z); g.rotation.set(0, 0, 0); });
  if (i >= 13 && E.piso) [0, 1, 2, 3, 4].forEach(k => { const g = CARROS[k], s = k % 2 ? 1 : -1, z = s > 0 ? 10 - ((t * 6 + k * 11) % 56) : -46 + ((t * 6 + k * 11) % 56); g.visible = i >= 14 || k < 3; g.position.set(s * 2.2, .2, z); g.rotation.set(0, s > 0 ? 0 : Math.PI, 0); });
  // partículas
  ENTULHO.forEach((m, k) => { const f = cl(E.entulho * 1.5 - hs(k + 2) * .5); m.visible = i === 1 && f > .01; if (!m.visible) return; const x = (hs(k) - .5) * 9, alt = Math.max(.3, (1 - Math.abs(x) / 5.5) * (2.5 + hs(k + 7) * 4.5)), z = -.6 - hs(k + 4) * 7;
    const y0 = YC + Math.sqrt(Math.max(0, RT * RT - x * x)) - .3; m.position.set(x, lerp(y0, alt, eio(f)), z); m.rotation.set(k + f * 3, k * 2, 0); });
  MIUDO.forEach((m, k) => { m.visible = (i === 5 && L < .9) || (i === 7 && L > .2 && L < .8) || (i === 0 && L > .1 && L < .75); if (!m.visible) return; const q = (t * .9 + k / MIUDO.length) % 1;
    if (i === 0) { m.position.set((hs(k) - .5) * 6, 1 + Math.sin(q * Math.PI) * 2, zF + .5 + q * 2); return; }
    if (i === 7) { m.position.set(-1 + hs(k) * 3, 7.9 - q * 7.6, -.3 - hs(k + 3) * 1.2); return; }
    const kk = 1 + Math.floor(hs(k + 3) * 8), z = ZA(kk) + SL / 2, x = (hs(k) - .5) * 6; m.position.set(x, YC + Math.sqrt(Math.max(0, RT * RT - x * x)) - .3 - q * 7, z); m.rotation.set(t * 3, k, 0); });
  if (BOMBA.visible) { MUNDO.updateMatrixWorld(true); BICO.getWorldPosition(v0); MUNDO.worldToLocal(v0); }
  SPRAY.forEach((m, k) => { m.visible = BOMBA.visible && L > .06; if (!m.visible) return; const q = (t * 2 + k / SPRAY.length) % 1, s = .1 + hs(k) * .5, lado = k % 2 ? 1 : -1, alvo = naParede(s, lado); alvo.z = E.zSpray - .4 - hs(k + 2) * 1.2; m.position.lerpVectors(v0, alvo, q); });
  GOTAS.forEach((m, k) => { m.visible = false;
    if (i === 9 && L > .05) { m.visible = true; const q = (t * .4 + k / 60) % 1, p = naParede(q, k % 2 ? 1 : -1); p.z = -1 - hs(k) * 14; m.position.copy(p); return; }
    if (i === 10 && L > .55) { m.visible = true; const q = (t * .45 + k / 60) % 1, s = k % 2 ? 1 : -1; m.position.set(s * (RT - 1), .62, -16 + q * 17.5); if (q > .92) m.position.y = .62 - (q - .92) * 8; } });
  FUMACA.forEach((m, k) => { m.visible = E.fumaca > .01; if (!m.visible) return; const sai = i === 13 ? seg(t, 13, .3, .95) : 0; const z0 = -2 - hs(k) * 30, z = z0 + sai * (40 + hs(k + 3) * 10);
    m.position.set((hs(k + 5) - .5) * 7, 4.8 + hs(k + 7) * 2 + Math.sin(t + k) * .2, z); m.scale.setScalar(.9 + hs(k + 1) * 1.2); m.material.opacity = .55 * cl(E.fumaca * 1.5 - hs(k) * .5) * (1 - sai * .8); });
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set((hs(k + 2) - .5) * 16, 2 + hs(k + 5) * 12, 1); m.scale.setScalar(Math.sin(f * Math.PI) * 1.6 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  LUZ_OBRA.intensity = i >= 1 && i <= 13 ? 70 : 0; REFL.forEach((g, k) => { g.visible = i >= 2 && i <= 10 && -2.5 - Math.floor(k / 2) * 3.4 > zF + 1; }); LUZ_OBRA.position.set(0, 6, i === 12 || i === 13 ? -8 : Math.max(zF + 6, -10));
  // setas de força
  SETAS_F.forEach(g => g.visible = false);
  if (i === 1 && L < .6) [0, 1, 2].forEach(k => { const g = SETAS_F[k]; g.visible = true; g.scale.setScalar(2); g.rotation.set(0, 0, 0); g.position.set((k - 1) * 3, 13.5 + Math.abs(Math.sin(t * 5 + k)) * .4, .4); });
  if (i === 4 && L > .05) [0, 1, 2, 3, 4, 5].forEach(k => { const g = SETAS_F[k], lado = k % 2 ? 1 : -1, q = (t * .35 + Math.floor(k / 2) / 3) % 1; g.visible = true; g.scale.setScalar(1.1);
    const p = naParede(q * 1.05, lado); p.z = .35; g.position.copy(p); g.quaternion.setFromUnitVectors(V(0, -1, 0), tangente(Math.min(q, .99), lado)); });
  if (i === 7 && L > .2) [0, 1].forEach(k => { const g = SETAS_F[k]; g.visible = true; g.scale.setScalar(1); g.rotation.set(0, 0, 0); g.position.set(-.6 + k * 1.6, 12.2 + Math.abs(Math.sin(t * 5 + k)) * .3, .5); });
  // seta da peça apresentada
  let alvo = null, rz = 0;
  if (i === 3 && t > nome(3, 'cambotas')) { alvo = V(RT - .6, 2.2, ZA(0)); rz = Math.PI / 2; }
  if (i === 6 && t > nome(6, 'projetado') - .35) { alvo = V(RT - .55, 1.8, -.8); rz = Math.PI / 2; }
  if (i === 8 && t > nome(8, 'tirantes')) { alvo = V(2.6, 10.2, .5); }
  if (i === 10 && t > nome(10, 'drenagem')) { alvo = V(RT - 1, .7, -.5); }
  if (i === 11 && t > nome(11, 'revestimento')) { alvo = V(RT - 1, 3, -.8); rz = Math.PI / 2; }
  if (i === 13 && t > nome(13, 'ventila')) { alvo = V(1.5, 6.5, -6); rz = Math.PI / 2; }
  SETA_P.visible = !!alvo; if (alvo) { const b = Math.abs(Math.sin(t * 5)) * .15; SETA_P.position.copy(alvo).add(rz ? V(-b, 0, 0) : V(0, b, 0)); SETA_P.scale.setScalar(1.1); SETA_P.rotation.set(0, 0, rz); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[50, 9, 9, .15], [27, 5, 5, .08], [20, 5, 3.5, .55], [11, 4.5, 4.2, -.3], [19, 4.5, 4.4, 0], [9.5, 5, 5.5, .38], [12, 4, 4, -.35], [14, 9, 9.6, .1],
  [19, 8, 7.6, -.1], [10, 3, 2.5, .3], [11, 2.5, 1.8, .25], [12, 4, 4, -.25], [16, 4, 4, .1], [13, 5.5, 6, -.1], [48, 9, 8, .2], [52, 10, 8, -.15]];
function fx(t, A) { }
