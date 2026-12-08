// ---------- APRISCO · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETA_2 = seta(); MUNDO.add(SETA_2);
const pol = (th, r) => [Math.sin(th) * r, Math.cos(th) * r];
// caminho por pontos [x,z]: devolve [x, z, direção]
function trilha(pts, f) { const ls = []; let tot = 0; for (let q = 1; q < pts.length; q++) { const l = Math.hypot(pts[q][0] - pts[q - 1][0], pts[q][1] - pts[q - 1][1]); ls.push(l); tot += l; }
  let d = cl(f) * tot; for (let q = 0; q < ls.length; q++) { if (d <= ls[q] || q === ls.length - 1) { const u = ls[q] ? cl(d / ls[q]) : 1, a = pts[q], b = pts[q + 1];
    return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.atan2(b[0] - a[0], b[1] - a[1])]; } d -= ls[q]; } }
const angL = (a, b, f) => { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + d * f; };
// posições das ovelhas: dentro do cercado, no campo (noite), fora (manhã)
const IN = [[.15, -.1, 2.2], ...[...Array(8)].map((_, q) => { const th = .39 + q * .785; const [x, z] = pol(th, 1.22); return [x, z, th + Math.PI / 2 + (hs(q + 30) - .5)]; })];
const CAMPO = [...Array(9)].map((_, k) => { const a = k * 2.4 + .3, r = k ? .55 + .85 * Math.sqrt(hs(k + 40)) : 0; return [Math.sin(a) * r * 1.2, R_AP + 2.7 + Math.cos(a) * r, hs(k + 41) * 6.28]; });
const FORA = [...Array(9)].map((_, k) => { const a = k * 2.4 + 1.1, r = k ? .45 + .65 * Math.sqrt(hs(k + 50)) : 0; return [.1 + Math.sin(a) * r * 1.15, R_AP + 2.5 + Math.cos(a) * r * .8, Math.PI * .1]; });
const PORTA_F = [0, R_AP + 1.0], PORTA_D = [0, R_AP - .5];
const P_FOGO = [1.3, R_AP + 1.55], P_CHAMA = [.2, R_AP + 4.3], P_LADO = [.95, R_AP + .4], P_PORTA = [0, R_AP + .45], P_DEITA = [0, R_AP + .38];
const ESTR = [-2.0, R_AP + 2.5];
function ovelha(k, t, i, L) {
  const o = { x: 0, z: 0, ry: 0, anda: 0, pasta: 0, olha: null }; const fim = (p, ry) => { o.x = p[0]; o.z = p[1]; o.ry = ry; };
  const anda = (pts, a, d, ryFim) => { const f = (L - a) / d; const [x, z, r] = trilha(pts, eio(f)); o.x = x; o.z = z; o.ry = f <= 0 ? pts[0][2] ?? r : f >= 1 ? (ryFim ?? r) : r; o.anda = f > 0 && f < 1 ? 1 : 0; };
  const fora10 = () => { const f = FORA[k]; const dx = f[0] < .2 ? .35 : .1; return [f[0] + dx, f[1] + .15]; };
  if (i === 0) fim(IN[k], IN[k][2]);
  else if (i === 1) { const c = CAMPO[k]; fim([c[0] + Math.sin(t * .3 + k) * .08, c[1]], c[2] + Math.sin(t * .4 + k) * .3); o.pasta = .6 + .4 * Math.sin(t * 1.3 + k * 2); o.anda = .35; }
  else if (i === 2) { const c = CAMPO[k]; anda([[c[0], c[1], c[2]], PORTA_F, PORTA_D, IN[k]], .1 + k * .075, .3, IN[k][2]); }
  else if (i === 6 && k === 1) { const ida = seg(t, 6, .12, .4), volta = seg(t, 6, .62, .88); const alvo = [0, R_AP - .62];
    const bate = L > .4 && L < .62 ? Math.abs(Math.sin((L - .4) * 40)) * .05 * (1 - (L - .4) / .22) : 0;
    o.x = lerp(lerp(IN[1][0], alvo[0], ida), IN[1][0], volta); o.z = lerp(lerp(IN[1][1], alvo[1], ida), IN[1][1], volta) - bate;
    o.ry = L < .62 ? angL(IN[1][2], 0, eio(L / .12)) : angL(0, IN[1][2] + Math.PI, volta); o.anda = (L > .12 && L < .4) || (L > .62 && L < .88) ? 1 : 0; }
  else if (i === 9) { const fo = FORA[k]; anda([[IN[k][0], IN[k][1], IN[k][2]], PORTA_D, PORTA_F, fo], .3 + k * .06, .26, Math.atan2(P_CHAMA[0] - fo[0], P_CHAMA[1] - fo[1])); }
  else if (i === 10) { const f = FORA[k], f2 = fora10(), s = seg(t, 10, .3, .6); fim([lerp(f[0], f2[0], s), lerp(f[1], f2[1], s)], 0);
    const olhaP = Math.atan2(P_CHAMA[0] - o.x, P_CHAMA[1] - o.z); o.ry = olhaP + Math.sin(t * 1.5 + k) * .15; o.anda = s > 0 && s < 1 ? 1 : 0; }
  else if (i === 11) { const f2 = fora10(); anda([[f2[0], f2[1], 0], PORTA_F, PORTA_D, IN[k]], .22 + k * .065, .26, IN[k][2]); if (L < .22 + k * .065) o.ry = Math.atan2(-f2[0], R_AP - f2[1]); }
  else if (i === 12) { fim([IN[k][0] * .9, IN[k][1] * .9 - .15], angL(IN[k][2], 0, seg(t, 12, .2, .5))); }
  else fim(IN[k], IN[k][2]);
  return o;
}
function poeOvelha(ov, s, t) { const k = ov.k; ov.g.position.set(s.x, Math.abs(Math.sin(t * 9 + k)) * .025 * s.anda, s.z); ov.g.rotation.y = s.ry;
  ov.pernas.forEach((p, q) => p.rotation.x = Math.sin(t * 10 + k + (q === 0 || q === 3 ? 0 : Math.PI)) * .45 * s.anda);
  ov.cab.rotation.x = .75 * s.pasta + Math.sin(t * 1.1 + k * 1.7) * .08; ov.cab.rotation.y = Math.sin(t * .7 + k * 2.3) * .25; ov.cab.position.y = .08 - .1 * s.pasta;
  ov.corpo.scale.y = 1 + Math.sin(t * 2.2 + k) * .02; }
