// ---------- TÚNEL (cena escrita à mão, 30/11) · montanha cortada na frente (z = 0); o túnel entra em -z ----------
chao.visible = false;
R.toneMappingExposure = 1.08; hemi.color.setHex(0xd8d2c8); hemi.groundColor.setHex(0x6a5a4a); hemi.intensity = 1.0;
// mundo do túnel: serra de rocha nua num dia nublado e poeirento; dentro, escuro com luz de obra amarela
const ceuTex = (() => { const cv = document.createElement('canvas'); cv.width = 4; cv.height = 256; const x = cv.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#6f7a86'); g.addColorStop(.45, '#a9aaa6'); g.addColorStop(.55, '#d4c3a3'); g.addColorStop(1, '#c9b38f'); x.fillStyle = g; x.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; })();
S.add(new THREE.Mesh(new THREE.SphereGeometry(280, 32, 16), new THREE.MeshBasicMaterial({ map: ceuTex, side: THREE.BackSide, fog: false, depthWrite: false })));
S.fog.color.setHex(0xc9b896); S.fog.near = 90; S.fog.far = 260; sol.color.setHex(0xfff0dc); sol.intensity = 2.1;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const P2 = (x, y) => new THREE.Vector2(x, y);
// ---- medidas ----
const RT = 5, YC = 3, LT = 60, SL = 1.6, NA = 30;           // raio do túnel, centro do arco, comprimento, passo das cambotas
const perfil = (r, n = 28) => { const p = [P2(r, 0), P2(r, YC)]; for (let k = 1; k < n; k++) { const a = Math.PI * k / n; p.push(P2(Math.cos(a) * r, YC + Math.sin(a) * r)); } p.push(P2(-r, YC), P2(-r, 0)); return p; };
const faixa = (r1, r2) => new THREE.Shape([...perfil(r1), ...perfil(r2).reverse()]);
// ---- texturas ----
const tela = (w, h, f) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; f(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
// face da montanha: camadas de rocha (u = x + 45 / 90, v = y + 6 / 34)
const TEX_FACE = tela(1024, 512, (x, w, h) => { const py = y => h - (y + 6) / 34 * h;
  const cam = [[-6, 2, '#6f6a63'], [2, 9, '#8a8279'], [9, 14, '#9c8f7d'], [14, 19, '#a7987f'], [19, 24, '#8d6a48'], [24, 28, '#6a4c30']];
  cam.forEach(([a, b, c]) => { x.fillStyle = c; x.fillRect(0, py(b), w, py(a) - py(b)); });
  for (let k = 0; k < 2600; k++) { const X = hs(k) * w, Y = hs(k + 5) * h, r = 1 + hs(k + 2) * 4; x.fillStyle = `rgba(${hs(k + 9) > .5 ? '30,26,22' : '230,220,205'},${.08 + hs(k + 1) * .14})`; x.beginPath(); x.ellipse(X, Y, r * 1.6, r, hs(k + 4) * 3, 0, 6.3); x.fill(); }
  x.strokeStyle = 'rgba(40,34,28,.35)'; x.lineWidth = 2; for (let k = 0; k < 40; k++) { x.beginPath(); let X = hs(k) * w, Y = hs(k + 3) * h; x.moveTo(X, Y); for (let q = 0; q < 4; q++) { X += (hs(k * 4 + q) - .5) * 60; Y += 10 + hs(k * 7 + q) * 25; x.lineTo(X, Y); } x.stroke(); } });
TEX_FACE.repeat.set(1 / 90, 1 / 34); TEX_FACE.offset.set(45 / 90, 6 / 34);
const TEX_ROCHA = tela(256, 256, (x, w, h) => { x.fillStyle = '#7d766d'; x.fillRect(0, 0, w, h); for (let k = 0; k < 900; k++) { const r = 1 + hs(k + 2) * 5; x.fillStyle = `rgba(${hs(k + 9) > .5 ? '40,36,30' : '200,190,175'},${.1 + hs(k + 1) * .18})`; x.beginPath(); x.ellipse(hs(k) * w, hs(k + 5) * h, r * 1.5, r, hs(k + 4) * 3, 0, 6.3); x.fill(); } });
TEX_ROCHA.repeat.set(.25, .25);
const TEX_CONC = tela(256, 256, (x, w, h) => { x.fillStyle = '#a3a29d'; x.fillRect(0, 0, w, h); for (let k = 0; k < 1400; k++) { const r = .8 + hs(k + 2) * 2.2; x.fillStyle = `rgba(${hs(k + 9) > .5 ? '70,70,66' : '220,220,214'},${.15 + hs(k + 1) * .2})`; x.beginPath(); x.arc(hs(k) * w, hs(k + 5) * h, r, 0, 6.3); x.fill(); } });
TEX_CONC.repeat.set(.4, .4);
const MAT_FACE = new THREE.MeshStandardMaterial({ map: TEX_FACE, roughness: .95 });
const MAT_ROCHA = new THREE.MeshStandardMaterial({ map: TEX_ROCHA, roughness: .95 });
const MAT_ROCHA_NOVA = new THREE.MeshStandardMaterial({ map: TEX_ROCHA, color: 0xd8cbb8, roughness: .9 });
const MAT_PROJ = new THREE.MeshStandardMaterial({ map: TEX_CONC, roughness: .95 });
const MAT_MANTA = M(0xd9c21f, { roughness: .6 }), MAT_REV = M(0xe4e2dc, { roughness: .55 });
const MAT_ACO = M(0x8a3f2a, { metalness: .5, roughness: .45 });
const GRAMA = new THREE.MeshStandardMaterial({ color: 0x5fae3c, roughness: 1 });
const MAT_AGUA = new THREE.MeshStandardMaterial({ color: 0x3a9be0, transparent: true, opacity: .72, roughness: .08, metalness: .1 });
// ---- montanha (com o buraco do túnel) ----
const CONTORNO = [[-46, -6], [46, -6], [46, 4], [36, 9], [26, 15], [16, 21], [7, 26], [-2, 27], [-10, 24], [-20, 19], [-30, 13], [-40, 7], [-46, 5]].map(([x, y]) => P2(x, y));
const formaMont = new THREE.Shape(CONTORNO); formaMont.holes.push(new THREE.Path(perfil(RT)));
const MONT = new THREE.Mesh(new THREE.ExtrudeGeometry(formaMont, { depth: LT, bevelEnabled: false, curveSegments: 24 }), [MAT_FACE, MAT_ROCHA]); MONT.position.z = -LT; MONT.receiveShadow = true; add(MONT);
// pele verde por cima da montanha (fatia fina acima do contorno de cima)
{ const topo = CONTORNO.slice(2, 13); const sh = new THREE.Shape([...topo.map(p => P2(p.x, p.y + .35)), ...topo.slice().reverse().map(p => P2(p.x, p.y - .05))]);
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: LT, bevelEnabled: false }), [M(0x6e5a46), M(0x7a6650)]); m.position.z = -LT; add(m); }
// chão em frente à montanha
{ const g = new THREE.Mesh(new THREE.BoxGeometry(120, 6, 60), [M(0x6f4c30), M(0x6f4c30), M(0x9a8466), M(0x6f4c30), M(0x6f4c30), M(0x6f4c30)]); g.position.set(0, -3, 30); g.receiveShadow = true; add(g); }
const ESTRADA = new THREE.Mesh(new THREE.PlaneGeometry(10, 60), M(0x3a3b3d, { roughness: .9 })); ESTRADA.rotation.x = -Math.PI / 2; ESTRADA.position.set(0, .01, 30); add(ESTRADA);
// rocha ainda não cavada: tampão com a frente de escavação
const TAMPAO = new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape(perfil(RT - .02)), { depth: 1, bevelEnabled: false, curveSegments: 24 }), [new THREE.MeshStandardMaterial({ map: (() => { const t = TEX_ROCHA.clone(); t.repeat.set(.18, .18); return t; })(), color: 0xe6d8c4, roughness: .9 }), MAT_ROCHA]); add(TAMPAO);
const LUZ_FIM = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(perfil(RT - .05))), new THREE.MeshBasicMaterial({ color: 0xfff6d8 })); LUZ_FIM.position.z = -LT + .05; add(LUZ_FIM);
// ---- camadas do túnel em segmentos ----
const NSG = Math.ceil(48 / SL);
const anel = (r1, r2, frente, lado) => { const g = new THREE.ExtrudeGeometry(faixa(r1, r2), { depth: SL, bevelEnabled: false, curveSegments: 24 });
  return [...Array(NSG)].map((_, k) => { const m = new THREE.Mesh(g, [k === 0 ? frente : lado, lado]); m.position.z = -SL * (k + 1); m.receiveShadow = true; m.visible = false; return add(m); }); };
