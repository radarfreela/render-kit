// ---------- HELICÓPTERO · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const vermelha = g => { g.traverse(o => { if (o.material) { o.material = o.material.clone(); o.material.color.setHex(0xd8262a); o.material.emissive.setHex(0xaa1010); } }); return g; };
const SUST = seta(); MUNDO.add(SUST); const PESO = vermelha(seta()); MUNDO.add(PESO);
const LADO = [seta(), seta()]; LADO.forEach(g => MUNDO.add(g));
const DPI = Math.PI * 2;
// velocidade do rotor (rad/s) ao longo do vídeo
const omega = t => { const i = fala(t); if (i === 0) return lerp(5, 9, seg(t, 0, 0, .3)); if (i === 1) return 5.5; if (i === 11) return lerp(9, 6.5, seg(t, 11, .2, .7)); if (i === 12) return 7; if (i === 13) return lerp(7, 3, seg(t, 13, .2, 1)); return 9; };
let _cache = [0, 0];
const angRotor = t => { let [t0, a] = _cache; if (t < t0) { t0 = 0; a = 0; } const dt = .02; while (t0 + dt <= t) { a += omega(t0) * dt; t0 += dt; } a += omega(t0) * (t - t0); _cache = [t0, a - omega(t0) * (t - t0)]; return a; };
function estado(t) {
  const i = fala(t), L = loc(t, i);
  let y = 0, x = 0, guinada = 0, incl = 0, tiltR = 0, col = .12, cic = 0, alavanca = 0;
  if (i === 0) y = 2.6 * eio(seg(t, 0, .35, 1));
  else if (i === 1 || i === 2) y = 2.6 + .1 * Math.sin(t * 1.5);
  else if (i === 3) { y = lerp(2.6, 5.5, eio(seg(t, 3, .25, .75))); col = .12 + .1 * seg(t, 3, .1, .3); }
  else if (i >= 4 && i <= 6) y = 5.5 + .12 * Math.sin(t * 1.3);
  else if (i === 7) { y = 5.5; tiltR = .22 * seg(t, 7, .05, .3); incl = .16 * seg(t, 7, .1, .35); x = 14 * Math.pow(seg(t, 7, .2, 1), 1.4); }
  else if (i === 8) { y = 5.5; tiltR = .18 * Math.sin((t - T0[8]) * 2.2); cic = .25 * Math.sin((t - T0[8]) * 1.4); }
  else if (i === 9) { y = 5.5 + 1.1 * Math.sin((t - T0[9]) * 2.6); }
  else if (i === 10) { const a = tAbs(10, 'alavanca'); alavanca = seg(t, 10, cl((a - T0[10]) / (FIM[10] - T0[10]) + .05), .7); col = .12 + .2 * alavanca; y = 5.5 + 1.6 * eio(seg(t, 10, .55, 1)); }
  else if (i === 11) { y = lerp(7.1, 5.8, eio(seg(t, 11, .3, 1))); }
  else if (i === 12) { y = lerp(5.8, 0, eio(seg(t, 12, .08, .8))); col = .02; }
  else if (i === 13) y = 0;
  else if (i === 14) { y = 6 * eio(seg(t, 14, .15, 1)); x = 9 * Math.pow(seg(t, 14, .4, 1), 1.6); incl = .12 * seg(t, 14, .4, .6); tiltR = .15 * seg(t, 14, .4, .6); }
  if (i === 4) guinada = -1.9 * Math.pow(seg(t, 4, .15, 1), 1.6);
  else if (i === 5) guinada = -1.9 * (1 - eio(seg(t, 5, .15, .55)));
  const cauda = i < 5 ? 0 : i === 5 ? seg(t, 5, .05, .25) : 1;
  const fant = i === 6 ? seg(t, 6, .2, .4) * (1 - seg(t, 6, .75, .92)) : 0;
  const transp = i === 10 ? seg(t, 10, .02, .15) : 0;
  const fumaca = i === 11 ? seg(t, 11, .05, .2) : i === 12 ? 1 - seg(t, 12, .4, .7) : 0;
  const auto = i === 12 ? seg(t, 12, .05, .2) : 0;
  const vento = auto > .5 ? 0 : i === 0 ? seg(t, 0, .1, .3) : i === 13 ? 1 - seg(t, 13, .3, .9) : 1;
  const fim = i >= 13 ? seg(t, 13, .1, .4) : 0;
  return { i, L, y, x, guinada, incl, tiltR, col, cic, alavanca, cauda, fant, transp, fumaca, auto, vento, fim };
}
const apontar = (g, alvo, dir, s, t) => { g.visible = !!alvo; if (!alvo) return; const b = Math.abs(Math.sin(t * 5)) * .1 * s / .5; g.scale.setScalar(s);
  if (dir === 'baixo') { g.rotation.set(0, 0, 0); g.position.copy(alvo).add(V(0, .1 * s + b, 0)); }
  else if (dir === 'esq') { g.rotation.set(0, 0, -Math.PI / 2); g.position.copy(alvo).add(V(.1 * s + b, 0, 0)); }
  else if (dir === 'cima') { g.rotation.set(0, 0, Math.PI); g.position.copy(alvo).add(V(0, -.1 * s - b, 0)); }
  else { g.rotation.set(0, 0, Math.PI / 2); g.position.copy(alvo).add(V(-.1 * s - b, 0, 0)); } };
