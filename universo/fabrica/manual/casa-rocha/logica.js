// ---------- CASA NA ROCHA · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETA_2 = seta(); MUNDO.add(SETA_2);
const SETAS = [...Array(6)].map(() => { const s = seta(); MUNDO.add(s); return s; });
const GRAV = 6;
const AG_BASE = GAG.attributes.position.array.slice();
const TOPO_V = []; for (let k = 0; k < AG_BASE.length / 3; k++) if (AG_BASE[k * 3 + 1] > .99) TOPO_V.push(k);
function estado(t) {
  const i = fala(t), L = loc(t, i);
  // nível e frente da enxurrada
  let lev = 0, xf = 10;
  if (i === 6) { lev = .55 * seg(t, 6, .2, .6); xf = -10 + 20 * seg(t, 6, .15, .7); }
  else if (i >= 7 && i <= 10) lev = .55;
  else if (i === 11) lev = .55 * (1 - seg(t, 11, .05, .6));
  // tempestade (céu, chuva)
  const st = i < 6 ? 0 : i === 6 ? seg(t, 6, 0, .3) : i <= 10 ? 1 : i === 11 ? 1 - .45 * seg(t, 11, .2, .9) : i === 12 ? .55 : i === 13 ? .55 * (1 - seg(t, 13, 0, .35)) : 0;
  // erosão debaixo da casa B
  const pE = i < 9 ? 0 : i === 9 ? seg(t, 9, .12, .95) : 1;
  const prof = i < 9 ? 0 : i === 9 ? 1.3 * cl(pE * 1.4) : i === 10 ? 1.3 + .2 * seg(t, 10, .2, .6) : 1.5;
  const tAf = tAbs(10, 'afunda'), tRa = tAbs(10, 'racha'), tCa = tAbs(10, 'cai');
  return { i, L, lev, xf, st, pE, prof, tAf, tRa, tCa };
}
const ero = (x, E) => { if (E.prof <= 0) return 0; const xs = .15 + E.pE * 2.4; return E.prof * cl((xs - x) / .5) * cl((x - .15) / .3) * cl((2.4 - x) / .3); };
// foco do quadro: o mundo anda pra peça ficar no centro [x, y]
const FOCO = [[XA, -.2], [XA, -.4], [XA, -.7], [XA, -.1], [XB, -.5], [XA, .5], [XA - .3, .3], [XA, .3], [XA, -.3], [XB, -.4], [XB, -.1], [XB, -.9], [0, .2], [-.4, .2], [-.4, .2]];
// panorâmicas dentro da fala: 5 e 7 vão da casa A pra B; 11 vai do buraco de B pra rocha de A
const focoDe = (i, t) => { const k = FOCO[i]; if (i === 5) return [lerp(XA, XB, seg(t, 5, .3, .85)), k[1]]; if (i === 7) return [lerp(XA, XB, seg(t, 7, .4, .8)), k[1]];
  if (i === 11) return [lerp(XB, XA, seg(t, 11, .25, .6)), k[1]]; return k; };