const PROJ = anel(RT - .01, RT - .32, MAT_PROJ, MAT_PROJ);
const MANTA = anel(RT - .32, RT - .42, MAT_MANTA, MAT_MANTA);
const REVEST = anel(RT - .42, RT - .78, MAT_REV, MAT_REV);
// cambotas: arcos de aço (perfil I simplificado: tubo quadrado)
const CAM_CURVA = new THREE.CatmullRomCurve3(perfil(RT - .16, 30).map(p => V(p.x, p.y, 0)));
const CAMB = [...Array(NA)].map((_, k) => { const m = new THREE.Mesh(new THREE.TubeGeometry(CAM_CURVA, 80, .16, 4, false), MAT_ACO); m.position.z = -.8 - SL * k; m.castShadow = true; m.visible = false; return add(m); });
// piso (asfalto, calçadinhas) e luzes do túnel pronto
const PISO = new THREE.Group(); add(PISO);
{ const a = new THREE.Mesh(new THREE.BoxGeometry(2 * (RT - .9), .2, 48), M(0x3a3b3d, { roughness: .9 })); a.position.set(0, .1, -24); a.receiveShadow = true; PISO.add(a);
  [-1, 1].forEach(s => { const c = new THREE.Mesh(new THREE.BoxGeometry(.6, .45, 48), M(0xc9c6bf)); c.position.set(s * (RT - .95), .22, -24); PISO.add(c); });
  for (let k = 0; k < 12; k++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(.14, 2), M(0xffd21f)); f.rotation.x = -Math.PI / 2; f.position.set(0, .21, -2 - k * 4); PISO.add(f); }
  for (let k = 0; k < 16; k++) [-1, 1].forEach(s => { const l = new THREE.Mesh(new THREE.BoxGeometry(.12, .25, .9), new THREE.MeshBasicMaterial({ color: 0xfff1c4 })); l.position.set(s * (RT - .85), 5.2, -1.5 - k * 3); PISO.add(l); }); }
