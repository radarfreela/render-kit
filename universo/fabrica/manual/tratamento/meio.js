// ---------- ESTAÇÃO DE TRATAMENTO DE ÁGUA (cena escrita à mão, 30/11) · tanques cortados na frente (z = 0), água correndo da esquerda (rio) para a direita (cidade) ----------
R.toneMappingExposure = 1.08;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const P2 = (x, y) => new THREE.Vector2(x, y);
const box = (x0, x1, y0, y1, z0, z1, mat, g = MUNDO) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.add(m); return m; };
const tex = (cv, rx, ry) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
const gramaC = document.createElement('canvas'); gramaC.width = gramaC.height = 256; { const x = gramaC.getContext('2d'); x.fillStyle = '#5fae3c'; x.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 900; k++) { x.fillStyle = ['#4f9c31', '#6cbd45', '#7fc957', '#56a537'][k % 4]; x.globalAlpha = .5; x.beginPath(); x.arc(hs(k) * 256, hs(k + 50) * 256, 2 + hs(k + 9) * 6, 0, 6.3); x.fill(); } }
chao.material = new THREE.MeshStandardMaterial({ map: tex(gramaC, 14, 14), roughness: 1 });
// ---- materiais ----
const MAT_CONC = M(0xc4c6c2), MAT_CONC_C = M(0x969894), MAT_FERRO = M(0x5a6068, { metalness: .5, roughness: .4 });
const C_BARRO = new THREE.Color(0x8a6a3e), C_TURVA = new THREE.Color(0x9a8a62), C_CLARA = new THREE.Color(0x8fc4d6), C_LIMPA = new THREE.Color(0x46b2ee);
const aguaMat = c => new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: .62, roughness: .1, depthWrite: false });
// ---- rio ----
const RX0 = -12, RX1 = -7.2;
const MAT_RIO = new THREE.MeshStandardMaterial({ color: 0x6f8a5a, roughness: .15, transparent: true, opacity: .92 });
const RIO = add(new THREE.Mesh(new THREE.PlaneGeometry(RX1 - RX0, 40), MAT_RIO)); RIO.rotation.x = -Math.PI / 2; RIO.position.set((RX0 + RX1) / 2, .03, -14);
box(RX1, RX1 + .25, 0, .2, -34, 6, M(0xa58a62)); box(RX0 - .25, RX0, 0, .2, -34, 6, M(0xa58a62));
// ---- captação: canal com grade ----
const CY = .9;                         // nível da água nos tanques
const tanque = (x0, x1, h, z0 = -2.0) => { const g = new THREE.Group(); add(g); const e = .14;
  const mats = [MAT_CONC, MAT_CONC, MAT_CONC, MAT_CONC, MAT_CONC_C, MAT_CONC];
  box(x0, x1, 0, .12, z0, 0, mats, g); box(x0, x1, 0, h, z0, z0 + e, mats, g); box(x0, x0 + e, 0, h, z0, 0, mats, g); box(x1 - e, x1, 0, h, z0, 0, mats, g);
  const a = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 - 2 * e - .01, 1, -z0 - e - .03), aguaMat(0x8a6a3e)); a.position.set((x0 + x1) / 2, 0, (z0 + e) / 2 - .015); g.add(a);
  g.userData = { x0, x1, h, z0, agua: a, luz: null };
  const l = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 + .1, h + .1, .02), new THREE.MeshBasicMaterial({ color: 0xffb21f, transparent: true, opacity: 0, depthWrite: false })); l.position.set((x0 + x1) / 2, h / 2, z0 + .16); g.add(l); g.userData.luz = l;
  return g; };