// pastor: x, z, giro, deitado (0..1), cajado erguido, braços abertos, chamando
function pastor(t, i, L) {
  const p = { x: 0, z: 0, ry: 0, deita: 0, caj: 0, bra: 0, anda: 0, vis: true, chama: 0 };
  const vai = (a, b, f) => { p.x = lerp(a[0], b[0], eio(f)); p.z = lerp(a[1], b[1], eio(f)); p.anda = f > 0 && f < 1 ? 1 : 0; if (p.anda) p.ry = Math.atan2(b[0] - a[0], b[1] - a[1]); };
  if (i === 0) { [p.x, p.z] = P_DEITA; p.deita = 1; }
  else if (i === 1) p.vis = false;
  else if (i === 2) { vai([2.4, R_AP + 4.1], P_FOGO, seg(t, 2, .1, .95)); p.ry = Math.atan2(-1.1, -2.5); p.bra = .25 + .2 * Math.sin(t * 3); }
  else if (i === 3 || i === 4) { [p.x, p.z] = P_FOGO; p.ry = Math.atan2(-P_FOGO[0], -P_FOGO[1]) + Math.sin(t * .6) * .3; }
  else if (i === 5) { const f = (L - .05) / .3; vai(P_FOGO, P_DEITA, cl(f)); if (L >= .35) p.ry = angL(Math.atan2(-1.3, -1.5), 0, seg(t, 5, .35, .45)); p.deita = seg(t, 5, .42, .66); }
  else if (i === 6) { [p.x, p.z] = P_DEITA; p.deita = 1; }
  else if (i === 7) { [p.x, p.z] = P_DEITA; p.deita = 1 - seg(t, 7, .3, .42); p.caj = seg(t, 7, .42, .58); p.bra = p.caj * .3; p.z += .15 * seg(t, 7, .3, .42); }
  else if (i === 8) { [p.x, p.z] = P_DEITA; p.z += .15 * (1 - seg(t, 8, 0, .2)); p.deita = seg(t, 8, .02, .22); p.caj = 1 - seg(t, 8, 0, .15); }
  else if (i === 9) { p.deita = 1 - seg(t, 9, 0, .12); const f = (L - .12) / .2; vai(P_DEITA, P_CHAMA, cl(f)); if (L >= .32) p.ry = angL(0, Math.PI, seg(t, 9, .32, .4)); p.chama = L > .36 ? 1 : 0; p.bra = p.chama * .5; }
  else if (i === 10) { [p.x, p.z] = P_CHAMA; p.ry = Math.PI; p.chama = L > .66 ? 1 : 0; p.bra = p.chama * .5; }
  else if (i === 11) { vai(P_CHAMA, P_LADO, seg(t, 11, 0, .22)); if (L >= .22) p.ry = angL(Math.atan2(.75, -3.9), Math.PI * 1.5, seg(t, 11, .22, .3)); }
  else if (i === 12) { vai(P_LADO, P_PORTA, seg(t, 12, 0, .15)); if (L >= .15) p.ry = angL(-Math.PI / 2, 0, seg(t, 12, .15, .25)); p.caj = seg(t, 12, .32, .48); p.bra = .2 + .8 * seg(t, 12, .32, .5); }
  else { [p.x, p.z] = P_PORTA; if (i === 13) { p.caj = 1 - seg(t, 13, 0, .12); p.bra = 1 - seg(t, 13, 0, .15); p.deita = seg(t, 13, .12, .4); p.z -= .3 * seg(t, 13, .12, .4); } else { p.deita = 1; p.z -= .3; } }
  return p;
}
// lobo: x, z, giro, salto (y), visível, rosnando
function lobo(t, i, L) {
  const w = { vis: false, x: 0, z: 0, ry: 0, y: 0, anda: 0, ros: 0, pitch: 0 };
  const vai = (a, b, f, re) => { w.x = lerp(a[0], b[0], eio(f)); w.z = lerp(a[1], b[1], eio(f)); w.anda = f > 0 && f < 1 ? 1 : 0; w.ry = Math.atan2(b[0] - a[0], b[1] - a[1]) + (re ? Math.PI : 0); };
  if (i === 1) { w.vis = true; const f = seg(t, 1, .02, .95); const [x, z] = trilha([[-2.7, R_AP + 1.2], [-2.1, R_AP + 2.2], [-2.0, R_AP + 3.3]], f);
    w.x = x; w.z = z; w.ry = .9 + Math.sin(t * 1.2) * .25; w.anda = .55; w.ros = .7; }
  else if (i === 3) { w.vis = L < .9; const th = -.55, [bx, bz] = pol(th, R_AP + 1.6), [mx, mz] = pol(th, R_AP + .55);
    const pulo = L < .3 ? cl((L - .06) / .24) : cl((L - .32) / .24); const s = Math.sin(Math.PI * pulo);
    w.x = lerp(bx, mx, s); w.z = lerp(bz, mz, s); w.y = .62 * s; w.ry = th + Math.PI; w.pitch = -.5 * Math.sin(Math.PI * Math.min(1, pulo * 1.5)); w.anda = pulo > 0 && pulo < 1 ? 1 : .3;
    if (L > .58) { const f = seg(t, 3, .58, .9); w.x = lerp(bx, bx - 2.5, f); w.z = lerp(bz, bz + 1.5, f); w.ry = Math.atan2(-2.5, 1.5); w.anda = 1; } }
  else if (i === 7) { w.vis = true; const a = [-1.2, R_AP + 6], b = [-.15, R_AP + 1.75], c = [-4, R_AP + 7.5];
    if (L < .6) { vai(a, b, seg(t, 7, .04, .32)); w.ros = L > .3 ? 1 : .5; if (L > .32) w.ry = Math.atan2(b[0] - a[0], b[1] - a[1]); w.anda = Math.max(w.anda, L > .32 ? .25 : 0);
      if (L > .5) { const r = seg(t, 7, .5, .6); w.z += .25 * r; w.ry = angL(w.ry, Math.atan2(c[0] - b[0], c[1] - b[1]), r); } }
    else { vai([b[0], b[1] + .25], c, seg(t, 7, .6, .95)); w.anda = 1; } }
  else if (i === 12) { w.vis = true; const a = [1.8, R_AP + 5.2], b = [.2, R_AP + 2.1], c = [.7, R_AP + 3.4];
    if (L < .7) { vai(a, b, seg(t, 12, .04, .35)); if (L > .35) { w.ry = Math.atan2(-b[0], P_PORTA[1] - b[1]) + Math.sin(t * 2) * .2; w.ros = 1; w.x += Math.sin(t * 1.5) * .15; } }
    else { vai(b, c, seg(t, 12, .7, 1), true); w.ros = .6; } }
  return w;
}
function boneco(B, x, y, z, ry, deita) { B.g.position.set(x, lerp(.85, .27, deita) + y, z); B.g.rotation.set(0, ry, 0); B.b.rotation.set(0, 0, -deita * (Math.PI / 2 - .12)); }
function ondas(arr, o, alvo, on, t) { const d = alvo.clone().sub(o); const L = d.length(); d.normalize();
  arr.forEach((m, k) => { const f = (t * .8 + k / arr.length) % 1; m.visible = on > .01; if (!m.visible) return; m.position.copy(o).addScaledVector(d, .3 + f * L * .85);
    m.scale.setScalar(.5 + f * 1.8); m.lookAt(m.position.clone().add(d).add(MUNDO.position)); m.material.opacity = on * (1 - f) * .95; }); }
