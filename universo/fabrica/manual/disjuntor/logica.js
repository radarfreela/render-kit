// ---------- QUADRO DE LUZ · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const caminho = pts => { const L = [0]; for (let k = 1; k < pts.length; k++) L.push(L[k - 1] + pts[k].distanceTo(pts[k - 1])); return { pts, L, tot: L[L.length - 1] }; };
const no = (c, q) => { const d = cl(q) * c.tot; let k = 1; while (k < c.L.length - 1 && c.L[k] < d) k++; const f = (d - c.L[k - 1]) / ((c.L[k] - c.L[k - 1]) || 1); return new THREE.Vector3().lerpVectors(c.pts[k - 1], c.pts[k], cl(f)); };
const aceso = (t, i, i0, p) => i === i0 && t > tAbs(i0, p) - .25;
const brilha = (mat, on, t, cor = 0xffa21f) => { mat.emissive.setHex(cor); mat.emissiveIntensity = on ? .45 + .35 * Math.sin(t * 7) : 0; };
const K_UNICO = caminho(P_UNICO), K_SEM = caminho(CAM_SEM), K_COM = caminho(CAM_COM);
const K_L = caminho([V(QX - .12, QY + .3, ZW + .03), V(QX - .12, 2.55, ZW + .03), V(2.6, 2.55, ZW + .03)]), K_T = caminho([V(QX, QY + .3, ZW + .03), V(QX, 2.36, ZW + .03), V(.35, 2.36, ZW + .03), V(.35, 1.25, ZW + .03)]);
const K_C = caminho([V(QX + .12, QY + .3, ZW + .03), V(QX + .12, 2.22, ZW + .03), V(3.2, 2.22, ZW + .03), V(3.2, 2.05, ZW + .03)]);
const K_CHOQUE = caminho([V(QX, QY + .3, ZW + .03), V(QX, 2.36, ZW + .03), V(-2.05, 2.36, ZW + .03), V(-2.05, .45, -1.4), V(-2.1, .3, -1.2), V(-2.25, .8, -.95), V(-1.95, 1.0, -.85), V(-1.65, .9, -.85), V(-1.65, .1, -.85)]);
const K_VAI = caminho([V(QX + .27, QY - .17, ZW + .14), V(QX + .27, QY - .6, ZW + .14), V(-2.05, QY - .6, ZW + .14)]), K_VOLTA = caminho([V(-2.05, QY - .7, ZW + .14), V(QX + .39, QY - .7, ZW + .14), V(QX + .39, QY - .17, ZW + .14)]);
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const fio = i === 0 ? seg(t, 0, .08, .6) : i < 7 || i === 7 ? 1 : i === 8 ? 1 - seg(t, 8, 0, .2) : 0;
  let luz = [0, 0, 0];
  if (i === 0) luz = [seg(t, 0, .6, .7), 0, 0]; else if (i === 1 || i === 2) luz = [1, 1, 1]; else if (i === 7) { const f = 1 - seg(t, 7, .3, .36); luz = [f, f, f]; }
  else if (i === 8) { const v = seg(t, 8, .25, .4), c = 1 - seg(t, 8, .72, .78); luz = [v, v, v * c]; } else if (i === 9) luz = [1, 1, 0]; else if (i >= 10) luz = [1, 1, 1];
  if (i === 11 && L > .82) luz = [1, 1, 1];
  const aparelhos = i === 1 ? [seg(t, 1, .05, .2), seg(t, 1, .2, .32), seg(t, 1, .3, .42)] : i === 2 ? [1 - seg(t, 2, .05, .2), 1 - seg(t, 2, .05, .2), 1 - seg(t, 2, .05, .2)] : i === 7 ? (L < .32 ? [1, 1, 1] : [0, 0, 0]) : [0, 0, 0];
  const quente = i === 1 ? seg(t, 1, .4, .7) : i === 2 ? 1 - seg(t, 2, 0, .25) : 0, derrete = i === 1 && L > .55 ? 1 : 0, fogo = i === 1 ? seg(t, 1, .7, .85) : i === 2 ? 1 - seg(t, 2, 0, .15) : 0;
  const disj = i < 2 ? 0 : i === 2 ? seg(t, 2, .1, .3) : i < 8 ? 1 : i === 8 ? 1 - seg(t, 8, 0, .15) : 0, disjAberto = i === 7 ? seg(t, 7, .28, .34) : 0;
  const circ = i < 8 ? 0 : i === 8 ? seg(t, 8, .05, .35) : 1, chuvAberto = i === 8 ? seg(t, 8, .7, .76) : i === 9 ? 1 - seg(t, 9, .85, .95) : 0;
  const quadro = i < 9 ? 0 : i === 9 ? seg(t, 9, .3, .55) : 1, porta = i === 9 ? seg(t, 9, .55, .7) * (1 - seg(t, 9, .75, .9)) : 0;
  const choque = (i === 10 && L > .2) || (i === 11 && L < .86) ? 1 : 0, pessoa = i >= 10 && i <= 12 ? 1 : 0;
  const dr = i < 11 ? 0 : i === 11 ? seg(t, 11, .05, .2) : 1, drAberto = i === 11 ? seg(t, 11, .84, .88) : i === 12 ? 1 : i === 13 ? 1 - seg(t, 13, .1, .2) : 0;
  const vaivolta = i === 11 && L > .2 && L < .86 ? 1 : 0, falta = i === 11 ? seg(t, 11, .55, .62) : 0;
  // modelo gigante
  const modelo = i >= 3 && i <= 6;
  let calor = 0, entorta = 0, aberto = 0, corrM = 0, surto = 0, bob = 0, nucleo = 0;
  if (i === 3) { calor = seg(t, 3, .2, .8); entorta = .6 * seg(t, 3, .4, .9); corrM = 1; }
  if (i === 4) { calor = 1; entorta = .6 + .4 * seg(t, 4, .05, .25); aberto = seg(t, 4, .28, .36); corrM = L < .3 ? 1 : 0; }
  if (i === 5) { aberto = 1 - seg(t, 5, 0, .12); calor = 1 - seg(t, 5, 0, .15); entorta = 1 - seg(t, 5, 0, .15); surto = L > .3 ? 1 : 0; corrM = L > .15 ? 1 : 0; }
  if (i === 6) { bob = seg(t, 6, .05, .3); surto = L > .42 && L < .6 ? 1 : 0; corrM = L > .35 && L < .6 ? 1 : 0; nucleo = seg(t, 6, .5, .55); aberto = seg(t, 6, .54, .6); }
  const fim = i >= 13 ? seg(t, 13, 0, .3) : 0;
  return { i, L, fio, luz, aparelhos, quente, derrete, fogo, disj, disjAberto, circ, chuvAberto, quadro, porta, choque, pessoa, dr, drAberto, vaivolta, falta, modelo, calor, entorta, aberto, corrM, surto, bob, nucleo, fim };
}
const FOCO = [-2.6, 0, -3.3, XM, XM, XM, XM, 0, 0, -3.2, -2.4, -3.1, -2.4, 0, 0];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = eio((t - T0[i]) / 2.2); MUNDO.position.x = -lerp(k0, k1, i === 0 ? 1 : f); }
  MUNDO.rotation.y = t * .006 + (i === 14 ? (t - T0[14]) * .22 : 0);
  // fios
  desenha(FIO_UNICO, E.fio); DESCE.forEach((g, k) => desenha(g, k === 0 ? cl((E.fio - .9) * 10) : E.fio >= 1 && i >= 1 ? 1 : 0));
  MAT_FIO.color.setHex(0x2b2b2b).lerp(new THREE.Color(0xc0281a), E.quente); MAT_FIO.emissive.setHex(0xff3010); MAT_FIO.emissiveIntensity = E.quente * (.5 + .3 * Math.sin(t * 9));
  [C_L, C_T, C_C].forEach(g => desenha(g, E.circ)); C_D.forEach(g => desenha(g, cl(E.circ * 1.4 - .4))); desenha(CABO_FERRO, 1);
  brilha(MAT_FIO_L, aceso(t, i, 8, 'circuitos'), t); brilha(MAT_FIO_T, aceso(t, i, 8, 'circuitos'), t); brilha(MAT_FIO_C, aceso(t, i, 8, 'circuitos'), t);
  // luzes
  E.luz.forEach((v, k) => { MAT_LAMP[k].emissiveIntensity = 1.6 * v; LUZES[k].intensity = 9 * v; });
  // aparelhos
  const [ch, fe, mo] = E.aparelhos; MAT_JANELA_MO.emissiveIntensity = 1.2 * mo;
  AGUA.forEach((m, k) => { m.visible = ch > .5; if (!m.visible) return; const f = (t * 1.5 + hs(k)) % 1; m.position.set(2.8 + (hs(k + 1) - .5) * .3, 1.95 - f * 1.85, -1.05 + (hs(k + 2) - .5) * .3); });
  VAPOR.forEach((m, k) => { m.visible = fe > .5; if (!m.visible) return; const f = (t * .6 + k / 10) % 1; m.position.set(-2.3 + Math.sin(k + t) * .1, .95 + f * .6, -.85); m.scale.setScalar(.6 + f); m.material.opacity = .6 * (1 - f); });
  PINGO_CAPA.forEach((m, k) => { m.visible = !!E.derrete; if (!m.visible) return; const x = -2.6 + (k % 7) * .9, f = (t * .9 + hs(k)) % 1; m.position.set(x, YF - .05 - f * f * 2.3, ZW + .03); });
  FOGO.forEach((m, k) => { m.visible = E.fogo > .01; if (!m.visible) return; const fl = .7 + .5 * Math.abs(Math.sin(t * 11 + k * 3)); m.position.set(-2.4 + k * .45, YF + .15 * fl, ZW + .05); m.scale.set(fl, fl * E.fogo, fl); });
  // disjuntor único e depois os três + DR + quadro
  DISJ.visible = E.disj > .01; DISJ.scale.setScalar(Math.max(.01, ebk(E.disj))); DISJ.userData.alav.rotation.x = E.disjAberto * 2.4; brilha(DISJ.children[0].material, aceso(t, i, 2, 'disjuntor'), t);
  DISJS.forEach((g, k) => { g.visible = E.circ > .01; g.scale.setScalar(Math.max(.01, ebk(E.circ))); g.userData.alav.rotation.x = k === 2 ? E.chuvAberto * 2.4 : 0; });
  DR.visible = E.dr > .01; DR.scale.setScalar(Math.max(.01, ebk(E.dr))); DR.userData.alav.rotation.x = E.drAberto * 2.4; brilha(DR.children[0].material, aceso(t, i, 11, 'dr'), t, 0x4aa3ff);
  QUADRO.visible = E.quadro > .01; QUADRO.scale.setScalar(Math.max(.01, ebk(E.quadro))); PORTA.rotation.y = -(1 - E.porta) * 1.9; brilha(MAT_QUADRO, aceso(t, i, 9, 'quadro'), t);
  // pessoa levando choque
  PESSOA.visible = !!E.pessoa; if (PESSOA.visible) { const tr = E.choque ? Math.sin(t * 45) * .05 : 0; PESSOA.position.set(-1.65 + tr * .4, .07, -.85); PESSOA.rotation.set(0, -Math.PI / 2, tr); PESSOA.userData.br.rotation.z = 1.2 + (E.choque ? .3 : 0); }
  // modelo gigante
  MODELO.visible = E.modelo;
  if (MODELO.visible) {
    BIMETAL.forEach((g, k) => { if (k) g.rotation.z = E.entorta * .09; }); MAT_BI_A.emissiveIntensity = MAT_BI_B.emissiveIntensity = E.calor * (.55 + .2 * Math.sin(t * 8));
    TRAVA.position.x = .15 - .22 * cl(E.aberto * 3 + (E.nucleo > .5 ? 1 : 0)); BRACO.rotation.z = -E.aberto * .45; ALAV_G.rotation.z = E.aberto * 1.1; MOLA_G.scale.y = .8 + .3 * E.aberto;
    BOBINA.visible = E.bob > .01; BOBINA.scale.setScalar(Math.max(.01, ebk(E.bob))); NUCLEO.position.y = .55 + .45 * E.nucleo * (1 - E.aberto * .5); brilha(MAT_BOB, aceso(t, i, 6, 'bobina') || E.surto > 0 && i === 6, t, 0x4ab0ff);
    CAMPO.forEach((m, k) => { m.visible = i === 6 && E.surto > 0; m.material.opacity = .8 * Math.abs(Math.sin(t * 9 + k)); });
    desenha(FIO_M, i < 6 || E.bob < .5 ? 1 : 0); desenha(FIO_B, i === 6 && E.bob >= .5 ? 1 : 0); desenha(FIO_M2, 1);
    brilha(MAT_TRAVA, i === 4 && L > .05 && L < .4, t);
  }
  // corrente
  CORR.forEach((m, k) => { m.visible = false; let c = null, vel = .35, n = 40;
    if (i === 0 && E.fio > .99) c = K_UNICO; if (i === 1 && L < .75) { c = K_UNICO; vel = .35 + E.quente * .6; } if (i === 2 && L > .3) c = K_UNICO;
    if (E.modelo && E.corrM) { c = i === 6 && E.bob > .5 ? K_COM : K_SEM; vel = E.surto ? 1.6 : .3; n = E.surto ? 70 : 35; }
    if (i === 8 && L > .4) { c = [K_L, K_T, K_C][k % 3]; if (k % 3 === 2 && L > .72) c = null; }
    if (i === 10 && E.choque) { c = K_CHOQUE; vel = .5; }
    if (E.vaivolta) { c = k % 2 ? K_VAI : K_VOLTA; vel = .45; if (k % 2 === 0 && E.falta > .5 && k % 4 === 0) c = null; }
    if (!c || k >= n) return; m.visible = true; m.position.copy(no(c, (t * vel + k / n) % 1)); m.scale.setScalar(E.surto ? 1.5 : 1); m.material.color.setHex(E.vaivolta ? (k % 2 ? 0xff5a3a : 0x4aa3ff) : 0xffe14a); });
  FAISCA.forEach((m, k) => { m.visible = false; let c = null;
    if ((i === 4 && L > .28 && L < .5) || (i === 6 && L > .54 && L < .75)) c = V(XM - .6, 3.5, .15); if (i === 1 && L > .65) c = V(-1 + (k % 5) * .6, YF, ZW + .05);
    if (!c) return; const f = (t * 1.6 + hs(k)) % 1; m.visible = true; m.position.copy(c).add(V(Math.cos(k * 2.4) * f * .5, Math.sin(f * Math.PI) * .35 - f * f * .3, Math.sin(k * 1.7) * f * .3)); });
  // seta
  const alvo = i === 2 && aceso(t, i, 2, 'disjuntor') ? V(QX, QY + .75, ZW + .1) : i === 3 && L > .1 ? V(XM + .85, 3.6, .2) : i === 4 && L > .05 && L < .45 ? V(XM + .2, 3.75, .3) : i === 6 && aceso(t, i, 6, 'bobina') ? V(XM - .75, 3.0, .3)
    : i === 9 && aceso(t, i, 9, 'quadro') ? V(QX + .1, QY + .85, ZW + .1) : i === 11 && aceso(t, i, 11, 'dr') ? V(QX + .33, QY + .7, ZW + .15) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .08, 0)); SETA_P.scale.setScalar(E.modelo ? .7 : .45); }
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-3.8 + hs(k + 2) * 7.6, .5 + hs(k + 5) * 2.2, 1.2); m.scale.setScalar(Math.sin(f * Math.PI) * 1.3 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[13, 4.6, 2.6, .1], [20, 4.2, 1.6, .12], [5, 2.3, 1.9, .2], [9.5, 2.8, 2.6, .05], [7, 3.3, 3.1, .1], [9.5, 2.8, 2.6, -.1], [8, 2.5, 2.3, .12],
  [20, 4.2, 1.6, .1], [20, 5, 1.6, .18], [5, 2, 1.6, .15], [9, 2.6, 1.3, .2], [4.4, 1.9, 1.5, .05], [8, 2.4, 1.3, .15], [20, 4.6, 1.6, .25], [21, 5, 1.6, .3]];
const CEU0 = new THREE.Color(0x0c1230);
function fx(t, A) { const E = A.E; S.background.copy(CEU0); S.fog.color.copy(S.background); sol.color.setHex(0x9fb0ff); sol.intensity = .45 + .3 * E.fim; hemi.color.setHex(0x6a78b0); hemi.groundColor.setHex(0x201a18); hemi.intensity = .45; chuva(t, 0); }
