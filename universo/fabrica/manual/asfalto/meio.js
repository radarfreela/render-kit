// ---------- RUA (cena escrita à mão, 30/11) · a rua corre em -z; a frente (z = 0) é cortada para ver as camadas ----------
chao.visible = false;
R.toneMappingExposure = 1.08; hemi.groundColor.setHex(0xa9a49a);
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const P2 = (x, y) => new THREE.Vector2(x, y);
// ---- medidas ----
const RW = 3.6, NS = 20, SL = 2, LEN = NS * SL;            // meia largura da pista, segmentos ao longo da rua
const Y_SUB = -.45, Y_BASE = .38, Y_IMP = .41, Y_ASF = .6, CROWN = .32;
const MF0 = RW, MF1 = RW + .18, MF_TOPO = .82, CAL1 = 5.8, CAL_TOPO = .76;
const RIO0 = 7.6, RIO1 = 10.4, Y_RIO = -1.7, Y_AGUA_RIO = -.75;
// ---- texturas de corte ----
const textura = (base, pontos, n, rx = 1, ry = 1, listra) => { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'); x.fillStyle = base; x.fillRect(0, 0, 256, 256);
  for (let k = 0; k < n; k++) { const r = 1 + hs(k + 7) * (listra || 3); x.fillStyle = pontos[k % pontos.length]; x.beginPath(); x.ellipse(hs(k * 3 + 1) * 256, hs(k * 5 + 2) * 256, r * 1.4, r, hs(k + 9) * 3, 0, 6.3); x.fill(); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
const MT = (tex, o = {}) => new THREE.MeshStandardMaterial({ map: tex, roughness: .95, ...o });
const T_TERRA = textura('#8a5e3a', ['rgba(40,24,12,.35)', 'rgba(215,175,125,.35)'], 500, 4, 2);
const MAT_TERRA = M(0x6f4c30), MAT_TERRA_F = MT(T_TERRA);
const MAT_SOLTA = MT(textura('#a8784a', ['rgba(70,45,22,.5)', 'rgba(220,185,135,.5)', 'rgba(110,150,60,.35)'], 700, 2, 6));       // terra solta (topo)
const MAT_SOLTA_F = MT(textura('#a8784a', ['rgba(70,45,22,.45)', 'rgba(220,185,135,.45)'], 600, 3, 1));
const MAT_MOLHADA = MT(textura('#5a3a22', ['rgba(30,18,8,.5)', 'rgba(120,90,60,.4)'], 600, 2, 6), { roughness: .25 });
const MAT_COMP = MT(textura('#6e4a2c', ['rgba(40,24,12,.5)', 'rgba(150,110,70,.35)'], 900, 2, 6, 1.6));                         // subleito compactado
const MAT_COMP_F = MT(textura('#6e4a2c', ['rgba(40,24,12,.55)', 'rgba(150,110,70,.4)'], 1400, 3, 1, 1.4));
const MAT_BRITA = MT(textura('#8f9296', ['#6c6f73', '#b5b8bb', '#5b5e62', '#a3a6aa'], 1600, 3, 8, 5));
const MAT_BRITA_F = MT(textura('#8f9296', ['#6c6f73', '#b5b8bb', '#5b5e62', '#a3a6aa'], 1600, 3, 1, 5));
const MAT_IMP = new THREE.MeshStandardMaterial({ color: 0x3b2f20, roughness: .3, metalness: .1 });
const MAT_ASF = MT(textura('#3a3b3d', ['#55575a', '#2a2b2d', '#6a6c6f'], 1800, 3, 10, 1.3));
const MAT_ASF_F = MT(textura('#3a3b3d', ['#55575a', '#2a2b2d', '#6a6c6f', '#7a7c80'], 1800, 3, 1, 2));
const MAT_CONC = M(0xc9c6bf, { roughness: .85 }), MAT_CONC_F = MT(textura('#b9b5ad', ['rgba(0,0,0,.12)', 'rgba(255,255,255,.2)'], 500, 2, 1, 2));
const GRAMA = new THREE.MeshStandardMaterial({ color: 0x8c8a86, roughness: 1 });   // terreno urbano (cimentado)
const MAT_AGUA = new THREE.MeshStandardMaterial({ color: 0x3a9be0, transparent: true, opacity: .75, roughness: .08, metalness: .1 });
// ---- caixas ----
const caixa = (x0, x1, y0, y1, z0, z1, topo, frente, lado = MAT_TERRA) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), [lado, lado, topo || lado, lado, frente || lado, lado]);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); m.receiveShadow = true; return add(m); };
// terreno: centro (sob a pista), lados com calçada e grama, rio à direita
caixa(-RW, RW, -3, Y_SUB, -LEN, 0, MAT_TERRA, MAT_TERRA_F);
caixa(-22, -MF0, -3, 0, -LEN, 0, GRAMA, MAT_TERRA_F); caixa(MF0, RIO0, -3, 0, -LEN, 0, GRAMA, MAT_TERRA_F);
caixa(RIO0, RIO1, -3, Y_RIO, -LEN, 0, MAT_TERRA, MAT_TERRA_F); caixa(RIO1, 22, -3, 0, -LEN, 0, GRAMA, MAT_TERRA_F);
{ const ag = caixa(RIO0 + .01, RIO1 - .01, Y_RIO, Y_AGUA_RIO, -LEN, -.01); ag.material = MAT_AGUA; }
caixa(RIO0 - .02, RIO0 + .25, Y_RIO, 0, -LEN, 0, GRAMA, MAT_TERRA_F); caixa(RIO1 - .25, RIO1 + .02, Y_RIO, 0, -LEN, 0, GRAMA, MAT_TERRA_F);
// meio-fio e calçada (já existem: rua de terra num bairro)
[-1, 1].forEach(s => { const a = s > 0 ? MF0 : -MF1, b = s > 0 ? MF1 : -MF0; caixa(a, b, 0, MF_TOPO, -LEN, 0, MAT_CONC, MAT_CONC_F, MAT_CONC);
  const c0 = s > 0 ? MF1 : -CAL1, c1 = s > 0 ? CAL1 : -MF1; caixa(c0, c1, 0, CAL_TOPO, -LEN, 0, M(0xd8d3c8), MAT_CONC_F, MAT_CONC); });