const nivel = (g, y, cor) => { const a = g.userData.agua; a.visible = y > .14; a.scale.y = Math.max(.01, y - .12); a.position.y = .12 + a.scale.y / 2; if (cor) a.material.color.copy(cor); };
const CANAL = tanque(RX1 + .25, -5.6, 1.1, -1.4);
const GRADE = new THREE.Group(); GRADE.position.set(-6.7, 0, -.7); add(GRADE);
const MAT_GRADE = M(0x3d434a, { metalness: .6, roughness: .35 });
for (let k = 0; k < 9; k++) { const b = sombra(new THREE.Mesh(new THREE.BoxGeometry(.05, 1.3, .05), MAT_GRADE)); b.position.set(0, .65, -.6 + k * .15); GRADE.add(b); }
{ const t = sombra(new THREE.Mesh(new THREE.BoxGeometry(.08, .08, 1.3), MAT_GRADE)); t.position.y = 1.3; GRADE.add(t); }
// ---- coagulação: câmara de mistura + tanque do produto pingando ----
const COAG = tanque(-5.6, -4.3, 1.3);
const DOSADOR = new THREE.Group(); DOSADOR.position.set(-4.95, 2.1, -1.0); add(DOSADOR);
const MAT_DOS = M(0xf4f4f0, { roughness: .4 });
{ const t = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.38, .38, .8, 20), MAT_DOS)); DOSADOR.add(t); const tp = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.4, .4, .06, 20), M(0x2f6fd0))); tp.position.y = .43; DOSADOR.add(tp);
  const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .5, 8), M(0x9aa0a6))); c.position.y = -.6; DOSADOR.add(c);
  [-.3, .3].forEach(x => { const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 2.1, 6), MAT_FERRO)); p.position.set(x, -1.05, -.2); DOSADOR.add(p); }); }
// ---- floculação: tanque com pás girando ----
const FLOC = tanque(-4.3, -1.6, 1.3);
const MAT_PA = M(0x2f6fd0, { roughness: .45 });
const PAS = [-3.6, -2.3].map(x => { const g = new THREE.Group(); g.position.set(x, .7, -1.0); add(g); const e = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 1.6, 8), MAT_FERRO)); e.position.y = .4; g.add(e);
  const r = new THREE.Group(); g.add(r); for (let k = 0; k < 4; k++) { const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.9, .32, .05), MAT_PA)); p.rotation.y = k * Math.PI / 4; r.add(p); } g.userData.r = r;
  const mo = sombra(new THREE.Mesh(new THREE.BoxGeometry(.3, .25, .3), M(0x2b2d30))); mo.position.y = 1.3; g.add(mo); return g; });
// ---- decantador: tanque comprido ----
const DEC = tanque(-1.6, 2.6, 1.3);
const LODO_D = add(new THREE.Mesh(new THREE.BoxGeometry(2.6 - -1.6 - .3, 1, 1.82), M(0x5a4224))); LODO_D.position.set(.5, 0, -1.0);
// ---- filtro: areia e pedra ----
const FIL = tanque(2.6, 4.6, 1.3);
const MAT_AREIA = M(0xe0c98e), MAT_BRITA = M(0x8d9094), MAT_FUNDO = M(0x5a6068);
const CAMADAS = new THREE.Group(); add(CAMADAS);
{ const brita = box(2.74, 4.46, .12, .38, -1.86, -.03, MAT_BRITA, CAMADAS); const areia = box(2.74, 4.46, .38, .78, -1.86, -.03, MAT_AREIA, CAMADAS);
  for (let k = 0; k < 40; k++) { const p = new THREE.Mesh(new THREE.DodecahedronGeometry(.05 + hs(k) * .03, 0), M([0x7a7d82, 0xa2a5a8][k % 2])); p.position.set(2.8 + hs(k + 1) * 1.6, .16 + hs(k + 2) * .2, -.02); CAMADAS.add(p); }
  for (let k = 0; k < 90; k++) { const p = new THREE.Mesh(new THREE.SphereGeometry(.018, 5, 4), M(0xc9ae6e)); p.position.set(2.78 + hs(k + 7) * 1.64, .42 + hs(k + 8) * .34, -.02); CAMADAS.add(p); } }
