// ---------- CAIXA D'ÁGUA (cena escrita à mão, 30/11) · casa cortada na frente (z = 0), caixa cortada ao meio para ver a água ----------
R.toneMappingExposure = 1.08;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const box = (x0, x1, y0, y1, z0, z1, mat) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return add(m); };
const tex = (cv, rx, ry) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
// ---- texturas: tijolo (corte da parede), azulejo, piso, asfalto ----
const tijC = document.createElement('canvas'); tijC.width = tijC.height = 256; { const x = tijC.getContext('2d'); x.fillStyle = '#c9b9a0'; x.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 4; c++) { x.fillStyle = ['#b5532f', '#c2603a', '#a94a2a'][(r + c) % 3]; x.fillRect(c * 64 + (r % 2) * 32 - 30, r * 32 + 2, 60, 28); } }
const azC = document.createElement('canvas'); azC.width = azC.height = 256; { const x = azC.getContext('2d'); x.fillStyle = '#9fb6bf'; x.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { x.fillStyle = (r + c) % 2 ? '#e4f1f5' : '#f2f9fb'; x.fillRect(c * 64 + 2, r * 64 + 2, 60, 60); } }
const MAT_PINT = M(0xf1e7d2, { roughness: .9 }), MAT_TIJ = new THREE.MeshStandardMaterial({ map: tex(tijC, 1, 3), roughness: 1 });
const MAT_AZ = new THREE.MeshStandardMaterial({ map: tex(azC, 3, 3), roughness: .35 }), MAT_CONC = M(0xb8bab8), MAT_PISO = M(0xd8c7ad, { roughness: .5 });
// ---- terreno ----
const gramaC = document.createElement('canvas'); gramaC.width = gramaC.height = 256; { const x = gramaC.getContext('2d'); x.fillStyle = '#5fae3c'; x.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 900; k++) { x.fillStyle = ['#4f9c31', '#6cbd45', '#7fc957', '#56a537'][k % 4]; x.globalAlpha = .5; x.beginPath(); x.arc(hs(k) * 256, hs(k + 50) * 256, 2 + hs(k + 9) * 6, 0, 6.3); x.fill(); } }
chao.material = new THREE.MeshStandardMaterial({ map: tex(gramaC, 12, 12), roughness: 1 });
const ASF = box(5.2, 14, 0, .04, -12, 6, M(0x4a4d52, { roughness: .95 })); const CALC = box(4.2, 5.2, 0, .12, -12, 6, M(0xc9c4ba));
for (let k = 0; k < 6; k++) box(9.4, 9.6, .041, .045, -10 + k * 3, -8.6 + k * 3, M(0xf4f1e6));
// ---- casa cortada: piso, paredes de fundo e laterais, laje ----
const HX0 = -2.3, HX1 = 1.7, HZ = -2.4, HH = 2.6, LJ = .25;
box(HX0, HX1, 0, .08, HZ, 0, MAT_PISO);
box(HX0, HX1, .08, HH, HZ, HZ + .18, [MAT_PINT, MAT_PINT, MAT_PINT, MAT_PINT, MAT_AZ, MAT_PINT]);
box(HX0, HX0 + .18, .08, HH, HZ, 0, [MAT_PINT, MAT_AZ, MAT_PINT, MAT_PINT, MAT_TIJ, MAT_PINT]);
box(HX1 - .18, HX1, .08, HH, HZ, 0, [MAT_PINT, MAT_PINT, MAT_PINT, MAT_PINT, MAT_TIJ, MAT_PINT]);
box(-.15, 0, .08, HH, HZ, -.9, [MAT_PINT, MAT_PINT, MAT_PINT, MAT_PINT, MAT_TIJ, MAT_PINT]);           // parede do banheiro
const LAJE = box(HX0 - .1, HX1 + .1, HH, HH + LJ, HZ - .05, .05, [MAT_CONC, MAT_CONC, M(0xa9aaa6), MAT_CONC, M(0x9c9e9c), MAT_CONC]);
const TOPO = HH + LJ;                                     // altura de cima da laje
// muretinha da laje e janela
box(HX0 - .1, HX1 + .1, TOPO, TOPO + .3, HZ - .05, HZ + .1, MAT_PINT);
{ const j = add(new THREE.Mesh(new THREE.BoxGeometry(.9, .8, .03), new THREE.MeshStandardMaterial({ color: 0xa9dcff, emissive: 0x6fb8ef, emissiveIntensity: .5 }))); j.position.set(.85, 1.6, HZ + .2); }
// sofá na sala
box(.3, 1.4, .08, .5, HZ + .25, HZ + .9, M(0x2e6db3)); box(.3, 1.4, .5, .95, HZ + .2, HZ + .4, M(0x285f9c));
// ---- chuveiro no banheiro ----
const CROMO = M(0xd5d9dd, { metalness: .85, roughness: .22, flatShading: false });
const XCH = -1.2, YCH = 2.15, ZCH = -1.3;
const CHUV = new THREE.Group(); CHUV.position.set(XCH, YCH, ZCH); add(CHUV);
{ const b = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.2, .12, .12, 20), M(0xf4f4f0))); CHUV.add(b); const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .45, 8), CROMO)); c.position.y = .27; CHUV.add(c); }
box(XCH - .45, XCH + .45, .08, .11, ZCH - .45, ZCH + .45, M(0x8fc6dd, { roughness: .3 }));
// ---- rua: torneira pública, relógio (hidrômetro) no muro ----
const XR = 3.9;
box(XR - .35, XR + .35, 0, 1.0, -.95, -.65, MAT_PINT);
const RELOGIO = new THREE.Group(); RELOGIO.position.set(XR, .55, -.6); add(RELOGIO);
{ const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .12, 20), M(0x2f2f33))); c.rotation.x = Math.PI / 2; RELOGIO.add(c);
  const v = new THREE.Mesh(new THREE.CircleGeometry(.1, 20), M(0xeaf3f7, { emissive: 0x99c2d6, emissiveIntensity: .3 })); v.position.z = .065; RELOGIO.add(v);
  const p = new THREE.Mesh(new THREE.BoxGeometry(.012, .08, .005), M(0xd8342c)); p.position.set(0, .02, .07); RELOGIO.add(p); RELOGIO.userData.p = p; }