// ---- camadas em segmentos (vão sendo feitas ao longo da rua) ----
const camada = (y0, y1, topo, frente, lado) => [...Array(NS)].map((_, k) => { const g = new THREE.BoxGeometry(2 * RW - .002, y1 - y0, SL); g.translate(0, (y1 - y0) / 2, 0);
  const m = new THREE.Mesh(g, [lado, lado, topo, lado, k === 0 ? frente : lado, lado]); m.position.set(0, y0, -SL * (k + .5)); m.receiveShadow = true; m.castShadow = true; return add(m); });
const SUB = camada(Y_SUB, 0, MAT_SOLTA, MAT_SOLTA_F, MAT_TERRA);
const BASE = camada(0, Y_BASE, MAT_BRITA, MAT_BRITA_F, MAT_BRITA);
const IMP = camada(Y_BASE, Y_IMP, MAT_IMP, MAT_IMP, MAT_IMP);
const ASF = camada(Y_IMP, Y_ASF, MAT_ASF, MAT_ASF_F, MAT_ASF);
// abaulamento: cunha por cima do asfalto
const COROA = (() => { const sh = new THREE.Shape([P2(-RW + .001, 0), P2(RW - .001, 0), P2(0, CROWN)]); const g = new THREE.ExtrudeGeometry(sh, { depth: LEN, bevelEnabled: false });
  const m = new THREE.Mesh(g, [MAT_ASF_F, MAT_ASF]); m.position.set(0, Y_ASF, -LEN); m.receiveShadow = true; return add(m); })();