function estado(t) { const i = fala(t), L = loc(t, i); return { i, L, dia: i < 9 ? 0 : i === 9 ? seg(t, 9, 0, .45) : 1 }; }
// foco do quadro [x, z]: o mundo anda pra ação ficar no centro
const FOCO = [[0, R_AP + .3], [-.6, R_AP + 2.4], [0, .9], [-.7, R_AP - .2], [0, R_AP], [.5, R_AP + .6], [0, R_AP - .3], [-.1, R_AP + .9], [0, -R_AP + .4], [.1, R_AP + 2.4],
  [-.8, R_AP + 2.7], [0, R_AP + 1.2], [.1, R_AP + 1.1], [0, .6], [0, .6]];
const VW = new THREE.Vector3();
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.set(-lerp(k0[0], k1[0], f), 0, -lerp(k0[1], k1[1], f)); }
  // ---- muro: some no campo aberto (fala 1), sobe pedra por pedra (fala 2) ----
  const ergue = i === 1 ? 0 : i === 2 ? 1 : -1;
  PEDRAS.forEach(({ m, r, y0, th }, k) => { let s = 1; if (ergue === 0) s = 0; else if (ergue === 1) { const a = .14 + r * .075 + (((th - ABR) / (Math.PI * 2 - ABR * 2)) * .05); s = cl((L - a) / .1); }
    m.visible = s > .001; m.position.y = y0 + (1 - ebk(s)) * 1.4; m.scale.setScalar(Math.max(.01, .6 + .4 * eo(s))); });
  BATENTES.forEach(m => { const s = i === 1 ? 0 : i === 2 ? cl((L - .5) / .1) : 1; m.visible = s > .001; m.scale.set(1, Math.max(.01, eo(s)), 1); m.position.y = (TOPO + .12) / 2 * eo(s); });
  PISO_AP.visible = i !== 1;
  // brilho do aprisco (nome) e da abertura
  const brA = i === 2 && L > .72 ? .5 + .5 * Math.sin(t * 7) : 0;
  MAT_P.forEach(m => { m.emissive.setHex(0xffc860); m.emissiveIntensity = .32 * brA; });
  // ---- ovelhas ----
  OVELHAS.forEach((ov, k) => poeOvelha(ov, ovelha(k, t, i, L), t));
  // ---- pastor ----
  const P = pastor(t, i, L); PASTOR.g.visible = P.vis;
  boneco(PASTOR, P.x, Math.abs(Math.sin(t * 8)) * .03 * P.anda + (P.deita > .99 ? Math.sin(t * 1.6) * .012 : 0), P.z, P.ry, P.deita);
  PASTOR.bracos[0].rotation.set(-P.bra * .6, 0, -P.bra * 1.1 - .08); PASTOR.bracos[1].rotation.set(-P.caj * 1.0 - Math.sin(t * 8) * .1 * P.anda, 0, P.bra * .5 + .08);
  CAJ.rotation.set(P.caj * .5, 0, 0);
  const brP = i === 5 && L > .7 ? .5 + .5 * Math.sin(t * 7) : 0; PASTOR.mats.forEach(m => { m.emissive.setHex(0xffc860); m.emissiveIntensity = .4 * brP; });
  const brC = i === 7 && L > .7 ? .5 + .5 * Math.sin(t * 7) : 0; MAT_CAJ.emissive.setHex(0xffb030); MAT_CAJ.emissiveIntensity = .9 * brC; CAJ.scale.setScalar(1 + .12 * brC);
  // ---- lobo ----
  const W2 = lobo(t, i, L); LOBO.g.visible = W2.vis;
  if (W2.vis) { LOBO.g.position.set(W2.x, W2.y, W2.z); LOBO.g.rotation.set(W2.pitch, W2.ry, 0, 'YXZ'); LOBO.pernas.forEach((p, q) => p.rotation.x = Math.sin(t * 11 + (q === 0 || q === 3 ? 0 : Math.PI)) * .5 * W2.anda);
    LOBO.cab.rotation.x = .25 * W2.ros + Math.sin(t * 2) * .05; LOBO.cab.rotation.y = Math.sin(t * 1.3) * .2; LOBO.corpo.position.y = .5 - .06 * W2.ros + Math.abs(Math.sin(t * 11)) * .03 * W2.anda;
    LOBO.rabo.rotation.x = -2.2 + .5 * W2.ros; const ol = .75 + .25 * Math.sin(t * 6); LOBO.olhos.forEach(o => o.scale.setScalar(1 + .5 * ol)); LOBO.brilho.intensity = 1.5 * ol * (1 - E.dia * .7); }
  // ---- ladrão pulando o muro pelos fundos (fala 8) ----
  LADRAO.g.visible = i === 8 && L > .03;
  if (LADRAO.g.visible) { const r = lerp(lerp(R_AP + 1.5, R_AP + .45, seg(t, 8, .05, .3)), R_AP - .75, seg(t, 8, .58, .78)); const sobe = seg(t, 8, .3, .5), desce = seg(t, 8, .6, .78);
    const y = TOPO * sobe * (1 - desce) + Math.sin(Math.PI * desce) * .35; boneco(LADRAO, 0, y, -r, 0, 0); LADRAO.b.rotation.x = .3 * Math.sin(Math.PI * sobe);
    LADRAO.bracos.forEach((b, q) => b.rotation.set(-2.6 * Math.sin(Math.PI * cl(sobe * 1.2)) - Math.sin(t * 9 + q * 3) * .2, 0, (q ? 1 : -1) * .15));
    LADRAO.mats.forEach(m => { m.emissive.setHex(0xff2010); m.emissiveIntensity = .35 + .25 * Math.sin(t * 8); }); }
  // ---- estranho chamando (fala 10) ----
  ESTRANHO.g.visible = i === 10;
  if (i === 10) { const f = seg(t, 10, 0, .15); boneco(ESTRANHO, lerp(-3.8, ESTR[0], f), Math.abs(Math.sin(t * 8)) * .03 * (f < 1 ? 1 : 0), lerp(R_AP + 2.1, ESTR[1], f), Math.PI / 2, 0);
    ESTRANHO.bracos[1].rotation.set(-1.6 * seg(t, 10, .12, .2) + Math.sin(t * 6) * .15, 0, .1); ESTRANHO.bracos[0].rotation.set(0, 0, -.1); }
  // ---- ondas da voz ----
  const cabP = V(P.x, 1.5, P.z), centroO = V(FORA[0][0], .6, FORA[0][1]);
  const onP = i === 9 ? seg(t, 9, .36, .45) : i === 10 ? seg(t, 10, .66, .75) : 0;
  ondas(ONDAS_P, cabP, i === 9 ? V(0, .7, R_AP) : centroO, onP, t);
  const onE = i === 10 ? seg(t, 10, .14, .22) * (1 - seg(t, 10, .6, .68)) : 0;
  ondas(ONDAS_E, V(ESTR[0] + .2, 1.5, ESTR[1]), centroO, onE, t);
  // ---- portão imaginário (fala 4): aparece, X vermelho, some ----
  const pv = i === 4 ? seg(t, 4, .05, .25) * (1 - seg(t, 4, .52, .7)) : 0; MAT_PORT.opacity = .85 * pv; TRANCA.material.opacity = pv; PORTAO.visible = pv > .01 || (i === 4 && L < .75);
  PORTAO.position.y = -1.4 * seg(t, 4, .52, .7); PORTAO.rotation.z = .04 * Math.sin(t * 20) * seg(t, 4, .3, .5) * (1 - seg(t, 4, .52, .6));
  MAT_X.opacity = i === 4 ? seg(t, 4, .3, .38) * (1 - seg(t, 4, .58, .68)) : 0; XIS.visible = MAT_X.opacity > .01; XIS.scale.setScalar(.7 + .3 * ebk(seg(t, 4, .3, .4)));
  // ---- placa (fala 11) ----
  const pg = i === 11 ? seg(t, 11, .05, .3) * (1 - seg(t, 11, .9, 1)) : 0; PERG.visible = pg > .01;
  if (PERG.visible) { desenhaPerg(); PERG.position.copy(C.position).multiplyScalar(.5).sub(MUNDO.position).add(V(0, Math.sin(t) * .04, 0)); PERG.scale.setScalar(.42); PERG.lookAt(C.position); const u = Math.max(.02, eio(pg));
    PERG_F.scale.set(u, 1, 1); ROLOS.forEach(r => r.position.set(r.userData.s * 2 * u, 0, .05)); }
  // ---- setas da aula ----
  MUNDO.updateMatrixWorld(true);
  let alvo = null, a2 = null;
  if (i === 2 && L > .72) { const [x, z] = pol(.75, R_AP); alvo = V(x, TOPO + .15, z); }
  else if (i === 5 && L > .7) alvo = V(P.x, .75, P.z);
  else if (i === 7 && L > .7) { PONTA_CAJ.getWorldPosition(VW); alvo = VW.clone().sub(MUNDO.position).add(V(0, .1, 0)); }
  if (i === 3 && L > .5) a2 = V(0, .9, R_AP + .2); else if (i === 4 && L > .72) a2 = V(0, .9, R_AP + .2);
  else if (i === 8 && L > .1 && L < .95) { LADRAO.g.getWorldPosition(VW); a2 = VW.clone().sub(MUNDO.position).add(V(0, 1.15, 0)); }
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .15, 0)); SETA_P.scale.setScalar(.65); }
  SETA_2.visible = !!a2; if (a2) { SETA_2.position.copy(a2).add(V(0, Math.abs(Math.sin(t * 5)) * .15, 0)); SETA_2.scale.setScalar(.6); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[8, 1.45, .8, .5], [12, 3.0, .4, -.15], [16, 9, 0, .25], [12, 2.3, .7, -.3], [7, 2.4, .6, .1], [8, 3.2, .3, .5], [6.5, 4.2, .2, -.45], [10, 1.6, .6, .3],
  [11, 5, .7, 2.75], [12, 2.4, .6, .75], [12, 2.6, .5, -.25], [12, 3.5, .6, .15], [8, 1.4, .8, .7], [18, 10, 0, .35], [18, 8, 0, -.3]];