const TORN = new THREE.Group(); TORN.position.set(4.7, 0, .4); add(TORN);
{ const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 1.1, 10), M(0x8a8f96))); p.position.y = .55; TORN.add(p);
  const b = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.04, .03, .25, 10), CROMO)); b.rotation.z = Math.PI / 2; b.position.set(-.12, 1.0, 0); TORN.add(b);
  const bc = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .1, 8), CROMO)); bc.position.set(-.24, .95, 0); TORN.add(bc); }
// ---- canos (PVC translúcido para ver a água correndo dentro) ----
const MAT_CANO = new THREE.MeshStandardMaterial({ color: 0xf2f2ee, transparent: true, opacity: .5, roughness: .3, depthWrite: false });
const MAT_CANO_E = new THREE.MeshStandardMaterial({ color: 0x3b8f3a, transparent: true, opacity: .55, roughness: .3, depthWrite: false });
const MAT_CANO_L = new THREE.MeshStandardMaterial({ color: 0xff8a1f, roughness: .35 });
const trecho = pts => { const c = new THREE.CurvePath(); for (let k = 1; k < pts.length; k++) c.add(new THREE.LineCurve3(pts[k - 1], pts[k])); return c; };
const NTUB = 120, RAD = 10;
const cano = (pts, r, mat) => { const m = add(new THREE.Mesh(new THREE.TubeGeometry(trecho(pts), NTUB, r, RAD, false), mat)); m.userData.pts = pts; return m; };
const cresce = (m, f) => { m.visible = f > .005; m.geometry.setDrawRange(0, Math.floor(cl(f) * NTUB) * RAD * 6); };
// caixa: no chão (falas 2–3) e na laje (4 em diante)
const RC = .78, HC = 1.0, ZC = -1.15;
const XC_CHAO = 2.85, XC_LAJE = .2;
const P_CHAO = [V(XC_CHAO - .3, .12, ZC), V(XC_CHAO - .3, .12, ZC + .6), V(HX1 + .05, .12, ZC + .6), V(-.25, .12, ZC + .6), V(-.25, .12, ZCH), V(XCH + .25, .12, ZCH), V(XCH + .25, YCH + .35, ZCH), V(XCH, YCH + .35, ZCH), V(XCH, YCH + .05, ZCH)];
const P_SAIDA = [V(XC_LAJE - .45, TOPO + .1, ZC), V(XCH, TOPO + .1, ZC), V(XCH, TOPO + .1, ZCH), V(XCH, YCH + .05, ZCH)];
const P_ENTRADA = [V(XR - .2, .55, -.6), V(HX1 + .22, .55, -.6), V(HX1 + .22, TOPO + .85, -.6), V(XC_LAJE + .55, TOPO + .85, -.6), V(XC_LAJE + .55, TOPO + .85, ZC + .05)];
const P_LADRAO = [V(XC_LAJE - .5, TOPO + .76, ZC - .25), V(HX0 - .35, TOPO + .76, ZC - .25), V(HX0 - .35, TOPO + .55, ZC - .25)];
const CANO_CHAO = cano(P_CHAO, .045, MAT_CANO), CANO_SAIDA = cano(P_SAIDA, .05, MAT_CANO), CANO_ENT = cano(P_ENTRADA, .05, MAT_CANO_E), CANO_LADRAO = cano(P_LADRAO, .055, MAT_CANO_L);
// registro (fala 12): corpo + manopla vermelha
const REG = new THREE.Group(); REG.position.set(-.55, TOPO + .1, ZC); add(REG);
const MAT_REG = M(0xd8342c, { roughness: .5 });
{ const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, .22, 14), CROMO)); c.rotation.z = Math.PI / 2; REG.add(c); const h = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .18, 8), CROMO)); h.position.y = .15; REG.add(h); }
const MANOPLA = sombra(new THREE.Mesh(new THREE.BoxGeometry(.34, .05, .08), MAT_REG)); MANOPLA.position.y = .25; REG.add(MANOPLA);
// ---- a caixa d'água (azul, cortada ao meio) ----
const CAIXA = new THREE.Group(); add(CAIXA);
const MAT_CX = new THREE.MeshStandardMaterial({ color: 0x2f6fd0, roughness: .45, side: THREE.DoubleSide }), MAT_CX_CORTE = M(0x1d4f9e);
{ const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(RC, RC * .88, HC, 40, 1, true, Math.PI / 2, Math.PI), MAT_CX)); p.position.y = HC / 2; CAIXA.add(p);
  const f = new THREE.Mesh(new THREE.CircleGeometry(RC * .88, 40, 0, Math.PI), MAT_CX); f.rotation.x = -Math.PI / 2; f.rotation.z = Math.PI; f.position.y = .01; CAIXA.add(f);
  [-1, 1].forEach(s => { const b = sombra(new THREE.Mesh(new THREE.BoxGeometry(.05, HC, .04), MAT_CX_CORTE)); b.position.set(s * (RC * .94), HC / 2, 0); b.rotation.z = s * .06; CAIXA.add(b); });
  const aro = new THREE.Mesh(new THREE.TorusGeometry(RC, .035, 8, 40, Math.PI), MAT_CX_CORTE); aro.rotation.x = Math.PI / 2; aro.rotation.z = Math.PI; aro.position.y = HC; CAIXA.add(aro); }
