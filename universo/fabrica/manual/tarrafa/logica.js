// ---------- TARRAFA · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS = [...Array(8)].map(() => { const s = seta(); MUNDO.add(s); return s; });
const Y0 = V(0, 1, 0), QQ = new THREE.Quaternion(), MX = new THREE.Matrix4(), VS = V(1, 1, 1), VM = V(0, 0, 0), VD = V(0, 0, 0), VT = V(0, 0, 0);
const entre = (m, a, b) => { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).add(b).multiplyScalar(.5); m.scale.set(1, Math.max(.001, L), 1); m.quaternion.copy(QQ.setFromUnitVectors(Y0, L > 1e-5 ? d.normalize() : Y0)); };
const LAND = V(2.2, .02, -2.4), FAR = V(7.4, .02, -3.1), APEX = V(2.2, 1.9, -2.4), FLUT = V(-.9, 1.35, -1.6), CARD = V(2.2, -1.15, -2.4);
const P1X = -3.2, P1Z = -2.0, P2X = -4.4, P2Z = -2.9, BASE = Math.PI / 2;
const PILHA = V(-7.6, gy(-7.6) + .28, -2.3), PILHA2 = V(-7.15, gy(-7.15), -4.97);
const mao = (B, k = 0) => B.bracos[k].userData.mao.getWorldPosition(V(0, 0, 0)).sub(MUNDO.position);
function pose(B, x, z, ry, a0, a1, lean = 0, passo = -1) {
  B.G.position.set(x, gy(x), z); B.G.rotation.set(lean, ry, 0);
  B.bracos[0].rotation.set(a0[0], 0, a0[1]); B.bracos[1].rotation.set(a1[0], 0, a1[1]);
  const sw = passo >= 0 ? Math.sin(passo) * .55 : 0; B.pernas[0].rotation.x = sw; B.pernas[1].rotation.x = -sw;
  if (passo >= 0) { B.G.position.y += Math.abs(Math.cos(passo)) * .04; B.bracos[1].rotation.x += -sw * .6; }
}
const novaRede = () => ({ c: V(0, 0, 0), w: { hang: 1 }, dr: .1, hd: 1.6, hb: 1.32, spin: 0, tilt: 0, tz: 0, sy: 1, wave: .02, voo: 0, brilho: 0, bp: 0, popT: -99, vis: true });
// giro do corpo: vira de frente para a câmera (prepara) e volta passando do ponto (solta)
const giro = w => BASE - 1.5 * Math.sin(Math.PI * eio(w)) + .3 * eio(w);
function arremesso(t, i, a, b, c, alvo, arco, abre, inclina = 0) {
  const L = loc(t, i), w = cl((L - a) / (b - a)), u = cl((L - b) / (c - b));
  pose(P1, P1X, P1Z, giro(1), [-2.2, -.2], [-.5, .3]); const Ph = mao(P1);
  const rx = u > 0 ? lerp(-2.2, -1.35, eo(u * 2)) : -1.15 - 1.05 * eio(w);
  pose(P1, P1X, P1Z, giro(w), [rx, -.2 - .45 * Math.sin(Math.PI * w)], [-.5 - .3 * Math.sin(Math.PI * w), .3], -.08 * Math.sin(Math.PI * w));
  const N = novaRede();
  if (u <= 0) { N.c = mao(P1); const ab = .4 * Math.sin(Math.PI * w); N.w = { hang: 1 - ab, open: ab }; N.dr = .25; N.spin = w * 3 + t * .3; N.tz = .4 * Math.sin(Math.PI * w); }
  else { const k = eo(u); N.c = V(lerp(Ph.x, alvo.x, k), lerp(Ph.y, alvo.y, k) + arco * Math.sin(Math.PI * u), lerp(Ph.z, alvo.z, k));
    const op = eo(cl(u / abre)); N.w = { hang: 1 - op, open: op }; N.dr = .35 * (1 - op) + .1; N.spin = 3 + u * 2.2; N.wave = .07 * op; N.voo = op * (1 - cl((u - .55) * 2.5)); N.tz = .3 * (1 - op); N.tilt = inclina ? inclina * op : .45 * op * Math.sin(Math.PI * u); }
  N.u = u; return N;
}
function poeRede(N, t) {
  NETG.visible = N.vis; NETG.position.copy(N.c); NETG.rotation.set(N.tilt, 0, N.tz); NETG.scale.set(1, N.sy, 1);
  const w = N.w, wh = w.hang || 0, wo = w.open || 0, wd = w.dome || 0, wb = w.bag || 0, sm = wh + wo + wd + wb || 1;
  for (let j = 0; j <= NRr; j++) { const r = j / NRr;
    const rad = (wh * (.05 + .32 * r) + wo * RREDE * r + wd * RREDE * r * (1 - .1 * r * r) + wb * .5 * RREDE * Math.sin(Math.PI * r * .93)) / sm;
    const y0 = (wh * -.9 * r + wo * -N.dr * r * r + wd * -N.hd * r * r + wb * -N.hb * (.5 - .5 * Math.cos(Math.PI * r))) / sm;
    for (let a = 0; a < (j ? NA : 1); a++) { const ang = a / NA * Math.PI * 2 + N.spin, idx = nIdx(j, a);
      const rr = rad * (1 + N.voo * .07 * Math.sin(ang * 4 + t * 7) * r), y = y0 + N.wave * Math.sin(ang * 3 + t * 4 + r * 2) * r;
      NP[idx * 3] = Math.cos(ang) * rr; NP[idx * 3 + 1] = y; NP[idx * 3 + 2] = Math.sin(ang) * rr; } }
  SEGS.forEach(([p, q], k) => { VM.set(NP[p * 3], NP[p * 3 + 1], NP[p * 3 + 2]); VD.set(NP[q * 3], NP[q * 3 + 1], NP[q * 3 + 2]); const L = VD.distanceTo(VM);
    VT.copy(VD).sub(VM); QQ.setFromUnitVectors(Y0, L > 1e-5 ? VT.normalize() : Y0); VS.set(1, Math.max(.001, L), 1); MX.compose(VM.add(VD).multiplyScalar(.5), QQ, VS); FIO.setMatrixAt(k, MX); });
  FIO.instanceMatrix.needsUpdate = true; VEU.geometry.attributes.position.needsUpdate = true; VEU.geometry.computeVertexNormals(); VEU.geometry.computeBoundingSphere();
  CHUMBOS.forEach((m, a) => { const idx = nIdx(NRr, a); m.position.set(NP[idx * 3], NP[idx * 3 + 1], NP[idx * 3 + 2]);
    const f = t - N.popT - a * .045; m.scale.setScalar(1 + .9 * Math.max(0, Math.sin(Math.PI * cl(f / .35)))); m.scale.y *= 1.3; });
  MAT_CHUMBO.emissiveIntensity = N.bp * (.55 + .45 * Math.sin(t * 8));
  FIO.material.emissiveIntensity = N.brilho * (.35 + .25 * Math.sin(t * 7)); VEU.material.emissiveIntensity = N.brilho * .5; VEU.material.opacity = .2 + .15 * N.brilho;
}
const chumboMundo = a => CHUMBOS[a].getWorldPosition(V(0, 0, 0)).sub(MUNDO.position);
// peixes: nadando em roda (cardume) ou presos na bolsa (capt), pulando (pulo)
function peixes(t, capt, bc, pulo) {
  PEIXES.forEach((g, k) => { g.visible = true; const ang = t * (.5 + .25 * hs(k + 1)) + 6.283 * hs(k + 2), rk = .3 + .8 * hs(k + 3), yk = (hs(k + 4) - .5) * .7;
    const px = CARD.x + Math.cos(ang) * rk, py = CARD.y + yk + .06 * Math.sin(t * 2 + k), pz = CARD.z + Math.sin(ang) * rk * .75;
    let ry = Math.atan2(-Math.cos(ang) * .75, -Math.sin(ang)), rz = 0;
    if (capt > 0) { const b = 6.283 * hs(k + 5), q = .4 * hs(k + 6);
      const tx = bc.x + Math.cos(b) * q, ty = bc.y - .1 + (hs(k + 7) - .5) * .55 + Math.abs(Math.sin(t * 9 + k * 1.3)) * .14 * pulo, tz = bc.z + Math.sin(b) * q;
      g.position.set(lerp(px, tx, capt), lerp(py, ty, capt), lerp(pz, tz, capt)); ry = lerp(ry, hs(k + 8) * 6.283, capt * capt); rz = Math.sin(t * 14 + k) * .7 * pulo; }
    else g.position.set(px, py, pz);
    g.rotation.set(0, ry, rz); g.userData.rabo.rotation.y = Math.sin(t * (9 + hs(k) * 4) + k) * (.45 + .4 * pulo); });
}
function onda(m, x, z, f, rmax, op = .7) { m.visible = f > 0 && f < 1; if (!m.visible) return; m.position.set(x, .015, z); m.scale.setScalar(.05 + rmax * eo(f)); m.material.opacity = op * (1 - f); }
function estado(t) { const i = fala(t); return { i, L: loc(t, i) }; }
// foco do quadro: o mundo anda pra ação ficar no centro [x, y, z]
const FOCO = [[-1.2, .55, -2.2], [-3.8, .25, -2.4], [-1.3, 1.0, -1.8], [-1.75, .9, -1.8], [-.4, .75, -2.2], [2.2, -.2, -2.4], [2.2, -.9, -2.4], [1.3, -.75, -2.4],
  [-.4, .35, -2.2], [4.9, 0, -2.7], [-.2, .3, -2.2], [2.2, -.45, -2.4], [-8.4, .9, -3.4], [-7.4, .3, -2.4], [-7.4, .3, -2.4]];
