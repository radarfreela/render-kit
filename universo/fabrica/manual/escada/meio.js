// ---------- ESCADA ROLANTE (cena escrita à mão, 30/11) · shopping cortado na frente (z = 1): degraus, corrente, trilhos, máquina ----------
chao.visible = false;
R.toneMappingExposure = 1.08; hemi.groundColor.setHex(0xa9a49a);
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const bx = (x0, x1, y0, y1, z0, z1, mat, g = MUNDO, sb = false) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  m.receiveShadow = true; m.castShadow = sb; g.add(m); return m; };
const CORTE = M(0x77797c), mats = (resto, topo, frente) => [resto, resto, topo || resto, resto, frente || CORTE, resto];
// ---- caminho da corrente (laço fechado): em cima os degraus sobem, embaixo voltam de cabeça pra baixo ----
const ANG = Math.PI / 6, TAN = Math.tan(ANG), HS = 3, XB = -2.6, XT = XB + HS / TAN, XE = 4.2, RC = .6, OFS = .25, PASSO = .46;
const dirI = V(Math.cos(ANG), Math.sin(ANG), 0);
const chaikin = (pts, it) => { for (let k = 0; k < it; k++) { const o = [pts[0]]; for (let j = 0; j < pts.length - 1; j++) { const a = pts[j], b = pts[j + 1]; o.push(a.clone().lerp(b, .25), a.clone().lerp(b, .75)); } o.push(pts[pts.length - 1]); pts = o; } return pts; };
const pB = V(XB, -OFS), pT = V(XT, HS - OFS);
const CIMA = chaikin([V(-XE, -OFS), V(XB - .7, -OFS), pB, pB.clone().addScaledVector(dirI, .7), pT.clone().addScaledVector(dirI, -.7), pT, V(XT + .7, HS - OFS), V(XE, HS - OFS)], 4);
const CT = V(XE, HS - OFS - RC), CB = V(-XE, -OFS - RC);
const LACO = [...CIMA];
for (let k = 1; k < 24; k++) { const a = Math.PI / 2 - k / 24 * Math.PI; LACO.push(V(CT.x + RC * Math.cos(a), CT.y + RC * Math.sin(a))); }
[...CIMA].reverse().forEach(p => LACO.push(V(p.x, p.y - 2 * RC)));
for (let k = 1; k < 24; k++) { const a = -Math.PI / 2 - k / 24 * Math.PI; LACO.push(V(CB.x + RC * Math.cos(a), CB.y + RC * Math.sin(a))); }
const LCUM = [0]; for (let k = 1; k <= LACO.length; k++) LCUM.push(LCUM[k - 1] + LACO[k % LACO.length].distanceTo(LACO[k - 1]));
const LTOT = LCUM[LCUM.length - 1];
const yCima = x => x < XB ? -OFS : x > XT ? HS - OFS : -OFS + (x - XB) * TAN;
function noLaco(u) { const d = (((u % 1) + 1) % 1) * LTOT; let lo = 0, hi = LACO.length; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (LCUM[m] <= d) lo = m; else hi = m; }
  const a = LACO[lo], b = LACO[(lo + 1) % LACO.length], f = (d - LCUM[lo]) / ((LCUM[lo + 1] - LCUM[lo]) || 1); return V(lerp(a.x, b.x, f), lerp(a.y, b.y, f), 0); }
function giroEm(p) { if (p.x > XE - 1e-4) { const a = Math.atan2(p.y - CT.y, p.x - CT.x); return a - Math.PI / 2; }
  if (p.x < -XE + 1e-4) { let a = Math.atan2(p.y - CB.y, p.x - CB.x); if (a > 0) a -= 2 * Math.PI; return a - Math.PI / 2; }
  return p.y > yCima(p.x) - RC ? 0 : -Math.PI; }
