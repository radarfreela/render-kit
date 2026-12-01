// ---------- PARAQUEDAS · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS = [...Array(4)].map(() => { const g = seta(); MUNDO.add(g); return g; });
const brilha = (mat, f, t, cor = 0xffa21f) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const MAT_TOG = new THREE.MeshStandardMaterial({ color: 0xffc21a, emissive: 0xffa21f, emissiveIntensity: 0 });
const TOGS = BRACOS.map(g => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.1, .14, .06), MAT_TOG)); m.position.y = -.7; g.add(m); return m; });
const _a = V(0, 0, 0), _b = V(0, 0, 0);
// altitude (do ombro até o chão)
function altura(t) { const i = fala(t);
  const A = [70, 64, 22, 21, 20, 19, 18.4, 17.8, 17, 15, 12, 9, 6.5, 5, 0];
  const B = [64, 22, 21, 20, 19, 18.4, 17.8, 17, 15, 12, 9, 6.5, 5, 0, 0];
  const f = i === 1 ? seg(t, 1, 0, 1) : i === 13 ? seg(t, 13, 0, .6) : loc(t, i); return lerp(A[i], B[i], f); }
function estado(t) {
  const i = fala(t), L = loc(t, i);
  let queda = 0;                                   // 1 = queda livre (de bruços), 0 = pendurado
  if (i <= 1) queda = 1; if (i === 2) queda = 1 - seg(t, 2, .05, .35);
  if (i === 7) queda = 1 - seg(t, 7, .3, .38); if (i === 8) queda = 1 - seg(t, 8, .35, .8); if (i === 11) queda = .6 * seg(t, 11, .25, .6); if (i === 12) queda = .6 * (1 - seg(t, 12, .15, .4));
  let red = 0; if (i === 2) red = seg(t, 2, .08, .4); if (i === 3 || (i >= 4 && i <= 6) || i === 9) red = 1;
  if (i === 7) red = cl((L - .3) / .05); if (i === 8) red = seg(t, 8, .4, .85); if (i === 10) red = 1 - seg(t, 10, .05, .3);
  const solta = i === 4 ? seg(t, 4, .25, .9) : 0;
  const linhas = i < 5 ? 0 : i === 5 ? seg(t, 5, .05, .55) : 1;
  const asa = i < 10 ? 0 : i === 10 ? seg(t, 10, .08, .35) : i === 11 ? 1 : i === 12 ? 1 : 0;
  const murcha = i === 11 ? seg(t, 11, .1, .6) : i === 12 ? 1 : 0;
  const res = i < 12 ? 0 : i === 12 ? seg(t, 12, .08, .4) : 1;
  const extr = i === 8 ? seg(t, 8, .05, .25) : 0;
  const vira = i === 10 ? seg(t, 10, .5, .95) : 0;
  const pousa = i >= 13 ? seg(t, 13, .45, .65) : 0;
  const dor = (i === 1 && L > .55) || (i === 4 && L > .5) || (i === 7 && L > .3 && L < .6) || (i === 11 && L > .4) ? 1 : 0;
  const vel = queda > .5 ? 1 : i === 4 ? .7 * solta : i === 11 ? .8 * seg(t, 11, .2, .5) : .15;
  return { i, L, queda, red, solta, linhas, asa, murcha, res, extr, vira, pousa, dor, vel, alt: altura(t) };
}
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  // chão sobe conforme a altitude; deriva com o vento (9) e volta na curva (10)
  const deriva = i === 9 ? -4 * seg(t, 9, .1, 1) : i === 10 ? -4 * (1 - E.vira) : 0;
  CHAO.position.set(deriva, -E.alt - 1.62, 0);
  NUV.forEach((g, k) => { const y = ((g.userData.f * 120 + 250 - E.alt * 2.2) % 120) - 60; g.position.set(g.userData.p.x, y, g.userData.p.z); g.visible = E.alt > 15; });
  AVIAO.visible = i === 0; { const tl = t - T0[0]; AVIAO.position.set(-1.3 + tl * .5, -.1 + tl * .55, -3.2); AVIAO.scale.setScalar(.55); }
  // paraquedista: queda livre (de bruços, braços abertos) ↔ pendurado (braços nas alças)
  const q = E.queda, pouso = E.pousa;
  PES.rotation.set(Math.PI / 2 * q + (E.dor ? Math.sin(t * 20) * .08 : 0), i === 10 ? .9 * eio(E.vira) : i >= 11 ? .9 : 0, q * Math.sin(t * 1.3) * .1);
  if (i === 11) PES.rotation.y = .9 + t * 2 * seg(t, 11, .3, .7);
  PES.position.y = i === 7 && L > .3 && L < .45 ? .5 * Math.sin((L - .3) / .15 * Math.PI) : 0;
  BRACOS.forEach((g, k) => { const s = k ? 1 : -1; const pend = s * (Math.PI - .35); const toggle = i === 10 && k === 1 ? -1.6 * Math.sin(Math.PI * cl((L - .45) / .5)) : 0;
    g.rotation.z = lerp(pend + toggle * -s * 0, s * 1.4, q); g.rotation.x = toggle * .0; if (i === 10 && k === 1) g.rotation.z = pend - s * 1.4 * Math.sin(Math.PI * cl((L - .45) / .5)); });
  PERNAS.forEach((g, k) => { g.rotation.x = lerp(0, -.5, q) + (pouso > 0 && pouso < 1 ? -.4 * Math.sin(pouso * Math.PI) : 0); g.rotation.z = (k ? 1 : -1) * .25 * q; });
  TOGS.forEach(m => m.visible = i >= 10 && i <= 10); brilha(MAT_TOG, i === 10 && L > .6 ? 1 : 0, t, 0xffc21a);
  brilha(MAT_ARNES, i === 6 && L > .4 ? 1 : 0, t, 0xffc21a); MAT_ARNES.color.setHex(i === 6 ? 0x3a3a3a : 0x1a1a1a);
  brilha(MAT_AAD, i === 12 && L > .55 ? 1 : 0, t, 0xffc21a);
  // dor
  MAT_DOR.opacity = E.dor * (.25 + .2 * Math.sin(t * 12)); DOR.position.set(0, -.45, 0); MAT_MAC.emissive.setHex(0xff2a1a); MAT_MAC.emissiveIntensity = E.dor * .5;
  // velame redondo
  VEL_RED.visible = E.red > .01; const sr = Math.max(.02, i === 7 ? E.red : ebk(E.red));
  VEL_RED.scale.set(sr, Math.max(.02, i === 8 ? E.red : sr), sr);
  VEL_RED.position.set(E.solta * 3, 2.25 + E.solta * 9, -E.solta * 2); VEL_RED.rotation.set(E.solta * .6, t * .1, E.solta * .4 + (i === 9 ? Math.sin(t * 1.5) * .06 : 0));
  if (i === 8) VEL_RED.position.y = 2.25 + (1 - E.red) * .8;
  DOMO.material.emissiveIntensity = 0; brilha(DOMO.material, i === 2 && L > .6 ? .6 : 0, t);
  // velame-asa
  VEL_ASA.visible = E.asa > .01; VEL_ASA.scale.set(Math.max(.02, ebk(E.asa)) * (1 - .7 * E.murcha), Math.max(.02, E.asa) * (1 - .5 * E.murcha), Math.max(.02, E.asa) * (1 - .6 * E.murcha));
  VEL_ASA.position.set(i === 12 ? 2.5 * seg(t, 12, .2, 1) : 0, 3.5 - (i === 11 ? 1.2 * E.murcha : 0) + (i === 12 ? 6 * seg(t, 12, .2, 1) : 0), 0);
  VEL_ASA.rotation.set(0, PES.rotation.y, i === 11 ? Math.sin(t * 6) * .5 * E.murcha : -.25 * Math.sin(Math.PI * E.vira));
  CELS.forEach((g, k) => { g.rotation.x = E.murcha * Math.sin(k * 2 + t * 5) * .8; });
  MAT_CEL.forEach(m => m.emissiveIntensity = 0); if (i === 10 && L > .3 && L < .55) MAT_CEL.forEach(m => brilha(m, .5, t));
  // reserva
  VEL_RES.visible = E.res > .01; const rr = Math.max(.02, ebk(E.res)); VEL_RES.scale.set(rr, rr, rr); VEL_RES.position.set(0, 2.05 - (1 - E.res) * 1.4, 0);
  if (pouso > 0) { VEL_RES.position.set(1.4 * pouso, 2.05 - 3.4 * pouso, -1.2 * pouso); VEL_RES.rotation.set(0, 0, -1.3 * pouso); } else VEL_RES.rotation.set(0, t * .1, 0);
  brilha(DOMO_R.material, i === 12 && L > .35 && L < .6 ? .6 : 0, t);
  // extrator e saco (8)
  EXTR.visible = i === 8 && L > .05; SACO.visible = i === 8 && L > .2 && L < .55;
  if (EXTR.visible) { const e = E.extr; EXTR.position.set(0, lerp(-.2, 5.2, eo(e)), lerp(-.4, -.3, e)); EXTR.scale.setScalar(Math.max(.05, e)); SACO.position.set(0, lerp(-.4, 2.6, seg(t, 8, .2, .45)), -.3);
    _a.set(0, -.4, -.35); ligar(CORDA_E, _a, EXTR.position); CORDA_E.visible = true; brilha(DOMO_E.material, L > .15 ? .7 : 0, t); } else CORDA_E.visible = false;
  // linhas: do velame ativo até os ombros
  const ombro = s => { _b.set(s * .2, -.12, 0); PES.localToWorld(_b); return _b.clone(); };
  const ativa = E.res > .3 ? null : E.asa > .5 ? 'asa' : E.red > .3 && E.solta < .05 ? 'red' : null;
  LINHAS.forEach((m, k) => { const f = cl(E.linhas * 12 - k); m.visible = !!ativa && f > 0 && E.linhas > 0; if (!m.visible) return;
    let p; if (ativa === 'red') { p = BORDA[k].clone(); VEL_RED.localToWorld(p); } else { p = PONTAS_ASA[Math.round(k * 8 / 11)].clone(); VEL_ASA.localToWorld(p); }
    const o = ombro(k % 2 ? 1 : -1); ligar(m, o, o.clone().lerp(p, f)); });
  LINHAS_R.forEach((m, k) => { m.visible = E.res > .05; if (!m.visible) return; const p = BORDA[k].clone().multiplyScalar(1.9 / 2.2); VEL_RES.localToWorld(p); ligar(m, ombro(k % 2 ? 1 : -1), p); });
  brilha(MAT_LINHA, i === 5 && L > .55 ? 1 : 0, t, 0xffc21a);
  // vento relativo (riscos subindo) e ar empurrando o velame (3)
  RISCOS.forEach((m, k) => { m.visible = E.vel > .2 && k < 40 * E.vel; if (!m.visible) return; const qq = (t * (2.5 + 3 * E.vel) + hs(k)) % 1; m.position.set((hs(k + 2) - .5) * 6, -5 + qq * 10, (hs(k + 4) - .5) * 6); m.material.opacity = .7 * Math.sin(qq * Math.PI); });
  AR.forEach((m, k) => { m.visible = i === 3 || (i === 9 && k < 12); if (!m.visible) return; const qq = (t * .8 + k / 30) % 1;
    if (i === 3) m.position.set((hs(k) - .5) * 3.6, -2 + qq * 4.3, (hs(k + 1) - .5) * 3.6); else m.position.set(-5 + qq * 10, 1 + hs(k) * 3, (hs(k + 1) - .5) * 3); m.material.opacity = .8 * Math.sin(qq * Math.PI); });
  // brilhos (13)
  BRILHOS.forEach((m, k) => { m.visible = i >= 13 && pouso > .5; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-2.5 + hs(k + 2) * 5, -1.2 + hs(k + 5) * 3, -1 + hs(k + 7) * 2); m.scale.setScalar(Math.sin(f * Math.PI) * 1.5); m.rotation.set(t, t * 1.3, 0); });
  // setas: 1 (chão vindo), 3 (ar empurra), 9 (vento leva pra longe do alvo)
  SETAS.forEach((g, k) => { g.visible = false; g.rotation.set(0, 0, 0); g.scale.setScalar(.7); const qq = Math.abs(Math.sin(t * 5 + k)) * .12;
    if (i === 1 && L > .3 && k < 2) { g.visible = true; g.position.set(k ? .9 : -.9, -1.2 + qq, .3); }
    if (i === 3 && L > .2 && L < .7) { g.visible = true; g.rotation.set(0, 0, Math.PI); g.position.set(-1.5 + k, 1.2 + qq, .4); }
    if (i === 9 && L > .3 && k < 2) { g.visible = true; g.rotation.set(0, 0, -Math.PI / 2); g.position.set(-1.6 + k * 1.1 + qq, -.6, .4); } });
  let alvo = null, esc = .6;
  if (i === 2 && L > .62) { alvo = V(0, 4.9, 0); }
  if (i === 5 && L > .6) { _a.set(1.05, 1.6, 0); alvo = _a.clone(); esc = .4; }
  if (i === 6 && L > .4) { alvo = V(.45, .05, .35); esc = .25; }
  if (i === 8 && L > .15 && L < .7) { alvo = EXTR.position.clone().add(V(0, 1.0, 0)); esc = .5; }
  if (i === 10 && L > .6) { const p = V(0, -.75, 0); BRACOS[1].localToWorld(p); alvo = p.add(V(0, .55, .2)); esc = .3; }
  if (i === 12 && L > .35) { alvo = V(0, 4.6, 0); }
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .08, 0)); SETA_P.scale.setScalar(esc); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura da câmera, alvo y, giro]
const CAMK = [[8, 2.6, .6, .4], [7, 5.5, -2.5, .3], [15, 1.5, 1.8, .5], [9, -.2, 2.2, .15], [15, 1.5, 2.6, -.3], [7.5, 2, 1.3, .6], [3, .1, -.4, .45], [11, 1, 1.4, -.4],
  [12, 1, 2.0, .3], [11, 5.5, -3.5, .2], [10, 4, .6, -.5], [11, 2, 1.2, .4], [11, 1, 1.5, -.3], [9, 1.3, .2, .5], [13, 3, .2, -.4]];
function fx(t, A) { }