const MAT_COROA_LUZ = new THREE.MeshBasicMaterial({ color: 0xffb21f, transparent: true, opacity: 0, side: THREE.DoubleSide });
const COROA_LUZ = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([P2(-RW, 0), P2(RW, 0), P2(0, CROWN)])), MAT_COROA_LUZ); COROA_LUZ.position.set(0, Y_ASF, .012); add(COROA_LUZ);
// faixas pintadas (só no fim)
const FAIXAS = [...Array(10)].map((_, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.14, 2), M(0xffd21f, { roughness: .5 })); m.rotation.x = -Math.PI / 2; m.position.set(0, Y_ASF + CROWN + .012, -2 - k * 4); return add(m); });
// sarjeta (concreto junto ao meio-fio)
const MAT_SARJ_F = MT(textura('#b9b5ad', ['rgba(0,0,0,.12)', 'rgba(255,255,255,.2)'], 300, 1, 1, 2));
const SARJ = [-1, 1].map(s => { const g = new THREE.BoxGeometry(.6, .26, LEN); g.translate(0, .13, -LEN / 2); const m = new THREE.Mesh(g, [MAT_CONC, MAT_CONC, M(0xb5b1a9), MAT_CONC, MAT_SARJ_F, MAT_CONC]); m.position.set(s * (RW - .3), Y_ASF - .14, 0); m.receiveShadow = true; return add(m); });
// água na beira e na calçada
const AGUA_BEIRA = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.BoxGeometry(.7, 1, LEN), MAT_AGUA); m.position.set(s * (RW - .35), 0, -LEN / 2); return add(m); });
const POCA_CAL = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.1, LEN - 4), MAT_AGUA); m.rotation.x = -Math.PI / 2; m.position.set(s * (MF1 + 1.02), CAL_TOPO + .012, -LEN / 2 + 1); return add(m); });
const POCAS = [...Array(7)].map((_, k) => { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 28), MAT_AGUA); m.rotation.x = -Math.PI / 2; m.scale.set(1.1 + hs(k) * .8, .6 + hs(k + 3) * .5, 1); m.position.set((hs(k + 5) - .5) * 1.4, 0, -2.5 - k * 3.6); return add(m); });
// boca de lobo: grade no meio-fio, caixa debaixo da calçada (cortada), cano até o rio
const XBL0 = MF0 + .05, XBL1 = 5.2, ZBL = -1.2, YBL = -1.55;
const MAT_CAIXA_IN = M(0x5d6166), MAT_GRADE = M(0x2b2d30, { metalness: .6, roughness: .4 });
const BOCA = new THREE.Group(); add(BOCA);
{ const fundo = new THREE.Mesh(new THREE.BoxGeometry(XBL1 - XBL0, MF_TOPO - YBL, .05), MAT_CAIXA_IN); fundo.position.set((XBL0 + XBL1) / 2, (MF_TOPO + YBL) / 2, ZBL); BOCA.add(fundo);
  const buraco = new THREE.Mesh(new THREE.PlaneGeometry(XBL1 - XBL0, MF_TOPO - YBL), M(0x3c4045)); buraco.position.set((XBL0 + XBL1) / 2, (MF_TOPO + YBL) / 2, .006); BOCA.add(buraco);
  [[XBL0, XBL0 + .12], [XBL1 - .12, XBL1]].forEach(([a, b]) => { const p = new THREE.Mesh(new THREE.BoxGeometry(b - a, MF_TOPO - YBL, -ZBL), MAT_CONC_F); p.position.set((a + b) / 2, (MF_TOPO + YBL) / 2, ZBL / 2 + .004); BOCA.add(p); });
  const piso = new THREE.Mesh(new THREE.BoxGeometry(XBL1 - XBL0, .12, -ZBL), MAT_CONC_F); piso.position.set((XBL0 + XBL1) / 2, YBL + .06, ZBL / 2 + .004); BOCA.add(piso);
  const tampa = new THREE.Mesh(new THREE.BoxGeometry(XBL1 - XBL0 + .1, .1, -ZBL + .1), M(0xa9a59d)); tampa.position.set((XBL0 + XBL1) / 2, CAL_TOPO + .02, ZBL / 2); BOCA.add(tampa); }