const NDEG = Math.round(LTOT / PASSO), DU = 1 / NDEG;
const naCima = u => { const p = noLaco(u); return Math.abs(giroEm(p)) < 1e-3; };
// ---- shopping: piso de baixo (com o fosso), piso de cima, parede de lojas ----
const PISO = new THREE.MeshStandardMaterial({ color: 0xf2efe9, roughness: .12, metalness: .25 }), PISO2 = new THREE.MeshStandardMaterial({ color: 0xe9e4da, roughness: .12, metalness: .25 }), TERRA = M(0x8c8f92), ZF = 1.0, ZFU = -6;
bx(-14, -5.3, -2.4, .07, ZFU, ZF, mats(TERRA, PISO)); bx(.6, 14, -2.4, .07, ZFU, ZF, mats(TERRA, PISO)); bx(-5.3, .6, -2.4, -2.1, ZFU, ZF, mats(TERRA, M(0x6d7074)));
bx(-5.3, .6, -2.1, .07, ZFU, -.9, mats(TERRA, PISO));
bx(5.3, 14, 2.7, 3.07, ZFU, ZF, mats(M(0xc9c3b8), PISO2)); bx(-14, -6, 2.7, 3.07, ZFU, -3, mats(M(0xc9c3b8), PISO2));
bx(8.8, 9.2, .07, 2.7, -.6, -.2, M(0xd4cfc6));
bx(-14, 14, -2.4, 8, ZFU - .2, ZFU, mats(M(0xeee7da)));
[[-11, 0xe86a5c], [-7.5, 0x4fa3d9], [-4, 0xf2b84b], [-.5, 0x5cbf7a], [3, 0xc77dd9], [6.5, 0xe86a5c], [10, 0x4fa3d9]].forEach(([x, c], k) => {
  bx(x, x + 3, .07, 2.2, ZFU, ZFU + .05, new THREE.MeshStandardMaterial({ color: 0xbfe4f5, emissive: 0x9fd0ea, emissiveIntensity: .35, roughness: .1 }));
  bx(x - .1, x + 3.1, 2.25, 2.6, ZFU, ZFU + .12, M(c));
  bx(x, x + 3, 3.07, 5.2, ZFU, ZFU + .05, new THREE.MeshStandardMaterial({ color: 0xbfe4f5, emissive: 0x9fd0ea, emissiveIntensity: .35, roughness: .1 }));
  bx(x - .1, x + 3.1, 5.25, 5.6, ZFU, ZFU + .12, M([0x5cbf7a, 0xf2b84b, 0xe86a5c, 0x4fa3d9][k % 4])); });
// placas do chão nas pontas (onde os degraus entram e saem)
const MAT_PLACA = M(0x9ea4aa, { metalness: .6, roughness: .35 });
bx(-5.3, -XE + .25, -.0, .07, -.55, .55, MAT_PLACA); bx(XE - .25, 5.3, HS, HS + .07, -.55, .55, MAT_PLACA);
// treliça (caixa da escada, vista por dentro): fundo escuro com barras
const MAT_TREL = M(0x59606a), MAT_BARRA = M(0x8a929b);
{ const pn = (x0, x1, y0, y1, rz) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, .05), MAT_TREL); m.receiveShadow = true; m.position.set((x0 + x1) / 2, (y0 + y1) / 2, -.9); m.rotation.z = rz || 0; add(m); return m; };
  pn(-5.2, XB, -2.05, .0); pn(XT, 5.2, HS - 2.2, HS);
  const L = (XT - XB) / Math.cos(ANG); const inc = new THREE.Mesh(new THREE.BoxGeometry(L, 2.3, .05), MAT_TREL); inc.position.set((XB + XT) / 2, (-OFS + HS - OFS) / 2 - .75, -.9); inc.rotation.z = ANG; add(inc);
  for (let k = 0; k < 9; k++) { const x = XB + (k + .5) * (XT - XB) / 9, y = yCima(x); const b = new THREE.Mesh(new THREE.BoxGeometry(.07, 1.9, .05), MAT_BARRA); b.position.set(x, y - 1.05, -.86); b.rotation.z = (k % 2 ? 1 : -1) * .5; add(b); } }
