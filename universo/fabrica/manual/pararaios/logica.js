// ---------- PARA-RAIOS · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const caminho = pts => { const L = [0]; for (let k = 1; k < pts.length; k++) L.push(L[k - 1] + pts[k].distanceTo(pts[k - 1])); return { pts, L, tot: L[L.length - 1] }; };
const no = (c, q) => { const d = cl(q) * c.tot; let k = 1; while (k < c.L.length - 1 && c.L[k] < d) k++; const f = (d - c.L[k - 1]) / ((c.L[k] - c.L[k - 1]) || 1); return new THREE.Vector3().lerpVectors(c.pts[k - 1], c.pts[k], cl(f)); };
const aceso = (t, i, i0, p) => i === i0 && t > tAbs(i0, p) - .25;
const brilha = (mat, on, t, cor = 0xffa21f) => { mat.emissive.setHex(cor); mat.emissiveIntensity = on ? .5 + .4 * Math.sin(t * 7) : 0; };
const SEQ = (v, k, n, a = .05, b = .6) => eo((v - a - (b - a) * k / n) / ((b - a) / n * 2.2));
const ZF = -BZ + .25, YM = HB + .22;
const C0 = caminho([V(1.5, HB + .1, ZF), V(1.5, 4.2, ZF), V(1.2, 3.9, ZF), V(1.2, 3.35, ZF), V(.9, 3.05, ZF), V(-1.4, 3.05, ZF), V(-1.6, 2.2, ZF), V(-.6, 2.55, -.1), V(-.6, 1.7, -.1), V(-.6, .05, -.1)]);
const C4 = caminho([PONTA, V(0, YM, 0), V(0, HB, 0), V(0, 4.5, 0), V(0, 3, 0), V(0, 1.5, 0), V(0, .05, 0)]);
const desc = s => [PONTA, V(0, YM, 0), V(s * XD, YM, 0), V(s * XD, YM, ZD), V(s * XD, 0, ZD)];
const C5 = [-1, 1].map(s => caminho(desc(s)));
const C8 = [-1, 1].map(s => caminho([...desc(s), V(s * XD, -.25, ZC - .03), V(s * XD, -2.85, ZC - .03)]));
const C11 = caminho([V(XD, YT + .65, -ZD), V(XD, YT, -ZD), V(XD, YT, ZD), V(XD, YM, ZD), V(XD, 0, ZD), V(XD, -.25, ZC - .03), V(XD, -2.85, ZC - .03)]);
const pisca = (t, i, i0, a, b) => i === i0 && loc(t, i0) > a && loc(t, i0) < b && ((t * 13) % 1) < .7;
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const R = { canto: pisca(t, i, 0, .25, .42), longe: pisca(t, i, 3, .1, .3), desvia: pisca(t, i, 3, .6, .78), ponta: pisca(t, i, 4, .1, .25) || pisca(t, i, 5, .65, .76) || pisca(t, i, 6, .04, .16) || pisca(t, i, 8, .04, .16),
    quina: pisca(t, i, 9, .25, .4), quina2: pisca(t, i, 11, .04, .17), salto: pisca(t, i, 6, .6, .8) };
  const flash = Object.values(R).some(x => x) ? 1 : 0;
  let corr = null, cq = 0;
  if (i === 0 && L > .38) { corr = 'c0'; cq = (L - .38) / .57; } if (i === 4 && L > .2) { corr = 'c4'; cq = (L - .2) / .7; } if (i === 5 && L > .7) { corr = 'c5'; cq = (L - .7) / .3; }
  if (i === 6 && L > .1 && L < .5) { corr = 'c6'; cq = (L - .1) / .3; } if (i === 8 && L > .1) { corr = 'c8'; cq = (L - .1) / .5; } if (i === 11 && L > .1) { corr = 'c11'; cq = (L - .1) / .5; }
  const racha = i === 1 ? seg(t, 1, .05, .3) : 0, fogo = i === 1 && L > .2 ? 1 : i === 2 ? 1 - seg(t, 2, 0, .12) : 0, tv = i === 1 ? seg(t, 1, .3, .7) : 0;
  const captor = i < 2 ? 0 : i === 2 ? seg(t, 2, .1, .4) : 1;
  const liga = i < 5 ? 0 : i === 5 ? seg(t, 5, .05, .18) : 1, descida = i < 5 ? 0 : i === 5 ? seg(t, 5, .15, .5) : 1;
  const bola = i === 6 ? seg(t, 6, .38, .58) * (1 - seg(t, 6, .62, .7)) : 0;
  const haste = i < 7 ? 0 : i === 7 ? seg(t, 7, .1, .5) : 1, pe = i < 7 ? 0 : i === 7 ? seg(t, 7, .5, .6) : 1;
  const onda = i === 8 ? cl((L - .45) / .55) : i === 11 ? cl((L - .5) / .5) : 0;
  const malha = i < 10 ? 0 : i === 10 ? L : 1, mini = i < 10 ? 0 : i === 10 ? seg(t, 10, .55, .7) : 1;
  const tempestade = i <= 11 ? 1 : 1 - seg(t, 12, 0, .3), fim = i >= 12 ? seg(t, 12, 0, .3) : 0;
  return { i, L, R, flash, corr, cq, racha, fogo, tv, captor, liga, descida, bola, haste, pe, onda, malha, mini, tempestade, fim };
}
const orienta = (m, a, b, f) => { const e = new THREE.Vector3().lerpVectors(a, b, f), d = e.clone().sub(a), L = d.length(); m.visible = L > .01; if (!m.visible) return;
  m.scale.set(1, L, 1); m.position.copy(a).add(e).multiplyScalar(.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); };
