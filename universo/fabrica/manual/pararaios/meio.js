// ---------- PARA-RAIOS (cena escrita à mão, 30/11) · prédio de 4 andares sem a fachada da frente; chão cortado na frente para ver o aterramento ----------
chao.visible = false; R.toneMappingExposure = 1.05;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const BX = 3, BZ = 1.4, AND = 1.5, HB = 6, ZC = 2.1;           // meia largura, meia profundidade, pé-direito, altura, face do corte do chão
// ---- terreno em bloco com corte na frente ----
const soloC = document.createElement('canvas'); soloC.width = 256; soloC.height = 512; { const x = soloC.getContext('2d');
  [[0, 120, '#8a5a36'], [120, 300, '#a86b3e'], [300, 400, '#7d5a3c'], [400, 512, '#6e6a64']].forEach(([a, b, c]) => { x.fillStyle = c; x.fillRect(0, a, 256, b - a); });
  for (let k = 0; k < 500; k++) { const y = hs(k) * 512; x.fillStyle = `rgba(0,0,0,${.06 + hs(k + 1) * .1})`; x.beginPath(); x.arc(hs(k * 3) * 256, y, 1.5 + hs(k + 7) * (y > 400 ? 7 : 3), 0, 6.3); x.fill(); }
  x.fillStyle = '#5aa63c'; x.fillRect(0, 0, 256, 10); }