const SUJ_FIL = add(new THREE.Mesh(new THREE.BoxGeometry(1.72, .05, 1.82), M(0x6b5226))); SUJ_FIL.position.set(3.6, .8, -.95);
// ---- desinfecção: câmara + dosadores de cloro e flúor ----
const DES = tanque(4.6, 5.9, 1.3);
const frasco = (x, cor) => { const g = new THREE.Group(); g.position.set(x, 2.0, -1.0); add(g); const mat = M(cor, { roughness: .35 }); g.userData.mat = mat;
  const t = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .6, 18), mat)); g.add(t); const tp = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.1, .14, .16, 14), mat)); tp.position.y = .38; g.add(tp);
  const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .55, 8), M(0x9aa0a6))); c.position.y = -.55; g.add(c);
  const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 2.0, 6), MAT_FERRO)); p.position.set(0, -1.0, -.3); g.add(p); return g; };
const CLORO = frasco(4.95, 0x6fcf3a), FLUOR = frasco(5.55, 0xe8eef4);
// ---- bomba, torre (reservatório) e canos para a cidade ----
const MAT_CANO = new THREE.MeshStandardMaterial({ color: 0xf2f2ee, transparent: true, opacity: .45, roughness: .3, depthWrite: false });
const trecho = pts => { const c = new THREE.CurvePath(); for (let k = 1; k < pts.length; k++) c.add(new THREE.LineCurve3(pts[k - 1], pts[k])); return c; };
const NTUB = 100, RAD = 10;
const cano = (pts, r) => add(new THREE.Mesh(new THREE.TubeGeometry(trecho(pts), NTUB, r, RAD, false), MAT_CANO));
const cresce = (m, f) => { m.visible = f > .005; m.geometry.setDrawRange(0, Math.floor(cl(f) * NTUB) * RAD * 6); };
const TX = 8.0, TY0 = 4.6, TH = 2.2, TR = 1.1;
const BOMBA = new THREE.Group(); BOMBA.position.set(6.5, .3, -.6); add(BOMBA);
const MAT_MOTOR = M(0x2f6fb8, { roughness: .4 });
{ const mo = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .55, 18), MAT_MOTOR)); mo.rotation.z = Math.PI / 2; BOMBA.add(mo); const b = box(-.35, .35, -.32, -.2, -.25, .25, M(0x3a3d42), BOMBA); }
const P_FRACO = [V(5.75, .7, -.4), V(6.2, .5, -.4), V(13, .5, -.4)];
const P_SOBE = [V(5.75, .7, -.4), V(6.2, .35, -.6), V(6.8, .35, -.6), V(7.2, .35, -.6), V(7.2, TY0 + .3, -.6), V(TX - .4, TY0 + .3, -.6)];
const P_DESCE = [V(TX + .5, TY0 + .1, -.6), V(TX + .5, .35, -.6), V(13.2, .35, -.6)];
const CANO_FRACO = cano(P_FRACO, .07), CANO_SOBE = cano(P_SOBE, .08), CANO_DESCE = cano(P_DESCE, .08);
const TORRE = new THREE.Group(); add(TORRE);
const MAT_TORRE = new THREE.MeshStandardMaterial({ color: 0xdfe3e6, roughness: .5, side: THREE.DoubleSide });
{ [[-.7, -.7], [.7, -.7], [-.7, .5], [.7, .5]].forEach(([x, z]) => { const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.12, .14, TY0, 10), MAT_CONC)); p.position.set(TX + x, TY0 / 2, -1.1 + z); TORRE.add(p); });
  const f = sombra(new THREE.Mesh(new THREE.CylinderGeometry(TR, TR, .15, 32), MAT_CONC)); f.position.set(TX, TY0, -1.1); TORRE.add(f);
  const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(TR, TR, TH, 32, 1, true, Math.PI / 2, Math.PI), MAT_TORRE)); c.position.set(TX, TY0 + TH / 2, -1.1); TORRE.add(c);
  const tp = sombra(new THREE.Mesh(new THREE.ConeGeometry(TR + .1, .5, 32, 1, false, Math.PI / 2, Math.PI), MAT_TORRE)); tp.position.set(TX, TY0 + TH + .25, -1.1); TORRE.add(tp);
  [-1, 1].forEach(s => { const b = sombra(new THREE.Mesh(new THREE.BoxGeometry(.06, TH, .04), M(0xaab0b4))); b.position.set(TX + s * TR, TY0 + TH / 2, -1.1); TORRE.add(b); }); }