// drenos laterais
const MAT_DRENO = M(0xf07a1f, { roughness: .5 });
const DRENOS = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, 48, 14), MAT_DRENO); m.rotation.x = Math.PI / 2; m.position.set(s * (RT - 1), .3, -24); m.visible = false; return add(m); });
// cunha de rocha solta acima do túnel (na face cortada) e a fresta atrás dela
const CUNHA_PTS = [P2(-1.6, 8.6), P2(2.2, 8.45), P2(1.5, 11.6), P2(-.6, 12.1), P2(-1.9, 10.4)];
const FRESTA = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(CUNHA_PTS.map(p => P2(p.x * 1.08, 10 + (p.y - 10) * 1.08)))), new THREE.MeshBasicMaterial({ color: 0x1b1714 })); FRESTA.position.z = .02; add(FRESTA);
const CUNHA = new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape(CUNHA_PTS), { depth: .25, bevelEnabled: false }), [MAT_FACE, MAT_ROCHA]); CUNHA.position.z = -.2; add(CUNHA);
const MAT_TIR = M(0xc23a2a, { metalness: .5, roughness: .35 });
const TIR_ANG = [.42, .8, 1.2, 1.57, 1.94, 2.34, 2.72];
const TIRANTES = TIR_ANG.map(a => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, 1, 8), MAT_TIR); b.geometry.translate(0, .5, 0); g.add(b);
  const pl = new THREE.Mesh(new THREE.BoxGeometry(.45, .08, .45), MAT_TIR); g.add(pl); g.rotation.z = a - Math.PI / 2; g.position.set(Math.cos(a) * (RT - .35), YC + Math.sin(a) * (RT - .35), .12); g.barra = b; g.visible = false; return add(g); });
