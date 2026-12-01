// ---------- PONTE ESTAIADA (cena escrita à mão, 30/11) · rio corre em z; a ponte cruza em x; frente (z = 0) cortada ----------
chao.visible = false;
R.toneMappingExposure = 1.08; hemi.groundColor.setHex(0xa9a49a);
sol.shadow.camera.left = -40; sol.shadow.camera.right = 40; sol.shadow.camera.top = 40; sol.shadow.camera.bottom = -40; sol.shadow.camera.far = 120; sol.position.set(20, 40, 25); sol.shadow.camera.updateProjectionMatrix();
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
// ---- medidas ----
const RIO0 = -10, RIO1 = 30, YB = 6, YFUNDO = -5, YROCHA = -9, ZP = -6, LZ = 60;   // margens, altura das margens, fundo, rocha, eixo da ponte
const ZC = -6.2; S.fog.near = 140; S.fog.far = 360;
const XM = -14, YM0 = YB, YM1 = 34, YP = 7.2, EP = .7, XFIM = 31, XANC = -29;       // mastro, pista, bloco de ancoragem
// ---- texturas ----
const tela = (w, h, f, rx = 1, ry = 1) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; f(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
const pontos = (base, cores, n, tam) => (x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h); for (let k = 0; k < n; k++) { const r = tam * (.4 + hs(k + 2)); x.fillStyle = cores[k % cores.length]; x.beginPath(); x.ellipse(hs(k) * w, hs(k + 5) * h, r * 1.3, r, hs(k + 4) * 3, 0, 6.3); x.fill(); } };
const uvMundo = (g, w, h, d, e = .25) => { const uv = g.attributes.uv, dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]; for (let f = 0; f < 6; f++) for (let q = 0; q < 4; q++) { const j = f * 4 + q; uv.setXY(j, uv.getX(j) * dims[f][0] * e, uv.getY(j) * dims[f][1] * e); } return g; };
const MAT_TERRA = new THREE.MeshStandardMaterial({ map: tela(256, 256, pontos('#8a5e3a', ['rgba(40,24,12,.35)', 'rgba(215,175,125,.35)'], 500, 4)), roughness: 1 });
const MAT_ROCHA = new THREE.MeshStandardMaterial({ map: tela(256, 256, pontos('#6f6a63', ['rgba(30,26,22,.35)', 'rgba(200,190,175,.3)'], 600, 7)), roughness: 1 });
const MAT_AREIA = new THREE.MeshStandardMaterial({ map: tela(256, 256, pontos('#b59a6a', ['rgba(90,70,40,.4)', 'rgba(230,210,170,.4)'], 600, 3)), roughness: 1 });
const GRAMA = new THREE.MeshStandardMaterial({ color: 0x7f9a44, roughness: 1 });
const MAT_AGUA = new THREE.MeshStandardMaterial({ color: 0x3a5f9a, emissive: 0x7a3418, emissiveIntensity: .3, transparent: true, opacity: .82, roughness: .06, metalness: .2 });
const MAT_CONC = new THREE.MeshStandardMaterial({ map: tela(256, 256, pontos('#c9c6bf', ['rgba(0,0,0,.08)', 'rgba(255,255,255,.2)'], 400, 2)), roughness: .8 });
const MAT_PISTA = M(0x3a3b3d, { roughness: .9 }), MAT_CABO = M(0xf4f4f0, { roughness: .3, metalness: .4, flatShading: false });
const caixa = (x0, x1, y0, y1, z0, z1, topo, frente, lado) => { const m = new THREE.Mesh(uvMundo(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), x1 - x0, y1 - y0, z1 - z0), [lado, lado, topo || lado, lado, frente || lado, lado]);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); m.receiveShadow = true; return add(m); };
// ---- terreno: rocha embaixo, margens altas, leito de areia ----
caixa(-90, 90, -30, YROCHA, -LZ, ZC, MAT_ROCHA, MAT_ROCHA, MAT_ROCHA);
caixa(-90, RIO0, YROCHA, YB, -LZ, ZC, GRAMA, MAT_TERRA, MAT_TERRA); caixa(RIO1, 90, YROCHA, YB, -LZ, ZC, GRAMA, MAT_TERRA, MAT_TERRA);
caixa(RIO0, RIO1, YROCHA, YFUNDO, -LZ, ZC, MAT_AREIA, MAT_AREIA, MAT_AREIA);
const AGUA = caixa(RIO0 + .02, RIO1 - .02, YFUNDO, 0, -LZ, ZC - .02, MAT_AGUA, MAT_AGUA, MAT_AGUA);
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(400, 200), GRAMA); g.rotation.x = -Math.PI / 2; g.position.set(0, YB - .02, -LZ - 100); add(g); const r = new THREE.Mesh(new THREE.PlaneGeometry(RIO1 - RIO0, 200), MAT_AGUA); r.rotation.x = -Math.PI / 2; r.position.set((RIO0 + RIO1) / 2, YB - .01, -LZ - 100); }
{ const r = caixa(RIO0, RIO1, YFUNDO, 0, -LZ - 160, -LZ, MAT_AGUA, MAT_AGUA, MAT_AGUA); }
// ---- tronco (falas 0 e 1): duas metades que quebram no meio ----
const MAT_TRONCO = M(0x7a5532, { roughness: .9 });
const TRONCO = [-1, 1].map(s => { const g = new THREE.Group(); const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.55, .6, (RIO1 - RIO0) / 2 + 3, 10), MAT_TRONCO)); c.rotation.z = Math.PI / 2; c.position.x = s * ((RIO1 - RIO0) / 4 + 1.5); g.add(c);
  g.position.set(s < 0 ? RIO0 - 3 : RIO1 + 3, YB + .5, ZP); g.rotation.y = s < 0 ? 0 : Math.PI; g.children[0].position.x = (RIO1 - RIO0) / 4 + 1.5; return add(g); });