const FOCO = [0, .6, 0, 0, 0, 0, 2.6, 3.06, 2.4, 0, 0, 0, 0, 0];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = eio((t - T0[i]) / 2.2); MUNDO.position.x = -lerp(k0, k1, i === 0 ? 1 : f); }
  MUNDO.rotation.y = t * .006 + (i === 13 ? (t - T0[13]) * .22 : 0);
  for (const [k, g] of Object.entries(RAIOS)) g.visible = !!E.R[k];
  // corrente
  CORR.forEach((m, k) => { m.visible = !!E.corr; if (!m.visible) return; const q = E.cq - k / CORR.length * .5; if (q < 0 || q > 1.05) { m.visible = false; return; }
    const c = E.corr === 'c0' ? C0 : E.corr === 'c4' ? C4 : E.corr === 'c5' ? C5[k % 2] : E.corr === 'c6' ? C5[1] : E.corr === 'c8' ? C8[k % 2] : C11;
    m.position.copy(no(c, q)).add(V(Math.sin(k * 7 + t * 20) * .04, 0, Math.cos(k * 5 + t * 20) * .04)); m.scale.setScalar(.7 + .5 * Math.abs(Math.sin(t * 30 + k))); });
  // estragos (falas 0 a 2)
  RACHA.visible = E.racha > .01; RACHA.scale.y = E.racha;
  MAT_FIO.color.setHex(E.fogo ? 0x8a1c10 : 0x2b2b2b); MAT_FIO.emissive.setHex(0xff3a10); MAT_FIO.emissiveIntensity = E.fogo ? .6 + .4 * Math.sin(t * 13) : 0;
  const pontosFogo = [V(1.5, 5, ZF), V(1.5, 4.4, ZF), V(1.3, 3.95, ZF), V(.4, 3.05, ZF), V(-.4, 3.05, ZF), V(-1.2, 3.05, ZF), V(-1.6, 2.5, ZF), V(1.2, 4, -BZ + .35)];
  FOGO.forEach((m, k) => { m.visible = E.fogo > .01; if (!m.visible) return; const p = pontosFogo[k % pontosFogo.length], fl = .7 + .5 * Math.abs(Math.sin(t * 11 + k * 3)); m.position.copy(p).add(V((k > 7 ? .12 : 0), .15 * fl, .06)); m.scale.set(fl, fl * E.fogo, fl); });
  MAT_TELA.emissiveIntensity = E.tv > .6 ? 0 : .6 * (1 - E.tv) + (E.tv > 0 ? .8 * Math.abs(Math.sin(t * 40)) : 0); MAT_TELA.color.setHex(E.tv > .6 || i === 2 ? 0x101010 : 0x2a6fd0);
  FAISCA.forEach((m, k) => { m.visible = false; let c = null, f = 0;
    if (i === 1 && L > .3 && L < .75) { c = V(1.2, 3.65, -BZ + .35); f = (t * 1.5 + hs(k)) % 1; }
    if (i === 4 && L > .3) { c = V(0, [4.5, 3, 1.5][k % 3] + .05, 0); f = (t * 1.5 + hs(k)) % 1; }
    if (i === 6 && L > .7) { c = V(2.3, .9, .4); f = (t * 1.5 + hs(k)) % 1; }
    if (i === 9 && L > .38 && L < .8) { c = V(-XD + .1, YT, ZD - .1); f = (t * .9 + hs(k)) % 1; }
    if (!c) return; m.visible = true; m.position.copy(c).add(V(Math.cos(k * 2.4) * f * .7, Math.sin(f * Math.PI) * .5 - f * f * .4, Math.sin(k * 1.7) * f * .5)); m.material.color.setHex(i === 9 ? (k % 2 ? 0xbdbab2 : 0xfff2a0) : 0xfff2a0); });
  // para-raios
  CAPTOR.visible = E.captor > .01; CAPTOR.scale.set(1, Math.max(.01, ebk(E.captor)), 1); brilha(MAT_CROMO, aceso(t, i, 2, 'captor') || (i === 10 && t > tAbs(10, 'malha') - .25 && false), t);
  LIGA_CAP.forEach(m => orienta(m, m.userData.a, m.userData.b, E.liga));
  DESCIDAS.forEach(m => { m.visible = E.descida > .01; m.scale.y = Math.max(.01, E.descida); m.position.y = HD - HD * E.descida / 2; });
  PES.forEach((m, k) => { const s = k ? 1 : -1; orienta(m, V(s * XD, 0, ZD), V(s * XD, -.25, ZC - .03), E.pe); });
  HASTES.forEach(m => { m.visible = E.haste > .01; const q = E.haste, passo = Math.floor(q * 5) / 5 + eo((q * 5) % 1) / 5; m.position.y = -1.55 + (1 - passo) * 2.7; });
  const bCobre = aceso(t, i, 5, 'descidas') || aceso(t, i, 7, 'aterramento') || aceso(t, i, 10, 'malha'); brilha(MAT_COBRE, bCobre, t);
  BOLA.visible = E.bola > .01; BOLA.position.set(XD, .15, ZD); BOLA.scale.setScalar(.3 + E.bola + .1 * Math.sin(t * 25));
  ONDAS.forEach((m, k) => { const q = E.onda - k * .08, s = k % 2 ? 1 : -1; m.visible = q > 0 && q < 1 && !(i === 11 && s < 0); if (!m.visible) return; m.scale.setScalar(.2 + q * 3.2); m.position.set(s * XD, -2.85, ZC + .02); m.material.opacity = .85 * (1 - q); });
  MALHA.forEach((m, k) => orienta(m, m.userData.a, m.userData.b, i === 10 ? SEQ(E.malha, k, MALHA.length, .05, .55) : E.malha));
  MINI.forEach(g => { g.visible = E.mini > .01; g.scale.y = Math.max(.01, ebk(E.mini)); });
  // seta da peça apresentada / do canto longe
  const alvo = i === 2 && aceso(t, i, 2, 'captor') ? V(.5, HB + 2.5, 0) : i === 5 && aceso(t, i, 5, 'descidas') ? V(XD, 3.6, ZD + .1) : i === 7 && aceso(t, i, 7, 'aterramento') ? V(XD, .9, ZC + .1)
    : i === 9 && L > .05 && L < .3 ? V(-XD, YT + 1.1, ZD) : i === 10 && aceso(t, i, 10, 'malha') ? V(1.5, YT + 1, 0) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .12, 0)); SETA_P.scale.setScalar(i === 7 ? .7 : .9); }
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-3.2 + hs(k + 2) * 6.4, 1 + hs(k + 5) * 6, 1.9); m.scale.setScalar(Math.sin(f * Math.PI) * 1.3 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[17, 6, 4.2, .3], [7.5, 4.2, 3.6, .08], [9, 9.6, 6.6, .3], [24, 9.5, 7, 0], [14, 4.8, 3.4, .12], [16, 5.6, 3.3, .45], [8, 1.8, .9, .25], [7.5, -.2, -1, .04],
  [13, 1.6, .2, .05], [18, 9.5, 5.2, -.3], [13, 12.5, 6, .25], [18, 6.5, 2.6, .4], [20, 7, 3.5, .45], [21, 7.5, 3.5, .3]];
const CEU0 = CEU.clone(), TORMENTA = new THREE.Color(0x4d5a6e), CLARAO = new THREE.Color(0xdfe6ff);
function fx(t, A) { const E = A.E; S.background.copy(CEU0).lerp(TORMENTA, E.tempestade).lerp(CLARAO, E.flash * .55); S.fog.color.copy(S.background);
  sol.intensity = 2.6 - 1.4 * E.tempestade + 1.5 * E.flash + .5 * E.fim; hemi.intensity = 1.1 - .3 * E.tempestade + .8 * E.flash; chuva(t, .55 * E.tempestade);
  NUVENS.forEach(g => g.children.forEach(b => b.material.color.setHex(E.tempestade > .5 ? 0x9aa3ad : 0xffffff))); }