// ---- máquinas: escavadeira (braço com rompedor) e caminhão-bomba de concreto ----
const AMARELO = M(0xf2b51c, { roughness: .5 }), CINZA_M = M(0x55595e), MAT_PNEU = M(0x222326, { roughness: .9 }), VIDRO = M(0x8fd0f0, { roughness: .1, metalness: .3 });
const caixaV = (g, w, h, d, x, y, z, mat) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); m.position.set(x, y, z); g.add(m); return m; };
const roda = (g, r, w, x, z) => { const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 16), MAT_PNEU)); p.rotation.z = Math.PI / 2; p.position.set(x, r, z); g.add(p); };
const ESCAV = new THREE.Group(); add(ESCAV);
caixaV(ESCAV, 2.6, 1.3, 3.6, 0, 1.2, .8, AMARELO); caixaV(ESCAV, 1.3, 1.2, 1.3, -.6, 2.4, 1.4, VIDRO); caixaV(ESCAV, 1.5, .1, 1.5, -.6, 3.05, 1.4, AMARELO);
[-1.2, 1.2].forEach(x => caixaV(ESCAV, .7, .9, 4, x, .45, .8, M(0x2b2d30)));
const BRACO = new THREE.Group(); BRACO.position.set(.6, 2, -.6); ESCAV.add(BRACO);
caixaV(BRACO, .45, .45, 3.4, 0, 0, -1.7, AMARELO); const ANTEBR = new THREE.Group(); ANTEBR.position.z = -3.4; BRACO.add(ANTEBR); caixaV(ANTEBR, .35, .35, 2.4, 0, 0, -1.2, AMARELO);
const PONTA = new THREE.Mesh(new THREE.ConeGeometry(.22, .9, 10), M(0x3d4045)); PONTA.rotation.x = -Math.PI / 2; PONTA.position.z = -2.7; ANTEBR.add(PONTA);
const BOMBA = new THREE.Group(); add(BOMBA);
caixaV(BOMBA, 2.4, 1.6, 2, 0, 1.4, -2.4, M(0xe8e4dc)); caixaV(BOMBA, 2.4, .25, 5.5, 0, .7, .2, CINZA_M);
{ const b = sombra(new THREE.Mesh(new THREE.CylinderGeometry(1, .8, 2.6, 16), M(0x9aa0a6, { metalness: .5, roughness: .35 }))); b.rotation.x = Math.PI / 2 - .3; b.position.set(0, 2, 1.4); BOMBA.add(b); }
[-2, .4, 1.9].forEach(z => [-1, 1].forEach(s => roda(BOMBA, .5, .45, s * 1, z)));
const LANCA = new THREE.Group(); LANCA.position.set(0, 2.4, -1); BOMBA.add(LANCA); caixaV(LANCA, .3, .3, 4, 0, 0, -2, M(0xe07a1f));
const BICO = new THREE.Group(); BICO.position.z = -4; LANCA.add(BICO); caixaV(BICO, .2, .2, .8, 0, 0, -.4, M(0x3d4045));
// ventiladores (jato) pendurados no teto
const VENTS = [], MAT_VENT = M(0x9aa2a8, { metalness: .6, roughness: .3, side: THREE.DoubleSide });
[-6, -18, -30].forEach(z => [-2.2, 2.2].forEach(x => { const g = new THREE.Group(); g.position.set(x, 6.6, z);
  const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.62, .62, 2.6, 20, 1, true), MAT_VENT)); c.rotation.x = Math.PI / 2; g.add(c);
  const h = new THREE.Group(); h.position.z = 1.15; g.add(h); for (let q = 0; q < 5; q++) { const p = new THREE.Mesh(new THREE.BoxGeometry(.16, .55, .04), M(0x2b2d30)); p.position.y = .28; const pv = new THREE.Group(); pv.rotation.z = q * 1.2566; pv.add(p); h.add(pv); }
  const cub = new THREE.Mesh(new THREE.SphereGeometry(.14, 10, 8), M(0x2b2d30)); cub.position.z = 1.15; g.add(cub);
  [-1, 1].forEach(s => { const f = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 1.4, 6), M(0x55595e)); f.position.set(0, .95, s * .8); g.add(f); });
  g.helice = h; g.visible = false; VENTS.push(g); add(g); }));