function constroi(casa, prog) {   // blocos caem de cima e assentam, de baixo pra cima
  const N = casa.blocos.length; casa.blocos.forEach((b, k) => { const a = k / N * .86, f = cl((prog - a) / .14); b.m.visible = f > 0; b.m.position.copy(b.p0); b.m.position.y += (1 - eo(f)) * 1.3; b.m.rotation.copy(b.r0); });
}
function desaba(casa, t, E) {     // casa B caindo no buraco
  const cap = T0[11] + 1.2;
  casa.blocos.forEach((b, k) => { const dt = t - E.tCa - hs(k + 7) * .22; b.m.visible = true; b.m.rotation.copy(b.r0); b.m.position.copy(b.p0); if (dt <= 0) return;
    const vx = .2 + hs(k + 1) * 1.3, vy = .3 + hs(k + 2) * 1.1, vz = (hs(k + 3) - .5) * .5, fl = -.72 + hs(k + 4) * .35 + (b.teto ? .25 : 0);
    const tl = (vy + Math.sqrt(vy * vy + 2 * GRAV * Math.max(0, b.p0.y - fl))) / GRAV, tv = Math.min(dt, tl), drift = dt > tl ? .22 * (Math.min(t, cap) - (E.tCa + tl)) : 0;
    b.m.position.set(cl(b.p0.x + vx * tv + Math.max(0, drift), -1.05, 1.25), Math.max(fl, b.p0.y + vy * tv - .5 * GRAV * tv * tv), cl(b.p0.z + vz * tv, -1.6, -.12));
    b.m.rotation.set(b.r0.x + hs(k + 5) * 3 * tv, b.r0.y + hs(k + 6) * 2 * tv, b.r0.z - 2.2 * tv * hs(k + 8)); });
}
const pulso = (t, on) => on ? .35 + .3 * Math.sin(t * 7) : 0;
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = i ? focoDe(i - 1, T0[i]) : FOCO[0], k1 = focoDe(i, t), f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.set(-lerp(k0[0], k1[0], f), -lerp(k0[1], k1[1], f), 0); }
  MUNDO.rotation.y = i === 14 ? -.55 * seg(t, 14, 0, 1) : 0;
  // ---- casa A + alicerce ----
  let progA = 1, aliA = 1, someA = 1;
  if (i === 2) { someA = 1 - seg(t, 2, 0, .08); aliA = someA > .01 ? 1 : 0; progA = someA > .01 ? 1 : 0; }
  else if (i === 3) { aliA = seg(t, 3, .03, .42); progA = cl((t - tAbs(3, 'alicerce') - .9) / Math.max(.5, FIM[3] - tAbs(3, 'alicerce') - 1.3)); }
  constroi(CASA_A, progA); CASA_A.G.scale.setScalar(Math.max(.01, someA)); CASA_A.G.visible = someA > .01;
  ALIC.forEach((a, k) => { const f = cl((aliA - k / ALIC.length * .75) / .25); a.m.visible = f > 0 && someA > .01; a.m.position.copy(a.p0); a.m.position.y += (1 - eo(f)) * 2.5; a.m.scale.setScalar(Math.max(.01, someA)); });
  ULTIMA.visible = (i === 0 || (i >= 1 && i !== 2) || (i === 2 && someA > .01)) && !(i === 3 && progA < .98);
  { const f = i === 0 ? eo(seg(t, 0, .08, .3)) : 1; ULTIMA.position.set(-.5, CASA_A.TOPO + .1 + (1 - f) * 1.4, -.25); ULTIMA.rotation.y = (1 - f) * 2; }
  // ---- casa B ----
  const progB = i < 4 ? 0 : i === 4 ? seg(t, 4, .05, .55) : 1;
  CASA_B.G.visible = progB > 0;
  if (i <= 9 || t < E.tCa) { constroi(CASA_B, progB); } else desaba(CASA_B, t, E);
  const sink = i < 10 ? 0 : eo((t - E.tAf) / .9);
  CASA_B.G.position.y = -.75 * sink; CASA_B.G.rotation.z = -.12 * sink + (i === 10 && t > E.tRa && t < E.tCa ? Math.sin(t * 40) * .008 : 0);
  RACHAS.forEach((m, k) => { const o = i === 10 ? cl((t - E.tRa - k * .08) / .25) * (1 - cl((t - E.tCa - .15) / .2)) : 0; m.material.opacity = o; m.visible = o > .01; });
  // ---- colunas de areia da frente: cavadas (A) e levadas pela água (B) ----
  const dig = i === 2 ? (L < .1 ? 0 : seg(t, 2, .12, .68)) : 0;
  const topoA = i === 2 ? (L < .1 ? lerp(ROCHA_A, 0, seg(t, 2, 0, .08)) : lerp(0, ROCHA_A, dig)) : ROCHA_A;
  COLS.forEach(c => { let top = 0; if (Math.abs(c.xc - XA) < HL) top = topoA; else top = Math.max(c.b, -ero(c.xc, E));
    const h = top - c.b; c.m.visible = h > .01; c.m.scale.y = Math.max(.01, h); c.top = top;
    if (c.w) { const d = -top, on = E.lev > .03 && d > .02; c.w.visible = on; if (on) { const hw = d * cl(E.lev / .5); c.w.position.y = top; c.w.scale.y = Math.max(.01, hw); } } });
  PEDRINHAS.forEach(p => { p.m.visible = p.y < COLS[p.c].top - .04; });
  // ---- bonecos ----
  const bob = Math.abs(Math.sin(t * 4)) * .03;
  HOMEM_A.visible = i <= 5; HOMEM_B.visible = i >= 4 && i <= 5;
  PA_C.visible = i === 2;
  if (i === 2 && L > .1) { HOMEM_A.position.set(XA - .2, topoA, -.9); HOMEM_A.rotation.y = .6; HOMEM_A.userData.braco.rotation.x = -.6 + Math.sin(t * 7) * .7; }
  else if (i === 2) { HOMEM_A.position.set(XA - HL - .45, 0, -.75); HOMEM_A.userData.braco.rotation.x = 0; }
  else { HOMEM_A.position.set(XA - HL - .45, bob, -.75); HOMEM_A.rotation.y = .7; HOMEM_A.userData.braco.rotation.x = i === 0 && L < .35 ? -2.4 + Math.sin(t * 5) * .2 : i === 3 ? -1.2 + Math.sin(t * 6) * .8 : -.3 + Math.sin(t * 2) * .3; }
  HOMEM_B.position.set(XB + HL + .45, bob, -.75); HOMEM_B.rotation.y = -.7; HOMEM_B.userData.braco.rotation.x = i === 4 ? -1.2 + Math.sin(t * 6) * .8 : -.3 + Math.sin(t * 2 + 1) * .3;
  // terra saindo do buraco
  const monte = i === 2 ? dig : i === 3 ? 1 - seg(t, 3, 0, .2) : 0;
  MONTE.visible = monte > .02; MONTE.scale.set(.35 + monte * .75, .1 + monte * .85, .35 + monte * .75); MONTE.position.y = MONTE.scale.y / 2;
  TORROES.forEach((m, k) => { const on = i === 2 && L > .14 && L < .7; m.visible = on; if (!on) return; const f = (t * 1.3 + hs(k)) % 1;
    const a = V(XA + (hs(k + 2) - .5) * 1.2, topoA + .2, -.9 + (hs(k + 3) - .5) * .6), b = V(MONTE.position.x + (hs(k + 4) - .5) * .4, MONTE.scale.y * .9, -1);
    m.position.set(lerp(a.x, b.x, f), lerp(a.y, b.y, f) + Math.sin(f * Math.PI) * (1.4 - topoA * .3), lerp(a.z, b.z, f)); m.rotation.set(t * 3 + k, t * 2, 0); });
  // ---- tampa "por fora" (fala 5) ----
  const tp = i === 5 ? seg(t, 5, .03, .3) : i === 6 ? 1 - seg(t, 6, 0, .18) : 0;
  TAMPA.visible = tp > .01; TAMPA.scale.z = Math.max(.01, tp * 1.4);
  // ---- enxurrada ----
  const lev = E.lev + (E.lev > 0 ? Math.sin(t * 3) * .015 : 0);
  AGUA.visible = E.lev > .01; AGUA.scale.set(E.xf + 10, Math.max(.01, lev), 1);
  if (AGUA.visible) { const p = GAG.attributes.position; TOPO_V.forEach(k => { const x = AG_BASE[k * 3] * AGUA.scale.x - 10, z = AG_BASE[k * 3 + 2];
    p.setY(k, 1 + (.035 * Math.sin(x * 3.1 - t * 6) + .02 * Math.sin(z * 2.3 + x - t * 4)) / Math.max(lev, .05)); }); p.needsUpdate = true; GAG.computeVertexNormals(); }
  ESPUMA.forEach((m, k) => { const x = -10 + (hs(k) * 20 + t * (2 + hs(k + 3))) % 20; m.visible = E.lev > .08 && x < E.xf; if (!m.visible) return; m.position.set(x, lev + .02 + .03 * Math.sin(x * 3.1 - t * 6), -5.8 + hs(k + 5) * 5.7); });
  RESPINGOS.forEach((m, k) => { const casaB = k >= 20, on = E.lev > .3 && i >= 7 && i <= 10 && !(casaB && t > E.tCa); m.visible = on; if (!on) return; const x0 = (casaB ? XB : XA) - HL - .08, f = (t * 1.6 + hs(k)) % 1;
    m.position.set(x0 - f * .5 * hs(k + 2), lev + Math.sin(f * Math.PI) * (.3 + hs(k + 3) * .4), -1.6 + hs(k + 4) * 1.5); });
  FRENTE.forEach((m, k) => { const on = i === 6 && E.lev > .05 && E.xf < 9.8; m.visible = on; if (!on) return; const q = (t * 2 + hs(k)) % 1;
    m.position.set(E.xf - .15 + hs(k + 1) * .3 - q * .2, lev * (.4 + hs(k + 2) * .8) + Math.sin(q * Math.PI) * .25, -5.8 + hs(k + 3) * 5.85); m.rotation.set(t * 3 + k, t * 2, 0); });
  BRILHOS.forEach((m, k) => { const x = -10 + (hs(k + 5) * 20 + t * (1.6 + hs(k) * .8)) % 20; const on = E.lev > .12 && x < E.xf - .3; m.visible = on; if (!on) return;
    m.position.set(x, lev * (.2 + hs(k + 9) * .7), .012); m.material.opacity = .25 + .35 * Math.abs(Math.sin(t * 3 + k)); });
  BORDA.forEach((m, k) => { const x = -10 + (hs(k + 11) * 20 + t * 2.4) % 20; const on = E.lev > .08 && x < E.xf; m.visible = on; if (!on) return; m.position.set(x, lev + .01 + .04 * Math.sin(t * 7 + k), .02); });
  // grãos de areia indo embora com a água (falas 9-10)
  GRAOS.forEach((m, k) => { const on = (i === 9 && E.pE > .03) || (i === 10 && L < .7); m.visible = on; if (!on) return; const f = (t * (.35 + hs(k) * .25) + hs(k + 1)) % 1;
    const x0 = .2 + hs(k + 2) * (E.pE * 2.1), d = ero(x0, E), y0 = -d * (.15 + hs(k + 3) * .8);
    m.position.set(x0 + f * 2.8, lerp(y0, Math.min(lev - .05, y0 + .6), f) + Math.sin(f * 12 + k) * .04, -.1 - hs(k + 4) * .5); m.rotation.set(t * 4 + k, t * 3, 0); m.scale.setScalar(1 - f * .4); m.position.z = .04; });
  // ---- setas ----
  SETAS.forEach(s => s.visible = false);
  if (i === 1 && L > .12) SETAS.slice(0, 4).forEach((s, k) => { const f = (t * .55 + k * .25) % 1; s.visible = true; s.rotation.set(0, 0, 0); s.scale.setScalar(.5); s.position.set(XA - .66 + k * .44, lerp(2.2, ROCHA_A + .15, f), .35); });
  if (i === 7 && L > .1) SETAS.forEach((s, k) => { const casa = k < 3 ? XA : XB, q = (t * 1.4 + k * .2) % 1; s.visible = true; s.rotation.set(0, 0, Math.PI / 2); s.scale.setScalar(.48); s.position.set(casa - HL - .1 + q * .45, .12 + (k % 3) * .17, .3); });
  if (i === 8 && L > .1) SETAS.slice(0, 4).forEach((s, k) => { const q = (t * .5 + k * .25) % 1; s.visible = true; s.rotation.set(0, 0, Math.PI / 2); s.scale.setScalar(.42); s.position.set(XA - HL - 1 + q * (2 * HL + 1.6), .32 + Math.sin(q * Math.PI) * .12, .3); });
  if (i === 9 && L > .1) SETAS.slice(0, 4).forEach((s, k) => { const q = (t * .5 + k * .25) % 1, x = XB - HL - .8 + q * (2 * HL + 1.2); s.visible = true; s.rotation.set(0, 0, Math.PI / 2); s.scale.setScalar(.38); s.position.set(x, -Math.max(.25, ero(x, E)) * .5, .3); });
  if (i === 10 && t > E.tAf && t < E.tCa) SETAS.slice(0, 2).forEach((s, k) => { const q = (t * 1.2 + k * .5) % 1; s.visible = true; s.rotation.set(0, 0, 0); s.scale.setScalar(.5); s.position.set(XB - .5 + k, CASA_B.TOPO + .9 - q * .5 - .75 * sink, .35); });
  // seta da peça apresentada
  const tE = k => tAbs(k, 'ess');
  const alvo = i === 2 && t > tE(2) ? V(XA, ROCHA_A + .02, .3) : i === 3 && t > tE(3) - .2 && t < tE(3) + 2.4 ? V(XA - .45, -.35, .3) : i === 4 && t > tE(4) ? V(XB, -1.2, .3)
    : i === 6 && t > tE(6) ? V(0, lev + .04, .3) : i === 11 && L > .58 ? V(XA, ROCHA_A + .02, .3) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, .06 + Math.abs(Math.sin(t * 5)) * .15, 0)); SETA_P.scale.setScalar(.6); SETA_P.rotation.set(0, 0, 0); }
  SETA_2.visible = i === 11 && L > .05 && L < .4; if (SETA_2.visible) { SETA_2.position.set(XB - .3, -1.1 + Math.abs(Math.sin(t * 5 + 1)) * .15, .3); SETA_2.scale.setScalar(.6); }
  // peça que acende
  const glRocha = (i === 0 && L > .7) || (i === 2 && t > tAbs(2, 'pedra')) || (i === 11 && L > .45) || i === 13;
  const glAlic = (i === 3 && t > tE(3) - .2 && t < tE(3) + 2.4) || (i === 8 && L > .45) || (i === 11 && L > .45);
  const glAreia = i === 4 && t > tE(4) - .2, glAgua = i === 6 && t > tE(6) - .2;
  MROCHA.emissiveIntensity = pulso(t, glRocha) * (i === 0 || i === 13 ? .5 : 1);
  MALIC.forEach(m => m.emissiveIntensity = pulso(t, glAlic));
  MAREIA_F.emissiveIntensity = MAREIA.emissiveIntensity = pulso(t, glAreia) * .6;
  MAGUA.emissiveIntensity = .2 + pulso(t, glAgua);
  const foco = (glRocha && i !== 13) || glAlic || glAreia || glAgua ? 1 : 0;
  // placa (fala 12)
  const pg = i === 12 ? seg(t, 12, .05, .3) * (1 - seg(t, 12, .92, 1)) : 0; PLACA.visible = pg > .01;
  if (PLACA.visible) { desenhaPlaca(); PLACA.position.copy(C.position).multiplyScalar(.5).add(V(0, .95 + Math.sin(t) * .04, 0)); PLACA.scale.setScalar(.42); PLACA.lookAt(C.position); const u = Math.max(.02, eio(pg));
    PLACA_F.scale.set(u, 1, 1); ROLOS.forEach(r => r.position.set(r.userData.s * 2 * u, 0, .05)); }
  // poeira dourada no final (13-14)
  PO.forEach((m, k) => { const f = (t * .3 + hs(k)) % 1, a = i >= 13 ? Math.sin(f * Math.PI) * seg(t, 13, 0, .3) : 0; m.material.opacity = a; m.visible = a > .01; if (!m.visible) return;
    m.position.set(XA + (hs(k + 1) - .5) * 3.4, ROCHA_A + f * 4.2, -.9 + (hs(k + 2) - .3) * 1.6); m.rotation.set(t + k, t * 1.3, 0); });
  return { E, foco };
}
// [distância, altura, alvo y, giro]
const CAMK = [[8.5, 1.4, 0, .32], [9.5, .5, 0, -.15], [7.5, 2.0, 0, .18], [9, .9, 0, -.22], [9, 1.3, 0, .22], [9.5, 2.0, 0, .12], [10, 1.8, 0, -.2], [9.5, 1.3, 0, .1],
  [7.8, 1, 0, .26], [7.5, .5, 0, -.2], [9.5, 1.8, 0, .16], [10, .8, 0, -.15], [13, 2.2, 0, .22], [14.5, 3.2, 0, .3], [14, 2.8, 0, -.3]];