const MAT_CX_LUZ = new THREE.MeshBasicMaterial({ color: 0xffb21f, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
const CX_LUZ = new THREE.Mesh(new THREE.CylinderGeometry(RC + .06, RC * .88 + .06, HC + .08, 40, 1, true, Math.PI / 2, Math.PI), MAT_CX_LUZ); CX_LUZ.position.y = HC / 2; CAIXA.add(CX_LUZ);
// água: meio cilindro + face do corte
const MAT_AGUA = new THREE.MeshStandardMaterial({ color: 0x3a9be0, transparent: true, opacity: .78, roughness: .1, metalness: .1 });
const AGUA = new THREE.Group(); CAIXA.add(AGUA);
{ const a = new THREE.Mesh(new THREE.CylinderGeometry(RC * .93, RC * .86, 1, 40, 1, false, Math.PI / 2, Math.PI), MAT_AGUA); a.position.y = .5; AGUA.add(a);
  const c = new THREE.Mesh(new THREE.PlaneGeometry(RC * 1.8, 1), MAT_AGUA); c.position.set(0, .5, 0); AGUA.add(c); }
// tampa
const TAMPA = new THREE.Group(); CAIXA.add(TAMPA);
{ const t = sombra(new THREE.Mesh(new THREE.CylinderGeometry(RC + .06, RC + .06, .07, 40), M(0x2a63bd))); TAMPA.add(t); const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.22, .25, .06, 24), M(0x2459ab))); p.position.y = .06; TAMPA.add(p); }
// boia: haste presa na entrada + bola laranja
const MAT_BOIA = M(0xff8a1f, { roughness: .45 });
const BOIA = new THREE.Group(); add(BOIA);                 // pivô na boca da entrada (posição atualizada no aplica)
{ const h = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .55, 8), CROMO)); h.rotation.z = Math.PI / 2; h.position.x = -.3; BOIA.add(h);
  const b = sombra(new THREE.Mesh(new THREE.SphereGeometry(.14, 20, 14), MAT_BOIA)); b.position.x = -.62; BOIA.add(b);
  const v = sombra(new THREE.Mesh(new THREE.BoxGeometry(.1, .12, .12), CROMO)); BOIA.add(v); }