const soloT = new THREE.CanvasTexture(soloC); soloT.colorSpace = THREE.SRGBColorSpace; soloT.wrapS = THREE.RepeatWrapping; soloT.repeat.set(6, 1);
const PROF = 4.5;
{ const b = new THREE.Mesh(new THREE.BoxGeometry(60, PROF, 60), [M(0x8a5a36), M(0x8a5a36), M(0x6cbf45), M(0x8a5a36), new THREE.MeshStandardMaterial({ map: soloT, roughness: 1 }), M(0x8a5a36)]);
  b.position.set(0, -PROF / 2, ZC - 30); b.receiveShadow = true; add(b); }
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(200, 120), M(0x6cbf45)); g.rotation.x = -Math.PI / 2; g.position.set(0, -.01, -80); g.receiveShadow = true; add(g); }
// ---- prédio ----
const MAT_FACH = M(0xd9d4ca, { roughness: .9 }), MAT_LAJE = M(0xa9aaa6), MAT_PINT = M(0xf1ece0, { roughness: .9 }), MAT_CORTE = M(0x9a9b97);
const caixa = (x0, x1, y0, y1, z0, z1, mat) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return add(m); };
for (let k = 0; k <= 4; k++) caixa(-BX, BX, k * AND - .1, k * AND + (k === 4 ? .18 : .1), -BZ, BZ, [MAT_LAJE, MAT_LAJE, MAT_LAJE, MAT_LAJE, MAT_CORTE, MAT_LAJE]);
caixa(-BX, -BX + .2, 0, HB, -BZ, BZ, [MAT_FACH, MAT_PINT, MAT_FACH, MAT_FACH, MAT_CORTE, MAT_FACH]); caixa(BX - .2, BX, 0, HB, -BZ, BZ, [MAT_PINT, MAT_FACH, MAT_FACH, MAT_FACH, MAT_CORTE, MAT_FACH]);
caixa(-BX, BX, 0, HB, -BZ, -BZ + .2, [MAT_FACH, MAT_FACH, MAT_FACH, MAT_FACH, MAT_PINT, MAT_FACH]);
caixa(-BX - .05, BX + .05, HB + .18, HB + .45, -BZ - .05, -BZ + .1, MAT_FACH); caixa(-BX - .05, -BX + .1, HB + .18, HB + .45, -BZ, BZ, MAT_FACH); caixa(BX - .1, BX + .05, HB + .18, HB + .45, -BZ, BZ, MAT_FACH);   // platibanda
// janelas nas laterais
for (let a = 0; a < 4; a++) for (const s of [-1, 1]) { const j = new THREE.Mesh(new THREE.BoxGeometry(.02, .7, 1), new THREE.MeshStandardMaterial({ color: 0x9fd4f5, emissive: 0x5aa8e0, emissiveIntensity: .3 })); j.position.set(s * (BX + .01), a * AND + .85, 0); add(j); }
// móveis: TV no 3º andar, sofá, luminária; boneco no 2º
const TV = caixa(.7, 1.7, 3.35, 3.95, -BZ + .22, -BZ + .3, M(0x1d1f22)); const MAT_TELA = new THREE.MeshStandardMaterial({ color: 0x2a6fd0, emissive: 0x2a6fd0, emissiveIntensity: .6 });
const TELA = caixa(.76, 1.64, 3.4, 3.9, -BZ + .3, -BZ + .31, MAT_TELA); caixa(.6, 1.8, 3.1, 3.35, -BZ + .22, -BZ + .55, M(0x7a5532));
caixa(-2.4, -1, 3.1, 3.45, -BZ + .25, -BZ + .9, M(0x3f6fb0)); caixa(-2.4, -1, 3.45, 3.8, -BZ + .22, -BZ + .4, M(0x3f6fb0));
caixa(-2.6, -1.6, 1.6, 1.62, -BZ + .3, .2, M(0xb84a3a)); caixa(1.2, 2.3, 1.6, 2.35, -BZ + .22, -BZ + .7, M(0xe8e2d4));
const MAT_FIO = M(0x2b2b2b);
const FIO = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(1.5, 5.9, -BZ + .22), V(1.5, 4.2, -BZ + .22), V(1.2, 3.9, -BZ + .23)]), 30, .025, 6), MAT_FIO); add(FIO);
const FIO2 = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(1.2, 3.35, -BZ + .22), V(.9, 3.05, -BZ + .22), V(-1.4, 3.05, -BZ + .22), V(-1.6, 2.2, -BZ + .22), V(-1.6, 1.6, -BZ + .22)]), 40, .025, 6), MAT_FIO); add(FIO2);
const boneco = cor => { const g = new THREE.Group(); const c = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.14, .3, 4, 10), M(cor))); c.position.y = .3; g.add(c);
  const h = sombra(new THREE.Mesh(new THREE.SphereGeometry(.13, 14, 10), M(0xe0ac80))); h.position.y = .66; g.add(h);
  const cab = sombra(new THREE.Mesh(new THREE.SphereGeometry(.135, 14, 10, 0, 6.3, 0, 1.4), M(0x2b1d14))); cab.position.y = .68; g.add(cab); g.scale.setScalar(1.45); add(g); return g; };
const PESSOA = boneco(0x2f9a5a); PESSOA.position.set(-.6, 1.6, -.1);
// rachadura na parede do fundo, fogo, faíscas
const MAT_RACHA = new THREE.MeshBasicMaterial({ color: 0x1b1b1b });
const RACHA = new THREE.Group(); for (let k = 0; k < 10; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.05, .2, .01), MAT_RACHA); m.position.set((k % 2 ? 1 : -1) * .05, -k * .17, 0); m.rotation.z = (k % 2 ? 1 : -1) * .5; RACHA.add(m); } RACHA.position.set(1.9, 5.85, -BZ + .21); add(RACHA);
const FOGO = [...Array(14)].map((_, k) => add(new THREE.Mesh(new THREE.ConeGeometry(.09 + hs(k) * .06, .35 + hs(k + 1) * .2, 6), new THREE.MeshBasicMaterial({ color: k % 3 ? 0xff8a1f : 0xffd23a, transparent: true, opacity: .9 }))));
const FAISCA = [...Array(24)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.04, 0), new THREE.MeshBasicMaterial({ color: 0xfff2a0 }))));
// ---- para-raios: captor, descidas, hastes de aterramento, malha ----
const MAT_CROMO = M(0xd5d9dd, { metalness: .85, roughness: .22, flatShading: false }), MAT_COBRE = M(0xd27a3a, { metalness: .7, roughness: .3, flatShading: false });
const CAPTOR = new THREE.Group(); { const b = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.12, .16, .14, 12), MAT_CROMO)); b.position.y = .07; CAPTOR.add(b);
  const h = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.04, .05, 1.3, 10), MAT_CROMO)); h.position.y = .79; CAPTOR.add(h);
  const p = sombra(new THREE.Mesh(new THREE.ConeGeometry(.06, .26, 10), MAT_CROMO)); p.position.y = 1.57; CAPTOR.add(p); } CAPTOR.position.set(0, HB + .18, 0); add(CAPTOR);
