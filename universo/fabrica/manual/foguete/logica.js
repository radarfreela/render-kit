// ---------- FOGUETE · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS = [...Array(6)].map(() => { const g = seta(); MUNDO.add(g); return g; });
const aceso = (t, i, i0, p) => i === i0 && t > tAbs(i0, p) - .25;
const brilha = (mat, on, t, cor = 0xffa21f) => { mat.emissive.setHex(cor); mat.emissiveIntensity = on ? .45 + .35 * Math.sin(t * 7) : 0; };
const P_MIST = [[V(-.15, 2.4, -.2), V(-.3, 1.4, -.25), V(-.12, .3, -.15)], [V(.15, .45, -.2), V(.1, .3, -.15)]].map(p => new THREE.CatmullRomCurve3(p));
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const foguete = i >= 1 ? 1 : 0, monta = i === 1 ? seg(t, 1, 0, .22) : 1;
  const nivel1 = i < 1 ? 0 : i === 1 ? seg(t, 1, .3, .8) : i < 6 ? 1 : i === 6 ? 1 - seg(t, 6, .3, .58) : i === 14 || i === 15 ? 1 : 0;
  const nivel2 = i < 1 ? 0 : i === 1 ? seg(t, 1, .3, .8) : i < 7 ? 1 : i === 7 ? 1 - .5 * seg(t, 7, .3, .7) : i >= 14 ? 1 : .5;
  const mistura = i === 2 && L > .1 && L < .75 ? 1 : 0;
  const chama1 = (i === 2 && L > .5) || i === 3 || i === 4 || (i === 6 && L < .58) ? 1 : 0, chama2 = (i === 7 && L > .1) || i === 9 || i === 12 || (i === 11 && L > .6) ? 1 : 0;
  let sobe = 0; if (i === 3) sobe = .35 * seg(t, 3, .4, .9); if (i === 4) sobe = .35 - .2 * seg(t, 4, .1, .5);
  const treme = i === 4 ? 1 : i === 6 && L < .45 ? .5 : 0;
  const separa5 = i === 5 ? seg(t, 5, .2, .4) * (1 - seg(t, 5, .72, .88)) : 0;
  const alt = i < 6 ? 0 : i === 6 ? seg(t, 6, 0, .45) : i === 7 ? 1 + seg(t, 7, 0, .6) : i <= 13 ? 2 : 0;
  const solta1 = i === 6 ? seg(t, 6, .6, 1) : i >= 7 && i <= 13 ? 1 : 0;
  const fumaca = (i === 6 && L < .35) || (i === 4) ? 1 : 0;
  const desvio = i === 11 ? .32 * seg(t, 11, .1, .55) : i === 12 ? .32 * (1 - seg(t, 12, .3, .8)) : 0, sino = i === 12 ? .38 * seg(t, 12, .05, .3) * (1 - seg(t, 12, .7, .95)) : 0;
  const coifa = i === 13 ? seg(t, 13, .12, .35) : 0, voa = i === 13 ? seg(t, 13, .35, .8) : 0, paineis = i === 13 ? seg(t, 13, .45, .7) : 0;
  const fim = i >= 14 ? seg(t, 14, 0, .3) : 0;
  return { i, L, foguete, monta, nivel1, nivel2, mistura, chama1, chama2, sobe, treme, separa5, alt, solta1, fumaca, desvio, sino, coifa, voa, paineis, fim };
}
const FOCO = [0, 0, 0, 0, 0, 0, 0, 0, XO, XO, XO, 0, 0, 0, 0, 0];
const CORDA = V(0, 0, 0), CEU_LUZ = new THREE.Color(0xffb27a), CEU_ESP = new THREE.Color(0xffffff);
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = eio((t - T0[i]) / 2.2), F = lerp(k0, k1, i === 0 ? 1 : f), th = t * .006 + (i === 15 ? (t - T0[15]) * .22 : 0);
    MUNDO.rotation.y = th; MUNDO.position.set(-F * Math.cos(th), 0, F * Math.sin(th)); }   // gira o mundo em volta do ponto focado (cancela o giro lento da câmera)
  // chão, céu, estrelas, Terra
  SOLO.position.y = -E.alt * 24; SOLO.visible = E.alt < 1.3; MAT_CEU.opacity = 1 - cl(E.alt - .7); CEU_ESF.visible = MAT_CEU.opacity > .01; ESTRELAS.material.opacity = cl(E.alt - .9);
  S.fog.far = E.alt > .9 ? 2000 : 170; TERRA_G.visible = E.alt > 1.2; TERRA_G.rotation.y = t * .01; TERRA_G.position.y = -66 - (2 - Math.min(2, E.alt)) * 30;
  // foguete
  FOGUETE.visible = !!E.foguete; FOGUETE.scale.set(1, Math.max(.01, ebk(E.monta)), 1);
  const tr = E.treme ? Math.sin(t * 50) * .025 * E.treme : 0;
  { const a = E.desvio; FOGUETE.rotation.z = a; FOGUETE.position.set(6.5 * Math.sin(a) + tr, E.sobe + 6.5 - 6.5 * Math.cos(a), 0); }
  LIQ1.forEach(m => { const h = Math.max(.01, m.userData.h * E.nivel1); m.scale.y = h; m.position.y = m.userData.y0 + .02 + h / 2; m.visible = E.nivel1 > .01; });
  LIQ2.forEach(m => { const h = Math.max(.01, m.userData.h * E.nivel2); m.scale.y = h; m.position.y = m.userData.y0 + .02 + h / 2; m.visible = E.nivel2 > .01; });
  brilha(MAT_TQ, aceso(t, i, 1, 'tanques') || i === 4, t); MAT_LOX.emissiveIntensity = .35 + (i === 1 && L > .3 ? .2 * Math.sin(t * 6) : 0);
  brilha(MAT_MOTOR, aceso(t, i, 2, 'motor') || (i === 12 && L > .05 && L < .9), t);
  // estágios
  EST1.visible = E.solta1 < .999; EST1.position.set(-E.solta1 * .6, -E.solta1 * E.solta1 * 9, 0); EST1.rotation.z = E.solta1 * .9;
  EST2.position.y = E.separa5 * .9; MAT_CASCA.emissive.setHex(0xffa21f); MAT_CASCA.emissiveIntensity = i === 5 && t > tAbs(5, 'estagios') - .25 ? .3 + .25 * Math.sin(t * 7) : 0;
  MOTOR2.rotation.z = -E.sino;
  const fl = .85 + .2 * Math.sin(t * 40);
  CHAMA1.visible = !!E.chama1; CHAMA1.scale.set(1, fl * (i === 2 ? seg(t, 2, .5, .7) : 1) * (i === 6 ? 1.6 : 1.2), 1);
  CHAMA2.visible = !!E.chama2; CHAMA2.scale.set(1, fl * 1.3, 1);
  // coifa e carga
  COIFA.forEach((g, k) => { const s = k ? -1 : 1; g.rotation.z = s * E.coifa * 1.1; g.position.set((k ? RF : -RF) - s * E.voa * 3, 6.6 - E.voa * 1.5, 0); g.visible = E.voa < .99; });
  brilha(MAT_COIFA, i === 13 && L < .15, t); SAT.position.y = 7.25 + E.voa * 1.4; PAINEIS.forEach((g, k) => { g.scale.x = Math.max(.02, E.paineis); }); brilha(MAT_OURO, aceso(t, i, 13, 'carga'), t);
  // avião subindo onde o ar acaba (fala 0)
  AVIAO.visible = i === 0; let yA = 0;
  if (AVIAO.visible) { const q = seg(t, 0, .05, .6), c = seg(t, 0, .64, 1); yA = lerp(1.5, 7.6, q) - c * c * 4.5; AVIAO.position.set(lerp(-1.6, 1, q) + c * .6, yA, 2.5); AVIAO.rotation.set(0, 0, .45 * (1 - c) - c * 1.4 + Math.sin(t * 9) * .04 * c); }
  AR.forEach((m, k) => { const y = hs(k) * 9.5; m.visible = i === 0 && hs(k + 7) > y / 7.5; if (!m.visible) return; m.position.set((hs(k + 1) - .5) * 9 + Math.sin(t + k) * .1, y, (hs(k + 2) - .5) * 4); });
  // fumaça: do avião (fala 0) e da base (falas 4 e 6)
  FUMACA.forEach((m, k) => { m.visible = false;
    if (i === 0 && L < .62 && k < 12) { const f = (t * .8 + k / 12) % 1; m.visible = true; m.position.copy(AVIAO.position).add(V(-.6 - f * 1.6, -.1 - f * .5, ((k % 2) - .5) * .9)); m.scale.setScalar(.12 + f * .2); m.material.opacity = .7 * (1 - f); return; }
    if (E.fumaca) { const f = (t * .4 + hs(k)) % 1, a = hs(k + 3) * 6.28; m.visible = true; m.position.set(Math.cos(a) * (1 + f * 5), -.6 + f * 1.3 - E.alt * 24, Math.sin(a) * (1 + f * 4)); m.scale.setScalar(.6 + f * 1.4); m.material.opacity = .85 * (1 - f); } });
  // mistura correndo nos canos (fala 2)
  MISTURA.forEach((m, k) => { m.visible = !!E.mistura; if (!m.visible) return; const c = P_MIST[k % 2], f = (t * .6 + k / 40) % 1; m.position.copy(c.getPointAt(f)).add(FOGUETE.position); });
  // balão de festa (fala 3)
  BALAO.visible = i === 3 && L > .45; if (BALAO.visible) { const q = seg(t, 3, .45, 1); BALAO.position.set(1.9 + Math.sin(q * 14) * .35, 1 + q * 4.5, 1.6); BALAO.rotation.z = Math.sin(q * 14) * .5; }
  // esquema da órbita (x = 30)
  ESQ.visible = i >= 7 && i <= 11; TERRA_P.rotation.y = t * .15; LUZ_ESPACO.intensity = ESQ.visible ? 2.2 : 0;
  ANEL.visible = i === 10; MAT_ORB.opacity = i === 10 && t > tAbs(10, 'orbita') - .25 ? .6 + .35 * Math.sin(t * 7) : .5;
  const ponto = (s, modo) => { if (modo === 8) { const up = s < .5 ? s / .5 : 1 - ((s - .5) / .45) ** 2; return V(0, 2.45 + cl(up) * 2.2, 0); }
    if (modo === 9) { const r = 2.45 + .95 * eo(s), a = s * s * 1.7; return V(r * Math.sin(a), r * Math.cos(a), 0); } const a = 1.7 + s; return V(3.4 * Math.sin(a), 3.4 * Math.cos(a), 0); };
  const modo = i === 8 ? 8 : i === 9 ? 9 : 10, sAgora = i === 10 ? (t - T0[10]) * 1.1 : cl(L * 1.08);
  MINI.visible = i >= 8 && i <= 10; if (MINI.visible) { const p = ponto(sAgora, modo), q = ponto(sAgora + .01, modo), d = q.sub(p); MINI.position.copy(p); MINI.rotation.z = Math.atan2(-d.x, d.y) + (i === 8 && sAgora > .5 ? Math.PI : 0); MINI.userData.f.visible = !(i === 8 && sAgora > .5); }
  TRILHA.forEach((m, k) => { m.visible = MINI.visible; if (!m.visible) return; const s = i === 10 ? sAgora - (k / 60) * 4 : sAgora * k / 60; m.position.copy(ponto(s, modo)); m.material.opacity = i === 10 ? .8 * (1 - k / 60) : .8; });
  // setas
  const alvo = i === 1 && aceso(t, i, 1, 'tanques') ? V(.9, 3.4, .2) : i === 2 && aceso(t, i, 2, 'motor') ? V(.8, .2, .2) : i === 5 && L > .4 ? V(.9, 5.9 + E.separa5 * .9, 0) : i === 13 && aceso(t, i, 13, 'carga') ? V(.9, 8.7 + E.voa * 1.4, 0) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .1, 0)); SETA_P.rotation.set(0, 0, i === 1 || i === 2 || i === 5 || i === 13 ? -Math.PI / 2 : 0); SETA_P.position.x += .6; SETA_P.scale.setScalar(.7); }
  SETAS.forEach((g, k) => { g.visible = false; g.rotation.set(0, 0, 0); g.scale.setScalar(1);
    if (i === 3 && L > .1) { if (k === 0) { g.visible = true; g.position.set(0, -1.6 - Math.abs(Math.sin(t * 6)) * .2 + E.sobe, .6); g.scale.setScalar(1.4); } if (k === 1) { g.visible = true; g.rotation.z = Math.PI; g.position.set(1.3, 2.2 + Math.abs(Math.sin(t * 6)) * .2 + E.sobe, .6); g.scale.setScalar(1.4); }
      if (k === 2 && BALAO.visible) { g.visible = true; g.scale.setScalar(.5); g.position.copy(BALAO.position).add(V(0, -.9, 0)); } }
    if (i === 4 && L > .1 && k < 4) { g.visible = true; g.position.set(-.9 + k * .6, 8.9 + Math.abs(Math.sin(t * 6 + k)) * .15 + E.sobe, .6); g.scale.setScalar(1.1); }
    if (i === 8 && sAgora > .5 && k === 0) { g.visible = true; g.scale.setScalar(.5); g.position.copy(MINI.position).add(V(XO + .5, 4.5 + .6, 0)); }
    if (i === 11 && L > .2 && k === 0) { g.visible = true; g.rotation.z = -Math.PI / 2 + E.desvio; g.scale.setScalar(.8); g.position.set(-1.6, 7.4, .4); } });
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-1.4 + hs(k + 2) * 2.8, hs(k + 5) * 8.4, 1); m.scale.setScalar(Math.sin(f * Math.PI) * 1.3 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[15, 5, 5.2, .1], [8.5, 2.8, 2.4, .12], [5.5, .6, .1, .1], [15, 3.5, 2.8, .1], [17, 5, 4.6, -.12], [14, 4.2, 4.2, .25], [17, 2.5, 2.5, .12], [12, 6.5, 5.8, .12],
  [22, 6.5, 6.2, 0], [21, 6, 5.5, 0], [19, 5, 4.6, 0], [7.5, 6.5, 6.2, .2], [6.5, 5, 4.9, .15], [7.5, 8.6, 7.7, .2], [19, 5, 3.8, .35], [20, 5.5, 3.8, .3]];
sol.color.setHex(0xffb27a); sol.position.set(9, 6, -6); hemi.color.setHex(0xffc8b0); hemi.groundColor.setHex(0x4a3a5a);
function fx(t, A) { const E = A.E, esp = cl(E.alt - 1); sol.color.copy(CEU_LUZ).lerp(CEU_ESP, esp); sol.intensity = 2.4 + esp * .8 + .4 * E.fim; hemi.intensity = 1 - .65 * esp; chuva(t, 0); }