// ---- pilares (fala 2–3) com a pista reta por cima ----
const PILARES = [0, 10, 20].map(x => { const m = sombra(new THREE.Mesh(uvMundo(new THREE.BoxGeometry(1.8, YP - YROCHA - EP, 2.6), 1.8, YP - YROCHA, 2.6), MAT_CONC)); m.geometry.translate(0, (YP - EP - YROCHA) / 2, 0); m.position.set(x, YROCHA, ZP); return add(m); });
const SAPATAS = [0, 10, 20].map(x => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(4, 1.2, 4), MAT_CONC)); m.position.set(x, YROCHA + .6, ZP); return add(m); });
const MAT_PILAR_LUZ = new THREE.MeshBasicMaterial({ color: 0xffb21f, transparent: true, opacity: 0 });
const PILAR_LUZ = [0, 10, 20].map(x => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.2, YP - YROCHA), MAT_PILAR_LUZ); m.position.set(x, (YP + YROCHA) / 2 - .3, ZP + 1.4); return add(m); });
// ---- pista em segmentos (cada segmento é uma caixa) ----
const SEGW = 5, SEGS = [];
for (let x = XM; x < XFIM - .01; x += SEGW) SEGS.push({ x0: x, x1: Math.min(XFIM, x + SEGW), lado: 1 });
for (let x = XM; x > XANC + 2; x -= SEGW) SEGS.push({ x0: Math.max(XANC + 1, x - SEGW), x1: x, lado: -1 });
const ordem = []; { const d = SEGS.filter(s => s.lado > 0), e = SEGS.filter(s => s.lado < 0); for (let k = 0; k < Math.max(d.length, e.length); k++) { if (d[k]) ordem.push(d[k]); if (e[k]) ordem.push(e[k]); } }
const MAT_SEG_LUZ = M(0x3a3b3d, { roughness: .9 });
ordem.forEach((s, k) => { const g = new THREE.Group(); const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(s.x1 - s.x0 - .04, EP, 4.2), [MAT_CONC, MAT_CONC, MAT_PISTA, MAT_CONC, MAT_CONC, MAT_CONC])); g.add(p);
  [-1, 1].forEach(q => { const gr = new THREE.Mesh(new THREE.BoxGeometry(s.x1 - s.x0 - .04, .5, .12), M(0xd5d8dc)); gr.position.set(0, EP / 2 + .25, q * 2.05); g.add(gr); });
  const f = new THREE.Mesh(new THREE.PlaneGeometry((s.x1 - s.x0) * .5, .15), M(0xffd21f)); f.rotation.x = -Math.PI / 2; f.position.y = EP / 2 + .01; g.add(f);
  g.position.set((s.x0 + s.x1) / 2, YP - EP / 2, ZP); g.seg = s; g.idx = k; g.meio = p; s.g = g; add(g); });