const PONTA = V(0, HB + .18 + 1.7, 0);
const XD = BX + .06, ZD = BZ + .06;
const HD = HB + .22; const DESCIDAS = [-1, 1].map(s => { const m = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, HD, 8), MAT_COBRE)); m.position.set(s * XD, HD / 2, ZD); return add(m); });
const PES = [-1, 1].map(s => { const m = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, 1, 8), MAT_COBRE)); return add(m); });       // trecho enterrado até a haste
const HASTES = [-1, 1].map(s => { const m = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 2.6, 10), MAT_COBRE)); m.position.set(s * XD, -1.55, ZC - .03); return add(m); });
const LIGA = [];    // cabo do captor até as descidas, pelo telhado (faz parte da malha simples)
const MALHA = []; const cabo = (a, b) => { const m = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, 1, 8), MAT_COBRE)); m.userData = { a, b }; add(m); return m; };
const YT = HB + .5;
[[V(-XD, YT, ZD), V(XD, YT, ZD)], [V(-XD, YT, -ZD), V(XD, YT, -ZD)], [V(-XD, YT, -ZD), V(-XD, YT, ZD)], [V(XD, YT, -ZD), V(XD, YT, ZD)], [V(-XD, HB + .22, 0), V(XD, HB + .22, 0)], [V(-1.5, HB + .22, -ZD), V(-1.5, HB + .22, ZD)], [V(1.5, HB + .22, -ZD), V(1.5, HB + .22, ZD)]].forEach(([a, b]) => MALHA.push(cabo(a, b)));
const LIGA_CAP = [cabo(V(0, HB + .22, 0), V(-XD, HB + .22, 0)), cabo(V(0, HB + .22, 0), V(XD, HB + .22, 0)), cabo(V(-XD, HB + .22, 0), V(-XD, HB + .22, ZD)), cabo(V(XD, HB + .22, 0), V(XD, HB + .22, ZD))];
const MINI = [[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([sx, sz]) => { const g = new THREE.Group(); const h = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.03, .035, .55, 8), MAT_CROMO)); h.position.y = .27; g.add(h);
  const p = sombra(new THREE.Mesh(new THREE.ConeGeometry(.045, .16, 8), MAT_CROMO)); p.position.y = .62; g.add(p); g.position.set(sx * XD, YT, sz * ZD); add(g); return g; });
// ---- raios: caminho em ziguezague (tubo branco + brilho) ----
const MAT_RAIO = new THREE.MeshBasicMaterial({ color: 0xfffbe0 }), MAT_HALO = new THREE.MeshBasicMaterial({ color: 0xbfd8ff, transparent: true, opacity: .35, depthWrite: false });
const raio = (pts, sem) => { const P = []; for (let k = 0; k < pts.length - 1; k++) { const a = pts[k], b = pts[k + 1], n = Math.max(3, Math.round(a.distanceTo(b) / .9));
    for (let q = 0; q < n; q++) { const f = q / n, p = new THREE.Vector3().lerpVectors(a, b, f); if (q > 0) p.add(V((hs(sem + k * 31 + q) - .5) * .9, 0, (hs(sem + k * 17 + q * 3) - .5) * .5)); P.push(p); } }
  P.push(pts[pts.length - 1]); const c = new THREE.CatmullRomCurve3(P, false, 'catmullrom', .1);
  const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.TubeGeometry(c, P.length * 4, .055, 6), MAT_RAIO)); g.add(new THREE.Mesh(new THREE.TubeGeometry(c, P.length * 4, .2, 6), MAT_HALO)); g.visible = false; add(g); return g; };