// ---- carros ----
const carro = cor => { const g = new THREE.Group(); caixaV(g, 1.8, .6, 4, 0, .62, 0, M(cor, { roughness: .4 })); caixaV(g, 1.6, .55, 2, 0, 1.18, .2, VIDRO); caixaV(g, 1.62, .08, 2.02, 0, 1.47, .2, M(cor, { roughness: .4 }));
  [[.85, 1.3], [-.85, 1.3], [.85, -1.3], [-.85, -1.3]].forEach(([x, z]) => roda(g, .34, .26, x, z));
  [-1, 1].forEach(s => { caixaV(g, .3, .12, .04, s * .6, .7, 2.01, M(0xff3020, { emissive: 0xff2010, emissiveIntensity: .6 })); caixaV(g, .3, .12, .04, s * .6, .7, -2.01, M(0xfff6d0, { emissive: 0xfff0b0, emissiveIntensity: .8 })); });
  g.visible = false; add(g); return g; };
const CARROS = [0xd8342c, 0x2f7fd6, 0xf0f0ec, 0x3a9a4a, 0xf2b51c].map(carro);
// ---- árvores, montanhas ao fundo, nuvens ----
const arvore = (x, y, z, k, e = 1) => { const g = new THREE.Group(); g.position.set(x, y, z);
  const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.14, .2, 1.3, 7), M(0x7a5532))); tr.position.y = .65; g.add(tr);
  if (k % 3 === 0) [0, 1, 2].forEach(q => { const c = sombra(new THREE.Mesh(new THREE.ConeGeometry(1.1 - q * .25, 1.4, 8), M(0x2f7a3a))); c.position.y = 1.5 + q * .7; g.add(c); });
  else [0, 1, 2].forEach(q => { const co = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.75 + hs(k + q) * .35, 1), M([0x58a83c, 0x6cbb44, 0x4c9a38][(k + q) % 3]))); co.position.set((q - 1) * .45, 1.9 + (q === 1 ? .45 : 0), hs(k * 3 + q) * .3); g.add(co); });
  g.scale.setScalar(e * (1.6 + hs(k + 5) * .9)); g.rotation.y = hs(k) * 6; add(g); };
