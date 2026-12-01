// ---------- MOTOR DO CARRO · animação fala a fala ----------
const MOTOR = new THREE.Group(); MUNDO.add(MOTOR);
[...UN.map(u => u.g), CARTER, EIXO, SUPORTE, RODA, RAD, VENT, MANG_SUP, MANG_INF, ...AR, ...GAS, ...FUM, ...CALOR, ...AGUA_P].forEach(o => MOTOR.add(o));
const SETA_P = seta(); MUNDO.add(SETA_P); const SETA_2 = seta(); MUNDO.add(SETA_2);
const SETAS_F = [...Array(3)].map(() => { const g = seta(); MOTOR.add(g); return g; });     // força (empurrão / explosão)
const DPI = Math.PI * 2, QPI = Math.PI * 4;
const pw = (t, ts, vs) => { if (t <= ts[0]) return vs[0]; for (let k = 1; k < ts.length; k++) if (t <= ts[k]) return lerp(vs[k - 1], vs[k], eio((t - ts[k - 1]) / (ts[k] - ts[k - 1]))); return vs[vs.length - 1]; };
const lin = (t, ts, vs) => { if (t <= ts[0]) return vs[0]; for (let k = 1; k < ts.length; k++) if (t <= ts[k]) return lerp(vs[k - 1], vs[k], (t - ts[k - 1]) / (ts[k] - ts[k - 1])); return vs[vs.length - 1]; };
const caminho = pts => { const L = [0]; for (let k = 1; k < pts.length; k++) L.push(L[k - 1] + pts[k].distanceTo(pts[k - 1])); return { pts, L, tot: L[L.length - 1] }; };
const no = (c, q) => { const d = (((q % 1) + 1) % 1) * c.tot; let k = 1; while (k < c.L.length - 1 && c.L[k] < d) k++; const f = (d - c.L[k - 1]) / ((c.L[k] - c.L[k - 1]) || 1); return new THREE.Vector3().lerpVectors(c.pts[k - 1], c.pts[k], cl(f)); };
const C_ADM = caminho([V(0, YCAB + .72, -1.15), V(0, YCAB + .5, -.5), V(0, YCAB + .2, -.24), V(0, YCAB - .15, -.15)]);
const C_ESC = caminho([V(0, YCAB - .15, .15), V(0, YCAB + .2, .24), V(0, YCAB + .5, .5), V(0, YCAB + .72, 1.15), V(0, YCAB + 1.6, 1.6)]);
const C_AGUA = caminho([V(-2.45, .75, -.72), V(2.3, .85, -.7), V(2.3, 1.75, -.7), V(-2.45, 1.75, -.72), V(-3.0, 2.3, -.72), V(-3.4, 2.4, -.72), V(-3.4, -.2, -.72), V(-3.0, -.1, -.72), V(-2.45, .75, -.72)]);
const VEL = 5.5;                                                          // rad/s do motor rodando
function estado(t) {
  const i = fala(t), L = loc(t, i);
  // ângulo do ciclo (0..4π: admissão, compressão, explosão, escape) da unidade 1
  let th = Math.PI, mist = 0, fum = 0, fogo = 0, entra = 0, sai = 0, faisca = 0;
  if (i === 1) th = Math.PI * (1 - Math.sin(Math.PI * L));
  else if (i === 2) { const a = tAbs(2, 'aperta'), f = tAbs(2, 'faísca'); th = pw(t, [a, f], [Math.PI, DPI]); mist = seg(t, 2, .08, .42); faisca = t > f && t < f + 1.2 ? 1 : 0; }
  else if (i === 3) { const e = tAbs(3, 'explode'); th = pw(t, [e, e + .4], [DPI, 3 * Math.PI]); mist = t < e ? 1 : 0; fogo = t < e ? 0 : Math.max(0, 1 - (t - e) / 3.4); fum = t < e ? 0 : cl((t - e - 1.2) / 1.2) * .5; faisca = t > e - .25 && t < e ? 1 : 0; }
  else if (i === 4 || i === 5) th = 3 * Math.PI + (t - T0[4]) * VEL;
  else if (i === 6) { const t6 = t - T0[6], d = FIM[6] - T0[6]; th = 3 * Math.PI + (T0[6] - T0[4]) * VEL + VEL * (t6 - t6 * t6 / (2 * d)); fum = seg(t, 6, .08, .5); }
  else if (i === 7) { th = pw(t, [tAbs(7, 'portinhas'), tAbs(7, 'outra'), FIM[7] - .6], [3 * Math.PI, QPI, 5 * Math.PI]); const q = th - 3 * Math.PI;
    fum = q < Math.PI ? 1 - q / Math.PI : 0; sai = q > .05 && q < Math.PI - .05 ? 1 : 0; entra = q > Math.PI + .05 && q < DPI - .05 ? 1 : 0; mist = q > Math.PI ? (q - Math.PI) / Math.PI : 0; }
  else if (i === 8) { const s1 = tAbs(8, 'desce'), s2 = tAbs(8, 'sobe'), s3 = tAbs(8, 'explode'), s5 = FIM[8] - .25, s4 = (s3 + s5) / 2;
    th = lin(t, [s1, s2, s3, s4, s5], [QPI, 5 * Math.PI, 6 * Math.PI, 7 * Math.PI, 8 * Math.PI]); const q = ((th % QPI) + QPI) % QPI, ok = t > s1 && t < s5;
    if (ok && q < Math.PI) { entra = 1; mist = q / Math.PI; } else if (ok && q < DPI) mist = 1; else if (ok && q < 3 * Math.PI) { fogo = 1 - (q - DPI) / Math.PI * .8; fum = (q - DPI) / Math.PI; } else if (ok) { sai = 1; fum = 1 - (q - 3 * Math.PI) / Math.PI; }
    faisca = Math.abs(t - s3) < .25 ? 1 : 0; if (t <= s1) mist = 0; }
  else if (i >= 10) th = (t - T0[10]) * VEL;
  const motorY = i === 0 ? -7 : i === 1 ? lerp(-7, 0, eio(seg(t, 1, .02, .3))) : i === 9 ? -7 : i === 10 ? lerp(-7, 0, eio(seg(t, 10, 0, .22))) : 0;
  const carro = i === 0 ? 1 : i === 1 ? 1 - seg(t, 1, 0, .25) : i === 9 ? 1 : 0;
  const quatro = i < 10 ? 0 : i === 10 ? seg(t, 10, .25, .6) : 1;
  const vira = i < 5 ? 0 : i === 5 ? seg(t, 5, .05, .35) : 1;
  const valv = i < 7 ? 0 : i === 7 ? seg(t, 7, .05, .22) : 1;
  const vela = i < 2 ? 0 : i === 2 ? seg(t, 2, .5, .7) : 1;
  const roda = i < 4 ? 0 : i === 4 ? seg(t, 4, .25, .45) : 1;
  const calor = i === 11 ? seg(t, 11, .1, .6) : i === 12 ? 1 - seg(t, 12, .45, .95) : 0;
  const agua = i < 12 ? 0 : i === 12 ? seg(t, 12, .05, .35) : 1;
  const rad = i < 12 ? 0 : i === 12 ? seg(t, 12, .35, .55) : 1;
  const fim = i >= 13 ? seg(t, 13, .1, .4) : 0;
  return { i, L, th, mist, fum, fogo, entra, sai, faisca, motorY, carro, quatro, vira, valv, vela, roda, calor, agua, rad, fim };
}
const brilha = (mat, f, t, cor = 0xffa21f) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const apontar = (g, alvo, dir, s, t) => { g.visible = !!alvo; if (!alvo) return; const b = Math.abs(Math.sin(t * 5)) * .1 * s / .5; g.scale.setScalar(s);
  if (dir === 'baixo') { g.rotation.set(0, 0, 0); g.position.copy(alvo).add(V(0, .1 * s + b, 0)); }
  else if (dir === 'esq') { g.rotation.set(0, 0, -Math.PI / 2); g.position.copy(alvo).add(V(.1 * s + b, 0, 0)); }
  else { g.rotation.set(0, 0, Math.PI / 2); g.position.copy(alvo).add(V(-.1 * s - b, 0, 0)); } };