// cano cortado (meia volta) do fundo da caixa até o rio
const MAT_CANO_IN = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: .5, side: THREE.BackSide }), MAT_CANO_BORDA = M(0xd9d9d2);
const RC = .28, CANO = new THREE.Group(); BOCA.add(CANO);
{ const len = RIO0 + .3 - XBL1; const c = new THREE.Mesh(new THREE.CylinderGeometry(RC, RC, len, 22, 1, true, Math.PI / 2, Math.PI), MAT_CANO_IN); c.rotation.z = Math.PI / 2; c.position.set(XBL1 + len / 2, YBL + RC + .02, .0); CANO.add(c);
  const fundoC = new THREE.Mesh(new THREE.PlaneGeometry(len, RC * 2), M(0x2f3236)); fundoC.position.set(XBL1 + len / 2, YBL + RC + .02, -RC + .02); CANO.add(fundoC);
  [-1, 1].forEach(s => { const b = new THREE.Mesh(new THREE.BoxGeometry(len, .05, .03), MAT_CANO_BORDA); b.position.set(XBL1 + len / 2, YBL + RC + .02 + s * (RC + .02), .01); CANO.add(b); }); }
const GRADE = new THREE.Group(); GRADE.position.set(MF0 + .09, Y_ASF + .08, ZBL / 2 - .2); add(GRADE);
{ for (let k = 0; k < 7; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.06, .22, .05), MAT_GRADE); b.position.set(0, .05, (k - 3) * .22); GRADE.add(b); }
  const moldura = new THREE.Mesh(new THREE.BoxGeometry(.08, .04, 1.6), MAT_GRADE); moldura.position.y = .17; GRADE.add(moldura); const fundo = new THREE.Mesh(new THREE.BoxGeometry(.05, .3, 1.6), M(0x16181a)); fundo.position.set(.05, .05, 0); GRADE.add(fundo); }
// ---- casas, árvores, montanhas, nuvens ----
// ---- bairro urbano no fim de tarde: céu em degradê, sobrados coloridos, prédios, postes acesos, ipês ----
const ceuTex = (() => { const cv = document.createElement('canvas'); cv.width = 4; cv.height = 256; const x = cv.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#2c2f6e'); g.addColorStop(.38, '#8a4f8c'); g.addColorStop(.5, '#f27a52'); g.addColorStop(.56, '#ffc07a'); g.addColorStop(1, '#ffd9a0'); x.fillStyle = g; x.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const CEU_ESFERA = new THREE.Mesh(new THREE.SphereGeometry(280, 32, 16), new THREE.MeshBasicMaterial({ map: ceuTex, side: THREE.BackSide, fog: false, depthWrite: false })); S.add(CEU_ESFERA);
S.fog.color.setHex(0xf2a070); S.fog.near = 50; S.fog.far = 170;
sol.color.setHex(0xffc89a); sol.intensity = 2.4; sol.position.set(-9, 7, 9); hemi.color.setHex(0xffe2cc); hemi.groundColor.setHex(0x6a6070); hemi.intensity = 1.15; R.toneMappingExposure = 1.15;
const SOL_POR = new THREE.Mesh(new THREE.CircleGeometry(9, 32), new THREE.MeshBasicMaterial({ color: 0xffe2a0, fog: false })); SOL_POR.position.set(-40, 14, -230); S.add(SOL_POR);
const janelas = (cor, acesa) => { const cv = document.createElement('canvas'); cv.width = 64; cv.height = 128; const x = cv.getContext('2d'); x.fillStyle = cor; x.fillRect(0, 0, 64, 128);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { x.fillStyle = hs(r * 3 + c + acesa) > .45 ? '#ffd98a' : '#3b4660'; x.fillRect(10 + c * 28, 10 + r * 30, 16, 18); } const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; };
const CORES_CASA = ['#e8506a', '#f2b51c', '#2fb5a8', '#f07a2a', '#7a5ad8', '#3a9be0', '#e06ab0'];
const sobrado = (x, z, k, alt) => { const g = new THREE.Group(); g.position.set(x, 0, z); const cor = CORES_CASA[k % CORES_CASA.length];
  const mt = new THREE.MeshStandardMaterial({ map: janelas(cor, k), emissive: 0xffd98a, emissiveMap: janelas('#000000', k), emissiveIntensity: .9, roughness: .8 }), liso = M(new THREE.Color(cor).getHex());
  const b = sombra(new THREE.Mesh(new THREE.BoxGeometry(4.6, alt, 5), [mt, mt, liso, liso, mt, mt])); b.position.y = alt / 2; g.add(b);
  const plat = sombra(new THREE.Mesh(new THREE.BoxGeometry(4.8, .25, 5.2), M(0xeeeae2))); plat.position.y = alt + .12; g.add(plat);
  const cx = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, .7, 10), M(0x3a7bd0))); cx.position.set(1, alt + .6, 1); g.add(cx); add(g); };