const PISTA = ordem.map(s => s.g);
// pista reta inteira (fala 2–3 sobre pilares; fala 9 tentativa de içar inteira)
const PISTA_RETA = sombra(new THREE.Mesh(new THREE.BoxGeometry(RIO1 - RIO0 + 6, EP, 4.2), [MAT_CONC, MAT_CONC, MAT_PISTA, MAT_CONC, MAT_CONC, MAT_CONC])); PISTA_RETA.position.set((RIO0 + RIO1) / 2, YP - EP / 2, ZP); add(PISTA_RETA);
// ---- mastro ----
const MAT_MASTRO = new THREE.MeshStandardMaterial({ map: tela(256, 256, pontos('#d6d3cc', ['rgba(0,0,0,.06)', 'rgba(255,255,255,.2)'], 300, 2)), roughness: .7 });
const MASTRO = new THREE.Group(); MASTRO.position.set(XM, YM0, ZP); add(MASTRO);
{ const g = new THREE.CylinderGeometry(.9, 1.6, YM1 - YM0, 6); g.translate(0, (YM1 - YM0) / 2, 0); const m = sombra(new THREE.Mesh(g, MAT_MASTRO)); MASTRO.add(m);
  const b = sombra(new THREE.Mesh(new THREE.BoxGeometry(5, 1.6, 5), MAT_CONC)); b.position.y = -.8; MASTRO.add(b); const tp = new THREE.Mesh(new THREE.ConeGeometry(.9, 1.6, 6), MAT_MASTRO); tp.position.y = YM1 - YM0 + .8; MASTRO.add(tp); }
// ---- bloco de ancoragem ----
const BLOCO = sombra(new THREE.Mesh(uvMundo(new THREE.BoxGeometry(5, 4, 6), 5, 4, 6), MAT_CONC)); BLOCO.position.set(XANC - 1, YB + 2, ZP); add(BLOCO);
// ---- cabos (estais): ponto no mastro → ponto na pista / bloco ----
const cilCabo = () => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, 1, 6), MAT_CABO); m.castShadow = true; return add(m); };
const ligar = (m, a, b) => { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).addScaledVector(d, .5); m.scale.set(1, Math.max(.001, L), 1); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); };
const FRENTE = [], TRAS = [];
SEGS.filter(s => s.lado > 0).forEach((s, k) => { const xp = s.x1 - 1; if (xp < XM + 3) return; FRENTE.push({ seg: s, topo: V(XM, YM1 - 1 - k * 1.3, ZP), pe: V(xp, YP + .05, ZP), m: cilCabo() }); });
SEGS.filter(s => s.lado < 0).forEach((s, k) => { const xp = s.x0 + 1; TRAS.push({ seg: s, topo: V(XM, YM1 - 1.6 - k * 1.6, ZP), pe: V(xp, YP + .05, ZP), m: cilCabo() }); });
const TRAS_BLOCO = [0, 1, 2, 3].map(k => ({ topo: V(XM, YM1 - 2 - k * 2.2, ZP), pe: V(XANC - 1, YB + 4, ZP + (k - 1.5) * .6), m: cilCabo() }));
// amortecedores (ponta de baixo de cada cabo)
const MAT_AMORT = M(0xe07a1f, { roughness: .45 });
const AMORT = FRENTE.map(c => { const m = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.28, .28, 1.4, 12), MAT_AMORT)); add(m); return m; });
// junta de dilatação no fim da pista (dentes)
const MAT_JUNTA = M(0x9aa0a6, { metalness: .7, roughness: .3 });
const JUNTA_A = new THREE.Group(), JUNTA_B = new THREE.Group(); add(JUNTA_A); add(JUNTA_B);
for (let k = 0; k < 8; k++) { const za = ZP - 2 + k * .5 + .125, zb = ZP - 2 + k * .5 + .375;
  const a = new THREE.Mesh(new THREE.BoxGeometry(.9, .14, .22), MAT_JUNTA); a.position.set(-.45, 0, za); JUNTA_A.add(a); const b = new THREE.Mesh(new THREE.BoxGeometry(.9, .14, .22), MAT_JUNTA); b.position.set(.45, 0, zb); JUNTA_B.add(b); }