const COR_NEB = new THREE.Color(0xf4b890), COR_NEB_T = new THREE.Color(0xa898a8), COR_NUV = new THREE.Color(0xffd6c4), COR_NUV_T = new THREE.Color(0x9a90a0);
function fx(t, A) {
  const st = A.E.st, i = A.E.i;
  CEU_M.color.setRGB(1 - .5 * st, 1 - .48 * st, 1 - .32 * st);
  S.fog.color.copy(COR_NEB).lerp(COR_NEB_T, st); S.background.copy(S.fog.color);
  NUV_M.color.copy(COR_NUV).lerp(COR_NUV_T, st);
  SOL_D.visible = SOL_H.visible = st < .5;
  const raio = (i === 6 && seg(t, 6, .08, .1) > 0 && seg(t, 6, .14, .17) < 1) || (i === 7 && loc(t, 7) > .55 && loc(t, 7) < .58) ? 1 : 0;
  const KS = AC ? 1.2 : 1, KH = AC ? .72 : 1;   // VISUAL_ALTO: mais sol direto, menos luz chapada do céu (contraste)
  sol.intensity = (2.6 - 1.5 * st) * KS; hemi.intensity = (1.4 + .2 * st - .25 * A.foco) * KH + 1.6 * raio;
  chuva(t, i >= 6 && i <= 10 ? st : i === 11 ? .9 * (1 - seg(t, 11, .2, .8)) : i === 12 ? .6 : i === 13 ? .6 * (1 - seg(t, 13, 0, .3)) : 0);
  FOLHAS.forEach((p, k) => { p.rotation.x = 1.15 + Math.sin(t * 1.6 + k * .7) * (.04 + .1 * st); });
}
