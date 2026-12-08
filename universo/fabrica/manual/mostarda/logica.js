// ---------- MOSTARDA · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const Y0 = V(0, 1, 0), QQ = new THREE.Quaternion(), DUM = new THREE.Object3D();
const GIGA_Y = 1.6, MAO_P = V(0, 1.3, .3);
const SOLO_C = SOLO.map((m, k) => [new THREE.Color(TERRA[Math.min(2, k)]), new THREE.Color(TERRA_M[Math.min(2, k)])]);
// tudo que a planta é, em função de uma "idade" v (0 = semente, 1 = planta adulta)
function vida(v) {
  const p = {};
  p.root = .5 * cl(v / .07) + .5 * cl((v - .2) / .4);
  p.lat = cl((v - .14) / .5);
  p.caule = v > .075;
  p.ht = v < .14 ? lerp(SY + .1, .22, eio((v - .075) / .065)) : v < .2 ? lerp(.22, .36, (v - .14) / .06) : v < .78 ? lerp(.36, 2.6, eio((v - .2) / .58)) : lerp(2.6, 3.0, eo((v - .78) / .22));
  p.r = lerp(.022, .13, cl((v - .15) / .75));
  p.cot = cl((v - .12) / .04); p.cotS = (.2 + .1 * cl((v - .14) / .08)) * (1 - cl((v - .5) / .12));
  p.folha = k => k < 2 ? cl((v - .15) / .06) * (.14 + .45 * cl((v - .22) / .5)) : cl((v - (.22 + k * .04)) / .08) * .5;
  p.galho = k => cl((v - (.3 + k * .035)) / .25);
  p.espalha = .5 + .5 * cl((v - .72) / .28);
  p.flor = cl((v - .62) / .2);
  p.topo = cl((v - .3) / .3);
  return p;
}
function estado(t) {
  const i = fala(t), L = loc(t, i);
  let v = 0;
  if (i === 0) v = seg(t, 0, .06, .9);
  else if (i === 1) v = 1 - seg(t, 1, 0, .2);
  else if (i === 5) v = .07 * seg(t, 5, .28, .85);
  else if (i === 6) v = lerp(.07, .16, seg(t, 6, .05, .85));
  else if (i === 7) v = lerp(.16, .22, seg(t, 7, .05, .7));
  else if (i === 8) v = lerp(.22, .78, seg(t, 8, .05, .9));
  else if (i === 9) v = lerp(.78, 1, seg(t, 9, 0, .6));
  else if (i >= 10) v = 1;
  return { i, L, v };
}
// foco do quadro: o mundo anda pra peça ficar no centro [x, y]
const FOCO = [[0, .9], [0, 1.3], [0, GIGA_Y], [0, GIGA_Y], [0, -.15], [0, -.75], [0, -.15], [0, .32], [.5, 1.5], [.2, 2.0], [-.5, .2], [0, 1.6], [0, 1.4], [.3, 1.3], [.3, 1.3]];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L, P = vida(E.v);
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); let fx_ = lerp(k0[0], k1[0], f), fy = lerp(k0[1], k1[1], f);
    if (i === 10) fy += 2.2 * seg(t, 10, .3, .85); if (i === 11) fy += 2.2 * (1 - eio((t - T0[11]) / 2.2));
    MUNDO.position.set(-fx_, -fy, 0); MUNDO.rotation.y = i === 14 ? -.45 * seg(t, 14, 0, 1) : 0; }
  // ---- solo molhado (fala 4 em diante, seca na 8) ----
  const mol = i === 4 ? seg(t, 4, .3, .7) : i >= 5 && i <= 7 ? 1 : i === 8 ? 1 - seg(t, 8, .2, .8) : 0;
  SOLO.forEach((m, k) => m.material.color.copy(SOLO_C[k][0]).lerp(SOLO_C[k][1], mol));
  // ---- mão (fala 1) ----
  const maoOn = i === 1 ? eo(seg(t, 1, 0, .3)) : i === 2 ? 1 - seg(t, 2, .15, .45) : 0;
  MAO.visible = maoOn > .01; MAO.position.set(MAO_P.x, MAO_P.y - (1 - maoOn) * 2.6, MAO_P.z); MAO.rotation.set(.05 * Math.sin(t * 1.3), .08 * Math.sin(t * .9), .04 * Math.sin(t * 1.1));
  // grão herói: sobe e brilha no "semente"; fala 10 = o grão de 2 mm no chão
  const tSem = tAbs(1, 'semente'), heroiPal = MAO.position.clone().add(V(.06, .27, -.06));
  HEROI.visible = false; AURA.visible = false;
  if (i === 1 || (i === 2 && L < .2)) { HEROI.visible = true; const up = i === 1 ? eo((t - tSem + .4) / .5) : 1; HEROI.position.copy(heroiPal).add(V(0, .09 * up + .01 * Math.sin(t * 4) * up, 0)); HEROI.scale.setScalar(1 + .4 * up);
    HEROI.material.emissiveIntensity = .9 * up * (.7 + .3 * Math.sin(t * 7)); AURA.visible = up > .05; AURA.position.copy(HEROI.position); AURA.scale.setScalar(.05 + .03 * Math.sin(t * 5)); AURA.lookAt(C.position); AURA.material.opacity = .8 * up;
    if (i === 2) HEROI.visible = false; }
  if (i === 10) { HEROI.visible = true; HEROI.position.set(-.42, .05, -.22); HEROI.scale.setScalar(1.2); HEROI.material.emissiveIntensity = .9 * (.7 + .3 * Math.sin(t * 7));
    AURA.visible = true; AURA.position.copy(HEROI.position); AURA.scale.setScalar(.07 + .03 * Math.sin(t * 5)); AURA.lookAt(C.position); AURA.material.opacity = .8 * (1 - seg(t, 10, .5, .7)); }
  // ---- semente: tamanho, lugar, corte ----
  let sv = false, ss = 1, sp = V(0, SY, 0), corte = 0, rotz = 0, crack = 0;
  if (i === 0) { sv = E.v < .24; ss = .24 * (1 - cl((E.v - .16) / .08)); crack = cl(E.v / .03); }
  else if (i === 2) { sv = true; const g = eio(seg(t, 2, 0, .25)); ss = lerp(.026, 1, g); sp = heroiPal.clone().lerp(V(0, GIGA_Y, 0), g); const c = seg(t, 2, .3, .55); corte = c > 0 ? lerp(1.06, 0, c) : 1000; }
  else if (i === 3) { sv = true; ss = 1; sp = V(0, GIGA_Y, 0); rotz = .22 * Math.sin(Math.PI * L); }
  else if (i === 4) { sv = true; const a = eio(seg(t, 4, 0, .3)), b = seg(t, 4, .3, .45); ss = lerp(1, .2, a) * (1 + .3 * seg(t, 4, .55, .95)); sp = V(0, lerp(GIGA_Y, .45, a), 0); sp.y = lerp(sp.y, SY, eo(b)); }
  else if (i === 5) { sv = true; ss = .26; crack = seg(t, 5, .05, .3); }
  else if (i === 6) { sv = true; ss = .26; crack = 1; }
  else if (i === 7) { sv = L < .6; ss = .26 * (1 - seg(t, 7, .3, .6)); crack = 1; }
  SEM.visible = sv && ss > .005; SEM.position.copy(sp); SEM.scale.setScalar(Math.max(.005, ss)); SEM.rotation.z = rotz;
  CORTE.constant = corte; const zc = corte > 900 ? 2 : corte / Math.max(.005, ss), capR = Math.sqrt(Math.max(0, 1 - zc * zc));
  CASCA.forEach(g => { const u = g.userData, ang = u.s * -.32 * crack; g.rotation.z = ang; g.position.set(-Math.sin(ang), 1 - Math.cos(ang), 0);
    u.tampa.visible = u.anel.visible = capR > .02; u.tampa.position.z = u.anel.position.z = zc + .004; u.tampa.scale.setScalar(Math.max(.01, capR)); u.anel.scale.setScalar(Math.max(.01, capR));
    u.tampa.material.emissiveIntensity = i === 3 ? .35 * seg(t, 3, .1, .3) * (.7 + .3 * Math.sin(t * 5)) : 0; });
  // embrião acende no "embrião"; grânulos da reserva brilham e correm pro embrião (fala 3)
  const tEmb = tAbs(2, 'embrião'); const embOn = i === 2 ? cl((t - tEmb + .3) / .3) : 0;
  EMB_MAT.emissiveIntensity = embOn * (.35 + .25 * Math.sin(t * 7)) + (i === 4 ? .15 * seg(t, 4, .6, .9) : 0);
  EMB.scale.setScalar(1 + (i === 4 ? .08 * seg(t, 4, .6, .95) : 0) + (i === 3 ? .06 * Math.max(0, Math.sin(t * 4)) * seg(t, 3, .3, .5) : 0));
  GRANULOS.forEach((m, k) => { const u = m.userData; let x = u.x, y = u.y, sc = 1;
    if (i === 3) { const f = ((t - T0[3]) * .35 + hs(k + 3)) % 1, on = seg(t, 3, .25, .45); const pe = EMB_PTS[1 + (k % 5)]; x = lerp(u.x, pe.x, on * f); y = lerp(u.y, pe.y, on * f); sc = 1 - .7 * on * f; }
    m.position.set(x, y, zc + .02); m.scale.setScalar(sc); m.visible = capR > .5 || i === 4 || i === 5 || i === 6;
    m.material.emissiveIntensity = i === 3 ? .6 * seg(t, 3, .1, .3) : 0; });
  // gotas de água entrando na semente (fala 4)
  AGUA.forEach((m, k) => { m.visible = false; if (i !== 4 || L < .42 || L > .95) return; const f = ((t - T0[4]) * .7 + hs(k + 60)) % 1; m.visible = true;
    const x0 = (hs(k + 61) - .5) * 1.6; m.position.set(lerp(x0, 0, f * f), lerp(-.02, SY + .05, f), .06); m.scale.setScalar(.7 * (1 - f * .5)); });
  // ---- planta ----
  PLANTA.visible = E.v > .001;
  RAIZ.geometry.setDrawRange(0, Math.floor(P.root * 48) * TUBO_RAD * 6);
  LATS.forEach((m, k) => m.geometry.setDrawRange(0, Math.floor(cl(P.lat * 1.5 - k * .05) * 48) * TUBO_RAD * 6));
  const rTip = RAIZ.userData.curve.getPoint(Math.max(.001, P.root));
  PELOS.forEach((m, k) => { const f = .05 + k / 30 * .9, p = RAIZ.userData.curve.getPoint(f); m.visible = P.root > f + .03 && E.v < .3; m.position.set(p.x + (k % 2 ? .05 : -.05), p.y, .04); m.scale.setScalar(.6 + .4 * Math.sin(t * 3 + k)); });
  CAULE.visible = P.caule; CAULE.position.set(0, SY + .05, .02); CAULE.scale.set(P.r, Math.max(.01, P.ht - SY - .05), P.r); CAULE.rotation.z = .02 * Math.sin(t * 1.1);
  const topo = V(0, P.ht, .02), balanco = .025 * Math.sin(t * 1.3) * cl(P.ht / 2);
  COTIL.forEach(c => { const s = c.userData.s; c.visible = P.caule && P.cotS > .01 && P.ht > -.05; c.position.copy(topo); c.rotation.set(0, 0, s * lerp(1.45, .6, eo(P.cot)) + balanco); c.scale.setScalar(Math.max(.01, P.cotS / .2)); });
  FOLHAS.forEach(f => { const u = f.userData, sc = P.folha(u.k); f.visible = sc > .01 && P.caule; f.position.set(0, u.k < 2 ? P.ht - .03 : u.h * P.ht, .02); f.rotation.set(0, u.a + (u.k < 2 ? 0 : 0), -.35 + balanco); f.scale.setScalar(Math.max(.01, sc / .32)); });
  const flor = P.flor * (i === 11 ? 1 - seg(t, 11, .1, .5) * .6 : 1);
  GALHOS.forEach(g => { const u = g.userData, gr = P.galho(u.k); g.visible = gr > .01; if (!g.visible) return; g.position.set(0, u.f * P.ht, .02);
    const el = u.el * (.7 + .3 * P.espalha) + .05 * Math.sin(t * 1.2 + u.k), d = V(Math.cos(u.a) * Math.sin(el), Math.cos(el), Math.sin(u.a) * Math.sin(el));
    g.quaternion.copy(QQ.setFromUnitVectors(Y0, d)); const Lg = u.Lm * eo(gr) * P.espalha; u.br.scale.set(P.r * .5 * gr, Math.max(.01, Lg), P.r * .5 * gr);
    u.copa.position.set(0, Lg, 0); u.copa.quaternion.copy(g.quaternion.clone().invert()); u.copa.scale.setScalar(Math.max(.01, ebk(gr)) * (.7 + .3 * P.espalha));
    u.flores.visible = flor > .01; u.flores.scale.setScalar(Math.max(.01, flor)); u.vagens.visible = i >= 10; u.vagens.scale.setScalar(i === 10 ? seg(t, 10, .1, .4) : 1);
    u.tip = g.position.clone().add(d.multiplyScalar(Lg)); });
  TOPO.visible = P.topo > .01; TOPO.position.set(0, P.ht, .02); TOPO.scale.setScalar(Math.max(.01, ebk(P.topo))); TOPO.children.forEach((c, q) => { if (q >= 4) c.visible = flor > .01; });
  // fotossíntese (fala 7): folhas acendem, luz entra, água sobe, ar entra
  const fot = i === 7 ? seg(t, 7, .1, .3) : 0, tFot = tAbs(7, 'fotossíntese');
  FOLHA_MAT.emissiveIntensity = fot * (.05 + .07 * Math.max(0, Math.sin(t * 6))) + (i === 7 ? .08 * cl((t - tFot + .3) / .3) : 0);
  const sunD = sol.position.clone().normalize();
  LUZP.forEach((m, k) => { const f = (t * .55 + hs(k + 200)) % 1; m.visible = fot > .01; if (!m.visible) return; const alvo = topo.clone().add(V((hs(k + 201) - .5) * .5, (hs(k + 202) - .5) * .1, (hs(k + 203) - .5) * .4));
    const ini = alvo.clone().add(sunD.clone().multiplyScalar(2.2)).add(V((hs(k + 204) - .5) * .8, 0, 0)); m.position.copy(ini.lerp(alvo, f)); m.material.opacity = fot * Math.sin(Math.PI * f); m.rotation.set(t * 3, t * 2, 0); });
  RAIOS.forEach((m, k) => { m.visible = fot > .01; if (!m.visible) return; const a = topo.clone().add(V((k - 3) * .08, 0, 0)), b = a.clone().add(sunD.clone().multiplyScalar(3));
    const dd = b.clone().sub(a); m.position.copy(a).add(b).multiplyScalar(.5); m.scale.set(1, dd.length(), 1); m.quaternion.copy(QQ.setFromUnitVectors(Y0, dd.normalize())); m.material.opacity = fot * (.45 + .2 * Math.sin(t * 4 + k)); });
  AR.forEach((m, k) => { const f = (t * .4 + hs(k + 300)) % 1, s = k % 2 ? 1 : -1; m.visible = fot > .01; if (!m.visible) return;
    m.position.set(s * lerp(1.1, .12, f), topo.y + (hs(k + 301) - .5) * .25 + .05 * Math.sin(t * 3 + k), .15 + (hs(k + 302) - .5) * .4); m.material.opacity = .8 * fot * Math.sin(Math.PI * f); });
  if (i === 7) AGUA.forEach((m, k) => { const f = ((t - T0[7]) * .45 + k / AGUA.length) % 1; m.visible = fot > .01; const yb = -1.0; m.position.set(.0, lerp(yb, topo.y, f), .06); m.scale.setScalar(.55); });
  // ---- boneco (fala 8 em diante) ----
  BONECO.visible = i >= 8; const anda = i === 8 ? eio(seg(t, 8, 0, .3)) : 1; BONECO.position.set(lerp(4.5, 1.55, anda), anda < 1 ? Math.abs(Math.sin(t * 9)) * .05 : 0, -.9);
  BONECO.rotation.y = anda < 1 ? -Math.PI / 2 * 0 : .2 * Math.sin(t * .7);
  // ---- ninhos e passarinhos (fala 9 em diante) ----
  const gN = NINHOS.map(n => { const g = GALHOS[n.userData.k]; const ok = g.visible && g.userData.tip; n.visible = !!ok && i >= 9; if (ok) n.position.copy(g.userData.tip).add(V(0, -.12, 0)); n.scale.setScalar(i === 9 ? ebk(seg(t, 9, .35, .55)) + .01 : 1); return n.position.clone(); });
  AVES.forEach((b, k) => { const u = b.userData; b.visible = i >= 9; if (!b.visible) return;
    const ninho = gN[k === 2 ? 1 : 0].clone().add(V(k === 1 ? .16 : k === 0 ? -.12 : 0, .1, 0)), voa = k === 3;
    const ini = V(k % 2 ? 7 : -7, 4.5 + k * .6, -3 - k);
    let f = i === 9 ? eio(seg(t, 9, .15 + k * .1, .6 + k * .1)) : 1; let p;
    if (voa) { const a = t * 1.1; p = V(Math.cos(a) * 1.8, 2.7 + .3 * Math.sin(t * 2), Math.sin(a) * 1.4 - .3); if (i === 9) p.lerp(ini, 1 - f); b.rotation.set(0, -a - Math.PI, .1); }
    else { p = ini.clone().lerp(ninho, f); p.y += Math.sin(Math.PI * f) * 1.2; if (f < 1) b.rotation.set(0, Math.atan2(-(ninho.z - ini.z), ninho.x - ini.x), 0); else b.rotation.set(0, .6 * Math.sin(t * .8 + k), 0); p.y += f >= 1 ? Math.abs(Math.sin(t * 3 + k)) * .03 : 0; }
    b.position.copy(p); const bate = voa || f < 1; u.asas.forEach(w => w.rotation.x = bate ? w.userData.s * Math.sin(t * 28 + k) * .9 : w.userData.s * -.15); });
  // ---- régua de 3 m (fala 10) ----
  REGUA.visible = i === 10 && L > .2; REGUA.position.set(-1.05, 0, -.45); REGUA.scale.set(1, Math.max(.01, seg(t, 10, .25, .8)), 1);
  // ---- milhares de sementes caindo (fala 11 em diante ficam no chão) ----
  CHUVA_S.visible = i >= 11;
  if (CHUVA_S.visible) { const tips = GALHOS.map(g => g.userData.tip || V(0, 2, 0)); const dur = FIM[11] - T0[11];
    for (let k = 0; k < 1500; k++) { const ts = T0[11] + hs(k + 3000) * dur * .75, dt = t - ts, tp = tips[k % tips.length];
      const p0 = V(tp.x + (hs(k + 3001) - .5) * .7, tp.y + (hs(k + 3002) - .3) * .4, tp.z + (hs(k + 3003) - .5) * .7); const vx = (hs(k + 3004) - .5) * .8, vz = (hs(k + 3005) - .5) * .8;
      const chao_ = Math.abs(p0.x) < TR_X && p0.z > 0 ? FUNDO_T + .02 : .03; const tl = Math.sqrt(2 * (p0.y - chao_) / 4);
      if (dt < 0) DUM.scale.setScalar(.0001); else { const tt = Math.min(dt, tl); DUM.position.set(p0.x + vx * tt, Math.max(chao_, p0.y - 2 * tt * tt), p0.z + vz * tt); DUM.scale.setScalar(1); DUM.rotation.set(k, k * .7, 0); }
      DUM.updateMatrix(); CHUVA_S.setMatrixAt(k, DUM.matrix); } CHUVA_S.instanceMatrix.needsUpdate = true; }
  // ---- mudinhas nascendo em volta (fala 12 em diante) ----
  MUDAS.forEach((m, k) => { const g = i === 12 ? ebk(seg(t, 12, .3 + k * .05, .5 + k * .05)) : i > 12 ? 1 : 0; m.visible = g > .01; m.scale.setScalar(Math.max(.01, g) * 1.6); m.rotation.y = .3 * Math.sin(t + k); });
  // ---- pergaminho (fala 12) ----
  const pg = i === 12 ? seg(t, 12, .04, .3) * (1 - seg(t, 12, .9, 1)) : 0; PERG.visible = pg > .01;
  if (PERG.visible) { desenhaPerg(); PERG.position.copy(C.position).multiplyScalar(.5).sub(MUNDO.position).add(V(0, .5 + Math.sin(t) * .04, 0)); PERG.scale.setScalar(.3); PERG.lookAt(C.position); const w = Math.max(.02, eio(pg));
    PERG_F.scale.set(w, 1, 1); ROLOS.forEach(r => r.position.set(r.userData.s * 2 * w, 0, .05)); }
  // ---- seta da peça apresentada ----
  SETA_P.visible = false; SETA_P.rotation.set(0, 0, 0);
  const pulo = Math.abs(Math.sin(t * 5));
  if (i === 1 && t > tSem - .3) { SETA_P.visible = true; SETA_P.scale.setScalar(.17); SETA_P.position.copy(HEROI.position).add(V(0, .05 + pulo * .04, 0)); }
  else if (i === 2 && embOn > 0) { SETA_P.visible = true; SETA_P.scale.setScalar(.55); SETA_P.position.set(.12, GIGA_Y + .72 + pulo * .12, .3); }
  else if (i === 3 && L > .15 && L < .75) { SETA_P.visible = true; SETA_P.scale.setScalar(.5); SETA_P.rotation.z = Math.PI / 2; SETA_P.position.set(-.62 - .08 - pulo * .1, GIGA_Y - .25, .3); }
  else if (i === 5 && t > tAbs(5, 'raiz') - .5) { SETA_P.visible = true; SETA_P.scale.setScalar(.3); SETA_P.rotation.z = Math.PI / 2; SETA_P.position.set(rTip.x - .06 - pulo * .06, rTip.y, .12); }
  else if (i === 7 && t > tFot - .4) { SETA_P.visible = true; SETA_P.scale.setScalar(.3); SETA_P.position.set(0, P.ht + .22 + pulo * .06, .15); }
  else if (i === 10 && L < .55) { SETA_P.visible = true; SETA_P.scale.setScalar(.25); SETA_P.position.copy(HEROI.position).add(V(0, .08 + pulo * .05, 0)); }
  return { E, P };
}
// [distância, altura, alvo y, giro]
const CAMK = [[10.5, 1.0, 0, .3], [2.6, 2.3, -.05, -.12], [7.4, .5, 0, .14], [6.6, 1.5, .05, -.2], [4.4, .4, 0, .12], [3.2, .1, 0, -.12], [3.8, .9, 0, .16], [3.0, 1.5, .05, -.2],
  [10.5, 1.1, 0, .32], [10, 2.0, 0, -.3], [5.6, .4, 0, .1], [8.5, 1.0, 0, .22], [12, 2.0, 0, -.1], [16.5, 3.4, 0, .32], [15.5, 2.8, 0, -.1]];
function fx(t, A) { const i = A.E.i;
  chuva(t, i === 4 ? seg(t, 4, .12, .3) * (1 - seg(t, 4, .5, .65)) : 0);
  const ph = i === 8 ? Math.sin(seg(t, 8, .05, .95) * Math.PI * 4) : 0; sol.position.set(6 + 7 * ph, AC ? 8.5 : 11, 8 - 3 * Math.abs(ph));   // visual alto: sol mais baixo (sombra comprida de manhã)
  S.background.copy(CEU); }