// ---- boneco (sem rosto) e baldes ----
const boneco = cor => { const g = new THREE.Group(); const c = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.14, .3, 4, 10), M(cor))); c.position.y = .3; g.add(c);
  const h = sombra(new THREE.Mesh(new THREE.SphereGeometry(.13, 14, 10), M(0xe0ac80))); h.position.y = .66; g.add(h);
  const cab = sombra(new THREE.Mesh(new THREE.SphereGeometry(.135, 14, 10, 0, 6.3, 0, 1.4), M(0x2b1d14))); cab.position.y = .68; g.add(cab); add(g); return g; };
const BONECO = boneco(0x2f7fd6); BONECO.scale.setScalar(2.1);
const balde = () => { const b = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.17, .13, .28, 16), M(0x9aa0a6, { metalness: .5, roughness: .35 }))); add(b); const a = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .02, 16), MAT_AGUA); a.position.y = .1; b.add(a); return b; };
const BALDES = [balde(), balde()];
const SUOR = [...Array(5)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.04, 6, 4), new THREE.MeshBasicMaterial({ color: 0x8fd0ff }))));
// ---- partículas: gotas, folhas, mosquitos, brilhos ----
const gota = (c, r) => add(new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .4, roughness: .2 })));
const GOTAS = [...Array(90)].map(() => gota(0x3aa4ff, .04));
const FOLHAS = [...Array(6)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.16, .012, .09), M([0x6aa83a, 0xb58a2a, 0x8fbf3c][k % 3]))); return add(m); });
const MOSQ = [...Array(3)].map(() => { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.CapsuleGeometry(.025, .1, 3, 6), M(0x1d1d1f)); c.rotation.z = Math.PI / 2; g.add(c);
  for (let q = 0; q < 6; q++) { const r = new THREE.Mesh(new THREE.BoxGeometry(.015, .012, .016), M(0xffffff)); r.position.x = -.05 + q * .02; g.add(r); }
  const asas = [-1, 1].map(s => { const a = new THREE.Mesh(new THREE.PlaneGeometry(.12, .05), new THREE.MeshBasicMaterial({ color: 0xdfefff, transparent: true, opacity: .7, side: THREE.DoubleSide })); a.position.z = s * .05; g.add(a); return a; });
  g.userData.asas = asas; g.scale.setScalar(1.6); add(g); return g; });
const BRILHOS = [...Array(12)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.07, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
// ---- cenário: árvores, casa vizinha, montanhas, nuvens ----
const arvore = (x, z, k, e = 1) => { const g = new THREE.Group(); g.position.set(x, 0, z);
  const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.14, .2, 1.3, 7), M(0x7a5532))); tr.position.y = .65; g.add(tr);
  if (k % 4 === 0) { [0, 1, 2].forEach(q => { const c = sombra(new THREE.Mesh(new THREE.ConeGeometry(1.1 - q * .25, 1.4, 8), M(0x2f7a3a))); c.position.y = 1.5 + q * .7; g.add(c); }); }
  else { [0, 1, 2].forEach(q => { const co = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.75 + hs(k + q) * .35, 1), M([0x58a83c, 0x6cbb44, 0x4c9a38][(k + q) % 3]))); co.position.set((q - 1) * .45, 1.9 + (q === 1 ? .45 : 0), hs(k * 3 + q) * .3); g.add(co); }); }
  g.scale.setScalar(e * (1.1 + hs(k + 5) * .7)); g.rotation.y = hs(k) * 6; add(g); };
for (let k = 0; k < 26; k++) arvore((hs(k) - .5) * 40, -6 - hs(k + 9) * 18, k);
for (let k = 0; k < 4; k++) arvore(-4.5 - hs(k) * 6, -1 - hs(k + 3) * 2, k + 30, .9);
for (let k = 0; k < 14; k++) { const a = Math.PI + (k / 13 - .5) * 2.6, r = 62 + hs(k + 2) * 10; const m = new THREE.Mesh(new THREE.ConeGeometry(9 + hs(k) * 7, 10 + hs(k + 1) * 9, 6), M(k % 2 ? 0x9fb8c9 : 0x8faabd)); m.position.set(Math.sin(a) * r, 4, Math.cos(a) * r); add(m); }
const NUVENS = [...Array(7)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 5; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1 + hs(k * 7 + q) * .8, 1), M(0xffffff, { roughness: 1 })); b.position.set(q * 1.3 - 2.6, hs(k + q) * .6, hs(q * 3 + k) * .8); g.add(b); }
  g.position.set(-25 + k * 8, 15 + hs(k) * 4, -24 - hs(k + 4) * 8); add(g); return g; });
