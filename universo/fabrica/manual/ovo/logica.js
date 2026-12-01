// ---------- OVO · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS = [...Array(4)].map(() => { const g = seta(); MUNDO.add(g); return g; });
const FLASH = new THREE.Mesh(new THREE.RingGeometry(.05, .16, 24), new THREE.MeshBasicMaterial({ color: 0xff2a2a, transparent: true, side: THREE.DoubleSide, depthWrite: false })); add(FLASH);
const vasoN = VASOS.map(m => m.geometry.index.count);
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const corte = i === 0 ? 0 : i === 1 ? seg(t, 1, .08, .32) : i === 6 ? 1 - seg(t, 6, .05, .3) : i === 7 ? seg(t, 7, 0, .2) : 1;
  const emb = i === 0 ? .06 + .16 * seg(t, 0, .2, .9) : i < 10 ? .22 : i === 10 ? .22 + .78 * seg(t, 10, 0, .35) : 1;
  const cal = i < 5 ? 0 : i === 5 ? seg(t, 5, .1, .55) : 1;
  const vasos = i < 8 ? 0 : i === 8 ? seg(t, 8, .1, .8) : 1;
  const nasceu = i >= 13 ? 1 : 0;
  const fim = i >= 13 ? seg(t, 13, 0, .3) : 0;
  return { i, L, corte, emb, cal, vasos, nasceu, fim };
}
const brilha = (mat, f, t, cor = 0xff7a1a, base = 0) => { mat.emissive.setHex(cor); mat.emissiveIntensity = base + f * (.45 + .35 * Math.sin(t * 7)); };
const FOCO = [[0, 1.6, 0], [0, 1.3, 0], [.08, 1.3, 0], [0, 1.3, 0], [0, 1.4, 0], [0, 1.3, 0], [0, 1.4, 0], [.1, 2.3, 0], [0, 1.3, 0], [-1.3, 1.3, 0], [-.3, 1.3, 0], [-.4, 1.5, 0], [-.95, 1.75, 0], [0, 1.0, .5], [0, 1.1, .5]];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.set(-lerp(k0[0], k1[0], f), -lerp(k0[1], k1[1], f), -lerp(k0[2], k1[2], f)); }
  BULBO.material.color.setHSL(.07, 1, .62 + .04 * Math.sin(t * 3)); CONE_LUZ.material.opacity = .09 + .02 * Math.sin(t * 2.3); LAMPADA_LUZ.intensity = 58 + 6 * Math.sin(t * 2.3);
  // ovo balança de leve; tranco na fala 3 e na 4
  const tranco = i === 3 ? Math.sin((t - tAbs(3, 'clara')) * 30) * .12 * Math.exp(-Math.max(0, t - tAbs(3, 'clara')) * 3) * (t > tAbs(3, 'clara') ? 1 : 0) : i === 4 ? Math.sin(t * 9) * .05 * seg(t, 4, .1, .3) * (1 - seg(t, 4, .7, 1)) : 0;
  OVO.position.set(C0.x + tranco, C0.y, C0.z); OVO.rotation.z = (i === 0 ? Math.sin(t * 1.6) * .04 : 0) + tranco * .3;
  // casca: na fala 0 meio transparente (luz da lâmpada atravessa), depois abre o corte
  const fechado = 1 - E.corte; MAT_OVO_F.opacity = i === 0 ? .62 : fechado; CASCA_F.visible = MAT_OVO_F.opacity > .01 && !E.nasceu; CASCA_F.position.z = 0;
  brilha(MAT_OVO, i === 0 ? .35 : 0, t, 0xff9050); MAT_OVO_F.emissive.setHex(0xff9050); MAT_OVO_F.emissiveIntensity = i === 0 ? .35 + .08 * Math.sin(t * 3) : MAT_OVO.emissiveIntensity;
  const vCorte = (E.corte > .01 || i === 0) && !E.nasceu; [ANEL, MEMB, CLARA, CAMARA].forEach(m => { m.visible = vCorte; });
  ANEL.material.opacity = E.corte; MEMB.material.opacity = E.corte; CLARA.material.opacity = i === 0 ? .25 : .78 * E.corte; CAMARA.material.opacity = .9 * Math.max(E.corte, i === 0 ? .4 : 0);
  CASCA_T.visible = !E.nasceu; POROS.visible = (i === 7 || i === 8) && E.corte > .5;
  // destaques da fala 1 (gema, clara, ar, casca), 2 (gema), 3 (clara), 9 (câmara)
  const d1 = k => i === 1 && L > .3 + k * .16 && L < .46 + k * .16 ? 1 : 0;
  brilha(GEMA.material, d1(0) || (i === 2 && L > .55) ? .7 : 0, t, 0xffa000, .12);
  brilha(CLARA.material, d1(1) || (i === 3 && L > .35) ? .5 : 0, t, 0xffffff, .12);
  brilha(CAMARA.material, d1(2) || (i === 9 && L > .45) || (i === 10 && L > .55 && L < .75) ? .8 : 0, t, 0x60c0ff);
  brilha(ANEL.material, d1(3) ? .6 : i === 7 && L > .5 ? .25 : 0, t, 0xffd080);
  // gema: centro; na fala 4 balança e bate na casca; encolhe quando o pintinho cresce
  let gy = 0, gx = .08; if (i === 4) { const s = seg(t, 4, .25, .55), v = 1 - seg(t, 4, .75, 1); gy = (.44) * s * v; gx = .08 - .2 * s * v; }
  if (i === 5) { const v = 1 - seg(t, 5, .1, .55); gy = .44 * v * 0; }
  const gemaE = i < 10 ? 1 : i === 10 ? 1 - .6 * seg(t, 10, 0, .4) : .4; GEMA.position.set(i >= 10 ? .35 : gx, i >= 10 ? -.45 : gy, 0); GEMA.scale.setScalar(gemaE); GEMA.visible = !E.nasceu;
  DISCO.visible = false;
  FLASH.visible = (i === 4 && L > .5 && L < .78) || (i === 11 && L > .3); if (FLASH.visible) { const c = i === 4 ? V(gx, 1.04, .1) : V(-.95, .82, .1); FLASH.position.copy(c).add(OVO.position); FLASH.scale.setScalar(1 + ((t * 2) % 1) * 1.5); FLASH.material.opacity = .9 * (1 - (t * 2) % 1); }
  // calazas
  CALAZAS.forEach((c, k) => { c.visible = E.cal > .01 && !E.nasceu && i < 10; c.scale.set(Math.max(.001, E.cal), 1, 1); c.position.x = (k ? 1 : -1) * 0; });
  brilha(MAT_CAL, i === 5 && L > .6 ? .6 : 0, t, 0xffffff, .1);
  // vasos crescendo
  VASOS.forEach((m, k) => { m.visible = E.vasos > .01 && !E.nasceu; m.geometry.setDrawRange(0, Math.floor(vasoN[k] * cl(E.vasos * 1.5 - (k / VASOS.length) * .5) / 3) * 3); });
  brilha(MAT_VASO, i === 8 && L > .6 ? .5 : 0, t, 0xff2040, .2);
  // pintinho
  const emb = E.emb; PINTO.visible = true; DENTE.visible = i >= 10 && !(i === 12 && L > .9) && i < 13;
  if (!E.nasceu) { if (i < 10) PINTO.position.set(.05, .6 + emb * 0 + gy, .15); else { const f = i === 10 ? seg(t, 10, 0, .35) : 1; PINTO.position.set(lerp(.05, .05, f), lerp(.6, .02, f), lerp(.15, 0, f)); }
    PINTO.scale.setScalar(emb * (i >= 10 ? .85 : 1)); PINTO.rotation.set(0, 0, i < 10 ? .9 : .15); PERNAS.forEach(p => p.visible = i >= 10); }
  else { PINTO.position.set(0, -.5 + Math.abs(Math.sin(t * 3)) * .04, .5); PINTO.scale.setScalar(.85); PINTO.rotation.set(0, -.5 + Math.sin(t) * .2, 0); PERNAS.forEach(p => p.visible = true); }
  CORACAO.visible = i <= 9 && !E.nasceu; CORACAO.scale.setScalar(2 + 1.2 * Math.abs(Math.sin(t * 7)));
  // respiração / bicada
  let cabX = -.55, cabY = .3, cabR = 0; if (i === 10 && L > .45) { const f = seg(t, 10, .45, .65); cabX = -.55 - .22 * f; cabR = .1 * f; }
  if (i === 11 && L > .2) { const b = Math.max(0, Math.sin((t - T0[11]) * 7)); cabX = -.6 - .12 * b; cabY = .38 + .12 * b; cabR = -.3 - .25 * b; }
  if (i === 12) { cabX = -.6; cabY = .4; cabR = -.4 + (L > .5 ? Math.max(0, Math.sin(t * 10)) * -.2 : 0); }
  if (E.nasceu) { cabX = -.55; cabY = .35; cabR = Math.sin(t * 2) * .2; }
  CAB_P.position.set(cabX, cabY, 0); CAB_P.rotation.z = cabR;
  const resp = i === 10 && L > .7 ? 1 + .08 * Math.sin(t * 6) : 1; CORPO_P.scale.set(1.05 * resp, .95 * resp, .95 * resp);
  CAMARA.scale.setScalar(i === 10 ? 1 - .35 * seg(t, 10, .68, .85) : i > 10 ? .65 : 1); CAMARA.position.x = i >= 10 ? (1 - CAMARA.scale.x) * -1.3 : 0;
  brilha(DENTE.material, i === 12 && L > .3 && L < .9 ? .9 : 0, t, 0xffffff, .2);
  if (i === 12 && L > .88) { DENTE.visible = true; DENTE.position.set(-.5, .045 - seg(t, 12, .88, 1) * 1.2, 0); } else DENTE.position.set(-.5, .045, 0);
  // cacos voando (fala 12) e casca aberta no ninho (13+)
  CACOS.forEach((m, k) => { const f = i === 12 ? seg(t, 12, .55, .95) : 0; m.visible = f > 0 && f < 1; if (!m.visible) return; m.position.set(-.95 + (hs(k) - .5) * .3 + (hs(k + 1) - .3) * f * 1.6, 1.3 + .85 + f * 1.2 - f * f * 1.8, .3 + hs(k + 2) * f); m.rotation.set(f * 8 + k, f * 5, k); });
  METADES.forEach((g, k) => { g.visible = !!E.nasceu; if (!g.visible) return; const s = k ? 1 : -1; g.position.set(s * 1.75, .62, .7 - k * .4); g.rotation.set(Math.PI + s * .35, 0, s * .5); });
  // ar: ondas em volta (6), passando pelos poros (7), indo aos vasos (8)
  const AR = [...O2.map(m => [m, 1]), ...GAS.map(m => [m, 0])];
  AR.forEach(([m, o2], k) => { m.visible = false; const q = (t * .25 + hs(k + 3)) % 1;
    if (i === 6) { m.visible = true; const a = hs(k) * 6.28 + t * .3, r = 2.2 + Math.sin(t * 2 + k) * .25; m.position.set(Math.cos(a) * r * 1.2, 1.3 + Math.sin(a) * r * .8, .5 + hs(k + 1)); m.scale.setScalar(1.4); return; }
    if (i === 7 && L > .25) { m.visible = true; const x = -.5 + hs(k + 5) * 1.2, yT = rx(x), f = o2 ? q : 1 - q; m.position.set(x + Math.sin(t + k) * .02, 1.3 + yT + .45 - f * .7, .12); m.scale.setScalar(.55); return; }
    if (i === 8 && o2 && L > .3) { m.visible = true; const x = -.9 + hs(k + 5) * 1.8, yT = rx(x); m.position.set(x, 1.3 + yT + .3 - q * .5, -.2); m.scale.setScalar(.7); } });
  ONDAS.forEach((m, k) => { const f = i === 3 ? ((t - tAbs(3, 'clara')) * .8 + k / 3) : -1; m.visible = i === 3 && t > tAbs(3, 'clara') && f < 3; if (!m.visible) return; const ff = f % 1; m.position.set(OVO.position.x - 1.0 + ff * .3, 1.3, .2); m.scale.setScalar(.2 + ff * .6); m.material.opacity = .6 * (1 - ff); });
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-2 + hs(k + 2) * 4, .6 + hs(k + 5) * 2.2, 1 + hs(k + 7)); m.scale.setScalar(Math.sin(f * Math.PI) * 1.6); m.rotation.set(t, t * 1.3, 0); });
  // setas
  SETAS.forEach((g, k) => { g.visible = false; g.scale.setScalar(.45); const b = Math.abs(Math.sin(t * 5 + k)) * .1;
    if (i === 6 && L > .3 && k < 3) { g.visible = true; g.position.set(-1 + k, 1.3 + 1.35 + b, .3); g.rotation.set(0, 0, 0); } });
  const alvo = i === 2 && L > .55 ? V(.08, 1.3 + .7, .3) : i === 5 && L > .6 ? V(-.9, 1.3 + .22, .2) : i === 7 && L > .5 ? V(.2, 1.3 + rx(.2) + .1, .1) : i === 8 && L > .6 ? V(.2, 1.3 + .75, -.1) : i === 9 && L > .45 ? V(-1.35, 1.3 + .45, .2) : i === 12 && L > .3 && L < .9 ? V(-.95 - .2, 1.3 + .75, .1) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .08, 0)); SETA_P.scale.setScalar(i === 7 || i === 12 ? .22 : .4); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[14, 2.4, .2, .3], [11.5, .8, 0, .05], [6.5, .5, 0, .15], [11.5, 1.0, 0, -.1], [11, .8, 0, .08], [10.5, .6, 0, -.05], [12.5, 2.5, 0, .35], [3.6, .5, 0, .1],
  [11, 1.0, 0, -.12], [6, .4, 0, .1], [10, .6, 0, .05], [8, .6, 0, -.1], [5.5, .4, 0, .12], [8.5, 1.6, .1, .25], [10, 2.2, .2, -.2]];
function fx(t, A) { }