for (let k = 0; k < 6; k++) { sobrado(-9.2, -5 - k * 6.2, k, 3 + (k % 3) * 2.6); if (k > 0) sobrado(13.6, -5 - k * 6.2, k + 3, 3 + ((k + 1) % 3) * 2.6); }
for (let k = 0; k < 16; k++) { const s = k % 2 ? 1 : -1, h = 12 + hs(k) * 22, x = s * (20 + hs(k + 4) * 25); const mt = new THREE.MeshStandardMaterial({ map: janelas(['#5a5f7a', '#6a5a7a', '#4f6a80'][k % 3], k + 9), emissive: 0xffd98a, emissiveMap: janelas('#000000', k + 9), emissiveIntensity: .8 });
  const p = new THREE.Mesh(new THREE.BoxGeometry(7, h, 7), mt); p.position.set(x, h / 2, -20 - hs(k + 2) * 60); add(p); }
const POSTES = [];
for (let k = 0; k < 7; k++) [-1, 1].forEach(s => { const g = new THREE.Group(); g.position.set(s * (CAL1 - .4), CAL_TOPO, -3 - k * 6);
  const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.07, .1, 4.6, 8), M(0x3b3f45))); p.position.y = 2.3; g.add(p);
  const br = new THREE.Mesh(new THREE.BoxGeometry(1.2, .08, .08), M(0x3b3f45)); br.position.set(-s * .55, 4.55, 0); g.add(br);
  const l = new THREE.Mesh(new THREE.BoxGeometry(.5, .14, .26), new THREE.MeshStandardMaterial({ color: 0xfff1c0, emissive: 0xffd27a, emissiveIntensity: 1.6 })); l.position.set(-s * 1.1, 4.45, 0); g.add(l); add(g); POSTES.push(g); });
const ipe = (x, z, k) => { const g = new THREE.Group(); g.position.set(x, CAL_TOPO, z); const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.1, .15, 1.6, 7), M(0x5a3a2a))); tr.position.y = .8; g.add(tr);
  [0, 1, 2, 3].forEach(q => { const c = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.55 + hs(k + q) * .3, 1), M([0xe86aa8, 0xf28cc0, 0xd8508f][(k + q) % 3]))); c.position.set((hs(k * 5 + q) - .5) * 1.1, 1.9 + hs(k + q * 3) * .5, (hs(k * 7 + q) - .5) * .9); g.add(c); }); add(g); };
for (let k = 0; k < 5; k++) { ipe(-(CAL1 - 1.1), -6 - k * 7.4, k); ipe(CAL1 - 1.1, -9 - k * 7.4, k + 9); }
const NUVENS = [...Array(7)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 5; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1 + hs(k * 7 + q) * .8, 1), M(0xffc0a8, { roughness: 1, emissive: 0xff8a6a, emissiveIntensity: .25 })); b.position.set(q * 1.3 - 2.6, hs(k + q) * .6, hs(q * 3 + k) * .8); g.add(b); }
  g.position.set(-25 + k * 8, 15 + hs(k) * 4, -34 - hs(k + 4) * 8); add(g); return g; });