// árvores na encosta (sobre o contorno, um pouco para trás da face)
// matacões e pedras soltas na encosta; canteiro de obra em frente; serras de rocha ao fundo
const matacao = (x, y, z, r, k) => { const m = sombra(new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), M([0x7d7064, 0x8f8173, 0x6a5e54][k % 3]))); m.position.set(x, y, z); m.rotation.set(hs(k) * 3, hs(k + 1) * 3, 0); m.scale.y = .7; add(m); };
for (let k = 0; k < 34; k++) { const x = -42 + hs(k + 3) * 84; let y = 0; for (let q = 2; q < 12; q++) { const a = CONTORNO[q], b = CONTORNO[q + 1]; if ((x - a.x) * (x - b.x) <= 0) y = lerp(a.y, b.y, (x - a.x) / (b.x - a.x)); } matacao(x, y + .2, -2 - hs(k + 8) * 40, .8 + hs(k + 2) * 1.8, k); }
for (let k = 0; k < 14; k++) { const s = k % 2 ? 1 : -1; matacao(s * (8 + hs(k) * 26), .3, 3 + hs(k + 4) * 24, .5 + hs(k + 6) * 1.2, k + 50); }
const CONES = []; for (let k = 0; k < 10; k++) { const c = sombra(new THREE.Mesh(new THREE.ConeGeometry(.25, .7, 10), M(0xff6a1a, { emissive: 0x401000 }))); c.position.set((k % 2 ? 1 : -1) * 5.6, .35, 2 + k * 1.6); add(c); CONES.push(c); }
[[-12, 7, 0xe07a1f], [-12, 10.2, 0x2f7fd6], [13, 8, 0xe07a1f]].forEach(([x, z, c]) => { const ct = sombra(new THREE.Mesh(new THREE.BoxGeometry(6, 2.6, 2.4), M(c, { roughness: .6 }))); ct.position.set(x, 1.3, z); add(ct); });
for (let k = 0; k < 12; k++) { const a = Math.PI + (k / 11 - .5) * 2.4, r = 110 + hs(k + 2) * 20; const m = new THREE.Mesh(new THREE.ConeGeometry(22 + hs(k) * 10, 30 + hs(k + 1) * 18, 5), M([0x8a7a68, 0x6e6256, 0x9a8a76][k % 3])); m.position.set(Math.sin(a) * r, 12, Math.cos(a) * r - 40); m.rotation.y = hs(k) * 3; add(m); }
const NUVENS = [...Array(8)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 5; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(2 + hs(k * 7 + q) * 1.4, 1), M(0xb9b6b0, { roughness: 1 })); b.position.set(q * 2.4 - 4.8, hs(k + q) * 1, hs(q * 3 + k) * 1.4); g.add(b); }
  g.position.set(-25 + k * 8, 30 + hs(k) * 6, -40 - hs(k + 4) * 15); add(g); return g; });
// ---- partículas ----
const pedra = (k, r) => { const m = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), M([0x7d766d, 0x958c80, 0x6b645c][k % 3]))); return add(m); };
const ENTULHO = [...Array(70)].map((_, k) => pedra(k, .35 + hs(k) * .55));
const MIUDO = [...Array(40)].map((_, k) => pedra(k, .1 + hs(k + 3) * .12));
const SPRAY = [...Array(40)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.09, 6, 5), M(0xb9b8b2))));
const GOTAS = [...Array(60)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), new THREE.MeshStandardMaterial({ color: 0x3aa4ff, emissive: 0x2a7fd0, emissiveIntensity: .4, roughness: .2 }))));
const AGUA_PISO = new THREE.Mesh(new THREE.BoxGeometry(2 * RT - .1, 1, 48), MAT_AGUA); AGUA_PISO.position.z = -24; add(AGUA_PISO);
const FUMACA = [...Array(46)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.7, 8, 6), new THREE.MeshBasicMaterial({ color: 0x6c6c6c, transparent: true, opacity: .5, depthWrite: false }))));
const BRILHOS = [...Array(12)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.3, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
const LUZ_OBRA = new THREE.PointLight(0xffb43a, 0, 34, 1.2); add(LUZ_OBRA);
// refletores de obra amarelos presos nas cambotas (acendem durante a obra)
const MAT_REFL = new THREE.MeshStandardMaterial({ color: 0xffe08a, emissive: 0xffb43a, emissiveIntensity: 2 });
const REFL = [...Array(12)].map((_, k) => { const g = new THREE.Group(); const cx = new THREE.Mesh(new THREE.BoxGeometry(.5, .35, .25), M(0xf2b51c)); g.add(cx); const l = new THREE.Mesh(new THREE.BoxGeometry(.4, .25, .05), MAT_REFL); l.position.z = .14; g.add(l);
  g.position.set((k % 2 ? 1 : -1) * (RT - .6), 4.6, -2.5 - Math.floor(k / 2) * 3.4); g.rotation.y = (k % 2 ? -1 : 1) * .9; g.visible = false; return add(g); });