const NOITE_SOL = new THREE.Color(0xbcd0ff), DIA_SOL = new THREE.Color(0xffe2bc), NOITE_HEMI = new THREE.Color(0xb4c8ff), DIA_HEMI = new THREE.Color(0xfff2e2);
const FW = new THREE.Vector3(), RT = new THREE.Vector3(), UP = V(0, 1, 0);
function fx(t, A) { const d = A.E.dia;
  S.background.copy(NOITE).lerp(MANHA, d); S.fog.color.copy(S.background);
  sol.color.copy(NOITE_SOL).lerp(DIA_SOL, d); sol.intensity = 2.3 + .6 * d; hemi.color.copy(NOITE_HEMI).lerp(DIA_HEMI, d); hemi.intensity = (1.75 - .2 * d) * (AC ? .68 : 1); if (AC) sol.intensity *= 1.2; R.toneMappingExposure = 1.3 - .15 * d;
  sol.position.set(lerp(-6, 8, d), lerp(12, 9, d), 7);
  // fogo
  const fl = .85 + .15 * Math.sin(t * 13) * Math.sin(t * 7.3); LUZ_F.intensity = 16 * fl * (1 - .6 * d); if (PRAT) { PRAT.tremula(t); PRAT.p.intensity *= 1 - .6 * d; PRAT.s.intensity *= 1 - .6 * d; }
  CHAMAS.forEach((m, k) => { m.scale.set(1 + .1 * Math.sin(t * 11 + k), .85 + .3 * fl + .1 * Math.sin(t * 17 + k * 2), 1); m.rotation.y = t * (1 + k); });
  FAISCAS.forEach((m, k) => { const f = (t * .7 + hs(k + 60)) % 1; m.position.set(Math.sin(f * 9 + k) * .12, .3 + f * 1.4, Math.cos(f * 7 + k) * .12); m.scale.setScalar(1 - f); });
  // céu acompanha a câmera: lua grande no alto à esquerda, desce e some com o dia
  CEU_G.position.copy(C.position); C.getWorldDirection(FW); RT.crossVectors(FW, UP).normalize(); const CU = RT.clone().cross(FW).normalize();
  const el = .17 - d * .5, dir = FW.clone().multiplyScalar(Math.cos(el)).addScaledVector(CU, Math.sin(el)).addScaledVector(RT, -.12).normalize();
  LUA.position.copy(dir).multiplyScalar(25); LUA.lookAt(C.position); HALO.position.copy(dir).multiplyScalar(25.5); HALO.lookAt(C.position);
  LUA.material.color.setRGB(1, 1, 1).lerp(MANHA, d * .85); HALO.material.color.setScalar(1 - d);
  ESTRELAS.material.color.setScalar(1 - d); ESTRELAS.rotation.y = t * .003;
  AURORA.position.copy(FW).multiplyScalar(26).addScaledVector(CU, -1).addScaledVector(RT, 4); AURORA.lookAt(C.position); AURORA.material.color.setScalar(d * .9);
}