// mato na terra (fala 0)
const MATO = [...Array(46)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.28 + hs(k) * .25, 0), M([0x4f9a32, 0x67b13f, 0x3f8a2c][k % 3]))); m.position.set((hs(k + 1) - .5) * (2 * RW - .6), .1, -.6 - hs(k + 2) * (LEN - 2)); m.scale.y = .7; return add(m); });
const GRAMA_PISTA = new THREE.Mesh(new THREE.PlaneGeometry(2 * RW, LEN), GRAMA); GRAMA_PISTA.rotation.x = -Math.PI / 2; GRAMA_PISTA.position.set(0, .006, -LEN / 2); add(GRAMA_PISTA);
// sulcos dos pneus do caminhão (fala 3)
const SULCO = [-1, 1].map(s => { const g = new THREE.PlaneGeometry(.42, 1); g.translate(0, -.5, 0); const m = new THREE.Mesh(g, M(0x3a2414)); m.rotation.x = -Math.PI / 2; m.position.set(-1.6 + s * .95, .008, 0); return add(m); });
// ---- máquinas e carros (andam em -z: a traseira olha para a câmera) ----
const MAT_PNEU = M(0x222326, { roughness: .9 }), MAT_ARO = M(0xb9bdc2, { metalness: .6, roughness: .3 });
const roda = (r, w) => { const g = new THREE.Group(); const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 18), MAT_PNEU)); p.rotation.z = Math.PI / 2; g.add(p);
  const a = new THREE.Mesh(new THREE.CylinderGeometry(r * .5, r * .5, w + .02, 12), MAT_ARO); a.rotation.z = Math.PI / 2; g.add(a); return g; };
const veiculo = () => { const g = new THREE.Group(); g.rodas = []; add(g); return g; };
const poeRoda = (g, r, w, x, z) => { const q = roda(r, w); q.position.set(x, r, z); g.add(q); g.rodas.push(q); return q; };
const caixaV = (g, w, h, d, x, y, z, mat) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); m.position.set(x, y, z); g.add(m); return m; };
const VIDRO = M(0x8fd0f0, { roughness: .1, metalness: .3 });
const carro = cor => { const g = veiculo(); caixaV(g, 1.8, .6, 4, 0, .62, 0, M(cor, { roughness: .4 })); caixaV(g, 1.6, .55, 2, 0, 1.18, .2, VIDRO); caixaV(g, 1.62, .08, 2.02, 0, 1.47, .2, M(cor, { roughness: .4 }));
  [[.85, 1.3], [-.85, 1.3], [.85, -1.3], [-.85, -1.3]].forEach(([x, z]) => poeRoda(g, .34, .26, x, z));
  [-1, 1].forEach(s => { caixaV(g, .3, .12, .04, s * .6, .7, 2.01, M(0xff3020, { emissive: 0xff2010, emissiveIntensity: .4 })); caixaV(g, .3, .12, .04, s * .6, .7, -2.01, M(0xfff6d0, { emissive: 0xfff0b0, emissiveIntensity: .5 })); }); return g; };
const AMARELO = M(0xf2b51c, { roughness: .5 }), CINZA_M = M(0x55595e);
const rolo = () => { const g = veiculo(); caixaV(g, 1.9, 1.1, 2.2, 0, 1.15, 1.2, AMARELO); caixaV(g, 1.3, .9, 1.1, 0, 2.15, 1.3, VIDRO); caixaV(g, 1.5, .08, 1.4, 0, 2.65, 1.3, AMARELO);
  const tambor = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.78, .78, 2.3, 24), M(0x8c9096, { metalness: .5, roughness: .35 }))); tambor.rotation.z = Math.PI / 2; tambor.position.set(0, .78, -1.2); g.add(tambor); g.rodas.push(tambor);
  caixaV(g, 2.4, .2, .5, 0, 1.45, -1.2, AMARELO); [-1, 1].forEach(s => caixaV(g, .12, .8, .6, s * 1.2, 1.05, -1.2, AMARELO));
  [-1, 1].forEach(s => poeRoda(g, .62, .5, s * .95, 1.8)); return g; };
