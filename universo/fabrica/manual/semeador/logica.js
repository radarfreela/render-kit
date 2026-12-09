// ---------- SEMEADOR · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS_Q = [...Array(3)].map(() => { const s = seta(); MUNDO.add(s); return s; });   // calor subindo (fala 5) / sol batendo (fala 6)
const FXK = [3.0, null, -4.2, -2.7, -1.4, -1.4, -1.4, 1.4, 1.4, 4.2, 4.2, 6.9, 6.9, 6.9, 6.9];
function lavX(t) { const i = fala(t);
  if (i === 1) return { x: lerp(3, -5, loc(t, 1)), anda: 1, dir: -1 };
  const prev = i === 0 ? FXK[0] : i === 2 ? -5 : FXK[i - 1], f = i === 0 ? 1 : eio((t - T0[i]) / 1.6);
  return { x: lerp(prev, FXK[i], f), anda: f < 1 && Math.abs(prev - FXK[i]) > .1 ? 1 : 0, dir: Math.sign(FXK[i] - prev) }; }
function estado(t) {
  const i = fala(t), L = loc(t, i), z = { i, L };
  const de = (k, a, b) => i > k ? 1 : i < k ? 0 : seg(t, k, a, b);
  if (i === 0) { const p = (a, b) => seg(t, 0, a, b);
    z.land = [p(.04, .26), p(.08, .3), p(.12, .34), p(.16, .38)]; z.aves = p(.36, .92);
    z.pBrota = p(.4, .52); z.pRaiz = p(.4, .62); z.sol = 0; z.pSeca = p(.64, .9);
    z.eBrota = p(.4, .52); z.esp = p(.48, .8); z.fraca = p(.66, .92); z.rouba = 0;
    z.bRaiz = p(.4, .66); z.bCresce = p(.44, .72); z.n = [p(.7, .92), 0, 0]; z.g23 = 0; z.ouro = 0;
  } else {
    z.land = [de(2, .15, .6), de(4, .15, .6), de(7, .15, .6), de(9, .15, .6)];
    const ta = i === 3 ? tAbs(3, 'passaros') - 1.0 : 0; z.aves = i < 3 ? 0 : i > 3 ? 1 : cl((t - ta) / (FIM[3] - ta));
    z.pBrota = de(5, .08, .5); z.pRaiz = i < 5 ? 0 : i === 5 ? .3 * seg(t, 5, .15, .55) : i === 6 ? .3 + .7 * seg(t, 6, .05, .4) : 1;
    z.sol = i === 6 ? seg(t, 6, .4, .55) * (1 - seg(t, 6, .95, 1)) : 0; z.pSeca = de(6, .58, .95);
    z.eBrota = de(8, 0, .25); z.esp = de(8, .15, .55); z.fraca = de(8, .5, .9); z.rouba = i === 8 ? seg(t, 8, .4, .97) : 0;
    z.bRaiz = de(10, 0, .3); z.bCresce = de(10, .22, .55); z.g23 = z.bCresce;
    const em = w => i > 10 ? 1 : i < 10 ? 0 : cl((t - tAbs(10, w) + .5) / .8);
    z.n = [em('trinta'), em('sessenta'), em('cem')];
    z.ouro = i === 11 ? seg(t, 11, .05, .3) : i === 12 ? 1 - seg(t, 12, 0, .15) : i >= 13 ? seg(t, 13, 0, .3) : 0;
  }
  return z;
}
const FOCO = [[2.2, -.3], null, [-4.2, -.6], [-4.2, -.25], [-1.4, -.6], [-1.4, -.4], [-1.4, .1], [1.4, -.3], [1.4, .2], [4.2, -.4], [4.2, -.25], [.8, -.6], [.8, -.6], [.6, -.5], [.6, -.5]];
const focoDe = (i, t) => i === 1 ? [lavX(t).x, .2] : FOCO[i];
function poePlanta(p, g, seco, cai, t, k, nVis, corSeca) {
  p.G.visible = g > .01; if (!p.G.visible) return;
  const h = Math.max(.01, p.alt * g), gr = 1 + g * .3 - seco * .25; p.haste.scale.set(gr, h, gr);
  p.G.rotation.z = Math.sin(t * 1.3 + k) * .045 * (1 - seco) + cai * .7; p.G.rotation.x = Math.sin(t * 1.1 + k * 2) * .03;
  p.mat.color.copy(VERDE).lerp(corSeca, seco);
  p.folhas.forEach((f, q) => { const on = cl(g * 1.7 - q * .14); f.p.visible = on > .01; f.p.position.y = h * (.06 + q * .14) / (.06 + 4 * .14) * .75; f.p.scale.setScalar(Math.max(.01, on));
    f.f.rotation.z = -(.5 + seco * 1.3 + .06 * Math.sin(t * 2 + q + k)); });
  if (p.esp) { const v = g > .75; p.esp.visible = v; p.esp.position.y = h; p.esp.rotation.z = -.12 - .06 * Math.sin(t * 1.3 + k); p.esp.scale.setScalar(.6 + .4 * cl(nVis * 3));
    const n = Math.round(p.graos.length * cl(nVis)); p.graos.forEach((m, q) => { m.visible = q < n; }); }
}
const MAOV = () => V(LAV.position.x + .5 * Math.cos(LAV.rotation.y), 1.6, LAV_Z + .35);
function aplica(t) {
  const z = estado(t), i = z.i, L = z.L;
  { const k1 = focoDe(i, t), k0 = i === 0 ? k1 : i === 2 ? [-5, .2] : focoDe(i - 1, t), f = i === 0 ? 1 : eio((t - T0[i]) / 2.2);
    MUNDO.position.set(-lerp(k0[0], k1[0], f), -lerp(k0[1], k1[1], f), 0); }
  MUNDO.rotation.y = i === 14 ? (t - T0[14]) * .04 : 0;
  // ---- agricultor ----
  const lx = lavX(t); LAV.position.set(lx.x, Math.abs(Math.sin(t * 8)) * .05 * lx.anda, LAV_Z);
  LAV.rotation.y = lx.anda ? lx.dir * (i === 1 ? .8 : 1.1) : Math.sin(t * .7) * .12;
  PERNAS.forEach((p, s) => { p.rotation.x = lx.anda ? Math.sin(t * 8 + s * Math.PI) * .55 : 0; });
  const joga = i === 1 || (i === 0 && L < .4) || ([2, 4, 7, 9].includes(i) && L > .08 && L < .62);
  BRACOS[1].rotation.set(joga ? -1.3 - 1.0 * Math.sin(t * 7) : .1 * Math.sin(t * 1.4), 0, joga ? -.3 : -.12);
  BRACOS[0].rotation.set(.25, 0, .35 + .05 * Math.sin(t * 2));
  // ---- sementes caindo nas quatro faixas ----
  const mao = MAOV();
  const comida = k => z.aves >= (k < 3 ? .42 + k * .03 : .78 + (k - 3) * .03);
  const gB = [z.bCresce, z.g23, z.g23];
  SEM.forEach((lista, s) => lista.forEach((m, k) => { const p = cl(z.land[s] * 1.5 - k * .1), u = m.userData;
    let vis = p > 0;
    if (s === 0 && comida(k)) vis = false;
    if (s === 1 && k === 0 && z.pBrota > .12) vis = false;
    if (s === 2 && k === 0 && z.eBrota > .12) vis = false;
    if (s === 3 && k < 3 && gB[k] > .08) vis = false;
    m.visible = vis; if (!vis) return;
    m.position.lerpVectors(mao, V(u.x, .04, u.z), p); m.position.y += Math.sin(Math.PI * p) * 1.2; m.rotation.set(p * 8, p * 4 + k, 0);
    if (p >= 1 && s === 0 && i === 3) m.position.y += Math.abs(Math.sin(t * 11 + k)) * .16 * (1 - seg(t, 3, 0, .3));
    if (p >= 1 && s === 3 && i >= 9) m.position.y -= .05 * (i === 9 ? seg(t, 9, .65, .9) : 1);
  }));
  DEC.forEach((m, k) => { m.visible = false; if (i !== 1) return; const per = 1.1, tt = t - T0[1] + hs(k) * per, ph = (tt % per) / per; if (ph > .96) return;
    const xl = lavX(Math.max(T0[1], t - ph * per)).x; m.visible = true;
    m.position.lerpVectors(mao, V(xl + (hs(k + 3) - .5) * 4.5, .04, -.5 - hs(k + 5) * 5.5), eo(ph)); m.position.y += Math.sin(Math.PI * ph) * 1.3; m.rotation.set(ph * 9, k, 0); });
  // ---- caminho: pássaros descem e comem ----
  AVES.forEach((b, k) => { const a = z.aves; b.g.visible = a > 0; if (!b.g.visible) return;
    const s1 = SEM[0][k].userData, s2 = SEM[0][k + 3].userData;
    const P1 = V(s1.x, .12, s1.z - .2), P2 = V(s2.x, .12, s2.z - .2), ini = V(SX[0] + 3.5 + k * .8, 4.4 + k * .4, -1.5 - k * .7), sai = V(SX[0] - 4, 6.5, -7);
    let p, voa = true, bica = 0, olha = null;
    if (a < .24) { const f = eio(a / .24); p = ini.clone().lerp(P1, f); olha = P1; }
    else if (a < .5) { p = P1.clone(); voa = false; bica = 1; }
    else if (a < .6) { const f = eio((a - .5) / .1); p = P1.clone().lerp(P2, f); p.y += Math.sin(Math.PI * f) * .3; voa = false; olha = P2; }
    else if (a < .86) { p = P2.clone(); voa = false; bica = 1; }
    else if (a < 1) { const f = eio((a - .86) / .14); p = P2.clone().lerp(sai, f); olha = sai; }
    else { const w = t * .45 + k * 2.1; p = V(Math.cos(w) * 7, 8.5 + Math.sin(t + k) * .5, -11 + Math.sin(w) * 4); olha = V(-Math.sin(w) * 7, 0, -11 + Math.cos(w) * 4); olha.y = p.y; olha.x = p.x - Math.sin(w); olha.z = p.z + Math.cos(w) * .6; }
    b.g.position.copy(p); b.g.rotation.y = olha ? Math.atan2(olha.x - p.x, olha.z - p.z) : .7 * (k - 1); b.g.rotation.x = bica * (.25 + .2 * Math.sin(t * 14 + k));
    b.cab.rotation.x = bica * (.45 + .45 * Math.sin(t * 14 + k));
    b.asas.forEach((w, q) => { const s = q ? 1 : -1; w.rotation.z = voa ? s * Math.sin(t * 24 + k) * .9 : s * -.12; }); });
  // ---- pedregal ----
  poePlanta(PL_P, z.pBrota, z.pSeca, z.pSeca, t, 1, 0, SECO);
  cresce(R_P[0], z.pRaiz); cresce(R_P[1], cl((z.pRaiz - .05) / .95));
  RAIZ_M.color.setHex(0xf4e6c4);
  SOLZ.visible = z.sol > .01; SOLZ.scale.setScalar(Math.max(.01, ebk(z.sol)) * (1 + .05 * Math.sin(t * 6))); SOLZ.rotation.z = t * .6;
  { const on = i === 6 && L < .45 && z.pRaiz > .32; CHOQUE.visible = on; const f = (t * 2.5) % 1; CHOQUE.scale.setScalar(1 + f * 2); CHOQUE.material.opacity = 1 - f; }
  AG_P.forEach((m, k) => { m.userData.y0 ??= m.position.y; const s = cl(1 - z.pSeca * 1.4); m.visible = s > .02 && i >= 1; m.position.y = m.userData.y0 + z.pSeca * .5; m.scale.setScalar(Math.max(.01, s) * (1 + .2 * Math.sin(t * 4 + k))); });
  SETAS_Q.forEach((s, q) => { s.visible = false;
    if (i === 5 && L > .4) { const f = (t * .9 + q / 3) % 1; s.visible = true; s.rotation.set(0, 0, Math.PI); s.scale.setScalar(.45); s.position.set(X1 + (q - 1) * .75, -.35 + f * .9, .25); }
    if (i === 6 && z.sol > .5) { const f = (t * 1.2 + q / 3) % 1; s.visible = true; s.rotation.set(0, 0, 0); s.scale.setScalar(.5); s.position.set(X1 + .35 + (q - 1) * .55 + .35 * (1 - f), 2.4 - f * 1.3, -.6); } });
  // ---- espinheiro ----
  poePlanta(PL_E, z.eBrota * (1 - .2 * z.fraca), z.fraca * .85, z.fraca * .3, t, 2, 0, PALIDO);
  cresce(R_E, z.eBrota);
  MOITAS.forEach((g, k) => { const e = lerp(.5, 2.6, z.esp) * (k < 2 ? 1 : .85), w = lerp(.75, 1.45, z.esp); g.scale.set(w, e, w);
    g.rotation.z = Math.sin(t * .9 + k) * .03 + (k === 0 ? -.2 * z.esp : k === 1 ? .17 * z.esp : 0); });
  R_T.forEach(r => cresce(r, .3 + .7 * z.esp));
  AG_E.forEach((m, k) => { const u = m.userData; if (i === 8 && z.rouba > 0) { const f = cl(z.rouba * 1.6 - (k / AG_E.length) * .6); m.visible = f < .98; m.position.lerpVectors(u.a, u.b, eio(f)); m.scale.setScalar(1 + .3 * Math.sin(t * 8 + k)); }
    else { m.visible = i >= 1 && i < 8; m.position.copy(u.a); m.scale.setScalar(1 + .2 * Math.sin(t * 4 + k)); } });
  // ---- terra boa ----
  PL_B.forEach((p, j) => poePlanta(p, gB[j], 0, 0, t, 3 + j, z.n[j], SECO));
  R_B.forEach((rs, j) => { const r = j === 0 ? z.bRaiz : (i === 0 ? 0 : z.bRaiz); rs.forEach((m, q) => cresce(m, q === 0 ? r : cl((r - .25 - q * .12) / .45))); });
  AG_B.forEach((m, k) => { m.scale.setScalar(1 + .3 * Math.sin(t * 3 + k)); });
  SOBE_B.forEach((m, k) => { const on = z.bRaiz > .95 && [0, 10, 11, 13, 14].includes(i); m.visible = on; if (!on) return; const c = R_B[k % 3][0].userData.c, f = (t * .45 + hs(k + 9)) % 1;
    m.position.copy(c.getPointAt(1 - f)); m.position.z = .11; m.scale.setScalar(.9 + .3 * Math.sin(f * 9)); });
  // ---- destaque das faixas (nome / fala 12) ----
  const HL = [0, 0, 0, 0];
  [[2, 0, 'esse'], [4, 1, 'esse'], [7, 2, 'esse'], [9, 3, 'essa']].forEach(([f, s, w]) => { if (i === f) HL[s] = cl((t - tAbs(f, w) + .15) / .3); });
  if (i === 3) HL[0] = .7 * (1 - seg(t, 3, .05, .35));
  let s12 = -1;
  if (i === 12) { const ws = ['esquece', 'desiste', 'afoga', 'guarda'], ini = ws.map((w, s) => s === 0 ? T0[12] : tAbs(12, w) - .9);
    ws.forEach((w, s) => { const b = s < 3 ? ini[s + 1] : FIM[12]; if (t >= ini[s] && t < b) { HL[s] = cl((t - ini[s]) / .25); s12 = s; } }); }
  TOPO.forEach((m, s) => { if (s === 1 && i === 5) { m.emissive.setHex(0xff4a10); m.emissiveIntensity = .4 * seg(t, 5, .3, .55) * (.7 + .3 * Math.sin(t * 6)); return; }
    m.emissive.setHex(0xffc040); m.emissiveIntensity = HL[s] * (.22 + .18 * Math.sin(t * 7)); });
  let alvo = null, sc = .7;
  const nf = [2, 4, 7, 9].indexOf(i); if (nf >= 0 && HL[nf] > 0) alvo = V(SX[nf], .3, -.35);
  if (s12 >= 0) { alvo = [V(SX[0], .3, -.4), V(X1 + .25, .75, -.3), V(X2, 2.9, -.5), V(X3, 2.5, -.3)][s12]; sc = 1.5; }
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .15 * sc, 0)); SETA_P.scale.setScalar(sc); SETA_P.rotation.set(0, 0, 0); }
  // ---- ouro: semente = palavra; grãos brilhando no final ----
  GRAO_M.emissiveIntensity = z.ouro * (.35 + .15 * Math.sin(t * 4));
  SEM_M.emissive.setHex(0xffa020); SEM_M.emissiveIntensity = i === 11 ? .7 * seg(t, 11, .05, .3) : 0;
  // ---- placa (fala 11) ----
  const pg = i === 11 ? seg(t, 11, .05, .3) * (1 - seg(t, 11, .92, 1)) : 0; PERG.visible = pg > .01;
  if (PERG.visible) { desenhaPerg(); const d = V(0, 0, 0); C.getWorldDirection(d); PERG.position.copy(C.position).addScaledVector(d, 6).sub(MUNDO.position).add(V(0, .55 + Math.sin(t) * .04, 0)); PERG.scale.setScalar(.42); PERG.lookAt(C.position);
    const u = Math.max(.02, eio(pg)); PERG_F.scale.set(u, 1, 1); ROLOS.forEach(r => r.position.set(r.userData.s * 2.05 * u, 0, .05)); }
  // ---- poeira dourada (13–14) ----
  PO.forEach((m, k) => { const f = (t * .3 + hs(k)) % 1; const a = i >= 13 ? Math.sin(f * Math.PI) * seg(t, 13, 0, .3) : 0; m.material.opacity = a; m.visible = a > .01;
    m.position.set(X3 + (hs(k + 1) - .5) * 2.6, .3 + f * 3, -.3 - hs(k + 2) * 2); m.rotation.set(t + k, t * 1.3, 0); });
  return { z };
}
// [distância, altura, alvo y, giro]
const CAMK = [[16, 3.4, .3, .85], [12, 2.6, .6, .3], [10, 3.2, 0, .2], [7, 1.7, .1, -.18], [10, 3.2, 0, .2], [7.5, 1.4, .1, -.12], [10.5, 1.8, .4, .15],
  [10.5, 3, .2, -.15], [11.5, 2, .6, .2], [10, 3.2, 0, -.2], [12.5, 1.8, .5, .12], [22, 4, -.3, .45], [23, 4, -.3, .55], [25, 4.5, -.3, .5], [24, 4.2, -.3, .7]];
function fx(t, A) { const z = A.z;
  NEVOA.forEach((m, k) => { m.position.x = Math.sin(t * .08 + k * 1.7) * 4; m.material.opacity = m.userData.o * (.85 + .15 * Math.sin(t * .5 + k)); });
  SOL_H.material.opacity = .3 + .06 * Math.sin(t * 1.3);
  sol.intensity = SOL_BASE + 1.1 * z.sol + .3 * (z.i >= 13 ? 1 : 0); sol.color.setHex(z.sol > .3 ? 0xffd090 : 0xffe0c4); }
