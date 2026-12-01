// ---------- DIGESTÃO · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS = [...Array(3)].map(() => { const g = seta(); MUNDO.add(g); g.scale.setScalar(.45); return g; });
EST.rotation.z = .5; EST_PAR.scale.x = MUCO.scale.x = ACIDO.scale.x = 1.8;
const toM = lp => lp.clone().multiply(EST.scale).applyEuler(EST.rotation).add(EST.position);
const caminho = pts => { const L = [0]; for (let k = 1; k < pts.length; k++) L.push(L[k - 1] + pts[k].distanceTo(pts[k - 1])); return { pts, L, tot: L[L.length - 1] }; };
const no = (c, q) => { const d = cl(q) * c.tot; let k = 1; while (k < c.L.length - 1 && c.L[k] < d) k++; const f = (d - c.L[k - 1]) / ((c.L[k] - c.L[k - 1]) || 1); return new THREE.Vector3().lerpVectors(c.pts[k - 1], c.pts[k], cl(f)); };
const F_ESO = caminho([V(0, 8.0, 1.4), ...C_ESO.getPoints(30), V(1.4, 1.4, .4)]);
const F_DELG = caminho([V(1.4, 1.2, .4), V(.4, .5, .5), ...C_DELG.getPoints(200)]);
const F_GROSSO = caminho(C_GROSSO.getPoints(160));
const F_SAIDA = caminho([V(0, -8.6, .3), V(.6, -9.0, 1.6), V(3.0, -7.8, 1.6), V(5.0, -8.2, 1.3), V(5.8, -9.4, 1.2)]);
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const sanduba = i === 0 ? 1 - seg(t, 0, .45, .6) : 0, explode = i === 0 ? seg(t, 0, .45, .85) : 0;
  const masca = i === 1 ? 1 : 0;
  const bolo = i === 1 ? seg(t, 1, .55, .8) : i === 2 ? 1 : i === 3 ? 1 - seg(t, 3, .25, .45) : 0;
  const qBolo = i === 2 ? seg(t, 2, .05, .75) : i === 3 ? 1 : 0;
  const pasta = i === 3 ? seg(t, 3, .25, .5) : i >= 4 && i <= 12 ? 1 : 0;
  const mistura = i === 4 ? seg(t, 4, .1, .9) : i >= 5 ? 1 : 0;
  const queima = i === 5 ? seg(t, 5, .25, .6) : i === 6 ? 1 - seg(t, 6, .2, .5) : 0;
  const muco = i === 6 ? seg(t, 6, .05, .45) : i > 6 && i < 13 ? .5 : 0;
  const reto = i === 7 ? (L < .55 ? 0 : seg(t, 7, .6, .85)) : 0;
  const sucos = i === 8 ? seg(t, 8, .1, .3) : 0;
  const zoom = i === 10 ? 1 : 0;
  const agua = i === 11 ? seg(t, 11, .45, .7) : 0;
  const fim = i >= 13 ? seg(t, 13, 0, .3) : 0;
  return { i, L, sanduba, explode, masca, bolo, qBolo, pasta, mistura, queima, muco, reto, sucos, zoom, agua, fim };
}
// foco [x, y] (o mundo anda pra peça ficar no centro)
const FOCO = [[0, 3.6], [0, 7.6], [.3, 4.6], [1.4, 1.5], [1.4, 1.3], [2.2, 1.6], [1.6, 1.4], [0, -3.0], [-.6, .6], [0, -3.4], [ZOOM_X, -.6], [0, -3.6], [3.0, -8.6], [0, -.4], [0, -.4]];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 || i === 10 || i === 11 ? 1 : eio((t - T0[i]) / 2.0); MUNDO.position.set(-lerp(k0[0], k1[0], f), -lerp(k0[1], k1[1], f), 0); }
  BOLHAS.forEach((m, k) => { const u = m.userData; m.position.set(u.x + Math.sin(t * .2 + k) * 2, ((u.y + t * u.v + 25) % 50) - 25, u.z); });
  // sanduíche: gira na frente do corpo e explode em pedacinhos
  SANDUBA.visible = E.sanduba > .01; SANDUBA.position.set(0, 3.8, 4.5); SANDUBA.scale.setScalar(Math.max(.01, E.sanduba) * 1.1); SANDUBA.rotation.set(.35, t * .9, .1);
  MIGALHAS.forEach((m, k) => { m.visible = false;
    if (i === 0 && E.explode > 0) { m.visible = true; const f = E.explode; m.position.set(0, 3.8, 4.5).add(m.userData.d.clone().multiplyScalar(eo(f))); m.scale.setScalar(lerp(1.4, .35, f)); m.rotation.set(t * 3 + k, t * 2, 0); }
    if (i === 1 && k < 24) { m.visible = L < .7; const a = k * 1.7 + t * 4, r = .3 + hs(k) * .35; m.position.set(Math.cos(a) * r, 8.0 + Math.sin(a * 1.3) * .2, 1.9 + Math.sin(a) * .2); m.scale.setScalar(.45 * (1 - seg(t, 1, .4, .7))); m.rotation.set(t * 5 + k, t * 3, 0); } });
  // boca mastigando
  const mast = E.masca ? Math.abs(Math.sin(t * 9)) : 0; DENTES_B.position.y = -.18 * mast; LAB_B.position.y = -.18 * mast; LINGUA.position.y = -.25 - .1 * mast;
  OLHOS_C.forEach(g => g.scale.y = (t % 3.3) < .12 ? .15 : 1);
  SALIVA.forEach((m, k) => { m.visible = i === 1 && L > .35 && L < .8; const f = (t * 1.2 + k / 12) % 1; m.position.set(-.7 + (k % 4) * .45, 8.4 - f * .7, 1.9); m.scale.setScalar(1 - f * .5); });
  // esôfago: onda que aperta (anéis andando) e o bolo descendo
  MAT_ESO.emissiveIntensity = i === 2 && L > .55 ? .3 + .2 * Math.sin(t * 7) : 0;
  ANEIS_ESO.forEach((m, k) => { const u = cl(E.qBolo + .06 + k * .012); m.visible = i === 2; if (!m.visible) return; const p = C_ESO.getPointAt(cl(u)), tg = C_ESO.getTangentAt(cl(u)); m.position.copy(p); m.lookAt(p.clone().add(tg)); m.scale.setScalar(.9 + .25 * Math.sin(k)); });
  BOLO.visible = E.bolo > .01; BOLO.scale.setScalar(Math.max(.01, eo(E.bolo))); BOLO.position.copy(i <= 1 ? V(0, 8.0, 1.9) : no(F_ESO, E.qBolo)); BOLO.rotation.set(t * 2, t, 0);
  // estômago
  const aperto = (i === 4 || i === 3 && L > .5) ? Math.sin(t * 3.2) * .08 : 0; EST.scale.set(1 - aperto, 1 + aperto, 1);
  MAT_EST.emissiveIntensity = (i === 3 && L > .35 && L < .75) ? .25 + .15 * Math.sin(t * 7) : i === 5 ? .35 * E.queima * (.6 + .4 * Math.sin(t * 9)) : 0;
  MAT_ACIDO.emissiveIntensity = .3 + (i === 3 && L > .1 && L < .4 ? .3 : 0);
  BOLHAS_AC.forEach((m, k) => { const f = (t * .5 + hs(k)) % 1; m.position.set(-1.3 + hs(k + 3) * 2.6, -1.1 + f * .9, .3 + hs(k + 5) * .3); m.visible = i >= 3 && i < 13; });
  QUEIMA.forEach((m, k) => { m.material.opacity = E.queima * (.5 + .4 * Math.sin(t * 6 + k)); m.scale.setScalar(.6 + E.queima * .8); });
  MAT_MUCO.opacity = .55 * E.muco; MUCO.visible = E.muco > .01;
  // pasta: gira no estômago, depois anda pelo delgado, grosso e sai
  PASTA.forEach((m, k) => { m.visible = false; if (E.pasta < .01) return; const fr = k / PASTA.length;
    if (i <= 6) { m.visible = true; const a = k * 2.4 + t * (1.5 + E.mistura), r = .3 + hs(k) * .9 * (1 - .3 * E.mistura); const lp = V(Math.cos(a) * r * 1.3, -.4 + Math.sin(a * 1.7) * .35, .4); m.position.copy(toM(lp)); m.scale.setScalar(E.pasta * lerp(1.2, .8, E.mistura)); }
    else if (i === 7 || i === 8 || i === 9) { const q = i === 7 ? seg(t, 7, 0, .55) * .55 - fr * .12 : i === 8 ? .5 + seg(t, 8, 0, 1) * .15 - fr * .12 : .62 + seg(t, 9, 0, 1) * .3 - fr * .12; if (q < 0) return; m.visible = true; m.position.copy(no(F_DELG, q)); m.scale.setScalar(.8); }
    else if (i === 11 || i === 10) { const q = i === 10 ? .0 : seg(t, 11, .05, .95) * .85 - fr * .1; if (q < 0 || i === 10) return; m.visible = k < 22; m.position.copy(no(F_GROSSO, q)); m.scale.setScalar(lerp(.9, .6, q)); }
    else if (i === 12 && k < 8) { const q = .86 + seg(t, 12, 0, .3) * .14 - fr * .3; if (q < .8) return; m.visible = q < 1; m.position.copy(no(F_GROSSO, cl(q))); m.scale.setScalar(.55); } });
  // a régua do delgado esticado
  RETO.visible = E.reto > .01; RETO.scale.set(Math.max(.01, E.reto), 1, 1); MARCAS.forEach((m, k) => { m.visible = E.reto > (k / 6) * .95; m.scale.setScalar(m.visible ? 1 : .01); });
  MAT_DELG.emissiveIntensity = i === 7 && L > .3 && L < .6 ? .25 + .15 * Math.sin(t * 7) : 0;
  // sucos do fígado e do pâncreas
  FIGADO.material.emissiveIntensity = i === 8 && L < .5 ? .12 + .08 * Math.sin(t * 7) : 0; PANCREAS.material.emissiveIntensity = i === 8 && L >= .4 ? .3 + .15 * Math.sin(t * 7) : 0;
  SUCOS.forEach((m, k) => { m.visible = E.sucos > .01; if (!m.visible) return; const f = (t * .7 + k / 12) % 1; m.position.copy((k % 2 ? C_DUTO_F : C_DUTO_P).getPointAt(f)).add(V(0, 0, .1)); });
  // zoom: vilosidades balançando e nutrientes entrando no sangue
  VILOS.forEach((g, k) => { g.rotation.z = Math.sin(t * 2 + k) * .18; }); MAT_VILO.emissiveIntensity = i === 10 && L > .55 ? .25 + .15 * Math.sin(t * 7) : 0;
  NUTRI.forEach((m, k) => { const f = (t * .3 + hs(k)) % 1, x = -3.6 + (k % 9) * .9 + .45; m.visible = i >= 9 && i <= 10;
    if (f < .55) m.position.set(x + Math.sin(t + k) * .2, 2.6 - f * 3, .2 + hs(k + 1) * .4); else m.position.set(x - .45, -.1 - (f - .55) * 7, .5); m.rotation.set(t * 2, t, 0); });
  LUPA.material.opacity = i === 9 && L > .5 ? .9 : 0; LUPA.position.set(.6, -3.2, 1.4); LUPA.scale.setScalar(1.6 + .1 * Math.sin(t * 4));
  MAT_GROSSO.emissiveIntensity = i === 11 && L > .55 ? .2 + .12 * Math.sin(t * 7) : 0;
  AGUA.forEach((m, k) => { m.visible = E.agua > .01; if (!m.visible) return; const f = (t * .5 + k / 24) % 1, p = C_GROSSO.getPointAt(.2 + (k % 8) * .07); m.position.copy(p).add(V(Math.sign(p.x || 1) * f * 1.6, f * .4, .4)); m.scale.setScalar(1 - f * .6); });
  // saída no vasinho
  RESTO.visible = i === 12 && L > .25; if (RESTO.visible) { RESTO.position.copy(no(F_SAIDA, seg(t, 12, .25, .7))); RESTO.rotation.z = t * 2; }
  SPLASH.forEach((m, k) => { const f = cl((L - .7) / .25); m.visible = i === 12 && f > 0 && f < 1; if (!m.visible) return; const a = k / 10 * Math.PI * 2; m.position.set(5.8 + Math.cos(a) * f * .9, -9.4 + Math.sin(f * Math.PI) * .8, 1.2 + Math.sin(a) * f * .9); });
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-5 + hs(k + 2) * 10, -9 + hs(k + 5) * 18, 3); m.scale.setScalar(Math.sin(f * Math.PI) * 1.8 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // no fim, cada órgão acende em sequência
  if (E.fim > 0) { const s = Math.floor((t * 1.5) % 4); MAT_ESO.emissiveIntensity = s === 0 ? .3 : 0; MAT_EST.emissiveIntensity = s === 1 ? .3 : 0; MAT_DELG.emissiveIntensity = s === 2 ? .3 : 0; MAT_GROSSO.emissiveIntensity = s === 3 ? .3 : 0; }
  // setas de problema: 5 = ácido atacando a parede; 9 = nutriente preso no tubo
  SETAS.forEach((g, k) => { g.visible = false; const q = Math.abs(Math.sin(t * 5 + k));
    if (i === 5 && L > .3) { g.visible = true; const lp = V(Math.cos(-2.4 + k * .9) * 1.9, Math.sin(-2.4 + k * .9) * 1.4, .6); g.position.copy(toM(lp)).add(V(0, .7 + q * .15, .4)); g.scale.setScalar(.4); }
    if (i === 9 && L > .2 && k < 2) { g.visible = true; g.position.set(-.6 + k * 1.8, -1.9 + q * .15, 1.6); g.scale.setScalar(.45); } });
  const alvo = i === 2 && L > .55 ? V(.35, 5.4, .8) : i === 3 && L > .2 && L < .65 ? V(1.6, 3.3, .8) : i === 7 && L > .3 && L < .6 ? V(0, -1.4, 1.4) : i === 10 && L > .55 ? V(ZOOM_X - .9, 1.9, .3) : i === 11 && L > .55 ? V(-3.0, -1.0, .8) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .12, 0)); SETA_P.scale.setScalar(.55); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[22, 1, 0, 0], [9, .5, 0, .05], [13, 1, 0, -.1], [12, 1, 0, .15], [9.5, .5, 0, -.1], [8, .5, 0, .12], [9, .5, 0, -.05], [19, 1, 0, .1],
  [14, 1, 0, -.15], [12, .8, 0, .1], [13, 1, 0, .05], [20, 1, 0, -.12], [16, 1.5, 0, .15], [40, 2, 0, .15], [42, 3, 0, -.25]];
function fx(t, A) { }