// ---- degraus ----
const sulcos = (() => { const cv = document.createElement('canvas'); cv.width = 64; cv.height = 256; const x = cv.getContext('2d'); x.fillStyle = '#c3c9cf'; x.fillRect(0, 0, 64, 256);
  for (let k = 0; k < 32; k++) { x.fillStyle = '#7d858d'; x.fillRect(0, k * 8, 64, 3); } const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const MAT_PISADA = new THREE.MeshStandardMaterial({ map: sulcos, roughness: .4, metalness: .4 }), MAT_DEG = M(0x9aa2aa, { metalness: .5, roughness: .4 });
const MAT_AMAR = M(0xffc21f, { roughness: .5 }), MAT_RODA_F = M(0x2c3035), MAT_RODA_T = M(0x2c3035);
const MAT_CONCRETO = M(0xc2bdb4), MAT_DEG_LUZ = M(0xffb21f);
const DEGRAUS = [...Array(NDEG)].map((_, k) => { const g = new THREE.Group(); add(g);
  const pis = sombra(new THREE.Mesh(new THREE.BoxGeometry(.4, .06, .9), [MAT_DEG, MAT_DEG, MAT_PISADA, MAT_DEG, MAT_DEG, MAT_DEG])); pis.position.set(-.17, OFS - .03, 0); g.add(pis);
  const esp = sombra(new THREE.Mesh(new THREE.BoxGeometry(.03, .23, .9), MAT_DEG)); esp.position.set(-.36, OFS - .115, 0); g.add(esp);
  const borda = new THREE.Mesh(new THREE.BoxGeometry(.05, .008, .9), MAT_AMAR); borda.position.set(.005, OFS + .002, 0); g.add(borda);
  const conc = sombra(new THREE.Mesh(new THREE.BoxGeometry(.4, .29, .9), MAT_CONCRETO)); conc.position.set(-.17, OFS - .145, 0); g.add(conc);
  const lados = [-1, 1].map(s => { const l = new THREE.Mesh(new THREE.BoxGeometry(.4, .2, .02), MAT_DEG); l.position.set(-.17, OFS - .16, s * .46); g.add(l); return l; });
  const rodas = []; [[0, .53, MAT_RODA_F], [-.35, .6, MAT_RODA_T]].forEach(([x, z, m]) => [-1, 1].forEach(s => { const r = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .05, 12), m); r.rotation.x = Math.PI / 2; r.position.set(x, 0, s * z); g.add(r); rodas.push(r); }));
  const eixo = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, 1.06, 6), M(0x3d4247)); eixo.rotation.x = Math.PI / 2; g.add(eixo);
  return { g, pis, esp, borda, conc, lados, rodas, eixo }; });
// ---- trilhos: o da frente (roda da corrente) e o de trás (roda de apoio) ----
const MAT_TRF = M(0x4a5058, { metalness: .6, roughness: .35 }), MAT_TRT = M(0x4a5058, { metalness: .6, roughness: .35 });
const amostra = (dx, n = 400) => [...Array(n)].map((_, k) => { const p = noLaco(k / n), r = giroEm(p); return V(p.x + dx * Math.cos(r), p.y + dx * Math.sin(r), 0); });
const tuboLaco = (pts, z, r, mat) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V(p.x, p.y, z)), true), 600, r, 6, true), mat); add(m); return m; };
const TRILHO_F = [-1, 1].map(s => tuboLaco(amostra(0).map(p => V(p.x, p.y - .08)), s * .53, .035, MAT_TRF));
const TRILHO_T = [-1, 1].map(s => tuboLaco(amostra(-.35).map(p => V(p.x, p.y - .08)), s * .6, .035, MAT_TRT));
// ---- corrente de degraus (as duas laterais) com elos andando ----
const MAT_CORR = M(0x30353b, { metalness: .7, roughness: .3 }), MAT_ELO = M(0x7d868f, { metalness: .8, roughness: .25 });
const CORR = [-1, 1].map(s => tuboLaco(amostra(0), s * .47, .028, MAT_CORR));
const NELO = 150, ELOS = [...Array(NELO * 2)].map(() => add(new THREE.Mesh(new THREE.BoxGeometry(.12, .055, .03), MAT_ELO)));
// ---- máquina lá em cima: roda dentada + motor ----
const MAT_RODA_D = M(0xffa21f, { roughness: .45 }), MAT_MOTOR = M(0x3f8f5a, { roughness: .5 });
const MAQ = new THREE.Group(); add(MAQ);
const dentada = (r, n, mat) => { const g = new THREE.Group(); const d = sombra(new THREE.Mesh(new THREE.CylinderGeometry(r, r, .06, 32), mat)); d.rotation.x = Math.PI / 2; g.add(d);
  for (let k = 0; k < n; k++) { const t = new THREE.Mesh(new THREE.BoxGeometry(.09, .1, .06), mat); const a = k / n * Math.PI * 2; t.position.set(Math.cos(a) * (r + .04), Math.sin(a) * (r + .04), 0); t.rotation.z = a; g.add(t); }
  [0, 1, 2].forEach(k => { const b = new THREE.Mesh(new THREE.BoxGeometry(r * 1.7, .07, .07), M(0x3d4247)); b.rotation.z = k * Math.PI / 3; g.add(b); }); return g; };
const RODAS_D = [-1, 1].map(s => { const g = dentada(RC - .02, 22, MAT_RODA_D); g.position.set(CT.x, CT.y, s * .47); MAQ.add(g); return g; });
{ const e = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 1.2, 10), M(0x3d4247))); e.rotation.x = Math.PI / 2; e.position.set(CT.x, CT.y, 0); MAQ.add(e); }
const MOTOR = new THREE.Group(); MOTOR.position.set(CT.x + .3, CT.y - 1.35, -.35); MAQ.add(MOTOR);
{ const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .55, 18), MAT_MOTOR)); c.rotation.x = Math.PI / 2; MOTOR.add(c);
  const b = sombra(new THREE.Mesh(new THREE.BoxGeometry(.7, .15, .6), M(0x3d4247))); b.position.y = -.33; MOTOR.add(b); }