const RAIOS = {
  canto: raio([V(1.9, 17, -.6), V(1.5, HB + .18, -BZ + .3)], 3),
  longe: raio([V(-3, 32, -48), V(2, 0, -48)], 11),
  desvia: raio([V(3.6, 17, .9), V(2.6, HB + 2.6, .6), PONTA], 21),
  ponta: raio([V(.6, 17, .2), PONTA], 7),
  quina: raio([V(-3.9, 17, 1.1), V(-XD, YT + .05, ZD)], 41),
  quina2: raio([V(3.8, 17, -1.3), V(XD, YT + .65, -ZD)], 53),
  salto: raio([V(XD, .12, ZD), V(2.3, .9, .4)], 61) };
// ---- corrente elétrica: bolinhas amarelas que correm pelo caminho; ondas na terra ----
const CORR = [...Array(60)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.075, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffe14a }))));
const MAT_ONDA = new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, opacity: .8, side: THREE.DoubleSide, depthWrite: false });
const ONDAS = [...Array(8)].map((_, k) => { const m = new THREE.Mesh(new THREE.RingGeometry(.9, 1, 40), MAT_ONDA.clone()); add(m); return m; });
const BOLA = add(new THREE.Mesh(new THREE.SphereGeometry(.25, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffe14a, transparent: true, opacity: .85 })));
// ---- lá fora ----
const arvore = (x, z, k, e = 1) => { const g = new THREE.Group(); g.position.set(x, 0, z);
  const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.14, .2, 1.3, 7), M(0x7a5532))); tr.position.y = .65; g.add(tr);
  [0, 1, 2].forEach(q => { const co = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.75 + hs(k + q) * .35, 1), M([0x58a83c, 0x6cbb44, 0x4c9a38][(k + q) % 3]))); co.position.set((q - 1) * .45, 1.9 + (q === 1 ? .45 : 0), hs(k * 3 + q) * .3); g.add(co); });
  g.scale.setScalar(e * (1.3 + hs(k + 5) * .8)); g.rotation.y = hs(k) * 6; add(g); };
for (let k = 0; k < 22; k++) arvore((hs(k) - .5) * 50, -10 - hs(k + 9) * 22, k);
for (let k = 0; k < 4; k++) arvore(-8 - hs(k) * 6, -2 - hs(k + 3) * 5, k + 30, .9); for (let k = 0; k < 4; k++) arvore(8 + hs(k + 11) * 6, -2 - hs(k + 13) * 5, k + 40, .9);
for (let k = 0; k < 14; k++) { const a = Math.PI + (k / 13 - .5) * 2.6, r = 70 + hs(k + 2) * 10; const m = new THREE.Mesh(new THREE.ConeGeometry(9 + hs(k) * 7, 10 + hs(k + 1) * 9, 6), M(k % 2 ? 0x8aa0b2 : 0x7e95a8)); m.position.set(Math.sin(a) * r, 4, Math.cos(a) * r); add(m); }
const NUVENS = [...Array(8)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 5; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.4 + hs(k * 7 + q) * .9, 1), M(0xffffff, { roughness: 1 })); b.position.set(q * 1.5 - 3, hs(k + q) * .6, hs(q * 3 + k) * .8); g.add(b); }
  g.position.set(-25 + k * 7, 17 + hs(k) * 3, -10 - hs(k + 4) * 14); S.add(g); return g; });
const BRILHOS = [...Array(10)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.12, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