const QB = new THREE.Quaternion(), YUP = V(0, 1, 0);
const FOCO = [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [.3, 0, 0], [.25, -.3, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [-2.2, 0, 0], [0, 0, 0], [0, 0, 0]];
const PNEU_MAT = RODA.children[0].material;
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.set(-lerp(k0[0], k1[0], f), -lerp(k0[1], k1[1], f), -lerp(k0[2], k1[2], f)); }
  MOTOR.position.y = E.motorY; MOTOR.visible = E.motorY > -6.5;
  // ---- carro ----
  CARRO.visible = E.carro > .01;
  if (CARRO.visible) { let x = 0, giro = 0, pit = 0;
    if (i === 0) { x = lerp(-.9, .3, eio(L)); giro = t * 9; }
    else if (i === 1) { const f = seg(t, 1, 0, .25); x = .2 + f * f * 9; giro = t * 12; }
    else { const p = .9, q = (t - T0[9]) / p, n = Math.floor(q), fq = q - n, tr = Math.exp(-fq * 6);   // "dando soco": tranco a cada explosão
      x = lerp(-1.6, .8, L) + (n * .0 + eo(fq) * .0); pit = -tr * .09; giro = t * 6 + tr; CARRO.position.y = YC + tr * .06; }
    CARRO.position.x = x; if (i !== 9) CARRO.position.y = YC; CARRO.rotation.z = pit; RODAS_C.forEach(r => r.rotation.z = -giro); }
  LINHAS.forEach((m, k) => { const on = i === 0 || (i === 1 && E.carro > .2) || i === 9; m.visible = on; if (!on) return; const q = (t * 1.8 + hs(k)) % 1;
    m.position.set(CARRO.position.x - 1.9 - q * 2.2, YC + .25 + hs(k + 3) * 1.1, (hs(k + 5) - .5) * 1.4); m.material.opacity = .6 * (1 - q); });
  POEIRA.forEach((m, k) => { const on = i === 0 || i === 9; m.visible = on; if (!on) return; const q = (t * (i === 9 ? 1.3 : .9) + hs(k)) % 1, w = k % 2 ? -1.05 : 1.05;
    m.position.set(CARRO.position.x + w - q * 1.3, YC + .1 + q * .5, (k % 4 < 2 ? .8 : -.8) + (hs(k) - .5) * .3); m.scale.setScalar(.5 + q * 1.6); m.material.opacity = .55 * (1 - q); });
  // ---- unidades (1 ou 4 cilindros) ----
  UN.forEach((u, k) => { const vis = k === 0 ? E.motorY > -6.5 : E.quatro > .01; u.g.visible = vis; if (!vis) return;
    const xk = k === 0 ? lerp(0, X4[0], eio(E.quatro)) : lerp(X4[k] + (k - 1.5) * 1.5, X4[k], eio(E.quatro)); u.g.position.x = xk; u.g.scale.setScalar(k === 0 ? 1 : Math.max(.01, eio(E.quatro)));
    const th = i >= 10 ? E.th + CIC[k] : E.th, q = ((th % QPI) + QPI) % QPI, yp = yPino(th);
    u.pist.position.y = yp + .03; u.vira.rotation.x = th; u.vira.visible = E.vira > .01; u.vira.scale.setScalar(Math.max(.01, E.vira));
    const pin = V(0, RB * Math.cos(th), RB * Math.sin(th)), top = V(0, yp, 0), mid = pin.clone().add(top).multiplyScalar(.5), d = top.clone().sub(pin).normalize();
    u.biela.visible = E.vira > .5; u.biela.position.copy(mid); QB.setFromUnitVectors(YUP, d); u.biela.quaternion.copy(QB);
    const la = q < Math.PI ? Math.sin(q) : 0, le = q > 3 * Math.PI ? Math.sin(q - 3 * Math.PI) : 0;
    u.va.visible = u.ve.visible = u.dutoA.visible = u.dutoE.visible = E.valv > .01; u.va.position.y = YCAB + (1 - eio(E.valv)) * 1.2 - (i >= 7 ? la * .13 : 0); u.ve.position.y = YCAB + (1 - eio(E.valv)) * 1.2 - (i >= 7 ? le * .13 : 0);
    u.dutoA.scale.setScalar(Math.max(.01, E.valv)); u.dutoE.scale.setScalar(Math.max(.01, E.valv));
    u.vela.visible = E.vela > .01; u.vela.position.y = YCAB + (1 - eio(E.vela)) * 1.1;
    let fogo = k === 0 && i < 10 ? E.fogo : 0, fa = k === 0 && i < 10 ? E.faisca : 0;
    if (i >= 10) { const p = q - DPI; fogo = p >= 0 && p < 1.3 ? 1 - p / 1.3 : 0; fa = p >= -.25 && p < .05 ? 1 : 0; }
    const topo = yp + .28; u.fogo.visible = fogo > .02; u.fogo.scale.set(1, Math.max(.01, YCAB - topo - .02), 1); u.fogo.position.y = (YCAB + topo) / 2; u.fogo.material.opacity = .85 * fogo;
    u.fogo.material.color.setHex(fogo > .6 ? 0xffd25a : 0xff7a1a); u.luz.intensity = 16 * fogo; u.luz.position.y = topo + .2;
    u.faisca.visible = fa > 0 && Math.sin(t * 40) > -.2; u.faisca.scale.setScalar(.8 + Math.abs(Math.sin(t * 31)) * .9);
    u.jaq.visible = E.agua > .01; u.jaq.scale.set(1, Math.max(.01, E.agua), 1); u.jaq.position.y = (1 - E.agua) * .6; });
  // tremor (soco / calor)
  const tr = (i === 11 ? .03 * E.calor : 0) + (i === 3 && E.fogo > .5 ? .02 : 0); MOTOR.position.x = Math.sin(t * 43) * tr; MOTOR.position.z = Math.cos(t * 37) * tr;
  // cárter, eixo, suporte, roda
  const largura = lerp(1, 2.75, eio(E.quatro)); CARTER.scale.x = largura; SUPORTE.scale.x = largura;
  EIXO.visible = E.vira > .01; const xe0 = lerp(-.4, -2.6, eio(E.quatro)), xe1 = lerp(1.35, 2.75, eio(E.quatro)); EIXO.scale.y = (xe1 - xe0) * Math.max(.01, E.vira); EIXO.position.x = (xe0 + xe1) / 2;
  EIXO.rotation.set(E.th, 0, Math.PI / 2);
  RODA.visible = E.roda > .01; RODA.position.set(xe1, 0, 0); RODA.scale.setScalar(Math.max(.01, eio(E.roda))); RODA.rotation.x = E.vira > .5 ? E.th : 0;
  PNEU_MAT.emissive.setHex(0xff2a10); PNEU_MAT.emissiveIntensity = 0;
  // calor do motor e radiador
  MAT_BLOCO.emissive.setHex(0xff3a10); MAT_BLOCO.emissiveIntensity = .55 * E.calor * (.75 + .25 * Math.sin(t * 6)); MAT_CAB.emissive.setHex(0xff3a10); MAT_CAB.emissiveIntensity = .45 * E.calor;
  RAD.visible = VENT.visible = MANG_SUP.visible = MANG_INF.visible = E.rad > .01; RAD.scale.setScalar(Math.max(.01, eio(E.rad))); VENT.rotation.x = t * 14; MANG_SUP.scale.setScalar(Math.max(.01, E.rad)); MANG_INF.scale.setScalar(Math.max(.01, E.rad));
  brilha(RAD.children[0].material, i === 12 && L > .7 ? .5 : 0, t, 0xff7a1a);
  CALOR.forEach((m, k) => { m.visible = false;
    if (E.calor > .02) { m.visible = true; const q = (t * .7 + hs(k)) % 1, x = X4[k % 4] + (hs(k + 2) - .5) * .9; m.position.set(x, 2.2 + q * 2.2, (hs(k + 4) - .5) * 1.2); m.scale.setScalar((.6 + q) * 1.2); m.material.opacity = .75 * (1 - q) * E.calor; }
    if (i >= 12 && E.rad > .5 && k < 26) { m.visible = true; const q = (t * .9 + hs(k)) % 1; m.position.set(-3.7 - q * 1.6, .1 + hs(k + 1) * 2.3, (hs(k + 3) - .5) * 2); m.scale.setScalar(.7 + q * .8); m.material.opacity = .7 * (1 - q) * Math.min(1, E.rad * (i === 12 ? 1 : .6)); } });
  AGUA_P.forEach((m, k) => { m.visible = E.agua > .5 && E.rad > .5; if (!m.visible) return; const q = (t * .14 + k / AGUA_P.length) % 1; m.position.copy(no(C_AGUA, q));
    const quente = q > .05 && q < .62; m.material = quente && E.calor > .05 || (q > .2 && q < .62) ? MAT_QUENTE : MAT_FRIA; });
  // mistura, fumaça e fluxo nas válvulas (só a unidade 1, antes dos 4 cilindros)
  const u0 = UN[0], topo0 = yPino(E.th) + .28, alt = Math.max(.05, YCAB - .03 - topo0), ux = u0.g.position.x;
  const dentro = (k, o) => { const a = hs(k + o) * DPI, r = Math.sqrt(hs(k + o + 1)) * .36; return V(ux + Math.cos(a) * r, topo0 + .03 + hs(k + o + 2) * alt, Math.sin(a) * r); };
  AR.forEach((m, k) => { m.visible = false; if (i >= 10) return;
    if (E.entra && k < 18) { m.visible = true; m.position.copy(no(C_ADM, (t * .9 + k / 18) % 1)).add(V(ux, 0, 0)); return; }
    if (k / AR.length < E.mist) { m.visible = true; m.position.copy(dentro(k, 3)).add(V(Math.sin(t * 7 + k) * .02, 0, Math.cos(t * 6 + k) * .02)); } });
  GAS.forEach((m, k) => { m.visible = i < 10 && k / GAS.length < E.mist; if (m.visible) m.position.copy(dentro(k, 70)); });
  FUM.forEach((m, k) => { m.visible = false; if (i >= 10) return;
    if (E.sai && k < 22) { m.visible = true; const q = (t * .8 + k / 22) % 1; m.position.copy(no(C_ESC, q)).add(V(ux + Math.sin(k * 3) * q * .2, 0, 0)); m.scale.setScalar(.7 + q * 1.4); m.material.opacity = .85 * (1 - q * .7); return; }
    if (k / FUM.length < E.fum) { m.visible = true; m.position.copy(dentro(k, 300)); m.scale.setScalar(1); m.material.opacity = .85; } });
  // setas de força: empurrão do carro (0) e explosão empurrando o pistão (3)
  SETAS_F.forEach((g, k) => { g.visible = false;
    if (i === 3 && E.fogo > .15 && k < 2) { g.visible = true; g.scale.setScalar(.45); g.rotation.set(0, 0, 0); g.position.set(ux + (k ? .17 : -.17), topo0 + .35 + Math.abs(Math.sin(t * 9)) * .05, .2); } });
  // brilhos no fim
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-2.6 + hs(k + 2) * 5.2, .2 + hs(k + 5) * 2.6, 1); m.scale.setScalar(Math.sin(f * Math.PI) * 1.6 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // seta da peça apresentada
  const w = (p, k) => t >= tAbs(i, p) - .1;
  let a1 = null, d1 = 'baixo', s1 = .42, a2 = null;
  if (i === 0) { a1 = V(CARRO.position.x - 2.05, YC + .6, 0); d1 = 'dir'; s1 = .6; }
  else if (i === 1 && w('cilindro') && !w('pistão')) { a1 = V(.62, 1.35, .02); d1 = 'esq'; s1 = .5; }
  else if (i === 1 && w('pistão')) { a1 = V(.47, yPino(E.th) + .1, .18); d1 = 'esq'; s1 = .5; }
  else if (i === 2 && L > .7) { a1 = V(-.22, YCAB + .92, 0); s1 = .42; }
  else if (i === 5 && L > .45) { a1 = V(.27, -.42, .32); d1 = 'esq'; s1 = .45; }
  else if (i === 7 && w('válvulas')) { a1 = V(0, YCAB + .72, -.24); a2 = V(0, YCAB + .72, .24); s1 = .4; }
  else if (i === 12 && L > .7) { a1 = V(-3.5 - (FOCO[12][0]) * 0, 2.95, 0); s1 = .8; }
  if (a1 && i >= 1) a1.y += E.motorY;
  apontar(SETA_P, a1, d1, s1, t); apontar(SETA_2, a2, 'baixo', s1, t);
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[11.5, .7, -.9, .72], [8.4, 2.4, .9, .85], [5.2, 2.9, 1.95, .95], [5.6, 2.2, 1.35, .7], [7.4, 1.7, .75, .55], [7.0, 1.0, .45, .62], [4.8, 2.5, 1.5, .85],
  [4.3, 3.1, 2.05, 1.12], [6.0, 2.4, 1.3, 1.0], [11.5, .7, -.9, -.62], [15.5, 3.4, .75, .42], [13.5, 2.8, .9, .22], [12.5, 2.6, 1.0, -.15], [14, 3.6, .8, .2], [15.5, 4.4, .8, -.25]];
function fx(t, A) { }
