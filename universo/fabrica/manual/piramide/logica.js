// ---------- PIRÂMIDE · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS = [...Array(3)].map(() => { const g = seta(); MUNDO.add(g); return g; });
const Y1 = V(0, 1, 0);
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const niv = i <= 7 ? 7 : i === 8 ? 7 + 4 * seg(t, 8, .2, .95) : 12;
  const torto = i === 9 ? seg(t, 9, .1, .4) : i === 10 ? 1 - seg(t, 10, .45, .9) : 0;
  const noite = i === 10 ? seg(t, 10, 0, .2) * (1 - seg(t, 10, .92, 1)) : 0;
  const rev = i < 12 ? 0 : i === 12 ? seg(t, 12, .05, .7) : 1;
  const treno = i === 3 ? 0 : i === 4 ? seg(t, 4, .1, .4) : 1;
  const fim = i >= 13 ? seg(t, 13, 0, .3) : 0;
  return { i, L, niv, torto, noite, rev, treno, fim };
}
const brilha = (mat, f, t, cor = 0xff7a1a) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const FOCO = [[-1, 2.6, -2], [4.5, .6, 3], [-12.5, 1.2, .5], [-2.5, .7, 2.5], [-3.5, .5, 2.5], [-1.5, .6, 2.5], [40, 1.6, 25], [0, 2.2, -4], [3, 2.6, -6], [0, 3.2, -6], [0, 4.5, -6], [12.5, 1, -1], [0, 3.2, -6], [0, 3.2, -6], [0, 3.2, -6]];
function poeEquipe(x, z, n, puxa, t) {
  EQUIPE.position.set(x, 0, z);
  PUXA.forEach((p, k) => { const row = k >> 1, s = k % 2 ? 1 : -1, vis = k < n; p.visible = vis; if (!vis) return; p.position.set(1.7 + row * .78, 0, s * .45); p.rotation.y = 0;
    anda(p, t + k * .3, puxa, .35 * (puxa > 0 ? 1 : 0)); p.userData.bracos.forEach(b => b.rotation.z = -.55); });
  const lastRow = (Math.max(n, 2) - 1) >> 1; CORDAS.forEach((c, k) => { const s = k ? 1 : -1, x0 = .7, x1 = 1.7 + lastRow * .78 + .1, y0 = BLOCO.position.y + .1, y1 = 1.05;
    c.position.set((x0 + x1) / 2, (y0 + y1) / 2, s * .42); const d = V(x1 - x0, y1 - y0, 0); c.scale.set(1, d.length(), 1); c.quaternion.setFromUnitVectors(Y1, d.normalize()); });
}
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.set(-lerp(k0[0], k1[0], f), -lerp(k0[1], k1[1], f), -lerp(k0[2], k1[2], f)); }
  // dia / noite
  NOITE.material.opacity = .88 * E.noite; ESTRELAS.material.opacity = E.noite; POLAR.material.opacity = E.noite; POLAR.scale.setScalar(1 + .3 * Math.sin(t * 4));
  sol.intensity = 2.9 * (1 - .8 * E.noite); hemi.intensity = 1 - .55 * E.noite; hemi.color.setHex(E.noite > .5 ? 0x8aa0e0 : 0xffe0c8); SOL_D.visible = SOL_H.visible = E.noite < .5; SOL_H.material.opacity = .2 + .05 * Math.sin(t * 2);
  // pirâmide
  NIVEIS.forEach((m, k) => { const f = cl(E.niv - k); m.visible = f > .01; m.scale.set(1, Math.max(.001, f), 1); m.position.y = k * HN + HN * f / 2;
    const tt = k >= 7 ? E.torto * (k - 6) / 5 : 0; m.rotation.y = tt * .22; m.position.x = tt * .5; m.material.emissive.setHex(0xff2a1a); m.material.emissiveIntensity = i === 9 && k >= 7 && L > .4 ? .3 + .2 * Math.sin(t * 7) : 0; });
  PIR.rotation.y = i === 10 ? .18 * (1 - seg(t, 10, .45, .9)) : i === 9 ? .18 * seg(t, 9, .1, .4) : 0;
  REVEST.forEach((m, k) => { const f = cl(E.rev * 13 - k); m.visible = f > .01; m.scale.set(1, Math.max(.001, f), 1); m.position.y = k * HN + HN * f / 2; });
  MAT_REV.emissive.setHex(0xfff0d0); MAT_REV.emissiveIntensity = (i === 12 && L > .7) || i >= 13 ? .18 + .12 * Math.sin(t * 3) : 0;
  FANTASMA.material.opacity = i === 0 ? .9 * seg(t, 0, .3, .55) : i === 7 ? .6 : 0; FANTASMA.visible = FANTASMA.material.opacity > .01;
  // faraó
  FARAO.visible = i === 0 && L > .3; if (FARAO.visible) { FARAO.position.set(3.6, .4, 13); FARAO.rotation.y = 2.2; FARAO.scale.setScalar(1.2 * ebk(seg(t, 0, .3, .45))); FARAO.userData.bracos[0].rotation.z = -1.2 - .1 * Math.sin(t * 2); }
  // equipe
  EQUIPE.visible = [0, 3, 4, 5, 7].includes(i); TRENO.visible = E.treno > .01; TRENO.scale.setScalar(Math.max(.001, E.treno));
  BLOCO.position.set(0, .45 + .2 * E.treno, 0); BLOCO.rotation.z = i === 3 && L > .2 ? Math.sin(t * 25) * .012 : 0;
  brilha(MAT_PEDRA, i === 3 && L > .45 ? .5 : 0, t, 0xff2a1a); brilha(MAT_TRENO, i === 4 && L > .5 ? .5 : 0, t, 0xffb040);
  MONTE.visible = i === 3; MONTE.position.set(.85, 0, 0); MONTE.scale.set(.35 + .3 * seg(t, 3, .15, .6), .35 + .5 * seg(t, 3, .15, .6), 1.1);
  if (i === 0) poeEquipe(-9 + 6 * L, 2.2, 8, 1, t);
  if (i === 3) poeEquipe(-4.4, 2.5, 8, 1.4, t);
  if (i === 4) poeEquipe(-4.4, 2.5, 8, .2, t);
  if (i === 5) { const n = L < .5 ? 8 : L < .65 ? 6 : 4; poeEquipe(-4.4 + 3.4 * seg(t, 5, .2, 1), 2.5, n, 1, t); }
  if (i === 7) poeEquipe(-2.6, 1.6, 4, 0, t);
  AGUADEIRO.visible = i === 5 || i === 0; if (AGUADEIRO.visible) { const ex = EQUIPE.position.x; AGUADEIRO.position.set(ex + 1.25, 0, EQUIPE.position.z + .95); AGUADEIRO.rotation.y = -Math.PI / 2 - .4; anda(AGUADEIRO, t, i === 5 ? .6 : .8, 0);
    AGUADEIRO.userData.bracos.forEach(b => b.rotation.z = -1.3); JARRO.rotation.z = -.9; }
  MOLHADO.visible = i === 5 && L > .1; if (MOLHADO.visible) { MOLHADO.position.set(EQUIPE.position.x + 1.5, .02, EQUIPE.position.z); MOLHADO.scale.set(1.9, 1.1, 1); }
  AGUA.forEach((m, k) => { m.visible = i === 5 && L > .08; if (!m.visible) return; const q = (t * 1.6 + k / 24) % 1, p0 = V(AGUADEIRO.position.x + .35 * Math.cos(AGUADEIRO.rotation.y) + .2, 1.35, AGUADEIRO.position.z - .2);
    m.position.set(p0.x + (hs(k) - .5) * .15 - q * .25, p0.y - q * q * 1.35, p0.z + (hs(k + 1) - .5) * .2 - q * .4); });
  // bloco × carro
  BLOCO_S.visible = CARRO.visible = i === 1 && L > .25; BLOCO_S.position.set(3.4, .45, 3); CARRO.position.set(5.7, 0, 3); CARRO.rotation.y = -.3; const pop = ebk(seg(t, 1, .25, .4)); BLOCO_S.scale.setScalar(Math.max(.001, pop)); CARRO.scale.setScalar(Math.max(.001, ebk(seg(t, 1, .45, .6))));
  // pedreira
  CORTADORES.forEach((p, k) => { p.userData.bracos[1].rotation.z = i === 2 ? -1.2 + Math.max(0, Math.sin(t * 9 + k)) * -1.1 : -.2; p.userData.bracos[0].rotation.z = -.8; });
  RACHA.visible = i === 2 && L > .35; RACHA.position.set(.5, .92, .46); RACHA.scale.x = cl((L - .35) / .25);
  const sai = i === 2 ? seg(t, 2, .65, .95) : i > 2 ? 1 : 0; BLOCO_Q.position.set(.5, .45, sai * 1.2); CUNHAS.forEach((c, k) => { c.position.y = .95 - (i === 2 ? seg(t, 2, .15 + k * .1, .3 + k * .1) * .15 : .15); c.position.z = .47 + sai * 1.2; });
  // rampa e trenós
  const nivR = Math.min(E.niv, 11), hTop = nivR * HN, xFace = PX + larg(Math.max(0, nivR - 1)) / 2, xBase = PX + 16;
  RAMPA.visible = i === 8 || i === 9; if (RAMPA.visible) { const dx = xBase - xFace, len = Math.hypot(dx, hTop), a = Math.atan2(hTop, dx); RAMPA.scale.set(len, .4, 1); RAMPA.position.set((xBase + xFace) / 2, hTop / 2 - .2, PZ); RAMPA.rotation.z = -a; RAMPA.rotation.y = 0;
    SUBINDO.forEach((g, k) => { g.visible = i === 8; const q = ((t * .07 + k / 3) % 1), x = xBase - q * dx * .95, y = q * hTop * .95; g.position.set(x, y + .02, PZ); g.rotation.z = -a; g.userData.ps.forEach((p, j) => anda(p, t + j, 1, .3)); }); }
  else SUBINDO.forEach(g => g.visible = false);
  // estrela → pirâmide
  SACERDOTE.visible = i === 10; if (SACERDOTE.visible) { SACERDOTE.position.set(4, 0, 4); SACERDOTE.rotation.y = Math.PI / 2 + .3; SACERDOTE.userData.bracos[1].rotation.z = 2.6; SACERDOTE.userData.cab.rotation.z = .5; }
  MIRA.visible = i === 10 && L > .25; if (MIRA.visible) { const a = V(PX, NIV * HN, PZ), d = V(-.04, .4, -.92).normalize(), len = 40 * seg(t, 10, .25, .5); MIRA.position.copy(a).add(d.clone().multiplyScalar(len / 2)); MIRA.scale.set(1, Math.max(.01, len), 1); MIRA.quaternion.setFromUnitVectors(Y1, d); MIRA.material.opacity = .7 + .2 * Math.sin(t * 5); }
  // vila
  FUMACA.forEach((m, k) => { m.visible = i === 11; if (!m.visible) return; const f = FORNOS[k % 3], q = (t * .3 + k / 18) % 1; m.position.set(VILA.position.x + f.position.x + Math.sin(k + t) * .2, .5 + q * 3, VILA.position.z + f.position.z); m.scale.setScalar(.6 + q * 1.4); m.material.opacity = .5 * (1 - q); });
  MORADORES.forEach((p, k) => { p.visible = i === 11; if (!p.visible) return; const q = ((t * .05 + k / 6) % 1), x = VILA.position.x - 5 + q * 10, z = VILA.position.z + 3.2 + (k % 2) * .8; p.position.set(x, 0, z); p.rotation.y = 0; anda(p, t + k, .7, 0); p.userData.bracos[1].rotation.z = -.9; });
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01 || (i === 12 && L > .75); if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(PX - 5 + hs(k + 2) * 10, .5 + hs(k + 5) * 6.5, PZ + 5.4); m.scale.setScalar(Math.sin(f * Math.PI) * 1.8); m.rotation.set(t, t * 1.3, 0); });
  // setas: 7 = como subir?
  SETAS.forEach((g, k) => { g.visible = i === 7 && L > .25; if (!g.visible) return; g.scale.setScalar(.6); g.position.set(EQUIPE.position.x, 1.6 + k * .9 + Math.abs(Math.sin(t * 5 + k)) * .1, EQUIPE.position.z); g.rotation.set(Math.PI, 0, 0); });
  const alvo = i === 2 && L > .7 ? V(-12.5, 1.8, 1.2) : i === 4 && L > .5 ? V(EQUIPE.position.x, 1.5, EQUIPE.position.z) : i === 8 && L > .7 ? V(PX + 9, 2.2, PZ) : i === 11 && L > .6 ? V(13, 2.4, -1) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .12, 0)); SETA_P.scale.setScalar(i === 8 || i === 11 ? 1.1 : .7); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[34, 1.6, .4, .25], [10, 1.3, .2, .2], [12, 1.5, 0, -.2], [14, 2, 0, .25], [12, 1.4, 0, -.25], [14, 2, 0, .25], [8.5, .2, 0, 0], [26, 3, 0, .3],
  [34, 4.5, 0, .45], [30, 3, 0, .1], [34, 0, 2.5, .2], [17, 5, 0, .5], [30, 2.5, 0, -.2], [40, 3, 1, .3], [42, 4, 1, -.25]];
function fx(t, A) { }