const ENCONTRO = caixa(XFIM, XFIM + 6, YB, YP, ZP - 2.1, ZP + 2.1, MAT_PISTA, MAT_CONC, MAT_CONC);
const TRINCA = new THREE.Mesh(new THREE.PlaneGeometry(.12, 1.4), new THREE.MeshBasicMaterial({ color: 0x1a1a1a })); TRINCA.position.set(XFIM + .3, YP - .7, ZP + 2.12); add(TRINCA);
// ---- barco, guindaste, carros, gente ----
const BARCO = new THREE.Group(); add(BARCO);
{ const casco = sombra(new THREE.Mesh(new THREE.BoxGeometry(9, 2.2, 22), M(0xd8342c))); casco.position.y = .6; BARCO.add(casco); const conv = sombra(new THREE.Mesh(new THREE.BoxGeometry(8.6, .3, 21.6), M(0xe8e4dc))); conv.position.y = 1.85; BARCO.add(conv);
  const cab = sombra(new THREE.Mesh(new THREE.BoxGeometry(6, 3, 4), M(0xf4f4f0))); cab.position.set(0, 3.4, 7); BARCO.add(cab); const ch = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, 2.5, 10), M(0x2f7fd6))); ch.position.set(0, 6, 7); BARCO.add(ch);
  [-1, 0, 1].forEach(k => { const c = sombra(new THREE.Mesh(new THREE.BoxGeometry(7.5, 2.4, 5), M([0x2f7fd6, 0xf2b51c, 0x3a9a4a][k + 1]))); c.position.set(0, 3.2, -6 + k * 5.2); BARCO.add(c); }); }
const GUIND = new THREE.Group(); add(GUIND);
{ const am = M(0xf2b51c, { roughness: .5 }); const t = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.4, 24, 1.4), am)); t.position.y = 12; GUIND.add(t); const base = sombra(new THREE.Mesh(new THREE.BoxGeometry(5, 1.5, 5), M(0x55595e))); base.position.y = .75; GUIND.add(base);
  const lanca = new THREE.Group(); lanca.position.y = 24; GUIND.add(lanca); const l = sombra(new THREE.Mesh(new THREE.BoxGeometry(32, 1.1, 1.1), am)); l.position.x = 13; lanca.add(l); GUIND.lanca = lanca; }
const CABOS_G = [0, 1].map(() => add(new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 1, 6), M(0x2b2d30))));
const boneco = cor => { const g = new THREE.Group(); const c = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.25, .6, 4, 10), M(cor))); c.position.y = .6; g.add(c);
  const h = sombra(new THREE.Mesh(new THREE.SphereGeometry(.22, 14, 10), M(0xc98e62))); h.position.y = 1.25; g.add(h); add(g); g.scale.setScalar(1.3); return g; };
const PESSOA = boneco(0x2f7fd6);
const VIDRO = M(0x8fd0f0, { roughness: .1, metalness: .3 });
const carro = cor => { const g = new THREE.Group(); const b = sombra(new THREE.Mesh(new THREE.BoxGeometry(4, .6, 1.8), M(cor, { roughness: .4 }))); b.position.y = .62; g.add(b); const c = sombra(new THREE.Mesh(new THREE.BoxGeometry(2, .55, 1.6), VIDRO)); c.position.set(-.2, 1.18, 0); g.add(c);
  [[1.3, .85], [1.3, -.85], [-1.3, .85], [-1.3, -.85]].forEach(([x, z]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(.34, .34, .26, 14), M(0x222326)); w.rotation.x = Math.PI / 2; w.position.set(x, .34, z); g.add(w); }); g.visible = false; add(g); return g; };