const POLIA_M = dentada(.16, 10, M(0x9aa2aa)); POLIA_M.position.set(CT.x + .3, CT.y - 1.35, -.05); MAQ.add(POLIA_M);
const CORREIA = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, 1, 6), MAT_CORR); MAQ.add(m); return m; });
const RODA_BAIXO = dentada(RC - .02, 22, M(0x9aa2aa)); RODA_BAIXO.position.set(CB.x, CB.y, .47); add(RODA_BAIXO);
const RODA_BAIXO2 = dentada(RC - .02, 22, M(0x9aa2aa)); RODA_BAIXO2.position.set(CB.x, CB.y, -.47); add(RODA_BAIXO2);
// ---- pente (dentes encaixando nos sulcos) nas duas pontas ----
const MAT_PENTE = M(0xffc21f, { roughness: .4, metalness: .3 });
const pente = (x, s) => { const g = new THREE.Group(); g.position.set(x, s > 0 ? HS + .035 : .035, 0); add(g);
  for (let k = 0; k < 22; k++) { const d = sombra(new THREE.Mesh(new THREE.BoxGeometry(.34, .035, .024), MAT_PENTE)); d.position.set(-s * .16, -.025, -.42 + k * .04); d.rotation.z = s * .16; g.add(d); }
  const base = sombra(new THREE.Mesh(new THREE.BoxGeometry(.16, .08, .94), MAT_PENTE)); base.position.set(s * .07, .01, 0); g.add(base); return g; };
const PENTE_C = pente(XE - .25, 1), PENTE_B = pente(-XE + .25, -1);
// ---- corrimão e vidro dos lados ----
const MAT_CORRI = M(0x1d1f22, { roughness: .6 }), MAT_VIDRO = new THREE.MeshStandardMaterial({ color: 0xbfe6f5, transparent: true, opacity: .16, roughness: .05, depthWrite: false });
const LINHA_C = (() => { const o = []; for (let k = 0; k <= 80; k++) { const x = -4.6 + k / 80 * 9.2; o.push(V(x, yCima(Math.max(-XE, Math.min(XE, x))) + OFS + .95)); } return chaikin(o, 2); })();
const LACO_CORRI = (() => { const o = [...LINHA_C]; const f = LINHA_C[LINHA_C.length - 1], i0 = LINHA_C[0];
  for (let k = 1; k < 10; k++) { const a = Math.PI / 2 - k / 10 * Math.PI; o.push(V(f.x + .16 * Math.cos(a), f.y - .16 + .16 * Math.sin(a))); }
  [...LINHA_C].reverse().forEach(p => o.push(V(p.x, p.y - .32)));
  for (let k = 1; k < 10; k++) { const a = -Math.PI / 2 - k / 10 * Math.PI; o.push(V(i0.x + .16 * Math.cos(a), i0.y - .16 + .16 * Math.sin(a))); } return o; })();
const CORRIMAO = [-1, 1].map(s => tuboLaco(LACO_CORRI, s * .62, .05, MAT_CORRI));
const VIDROS = [-1, 1].map(s => { const sh = new THREE.Shape(); sh.moveTo(LINHA_C[0].x, LINHA_C[0].y - .36); LINHA_C.forEach(p => sh.lineTo(p.x, p.y - .36));
  for (let k = LINHA_C.length - 1; k >= 0; k--) { const p = LINHA_C[k]; sh.lineTo(p.x, yCima(Math.max(-XE, Math.min(XE, p.x))) + OFS + .02); }
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .02, bevelEnabled: false }), MAT_VIDRO); m.position.z = s * .62 - .01; add(m); return m; });
const CLC = [0]; for (let k = 1; k <= LACO_CORRI.length; k++) CLC.push(CLC[k - 1] + LACO_CORRI[k % LACO_CORRI.length].distanceTo(LACO_CORRI[k - 1]));
const noCorri = u => { const d = (((u % 1) + 1) % 1) * CLC[CLC.length - 1]; let k = 0; while (CLC[k + 1] < d) k++; const a = LACO_CORRI[k], b = LACO_CORRI[(k + 1) % LACO_CORRI.length], f = (d - CLC[k]) / ((CLC[k + 1] - CLC[k]) || 1); return V(lerp(a.x, b.x, f), lerp(a.y, b.y, f)); };
const MARCAS = [...Array(28)].map(() => add(new THREE.Mesh(new THREE.BoxGeometry(.1, .102, .03), M(0xffffff))));
// ---- gente com sacola ----
const boneco = (cor) => { const g = new THREE.Group(); const c = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.14, .3, 4, 10), M(cor))); c.position.y = .3; g.add(c);
  const h = sombra(new THREE.Mesh(new THREE.SphereGeometry(.13, 14, 10), M(0xe0ac80))); h.position.y = .66; g.add(h);
  const cab = sombra(new THREE.Mesh(new THREE.SphereGeometry(.135, 14, 10, 0, 6.3, 0, 1.4), M(0x2b1d14))); cab.position.y = .68; g.add(cab); return g; };