const AGUA_T = add(new THREE.Mesh(new THREE.CylinderGeometry(TR - .05, TR - .05, 1, 32, 1, false, Math.PI / 2, Math.PI), aguaMat(0x46b2ee))); AGUA_T.position.set(TX, 0, -1.1);
const AGUA_TF = add(new THREE.Mesh(new THREE.PlaneGeometry((TR - .05) * 2, 1), aguaMat(0x46b2ee))); AGUA_TF.position.set(TX, 0, -1.1);
// ---- casas da cidade com torneira ----
const CASAS = []; const MAT_TELHA = M(0xc4572f);
[[10.2, 0xf1e7d2], [12.0, 0xe8d6b8], [13.8, 0xdfe6ef]].forEach(([x, cor], k) => { const g = new THREE.Group(); g.position.set(x, 0, -1.6); add(g);
  box(-.7, .7, 0, 1.4, -.7, .7, M(cor), g); const sh = new THREE.Shape([P2(-.85, 0), P2(.85, 0), P2(0, .7)]); const tl = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 1.6, bevelEnabled: false }), MAT_TELHA); tl.position.set(0, 1.4, -.8); g.add(tl);
  box(-.2, .2, 0, .85, .69, .72, M(0x8a5a36), g); box(.3, .6, .6, 1.0, .69, .72, new THREE.MeshStandardMaterial({ color: 0xa9dcff, emissive: 0x6fb8ef, emissiveIntensity: .4 }), g);
  const tn = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .3, 8), M(0xd5d9dd, { metalness: .8, roughness: .25 }))); tn.rotation.x = Math.PI / 2; tn.position.set(-.45, .7, .85); g.add(tn);
  const pia = box(-.7, -.2, .45, .5, .72, 1.1, M(0xd9dfe3), g); CASAS.push(g); });
// ---- partículas ----
const pt = (c, r, o = 1) => add(new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .25, roughness: .5, transparent: o < 1, opacity: o })));
const AGP = [...Array(70)].map(() => pt(0x6fd0ff, .045));
const TERRA = [...Array(60)].map((_, k) => pt(k % 2 ? 0x6b5226 : 0x8a6a3e, .028));
const FLOCOS = [...Array(34)].map(() => pt(0x6b5226, .06));
const MICRO = [...Array(24)].map((_, k) => add(new THREE.Mesh(new THREE.CapsuleGeometry(.04, .1, 3, 6), new THREE.MeshStandardMaterial({ color: k % 2 ? 0x7be04a : 0xc05ae0, emissive: k % 2 ? 0x3a9a1a : 0x7a2aa0, emissiveIntensity: .7 }))));
const DOSE = [...Array(24)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.035, 8, 6), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: .4 }))));
const LIXO = [...Array(10)].map((_, k) => { const g = new THREE.Group(); add(g);
  if (k % 4 === 0) { const f = sombra(new THREE.Mesh(new THREE.BoxGeometry(.3, .02, .16), M(0x6aa83a))); g.add(f); }
  else if (k % 4 === 1) { const gl = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.04, .05, .7, 6), M(0x7a5532))); gl.rotation.z = Math.PI / 2; g.add(gl); }
  else if (k % 4 === 2) { const p = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.07, .22, 4, 8), M(0x8fa7b8))); p.rotation.z = Math.PI / 2; g.add(p); const r = new THREE.Mesh(new THREE.ConeGeometry(.08, .12, 6), M(0x8fa7b8)); r.rotation.z = Math.PI / 2; r.position.x = -.2; g.add(r); }
  else { const b = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .3, 10), new THREE.MeshStandardMaterial({ color: 0xd6eef6, transparent: true, opacity: .75 }))); b.rotation.z = Math.PI / 2; g.add(b); }
  return g; });