const CARROS = [0xd8342c, 0x2f7fd6, 0xf0f0ec, 0xf2b51c].map(carro);
// ---- árvores, montanhas, nuvens ----
// ---- mundo da ponte: rio largo ao pôr do sol, cidade grande ao fundo ----
R.toneMappingExposure = 1.12; sol.color.setHex(0xffb47a); sol.intensity = 2.5; sol.position.set(35, 22, 18); hemi.color.setHex(0xffc8b0); hemi.groundColor.setHex(0x5a4a6a); hemi.intensity = 1.05;
const ceuTex = (() => { const cv = document.createElement('canvas'); cv.width = 4; cv.height = 256; const x = cv.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#23285e'); g.addColorStop(.3, '#6a3f82'); g.addColorStop(.44, '#e0604a'); g.addColorStop(.5, '#ffa45a'); g.addColorStop(.53, '#ffd690'); g.addColorStop(1, '#f2b880'); x.fillStyle = g; x.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; })();
S.add(new THREE.Mesh(new THREE.SphereGeometry(500, 32, 16), new THREE.MeshBasicMaterial({ map: ceuTex, side: THREE.BackSide, fog: false, depthWrite: false })));
S.background.setHex(0xf2a070); S.fog.color.setHex(0xe89a74); C.far = 900; C.updateProjectionMatrix();
const SOL_HORIZ = new THREE.Mesh(new THREE.CircleGeometry(22, 40), new THREE.MeshBasicMaterial({ color: 0xffe0a0, fog: false })); SOL_HORIZ.position.set(10, 18, -470); S.add(SOL_HORIZ);
const janelas = (cor, k) => { const cv = document.createElement('canvas'); cv.width = 64; cv.height = 256; const x = cv.getContext('2d'); x.fillStyle = cor; x.fillRect(0, 0, 64, 256);
  for (let r = 0; r < 16; r++) for (let c = 0; c < 4; c++) { x.fillStyle = hs(r * 5 + c + k * 17) > .55 ? '#ffd98a' : 'rgba(20,24,40,.55)'; x.fillRect(5 + c * 15, 6 + r * 15.6, 9, 9); } const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; };
for (let k = 0; k < 46; k++) { const lado = k % 3 === 0 ? -1 : 1, h = 18 + hs(k) * 55, w = 8 + hs(k + 3) * 8;
  const x = lado > 0 ? RIO1 + 12 + hs(k + 5) * 90 : RIO0 - 16 - hs(k + 5) * 70, z = -70 - hs(k + 7) * 170;
  const cor = ['#3b3f63', '#4a3f5e', '#2f4a66', '#5a4a6a'][k % 4]; const mt = new THREE.MeshStandardMaterial({ map: janelas(cor, k), emissive: 0xffd98a, emissiveMap: janelas('#000000', k), emissiveIntensity: .9, roughness: .6 });
  const p = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), [mt, mt, M(0x2a2d40), M(0x2a2d40), mt, mt]); p.position.set(x, YB + h / 2, z); add(p);
  if (k % 7 === 0) { const an = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, 10, 6), M(0x9aa0a6)); an.position.set(x, YB + h + 5, z); add(an); } }
// palmeiras na beira do rio
const palmeira = (x, z, k) => { const g = new THREE.Group(); g.position.set(x, YB, z); const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.25, .4, 8, 7), M(0x8a6a48))); tr.position.y = 4; tr.rotation.z = (hs(k) - .5) * .2; g.add(tr);
  for (let q = 0; q < 7; q++) { const f = sombra(new THREE.Mesh(new THREE.BoxGeometry(4, .1, .9), M(0x3f7a3a))); f.position.set(Math.cos(q * .9) * 1.6, 8, Math.sin(q * .9) * 1.6); f.rotation.set(0, -q * .9, -.4); g.add(f); } add(g); };
for (let k = 0; k < 8; k++) { palmeira(RIO0 - 3 - hs(k) * 6, -12 - k * 7, k); palmeira(RIO1 + 3 + hs(k + 4) * 6, -12 - k * 7, k + 9); }
const NUVENS = [...Array(8)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 5; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(3 + hs(k * 7 + q) * 2, 1), M(0xffb8a0, { roughness: 1, emissive: 0xff7a5a, emissiveIntensity: .35 })); b.position.set(q * 3.6 - 7, hs(k + q) * 1.5, hs(q * 3 + k) * 2); g.add(b); }
  g.position.set(-25 + k * 8, 48 + hs(k) * 8, -80 - hs(k + 4) * 20); add(g); return g; });
// ---- partículas ----
const LASCAS = [...Array(26)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.25, .12, .12), MAT_TRONCO)); return add(m); });
const VENTO = [...Array(30)].map(() => add(new THREE.Mesh(new THREE.BoxGeometry(4, .06, .06), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7 }))));
const ONDAS_CALOR = [...Array(16)].map(() => add(new THREE.Mesh(new THREE.TorusGeometry(.6, .06, 6, 20, Math.PI), new THREE.MeshBasicMaterial({ color: 0xff8a1a, transparent: true, opacity: .6 }))));
const BRILHOS = [...Array(14)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.5, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
const SOL_DISCO = new THREE.Mesh(new THREE.SphereGeometry(4, 20, 14), new THREE.MeshBasicMaterial({ color: 0xffb03a, fog: false })); SOL_DISCO.position.set(45, 30, -60); add(SOL_DISCO);