const GENTE = [0xd64545, 0x2f7fd6, 0x2f9e5f, 0xe0a030, 0x8a5ad6].map((c, k) => { const g = boneco(c); g.scale.setScalar(2.1); add(g);
  const sac = sombra(new THREE.Mesh(new THREE.BoxGeometry(.13, .15, .06), M([0xf2b84b, 0xe86a5c, 0x4fa3d9, 0xc77dd9, 0x5cbf7a][k]))); sac.position.set(.05, .2, .19); g.add(sac); return g; });
const SUOR = [...Array(8)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.045, 6, 4), new THREE.MeshBasicMaterial({ color: 0x8fd0ff }))));
// sapato (fala do vão)
const MAT_TENIS = M(0xd8342c, { roughness: .6 });
const TENIS = new THREE.Group(); add(TENIS);
{ const s = sombra(new THREE.Mesh(new THREE.BoxGeometry(.3, .09, .12), MAT_TENIS)); s.position.y = .045; TENIS.add(s); const sola = new THREE.Mesh(new THREE.BoxGeometry(.31, .025, .125), M(0xf4f4f0)); sola.position.y = .012; TENIS.add(sola);
  const perna = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .7, 10), M(0x3a5a8a))); perna.position.set(-.06, .43, 0); TENIS.add(perna); }
const PERIGO = new THREE.Mesh(new THREE.PlaneGeometry(.5, .5), new THREE.MeshBasicMaterial({ color: 0xff2020, transparent: true, opacity: 0, depthWrite: false })); PERIGO.position.set(XE - .3, HS + .05, .5); add(PERIGO);
const BRILHOS = [...Array(10)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.1, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
// ---- MUNDO DESTE VÍDEO: shopping por dentro, piso de mármore brilhante, luzes no teto, claraboia, plantas ----
S.background = new THREE.Color(0xfbe9cf); S.fog = new THREE.Fog(0xfbe9cf, 22, 60);
sol.color.setHex(0xfff0dc); sol.intensity = 2.0; sol.position.set(4, 14, 9); hemi.color.setHex(0xfff2e0); hemi.groundColor.setHex(0xc9b9a0); hemi.intensity = 1.2;
bx(-14, 14, 8, 8.3, ZFU, ZF, mats(M(0xf4efe6)));                                                                  // teto
for (let k = 0; k < 7; k++) bx(-12 + k * 4, -11 + k * 4, 7.6, 8.0, -4.5, 0, new THREE.MeshStandardMaterial({ color: 0xcfeaff, emissive: 0xbfe2ff, emissiveIntensity: .9 }));   // claraboias
for (let k = 0; k < 18; k++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .05, 16), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3d6, emissiveIntensity: 1.6 }));
  l.position.set(-13 + (k % 9) * 3.2, k < 9 ? 7.97 : 2.68, -1.5 - (k % 2) * 2.5); add(l); }
const vaso = (x, z) => { const g = new THREE.Group(); g.position.set(x, .07, z); add(g); const v = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.4, .3, .7, 14), M(0xf4f4f0, { roughness: .3 }))); v.position.y = .35; g.add(v);
  for (let q = 0; q < 7; q++) { const f = sombra(new THREE.Mesh(new THREE.ConeGeometry(.12, 1.4, 5), M(0x2f8a4a))); f.position.set(Math.cos(q) * .15, 1.2, Math.sin(q) * .15); f.rotation.set(Math.sin(q * 2) * .5, 0, Math.cos(q * 3) * .5); g.add(f); } };
vaso(-7, -.2); vaso(1.6, -2.6); vaso(7.5, -.4);
bx(-14, -6, 3.07, 4.1, -3.05, -2.95, new THREE.MeshStandardMaterial({ color: 0xbfe6f5, transparent: true, opacity: .3 }));   // guarda-corpo de vidro do piso de cima
bx(5.3, 14, 3.07, 4.1, -.05, .05, new THREE.MeshStandardMaterial({ color: 0xbfe6f5, transparent: true, opacity: .3 }));
const NUVENS = [];