const BRILHOS = [...Array(14)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.08, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
// ---- boneco com balde ----
const boneco = cor => { const g = new THREE.Group(); const c = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.14, .3, 4, 10), M(cor))); c.position.y = .3; g.add(c);
  const h = sombra(new THREE.Mesh(new THREE.SphereGeometry(.13, 14, 10), M(0xe0ac80))); h.position.y = .66; g.add(h);
  const cab = sombra(new THREE.Mesh(new THREE.SphereGeometry(.135, 14, 10, 0, 6.3, 0, 1.4), M(0x2b1d14))); cab.position.y = .68; g.add(cab); add(g); return g; };
const BONECO = boneco(0x2f7fd6); BONECO.scale.setScalar(2.2);
const BALDE = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.2, .15, .32, 16), M(0x9aa0a6, { metalness: .5, roughness: .35 }))); add(BALDE);
const AGUA_BALDE = new THREE.Mesh(new THREE.CylinderGeometry(.17, .17, .02, 16), new THREE.MeshStandardMaterial({ color: 0x6f6a3a })); AGUA_BALDE.position.y = .12; BALDE.add(AGUA_BALDE);
// ---- cenário ----
const arvore = (x, z, k, e = 1) => { const g = new THREE.Group(); g.position.set(x, 0, z);
  const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.14, .2, 1.3, 7), M(0x7a5532))); tr.position.y = .65; g.add(tr);
  if (k % 4 === 0) { [0, 1, 2].forEach(q => { const c = sombra(new THREE.Mesh(new THREE.ConeGeometry(1.1 - q * .25, 1.4, 8), M(0x2f7a3a))); c.position.y = 1.5 + q * .7; g.add(c); }); }
  else { [0, 1, 2].forEach(q => { const co = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.75 + hs(k + q) * .35, 1), M([0x58a83c, 0x6cbb44, 0x4c9a38][(k + q) % 3]))); co.position.set((q - 1) * .45, 1.9 + (q === 1 ? .45 : 0), hs(k * 3 + q) * .3); g.add(co); }); }
  g.scale.setScalar(e * (1.1 + hs(k + 5) * .7)); g.rotation.y = hs(k) * 6; add(g); };
for (let k = 0; k < 34; k++) { const x = (hs(k) - .5) * 50, z = -8 - hs(k + 9) * 18; if (x > RX0 - 1 && x < RX1 + 1) continue; arvore(x, z, k); }
for (let k = 0; k < 5; k++) arvore(-13.5 - hs(k) * 3, -2 - hs(k + 3) * 4, k + 40, .9);
for (let k = 0; k < 14; k++) { const a = Math.PI + (k / 13 - .5) * 2.6, r = 62 + hs(k + 2) * 10; const m = new THREE.Mesh(new THREE.ConeGeometry(9 + hs(k) * 7, 10 + hs(k + 1) * 9, 6), M(k % 2 ? 0x9fb8c9 : 0x8faabd)); m.position.set(Math.sin(a) * r, 4, Math.cos(a) * r); add(m); }
const NUVENS = [...Array(7)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 5; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1 + hs(k * 7 + q) * .8, 1), M(0xffffff, { roughness: 1 })); b.position.set(q * 1.3 - 2.6, hs(k + q) * .6, hs(q * 3 + k) * .8); g.add(b); }
  g.position.set(-25 + k * 8, 15 + hs(k) * 4, -26 - hs(k + 4) * 8); add(g); return g; });