// focos que acompanham a rede dentro da fala (4: voo; 8: subida; 9: arremesso longe)
const FOCO_MOV = { 4: [[-1.6, .9, -2.0], [1.7, 1.25, -2.3], .22, .8], 8: [[1.5, -.2, -2.4], [-2.3, .85, -2.1], .2, .85], 9: [[2.6, .3, -2.6], [6.9, .2, -2.9], .02, .35] };
const focoDe = (i, t) => { const m = FOCO_MOV[i]; if (!m) return FOCO[i]; const f = seg(t, i, m[2], m[3]); return m[0].map((v, q) => lerp(v, m[1][q], f)); };
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L, dur = FIM[i] - T0[i], tL = l => T0[i] + l * dur;
  { const k0 = focoDe(Math.max(0, i - 1), t), k1 = focoDe(i, t), f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.set(-lerp(k0[0], k1[0], f), -lerp(k0[1], k1[1], f), -lerp(k0[2], k1[2], f)); }
  MUNDO.updateMatrixWorld(true);
  const bal = Math.sin(t * .9) * .05;
  pose(P1, P1X, P1Z, BASE + bal, [-1.15, -.15], [-.35, .25]);
  pose(P2, P2X, P2Z, BASE + .35 - bal, [-1.0, -.15], [-.3, .25]);
  P1.G.visible = P2.G.visible = true;
  let N = novaRede(); N.c = mao(P1); N.spin = t * .4; N.wave = .03;
  let corda = null, capt = 0, pulo = 0, bc = V(0, 0, 0), spl = null, alvoSeta = null, noP = i >= 3 && i <= 12 && (i > 3 || L > .4), ferve = 0, gotas = null;
  let setasFora = false, setasChumbo = false, setaCorda = false, setasFecha = false, joelho = 0, r2 = null;
  SETAS.forEach(s => s.visible = false);
  if (i === 0) { N = arremesso(t, 0, .18, .4, .76, LAND, 2.1, .55); if (L > .76) { N.c = LAND.clone(); N.w = { open: 1 }; N.dr = 0; N.wave = .03; N.spin = 5.2 + (t - tL(.76)) * .2; }
    spl = [LAND, tL(.76)]; if (N.u > 0) corda = [N.c, mao(P1)]; }
  else if (i === 1) { joelho = seg(t, 1, .45, .6); N.tz = .08 * Math.sin(t * 1.3); }
  else if (i === 2) { const q = seg(t, 2, .02, .32), h = mao(P1); N.c = h.clone().lerp(FLUT, eio(q)).add(V(0, .05 * Math.sin(t * 1.6) * q, 0)); N.w = { hang: 1 - q, open: q }; N.dr = .22; N.tilt = 1.05 * eio(q); N.spin = t * .25; N.wave = .03;
    N.popT = tAbs(2, 'pesos'); N.bp = t > N.popT ? .5 : 0; N.brilho = seg(t, 2, .7, .8); if (L > .74) alvoSeta = N.c.clone().add(V(0, 1.62, -.62)); }
  else if (i === 3) { const back = seg(t, 3, .58, .92), h = mao(P1); N.c = FLUT.clone().add(V(0, .05 * Math.sin(t * 1.6), 0)).lerp(h, eio(back)); N.w = { hang: back, open: 1 - back }; N.dr = .22; N.tilt = 1.05 * (1 - eio(back)); N.spin = t * .25; N.wave = .03;
    const g = eio(seg(t, 3, .04, .4)); corda = [N.c, N.c.clone().lerp(h, g)]; if (L > .36 && L < .62) alvoSeta = h.clone().add(V(0, .12, 0)); }
  else if (i === 4) { N = arremesso(t, 4, .03, .3, .76, APEX, .6, .5, .8); if (L > .76) { const h = t - tL(.76); N.c = APEX.clone().add(V(0, -.08 * eo(h), 0)); N.w = { open: 1 }; N.dr = .12; N.tilt = .8; N.spin = 5.2 + h * .35; N.wave = .07; N.voo = .4; }
    if (N.u > 0) corda = [N.c, mao(P1)]; setasFora = N.u > .2 && N.u < 1; }
  else if (i === 5) { const q = seg(t, 5, 0, .35); N.c = V(LAND.x, lerp(APEX.y - .08, LAND.y, q * q), LAND.z); N.w = { open: 1 }; N.dr = .12 * (1 - q); N.tilt = .8 * (1 - eio(q)); N.spin = 5.2 + (t - T0[5]) * .1; N.wave = .05 * (1 - q) + .02;
    spl = [LAND, tL(.35)]; corda = [N.c, mao(P1)]; }
  else if (i === 6) { const sr = seg(t, 6, .04, .6), sc = seg(t, 6, .25, .75); N.c = V(LAND.x, LAND.y - .25 * sc, LAND.z); N.w = { open: 1 - sr, dome: sr }; N.dr = 0; N.hd = sr * (N.c.y - (BAIXO + .05)); N.spin = 5.5; N.wave = .02 * (1 - sr);
    N.bp = seg(t, 6, .04, .18); setasChumbo = L > .12 && L < .78; corda = [N.c, mao(P1)]; }
  else if (i === 7) { const b = seg(t, 7, .08, .85); N.c = V(lerp(LAND.x, 1.8, b), lerp(LAND.y - .25, -.5, b), LAND.z); N.w = { dome: 1 - b, bag: b }; N.hd = N.c.y - (BAIXO + .05); N.spin = 5.5; N.wave = 0; N.bp = .25;
    capt = b; bc = N.c.clone().add(V(0, -N.hb * .5, 0));
    pose(P1, P1X, P1Z, BASE, [-1.05 + .3 * Math.sin(t * 5), -.2], [-1.1 + .3 * Math.sin(t * 5 + 1), .2], -.16); corda = [N.c, mao(P1)]; setaCorda = L > .1; setasFecha = L > .15 && L < .85; }
  else if (i === 8) { const r = seg(t, 8, 0, .8); N.c = V(lerp(1.8, -1.7, eio(cl((r - .25) / .75))), lerp(-.5, 1.6, eo(cl(r * 1.6))), lerp(LAND.z, -2.1, r)); N.w = { bag: 1 }; N.spin = 5.5; N.wave = 0;
    capt = 1; pulo = 1; bc = N.c.clone().add(V(0, -N.hb * .5, 0)); N.tz = .1 * Math.sin(t * 3);
    pose(P1, P1X, P1Z, BASE, [-1.4 - .9 * eo(r), -.2], [-1.3 - .9 * eo(r), .2], -.12 * (1 - r)); corda = [N.c, mao(P1)]; gotas = N.c.clone().add(V(0, -N.hb, 0)); spl = [V(1.8, 0, LAND.z), tL(.14)]; }
  else if (i === 9) { N = arremesso(t, 9, 0, .12, .4, FAR, 1.7, .5);
    if (L > .4) { const s = seg(t, 9, .4, .55), b = seg(t, 9, .55, .68), r = seg(t, 9, .68, .98), cy = lerp(FAR.y - .25 * s, -.5, b);
      N.c = V(FAR.x, lerp(cy, 1.55, eo(r)), FAR.z); N.w = { open: 1 - s, dome: s * (1 - b), bag: b }; N.dr = 0; N.hd = s * (cy - (BAIXO + .05)); N.spin = 5.3; N.wave = .02 * (1 - s);
      if (r > 0) gotas = N.c.clone().add(V(0, -N.hb, 0)); }
    if (N.u > 0) corda = [N.c, mao(P1)]; spl = [FAR, tL(.4)]; }
  else if (i === 10) { const olha = seg(t, 10, .04, .25) * (1 - seg(t, 10, .48, .55)); ferve = seg(t, 10, .08, .2) * (1 - seg(t, 10, .7, .8));
    pose(P1, P1X, P1Z, BASE + bal, [-1.15, -.15], [-.35 - 2.2 * olha, .25 + .3 * olha], .12 * olha);
    if (L > .18 && L < .56) alvoSeta = V(CARD.x, .45, CARD.z);
    if (L >= .5) { N = arremesso(t, 10, .5, .64, .9, LAND, 1.9, .55); if (L > .9) { N.c = LAND.clone(); N.w = { open: 1 }; N.dr = 0; N.wave = .03; N.spin = 5.2; } if (N.u > 0) corda = [N.c, mao(P1)]; spl = [LAND, tL(.9)]; }
    else { N.c = mao(P1); } }
  else if (i === 11) { const s = seg(t, 11, 0, .4), b = seg(t, 11, .45, .9), cy = lerp(LAND.y - .25 * s, -.5, b); N.c = V(lerp(LAND.x, 1.8, b), cy, LAND.z); N.w = { open: 1 - s, dome: s * (1 - b), bag: b }; N.dr = 0; N.hd = s * (cy - (BAIXO + .05)); N.spin = 5.2;
    capt = b; bc = N.c.clone().add(V(0, -N.hb * .5, 0)); pose(P1, P1X, P1Z, BASE, [-1.1 + .2 * Math.sin(t * 4) * b, -.2], [-1.0, .2], -.1 * b); corda = [N.c, mao(P1)]; }
  else if (i === 12) { const w1 = seg(t, 12, 0, .3), dr = seg(t, 12, .34, .48), w2 = cl((L - .5) / .5);
    const A1 = [P1X, P1Z], B1 = [-6.9, -2.3], C1 = [-13, -7.8], A2 = [P2X, P2Z], B2 = [-6.6, -4.7], C2 = [-13.6, -10];
    const anda = (B, A, Bp, Cp, cor) => { const f = w2 > 0 ? null : eio(w1); const p = w2 > 0 ? [lerp(Bp[0], Cp[0], w2), lerp(Bp[1], Cp[1], w2)] : [lerp(A[0], Bp[0], f), lerp(A[1], Bp[1], f)];
      const d = w2 > 0 ? [Cp[0] - Bp[0], Cp[1] - Bp[1]] : [Bp[0] - A[0], Bp[1] - A[1]], ry = L > .3 && L < .5 ? -BASE : Math.atan2(d[0], d[1]), mov = (L < .3 && L > .01) || L > .5;
      const solto = L > .4; pose(B, p[0], p[1], ry, solto ? [-.15, -.15] : [-1.0, -.15], [-.3, .2], 0, mov ? t * 9 + cor : -1); };
    anda(P1, A1, B1, C1, 0); anda(P2, A2, B2, C2, 1.5);
    if (L < .34) { N.c = mao(P1); N.spin = t * .4; } else { const h = mao(P1); N.c = L < .5 ? h.clone().lerp(PILHA, dr * dr) : PILHA.clone(); N.sy = lerp(1, .3, dr); N.spin = .4; }
    r2 = L < .34 ? null : dr; if (L > .34) noP = false; }
  else { const q = i === 13 ? seg(t, 13, .05, .55) : 1; N.c = PILHA.clone().add(V(0, lerp(0, -.24, q), 0)); N.w = { hang: 1 - q, open: q }; N.dr = 0; N.sy = lerp(.3, 1, q); N.wave = .012; N.spin = .4 + (i === 14 ? (t - T0[14]) * .05 : 0);
    N.brilho = i === 13 ? .5 * seg(t, 13, .4, .6) * (1 - seg(t, 13, .85, 1)) : 0; r2 = 1;
    if (i === 13) { const f = L; pose(P1, lerp(-13, -19, f), lerp(-7.8, -13, f), Math.atan2(-6, -5.2), [-.15, -.15], [-.3, .2], 0, t * 9); pose(P2, lerp(-13.6, -19.6, f), lerp(-10, -15.2, f), Math.atan2(-6, -5.2), [-.15, -.15], [-.3, .2], 0, t * 9 + 1.5); }
    else P1.G.visible = P2.G.visible = false; }
  poeRede(N, t);
  // corda e nó no pulso
  const hp = mao(P1);
  CORDA.visible = !!corda && corda[0].distanceTo(corda[1]) > .08; if (CORDA.visible) entre(CORDA, corda[0], corda[1]);
  NO_P.visible = noP; if (noP) { NO_P.position.copy(hp); NO_P.lookAt(hp.clone().add(MUNDO.position).add(V(0, 1, 0))); NO_P.material.emissiveIntensity = i === 3 && L > .36 && L < .7 ? .6 + .4 * Math.sin(t * 8) : 0;
    NO_P.scale.setScalar(i === 3 ? 1 + .6 * Math.max(0, Math.sin(Math.PI * cl((L - .38) / .2))) : 1); }
  // rede do André
  if (r2 === null) { REDE2.position.copy(mao(P2)); REDE2.scale.set(1, 1, 1); REDE2.rotation.set(0, t * .3, .06 * Math.sin(t * 1.1)); }
  else { const h = i === 12 && L < .5 ? mao(P2) : PILHA2.clone().add(V(0, .9 * .35, 0)); const f = i === 12 ? r2 : 1; REDE2.position.copy(h).lerp(PILHA2.clone().add(V(0, .9 * .35, 0)), f * f); REDE2.scale.set(1.2, lerp(1, .35, f), 1.2); REDE2.rotation.set(0, .4, 0); }
  // peixes
  peixes(t, capt, bc, pulo);
  if (i === 10) PEIXES.forEach((g, k) => { if (k > 4) return; const f = ((t - T0[10]) * .9 + hs(k + 40)) % 1, on = ferve; if (on < .01) return;
    const x = CARD.x + (hs(k + 41) - .5) * 1.8, z = CARD.z + (hs(k + 42) - .5) * 1.2; g.position.set(x + (f - .5) * .8, lerp(g.position.y, -.25 + 1.0 * Math.sin(Math.PI * f), on), z); g.rotation.set(0, 0, Math.cos(Math.PI * f) * 1.1); });
  // setas
  SETA_P.visible = !!alvoSeta; if (alvoSeta) { SETA_P.position.copy(alvoSeta).add(V(0, Math.abs(Math.sin(t * 5)) * .15, 0)); SETA_P.scale.setScalar(.6); SETA_P.rotation.set(0, 0, 0); }
  if (i === 6 && L > .7) { let a0 = 0; CHUMBOS.forEach((m, a) => { if (m.position.z > CHUMBOS[a0].position.z) a0 = a; }); SETA_P.visible = true; SETA_P.position.copy(chumboMundo(a0)).add(V(0, .18 + Math.abs(Math.sin(t * 5)) * .12, 0)); SETA_P.scale.setScalar(.5); SETA_P.rotation.set(0, 0, 0); }
  if (setasFora) { const c = NETG.position; SETAS.slice(0, 6).forEach((s, k) => { const p = chumboMundo(k * 4), a = Math.atan2(p.z - c.z, p.x - c.x); s.visible = true;
    s.position.copy(p).add(V(Math.cos(a) * .25, 0, Math.sin(a) * .25)); s.rotation.set(0, -a, Math.PI / 2); s.scale.setScalar(.42); }); }
  if (setasChumbo) { const fr = [...Array(NA).keys()].map(a => [a, chumboMundo(a)]).filter(([, p]) => p.z > LAND.z - .2).sort((p, q) => p[1].x - q[1].x);
    fr.filter((_, k) => k % 2 === 0).slice(0, 6).forEach(([, p], k) => { const s = SETAS[k]; s.visible = true; s.position.copy(p).add(V(0, .12 + .1 * Math.abs(Math.sin(t * 6 + k)), 0)); s.rotation.set(0, 0, 0); s.scale.setScalar(.38); }); }
  if (setaCorda && corda) { const s = SETAS[0], d = corda[1].clone().sub(corda[0]).normalize(), p = corda[0].clone().addScaledVector(d, 1.1 + .15 * Math.sin(t * 6));
    s.visible = true; s.position.copy(p).add(V(0, .25, 0)); s.quaternion.setFromUnitVectors(V(0, -1, 0), d); s.scale.setScalar(.45); }
  if (setasFecha) [0, 1].forEach(q => { const s = SETAS[q + 1], sg = q ? 1 : -1, p = N.c.clone().add(V(sg * (1.25 - .2 * Math.abs(Math.sin(t * 5))), -1.1, .9)); s.visible = true; s.position.copy(p); s.rotation.set(0, 0, sg * -Math.PI / 2); s.scale.setScalar(.4); });
  if (joelho > 0) { const s = SETAS[0]; s.visible = true; s.position.set(P1X + .55 + .08 * Math.sin(t * 6), .02, P1Z + .15); s.rotation.set(0, 0, -Math.PI / 2); s.scale.setScalar(.45 * eo(joelho)); }
  // ondinhas: pernas na água, respingo da rede, cardume fervendo, barco
  let o = 0; const ON = (x, z, f, rm, op) => { if (o < ONDAS.length) onda(ONDAS[o++], x, z, f, rm, op); };
  [P1, P2].forEach((B, k) => { const p = B.G.position; if (B.G.visible && p.x > -5.4) for (let q = 0; q < 2; q++) ON(p.x, p.z, (t * .55 + q * .5 + k * .3) % 1, .9, .55); });
  if (spl) for (let q = 0; q < 5; q++) ON(spl[0].x, spl[0].z, (t - spl[1] - q * .22) / 2, 2.4, .8);
  if (ferve > 0) for (let q = 0; q < 8; q++) ON(CARD.x + (hs(q + 60) - .5) * 1.8, CARD.z + (hs(q + 61) - .5) * 1.2, (t * .9 + hs(q + 62)) % 1, .55, .8 * ferve);
  for (let q = 0; q < 2; q++) ON(BARCO.position.x, BARCO.position.z, (t * .3 + q * .5) % 1, 2.6, .35);
  for (let q = 0; q < 3; q++) ON(CARD.x + (hs(q + 80) - .5) * 1.5, CARD.z + (hs(q + 81) - .5), (t * .35 + hs(q + 82)) % 1, .5, .3);
  for (; o < ONDAS.length; o++) ONDAS[o].visible = false;
  // respingos do impacto
  RESP.forEach((m, k) => { const u = m.userData, dt = spl ? t - spl[1] : -1; m.visible = dt > 0 && dt < .75; if (!m.visible) return; const rr = RREDE * (.6 + .4 * hs(k + 20));
    m.position.set(spl[0].x + Math.cos(u.a) * (rr + u.v * dt * .4), u.up * dt - 5 * dt * dt, spl[0].z + Math.sin(u.a) * (rr + u.v * dt * .4)); if (m.position.y < 0) m.visible = false; });
  // gotas pingando da rede que sobe
  GOTAS.forEach((m, k) => { m.visible = !!gotas; if (!gotas) return; const f = (t * 1.4 + hs(k)) % 1, y = gotas.y + .2 - f * 2.2; m.position.set(gotas.x + (hs(k + 1) - .5) * .9, y, gotas.z + (hs(k + 2) - .5) * .7); m.visible = y > .02; });
  // algas e barco balançando
  ALGAS.forEach((m, k) => m.rotation.z = .22 * Math.sin(t * 1.4 + k));
  BARCO.position.y = .05 * Math.sin(t * 1.2); BARCO.rotation.z = .04 * Math.sin(t * .9); BARCO.rotation.x = .03 * Math.sin(t * 1.1 + 1);
  // placa (fala 11)
  const pg = i === 11 ? seg(t, 11, .04, .3) * (1 - seg(t, 11, .92, 1)) : 0; PERG.visible = pg > .01;
  if (PERG.visible) { desenhaPerg(); const dir = C.getWorldDirection(V(0, 0, 0)); PERG.position.copy(C.position).addScaledVector(dir, 5.4).add(V(0, .35 + Math.sin(t) * .04, 0)); PERG.scale.setScalar(.42); PERG.lookAt(C.position);
    const u = Math.max(.02, eio(pg)); PERG_F.scale.set(u, 1, 1); ROLOS.forEach(r => r.position.set(r.userData.s * 2 * u, 0, .05)); }
  // destaque: o resto escurece um pouco quando uma peça acende
  hemi.intensity = (AC ? HEMI0 : 1.35) - .25 * Math.max(N.brilho, N.bp > .3 ? .6 : 0);
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[13.5, 2.6, .2, -.55], [8.5, 1.0, .15, .2], [11, 1.8, .2, .12], [12.5, 2.2, .1, .28], [15, 4.4, .1, -.3], [11, 2.6, -.1, .05], [10.5, 1.3, 0, -.12], [10, 1.4, 0, .3],
  [11.5, 1.8, .1, .1], [14, 3.2, 0, .25], [12.5, 2.8, .1, -1.05], [12, 2.0, 0, .15], [13, 2.6, .1, -.35], [12.5, 3.6, .2, -1.0], [13, 3.6, .2, -.55]];
function fx(t, A) { BRI_TX.offset.set(t * .012, t * .004); HALO.material.opacity = .85 + .15 * Math.sin(t * .8); }