const caminhao = cor => { const g = veiculo(); caixaV(g, 2.3, 1.7, 1.8, 0, 1.45, -2.7, M(cor, { roughness: .45 })); caixaV(g, 2.1, .7, .05, 0, 1.75, -3.61, VIDRO);
  caixaV(g, 2.3, .25, 5.2, 0, .75, .1, CINZA_M); g.carga = caixaV(g, 2.4, 1.3, 4, 0, 1.55, .8, M(0x8d6e4a, { roughness: .7 }));
  [-2.5, .2, 1.7].forEach(z => [-1, 1].forEach(s => poeRoda(g, .52, .45, s * .95, z))); return g; };
const espargidor = () => { const g = veiculo(); caixaV(g, 2.3, 1.7, 1.8, 0, 1.45, -2.7, M(0xe8e4dc)); caixaV(g, 2.1, .7, .05, 0, 1.75, -3.61, VIDRO); caixaV(g, 2.3, .25, 5.2, 0, .75, .1, CINZA_M);
  const tq = sombra(new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 4, 22), M(0x1c1c1e, { metalness: .4, roughness: .3 }))); tq.rotation.x = Math.PI / 2; tq.position.set(0, 1.9, .6); g.add(tq);
  caixaV(g, 3.6, .1, .1, 0, .45, 2.75, M(0x2a2a2a)); [-2.5, .2, 1.7].forEach(z => [-1, 1].forEach(s => poeRoda(g, .52, .45, s * .95, z))); return g; };
const vibro = () => { const g = veiculo(); caixaV(g, 2.6, 1.1, 2.8, 0, 1.05, .2, AMARELO); caixaV(g, 1.2, .9, 1, 0, 2, .7, VIDRO); caixaV(g, 1.5, .08, 1.3, 0, 2.5, .7, AMARELO);
  const fun = sombra(new THREE.Mesh(new THREE.BoxGeometry(3, .9, 1.5), AMARELO)); fun.position.set(0, 1.15, -1.9); g.add(fun); caixaV(g, 2.7, .5, 1.3, 0, 1.45, -1.9, M(0x2a2b2d, { roughness: .9 }));
  caixaV(g, 2 * RW - .3, .35, .5, 0, .45, 1.9, M(0x3d4045)); [-1, 1].forEach(s => poeRoda(g, .45, .7, s * 1.05, -.4)); return g; };
const CARRO = carro(0xd8342c), CARRO2 = carro(0x2f7fd6), CARRO3 = carro(0xf0f0ec), CAMINHAO = caminhao(0xe07a1f);
const ROLO = rolo(), ESPARG = espargidor(), VIBRO = vibro();
// ---- partículas ----
const bola = (c, r, o = {}) => add(new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), new THREE.MeshStandardMaterial({ color: c, roughness: .4, ...o })));
const GOTAS = [...Array(70)].map(() => bola(0x3aa4ff, .07, { emissive: 0x2a7fd0, emissiveIntensity: .35 }));
const PEDRAS = [...Array(30)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.07 + hs(k) * .05, 0), M([0x8a8d91, 0xa9acaf, 0x6f7276][k % 3]))); return add(m); });
const LAMA = [...Array(26)].map((_, k) => bola(k % 2 ? 0x5a3a22 : 0x6e4a2c, .08));
const PRETO = [...Array(36)].map(() => bola(0x0c0c0c, .045, { roughness: .1 }));
const VAPOR = [...Array(40)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.25, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .4, depthWrite: false }))));
const FUROS = [...Array(70)].map((_, k) => { const m = new THREE.Mesh(new THREE.CircleGeometry(.07 + hs(k) * .06, 8), M(0x0e0e0f)); m.rotation.x = -Math.PI / 2; m.position.set((hs(k + 3) - .5) * (2 * RW - .8), Y_ASF + .015, -1 - hs(k + 8) * 26); return add(m); });
const BRILHOS = [...Array(12)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.12, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