const FOCO = [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [-4.3, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [.4, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]];
const SEGUE = [.75, 1, 1, .85, 1, 1, 1, 1, 1, 1, 1, 1, .8, .5, .6];     // quanto a câmera acompanha a altura do helicóptero
const WP = new THREE.Vector3();
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const f = i === 0 ? 1 : eio((t - T0[i]) / 2.2), k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], s = lerp(SEGUE[Math.max(0, i - 1)], SEGUE[i], f);
    MUNDO.position.set(-lerp(k0[0], k1[0], f) - E.x, -E.y * s, -lerp(k0[2], k1[2], f)); }
  HELI.position.set(E.x, E.y, 0); HELI.rotation.set(0, 0, -E.incl); CORPO.rotation.y = E.guinada;
  const a = angRotor(t); ROTOR.rotation.set(0, a, -E.tiltR); PRATO.rotation.set(0, 0, -E.tiltR * .8);
  const om = omega(t); DISCO.material.opacity = cl((om - 5) / 4) * .16;
  PAS.forEach((pa, k) => { const az = a + k * Math.PI / 2; pa.rotation.x = E.col + E.cic * Math.sin(az); });
  BIELAS.forEach((b, k) => { const az = a + k * Math.PI / 2; b.position.set(Math.cos(az) * .33, 2.97 + Math.sin(az) * E.cic * .3 - E.tiltR * Math.cos(az) * .3, -Math.sin(az) * .33); });
  PRATO_C.rotation.y = a;
  // rotor de cauda
  ROTOR_C.visible = DISCO_C.visible = E.cauda > .01; ROTOR_C.scale.setScalar(Math.max(.01, eio(E.cauda))); ROTOR_C.rotation.z = t * 30; DISCO_C.material.opacity = .2 * E.cauda;
  MAT_RC.emissive.setHex(0xffb21f); MAT_RC.emissiveIntensity = i === 5 && L > .55 ? .5 + .3 * Math.sin(t * 8) : 0;
  // transparência da cabine (coletivo) e alavanca
  MAT_VERM.opacity = 1 - .72 * E.transp; MAT_VERM.depthWrite = E.transp < .5; MAT_VIDRO.opacity = .9 - .7 * E.transp;
  COLETIVO.rotation.z = .35 * eio(E.alavanca); MAT_COL.emissive.setHex(0xffb21f); MAT_COL.emissiveIntensity = i === 10 && L > .7 ? .6 + .3 * Math.sin(t * 8) : 0;
  { const p = V(.82, 0, 0).applyAxisAngle(V(0, 0, 1), COLETIVO.rotation.z).add(COLETIVO.position); MAO.position.copy(p).add(V(0, .06, 0)); MAO.visible = i >= 9 && i <= 11; }
  MAT_PRATO_C.emissive.setHex(0xffb21f); MAT_PRATO_C.emissiveIntensity = i === 8 && L > .55 ? .45 + .3 * Math.sin(t * 8) : 0; MAT_PRATO_B.emissive.setHex(0xffb21f); MAT_PRATO_B.emissiveIntensity = MAT_PRATO_C.emissiveIntensity * .7;
  MAT_PA.emissive.setHex(0xffb21f); MAT_PA.emissiveIntensity = (i === 1 && L > .55) || (i === 2 && L < .5) ? .45 + .3 * Math.sin(t * 8) : 0;
  FANTASMA.visible = E.fant > .01; MAT_FANT.opacity = .45 * E.fant * (.75 + .25 * Math.sin(t * 9));
  LUZ_ALERTA.visible = (i === 11 || i === 12 || i === 4) && Math.sin(t * 12) > 0;
  // vento das pás (para baixo) ou subindo pelo rotor (autorrotação)
  VENTO.forEach((m, k) => { const on = E.vento > .02 || E.auto > .02; m.visible = on; if (!on) return; const q = (t * 1.3 + hs(k)) % 1, r = Math.sqrt(hs(k + 3)) * 4.2, an = hs(k + 7) * DPI;
    const sobe = E.auto > .5; const yy = sobe ? E.y - 1.5 + q * 6 : E.y + 3.0 - q * 4.5; m.position.set(E.x + Math.cos(an) * r, yy, Math.sin(an) * r);
    m.material.opacity = .55 * Math.sin(q * Math.PI) * (sobe ? E.auto : E.vento); m.material.color.setHex(sobe ? 0x8fe0ff : 0xffffff); });
  POEIRA.forEach((m, k) => { const on = E.y < 2.2 && (i === 0 || i === 12 || i === 13) && E.vento + E.auto > .1; m.visible = on; if (!on) return; const q = (t * .7 + hs(k)) % 1, an = hs(k + 5) * DPI, r = 1.5 + q * 4.5;
    m.position.set(E.x + Math.cos(an) * r, .15 + q * .5, Math.sin(an) * r); m.scale.setScalar(.6 + q * 1.6); m.material.opacity = .55 * (1 - q) * (1 - E.y / 2.2); });
  FUMACA.forEach((m, k) => { m.visible = E.fumaca > .01; if (!m.visible) return; const q = (t * .5 + hs(k)) % 1;
    m.position.set(E.x - .8 - q * 2.5, E.y + 2.3 + q * 1.6, (hs(k + 2) - .5) * .5 * (1 + q)); m.scale.setScalar(.6 + q * 2); m.material.opacity = .7 * (1 - q) * E.fumaca; });
  BIRUTA.rotation.y = Math.sin(t * 2) * .2;
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(E.x - 3 + hs(k + 2) * 6, E.y + .5 + hs(k + 5) * 3.5, 2.5); m.scale.setScalar(Math.sin(f * Math.PI) * 1.6 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // setas de força: sustentação (sobe) e peso (desce); guinada (4) e empurrão da cauda (5); para frente (7)
  const H = V(E.x, E.y, 0);
  const sust = i === 2 ? seg(t, 2, .55, .7) : i === 3 ? 1 : i === 7 ? 1 : i === 9 ? 1 : i === 10 && E.alavanca > .2 ? 1 : 0;
  SUST.visible = sust > .01; if (SUST.visible) { const g = i === 3 ? 1 + .7 * seg(t, 3, .1, .4) : i === 10 ? 1 + .6 * E.alavanca : i === 9 ? 1 + .5 * Math.cos((t - T0[9]) * 2.6) : 1; SUST.scale.setScalar(.9 * g * sust);
    SUST.rotation.set(0, 0, Math.PI - (i === 7 ? .5 : 0)); SUST.position.copy(H).add(V(i === 7 ? .3 : 0, 4.0, 0)); }
  PESO.visible = i === 3 || i === 9; if (PESO.visible) { PESO.scale.setScalar(.9); PESO.rotation.set(0, 0, 0); PESO.position.copy(H).add(V(0, -.2, 0)); }
  LADO.forEach((g, k) => { g.visible = false;
    if (i === 4 && L > .2) { g.visible = true; const s = k ? 1 : -1; g.scale.setScalar(.7); const Y = V(0, 1, 0); const p = V(s * 2.6, 1.4, 0).applyAxisAngle(Y, E.guinada).add(H);
      const d = V(0, 0, s).applyAxisAngle(Y, E.guinada); g.quaternion.setFromUnitVectors(V(0, -1, 0), d); g.position.copy(p).add(d.clone().multiplyScalar(-.5)); }
    if (i === 5 && L > .2 && k === 0) { g.visible = true; g.scale.setScalar(.55); const Y = V(0, 1, 0); const d = V(0, 0, -1).applyAxisAngle(Y, E.guinada); const p = V(-4.6, 2.15, .9).applyAxisAngle(Y, E.guinada).add(H);
      g.quaternion.setFromUnitVectors(V(0, -1, 0), d); g.position.copy(p); } });
  // seta da peça apresentada
  let a1 = null, d1 = 'baixo', s1 = .7;
  if (i === 1 && L > .5) { const az = a + .4; a1 = H.clone().add(V(Math.cos(az) * 2.4, 3.45, -Math.sin(az) * 2.4)); s1 = .8; }
  else if (i === 5 && L > .55) { a1 = H.clone().add(V(-4.6, 2.85, .16).applyAxisAngle(V(0, 1, 0), E.guinada)); s1 = .6; }
  else if (i === 8 && L > .55) { a1 = H.clone().add(V(.5, 2.67, 0)); d1 = 'esq'; s1 = .35; }
  else if (i === 10 && L > .7) { a1 = H.clone().add(V(.05 + .82 * Math.cos(COLETIVO.rotation.z), .85 + .82 * Math.sin(COLETIVO.rotation.z) + .15, -.05)); s1 = .3; }
  else if (i === 12 && L > .75) { a1 = H.clone().add(V(0, 4.0, 0)); s1 = .8; }
  apontar(SETA_P, a1, d1, s1, t);
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[18, 4.6, 2.2, .95], [11, 7.6, 2.6, .7], [15, 2.6, 1.9, .35], [18, 3.4, 2.2, .6], [15, 7.5, 2.0, .9], [9.5, 3.4, 2.1, -.12], [17, 4.2, 1.9, .75],
  [16, 3.2, 1.9, .22], [4.4, 3.4, 2.75, .8], [17, 2.6, 2.0, 1.1], [6.0, 2.3, 1.45, .55], [15, 4.2, 2.0, .5], [18, 4.4, 2.0, .8], [16, 6, 1.6, .4], [20, 7, 2.2, -.2]];
function fx(t, A) { }
