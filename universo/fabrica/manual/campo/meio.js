// ---------- CAMPO DE FUTEBOL (cena escrita à mão, 30/11) · campo ao longo de -z; a frente (z = 0) é cortada para ver as camadas ----------
chao.visible = false;
R.toneMappingExposure = 1.08; hemi.groundColor.setHex(0xa9a49a);
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const P2 = (x, y) => new THREE.Vector2(x, y);
// ---- medidas (camadas exageradas para dar para ver) ----
const HW = 13, LEN = 44, NSG = 12, SL = LEN / NSG, CR = .8;           // meia largura, comprimento, caimento no meio
const E_BRITA = .32, E_AREIA = .78, E_GRAMA = .9;                        // topo de cada camada acima do terreno com caimento
const XD = [-9, -4.5, 0, 4.5, 9], YD = -.62, RD = .16;                   // drenos
const yS = (x, c = 1) => CR * c * cl(1 - Math.abs(x) / HW);              // terreno com caimento
const yF = x => yS(x) + E_GRAMA;                                          // topo do gramado
// ---- texturas ----
const tela = (w, h, f, rx = 1, ry = 1) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; f(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
const pontos = (base, cores, n, tam) => (x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h); for (let k = 0; k < n; k++) { const r = tam * (.4 + hs(k + 2)); x.fillStyle = cores[k % cores.length]; x.beginPath(); x.ellipse(hs(k) * w, hs(k + 5) * h, r * 1.3, r, hs(k + 4) * 3, 0, 6.3); x.fill(); } };
const MAT_TERRA = M(0x6f4c30), MAT_TERRA_F = new THREE.MeshStandardMaterial({ map: tela(256, 256, pontos('#8a5e3a', ['rgba(40,24,12,.35)', 'rgba(215,175,125,.35)'], 500, 3), .3, .3), roughness: 1 });
const MAT_TERRA_TOPO = new THREE.MeshStandardMaterial({ map: tela(256, 256, pontos('#a8784a', ['rgba(70,45,22,.4)', 'rgba(220,185,135,.4)'], 600, 3), .5, .5), roughness: 1 });
const MAT_LAMA = new THREE.MeshStandardMaterial({ map: tela(256, 256, pontos('#5a3a22', ['rgba(30,18,8,.5)', 'rgba(120,90,60,.4)'], 600, 3), .5, .5), roughness: .25 });
const MAT_BRITA = new THREE.MeshStandardMaterial({ map: tela(256, 256, pontos('#8f9296', ['#6c6f73', '#b5b8bb', '#5b5e62', '#a3a6aa'], 1300, 6), .5, .5), roughness: .9 });
const MAT_AREIA = new THREE.MeshStandardMaterial({ map: tela(256, 256, pontos('#e2c27f', ['rgba(150,110,50,.35)', 'rgba(255,240,200,.5)'], 1500, 1.6), .5, .5), roughness: 1 });
const MAT_GRAMA = new THREE.MeshStandardMaterial({ map: tela(256, 256, (x, w, h) => { for (let k = 0; k < 8; k++) { x.fillStyle = k % 2 ? '#4fa636' : '#5cb43f'; x.fillRect(0, k * 32, w, 32); } for (let k = 0; k < 900; k++) { x.fillStyle = `rgba(${hs(k) > .5 ? '30,90,20' : '150,220,110'},.25)`; x.fillRect(hs(k + 1) * w, hs(k + 2) * h, 2, 4); } }, .08, .08), roughness: .9 });
const MAT_GRAMA_F = new THREE.MeshStandardMaterial({ map: tela(256, 64, (x, w, h) => { x.fillStyle = '#4c9a32'; x.fillRect(0, 0, w, h); for (let k = 0; k < 300; k++) { x.fillStyle = hs(k) > .5 ? '#2f7a22' : '#7cc957'; x.fillRect(hs(k + 1) * w, hs(k + 2) * h * .5, 2, h); } }, .5, 1), roughness: .9 });
const GRAMA_FORA = new THREE.MeshStandardMaterial({ color: 0x3f5a3a, roughness: 1 });
const MAT_AGUA = new THREE.MeshStandardMaterial({ color: 0x3a9be0, transparent: true, opacity: .72, roughness: .08, metalness: .1 });
// ---- terreno ----
const uvMundo = (g, w, h, d) => { const uv = g.attributes.uv, dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]; for (let f = 0; f < 6; f++) for (let q = 0; q < 4; q++) { const j = f * 4 + q; uv.setXY(j, uv.getX(j) * dims[f][0], uv.getY(j) * dims[f][1]); } return g; };
const caixa = (x0, x1, y0, y1, z0, z1, topo, frente, lado = MAT_TERRA) => { const m = new THREE.Mesh(uvMundo(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), x1 - x0, y1 - y0, z1 - z0), [lado, lado, topo || lado, lado, frente || lado, lado]);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); m.receiveShadow = true; return add(m); };
caixa(-HW, HW, -14, 0, -LEN, 0, MAT_TERRA_TOPO, MAT_TERRA_F);
caixa(-60, -HW, -14, 0, -LEN - 40, 0, GRAMA_FORA, MAT_TERRA_F); caixa(HW, 60, -14, 0, -LEN - 40, 0, GRAMA_FORA, MAT_TERRA_F); caixa(-HW, HW, -14, 0, -LEN - 40, -LEN, GRAMA_FORA);
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(300, 200), GRAMA_FORA); g.rotation.x = -Math.PI / 2; g.position.set(0, -.01, -120); add(g); }
// caimento: cunha de terra por cima (cresce na fala 2)
const faixaX = (f0, f1) => { const xs = [-HW, -HW / 2, 0, HW / 2, HW]; return new THREE.Shape([...xs.map(x => P2(x, f0(x))), ...xs.slice().reverse().map(x => P2(x, f1(x)))]); };
const CUNHA = new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape([P2(-HW, 0), P2(HW, 0), P2(0, CR)]), { depth: LEN, bevelEnabled: false }), [MAT_TERRA_F, MAT_TERRA_TOPO]); CUNHA.position.z = -LEN; CUNHA.receiveShadow = true; add(CUNHA);
// valas com drenos (canos furados) e coletores nas laterais
const MAT_VALA = M(0x3a2414), MAT_CANO = M(0xf0f0ec, { roughness: .4 }), MAT_CANO_IN = M(0x2b2d30);
const furos = tela(256, 64, (x, w, h) => { x.fillStyle = '#f0f0ec'; x.fillRect(0, 0, w, h); x.fillStyle = '#2b2d30'; for (let c = 0; c < 16; c++) for (let r = 0; r < 3; r++) { x.beginPath(); x.arc(8 + c * 16, 12 + r * 20, 3.5, 0, 6.3); x.fill(); } }, 20, 1);
const MAT_FURADO = new THREE.MeshStandardMaterial({ map: furos, roughness: .4 });
const VALAS = XD.map(x => { const top = yS(x) + .006; const m = caixa(x - .3, x + .3, YD - .3, top, -LEN, .004, MAT_VALA, MAT_VALA, MAT_VALA); m.visible = false; return m; });
const DRENOS = XD.map(x => { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(RD, RD, LEN, 18, 1, true), MAT_FURADO); c.rotation.x = Math.PI / 2; c.position.z = -LEN / 2; g.add(c);
  const boca = new THREE.Mesh(new THREE.RingGeometry(RD * .78, RD, 20), MAT_CANO); boca.position.z = .012; g.add(boca); const miolo = new THREE.Mesh(new THREE.CircleGeometry(RD * .78, 20), MAT_CANO_IN); miolo.position.z = .008; g.add(miolo);
  const terra = new THREE.Mesh(new THREE.CircleGeometry(RD * .78, 20), M(0x6b4423)); terra.position.z = .01; g.add(terra); g.terra = terra; g.position.set(x, YD, 0); g.visible = false; return add(g); });
const MAT_DRENO_LUZ = new THREE.MeshBasicMaterial({ color: 0xffb21f, transparent: true, opacity: 0 });
const DRENO_LUZ = XD.map(x => { const m = new THREE.Mesh(new THREE.RingGeometry(RD + .02, RD + .1, 24), MAT_DRENO_LUZ); m.position.set(x, YD, .016); return add(m); });
// camadas em segmentos (se espalham ao longo do campo)
const camada = (f0, f1, frente, topo) => { const g = new THREE.ExtrudeGeometry(faixaX(f0, f1), { depth: SL, bevelEnabled: false });
  return [...Array(NSG)].map((_, k) => { const m = new THREE.Mesh(g, [k === 0 ? frente : topo, topo]); m.position.z = -SL * (k + 1); m.receiveShadow = true; m.visible = false; return add(m); }); };
const BRITA = camada(x => yS(x), x => yS(x) + E_BRITA, MAT_BRITA, MAT_BRITA);
const AREIA = camada(x => yS(x) + E_BRITA, x => yS(x) + E_AREIA, MAT_AREIA, MAT_AREIA);
const GRAMADO = camada(x => yS(x) + E_AREIA, x => yS(x) + E_GRAMA, MAT_GRAMA_F, MAT_GRAMA);
// linhas do campo (fim)
const LINHAS = new THREE.Group(); add(LINHAS);
{ const MB = M(0xffffff, { roughness: .6 }); const linha = (x, z, w, d) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), MB); m.rotation.x = -Math.PI / 2; m.position.set(x, yF(x) + .02, z); LINHAS.add(m); };
  linha(0, -LEN / 2, .2, .2); for (let k = -6; k <= 6; k++) linha(k * 1.6 + .8, -LEN / 2, 1.6, .16);
  const c = new THREE.Mesh(new THREE.RingGeometry(3.2, 3.38, 48), MB); c.rotation.x = -Math.PI / 2; c.position.set(0, yF(0) + .03, -LEN / 2); LINHAS.add(c);
  [-3, -LEN + 3].forEach(z => { for (let k = -2; k <= 2; k++) linha(k * 1.6, z + (z < -10 ? 5 : -5) * 0 + (z < -10 ? 5 : -5) * 1, 1.6, .16); }); }
// traves
const MAT_TRAVE = M(0xffffff, { roughness: .4, flatShading: false });
const trave = z => { const g = new THREE.Group(); const y0 = yF(0); [-2.2, 2.2].forEach(x => { const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 1.7, 10), MAT_TRAVE)); p.position.set(x, y0 - .1 + .85, 0); g.add(p); });
  const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 4.5, 10), MAT_TRAVE)); tr.rotation.z = Math.PI / 2; tr.position.set(0, y0 + 1.65, 0); g.add(tr);
  const rede = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.6, 1), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .25, roughness: 1 })); rede.position.set(0, y0 + .8, z < -10 ? -.5 : .5); g.add(rede);
  g.position.z = z; add(g); return g; };
const TRAVE1 = trave(-3.2), TRAVE2 = trave(-LEN + 2.4);
// áreas carecas do goleiro e fibras da grama híbrida
const CARECA = new THREE.Mesh(new THREE.CircleGeometry(1.6, 28), new THREE.MeshStandardMaterial({ map: tela(128, 128, pontos('#9a6e44', ['rgba(60,40,20,.4)', 'rgba(110,170,70,.5)'], 200, 4)), roughness: 1 })); CARECA.rotation.x = -Math.PI / 2; CARECA.position.set(0, yF(0) + .015, -4.6); CARECA.scale.set(1.3, .8, 1); add(CARECA);
const FIBRAS = new THREE.Group(); add(FIBRAS);
const MAT_SINT = M(0xd9f2c4, { roughness: .4 }), MAT_NAT = M(0x3f9a2a), MAT_RAIZ = M(0xf2e6c8);
const SINT = [], NAT = [], RAIZ = [];
for (let k = 0; k < 60; k++) { const x = 1 + k * .07 + (hs(k) - .5) * .03, z = .02 + hs(k + 3) * .05, y = yS(x) + E_AREIA;
  const s = new THREE.Mesh(new THREE.BoxGeometry(.025, .55, .025), MAT_SINT); s.position.set(x, y + .02, z); FIBRAS.add(s); SINT.push(s);
  const n = new THREE.Mesh(new THREE.BoxGeometry(.03, .25, .03), MAT_NAT); n.position.set(x + .035, y + .23, z); n.rotation.z = (hs(k + 8) - .5) * .4; FIBRAS.add(n); NAT.push(n);
  const r = new THREE.Mesh(new THREE.BoxGeometry(.012, .4, .012), MAT_RAIZ); r.position.set(x + .03, y - .2, z + .01); r.rotation.z = (hs(k + 6) - .5) * .9; FIBRAS.add(r); RAIZ.push(r); }
const COSTURA = new THREE.Group(); add(COSTURA);
{ const corpo = sombra(new THREE.Mesh(new THREE.BoxGeometry(.9, .5, .7), M(0xe07a1f))); corpo.position.y = .75; COSTURA.add(corpo); [-.3, 0, .3].forEach(x => { const ag = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, .55, 6), M(0x9aa0a6)); ag.position.set(x, .3, 0); COSTURA.add(ag); }); }
// aspersores
const ASP_POS = [[-7, -8], [7, -8], [-7, -22], [7, -22], [-7, -36], [7, -36], [0, -15], [0, -29]];
const MAT_ASP = M(0x2b2d30), ASP = ASP_POS.map(([x, z]) => { const g = new THREE.Group(); const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, .45, 10), MAT_ASP)); c.position.y = .2; g.add(c); const cab = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .08, 10), MAT_ASP); cab.position.y = .43; g.add(cab); g.position.set(x, yF(x) - .4, z); return add(g); });
// água: poças / lago / chuva atravessando
const LAGO = new THREE.Mesh(new THREE.BoxGeometry(2 * HW - .05, 1, LEN - .05), MAT_AGUA); LAGO.position.z = -LEN / 2; add(LAGO);
const POCAS = [...Array(9)].map((_, k) => { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 24), MAT_AGUA); m.rotation.x = -Math.PI / 2; m.position.set((hs(k + 5) - .5) * 20, .02, -4 - hs(k + 2) * 34); return add(m); });
// gente jogando e a bola
const boneco = cor => { const g = new THREE.Group(); const c = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.22, .55, 4, 10), M(cor))); c.position.y = .55; g.add(c);
  const h = sombra(new THREE.Mesh(new THREE.SphereGeometry(.2, 14, 10), M(0xc98e62))); h.position.y = 1.15; g.add(h); const cab = sombra(new THREE.Mesh(new THREE.SphereGeometry(.205, 14, 10, 0, 6.3, 0, 1.4), M(0x2b1d14))); cab.position.y = 1.18; g.add(cab);
  const pern = [-1, 1].map(s => { const p = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.08, .3, 3, 6), M(0x22262b))); p.position.set(s * .1, .18, 0); g.add(p); return p; }); g.pernas = pern; g.scale.setScalar(1.25); add(g); return g; };
const JOG = [boneco(0xd8342c), boneco(0x2f7fd6), boneco(0xd8342c), boneco(0x2f7fd6)], GOLEIRO = boneco(0xf2b51c);
const BOLA = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.17, 1), M(0xffffff, { roughness: .5 }))); add(BOLA);
// ---- mundo do campo: estádio à noite, refletores, arquibancada cheia ----
R.toneMappingExposure = 1.15; hemi.color.setHex(0x7f8fc8); hemi.groundColor.setHex(0x1c2238); hemi.intensity = .55; sol.color.setHex(0xaabbee); sol.intensity = .5;
const ceuTex = (() => { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 512; const x = cv.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#050a1e'); g.addColorStop(.45, '#0c1638'); g.addColorStop(.52, '#1d2c5c'); g.addColorStop(1, '#141c38'); x.fillStyle = g; x.fillRect(0, 0, 512, 512);
  for (let k = 0; k < 260; k++) { x.fillStyle = `rgba(255,255,255,${.4 + hs(k) * .6})`; x.fillRect(hs(k + 1) * 512, hs(k + 2) * 240, 1.5, 1.5); } const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; })();
S.add(new THREE.Mesh(new THREE.SphereGeometry(280, 32, 16), new THREE.MeshBasicMaterial({ map: ceuTex, side: THREE.BackSide, fog: false, depthWrite: false })));
S.fog.color.setHex(0x0e1736); S.fog.near = 80; S.fog.far = 260;
S.background.setHex(0x0c1638); C.far = 700; C.updateProjectionMatrix();
const LUZ_FRENTE = new THREE.DirectionalLight(0xc8d2ff, 1.5); LUZ_FRENTE.position.set(4, 6, 30); S.add(LUZ_FRENTE);   // luz dos refletores batendo no corte
const LUA = new THREE.Mesh(new THREE.CircleGeometry(5, 32), new THREE.MeshBasicMaterial({ color: 0xf4f1e0, fog: false })); LUA.position.set(-60, 70, -200); S.add(LUA);
// arquibancadas em volta (laterais e atrás do gol do fundo) com torcida
const CORES_TORCIDA = [0xd8342c, 0xf2f2f2, 0x2f7fd6, 0xf2b51c, 0xd8342c, 0x1a1a1a];
const degrau = (x0, x1, z0, z1, q, eixoZ) => { const w = x1 - x0, d = z1 - z0; const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(w, .7, d), M([0x6a7080, 0x7a8090][q % 2]))); m.position.set((x0 + x1) / 2, .35 + q * .7, (z0 + z1) / 2); add(m);
  const n = Math.floor((eixoZ ? d : w) / .7), geo = new THREE.BoxGeometry(.35, .55, .35); for (let k = 0; k < n; k++) { if (hs(k * 7 + q * 31 + x0) > .82) continue; const p = new THREE.Mesh(geo, M(CORES_TORCIDA[Math.floor(hs(k + q * 13 + z0) * 6)]));
    p.position.set(eixoZ ? (x0 + x1) / 2 : x0 + .35 + k * .7, .7 + q * .7 + .27, eixoZ ? z0 + .35 + k * .7 : (z0 + z1) / 2); add(p); } };
[-1, 1].forEach(s => { for (let q = 0; q < 6; q++) { const x = s * (HW + 2.5 + q * 1.6); degrau(x - .8, x + .8, -LEN + 2, -2, q, true); } });
for (let q = 0; q < 6; q++) { const z = -LEN - 3 - q * 1.6; degrau(-HW - 2, HW + 2, z - .8, z + .8, q, false); }
// torres de refletores nos cantos
const MAT_REFL = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4d8, emissiveIntensity: 2.2 });
[[-HW - 13, -3], [HW + 13, -3], [-HW - 13, -LEN + 2], [HW + 13, -LEN + 2]].forEach(([x, z], k) => { const g = new THREE.Group(); g.position.set(x, 0, z);
  const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.35, .55, 24, 8), M(0x9aa0a6, { metalness: .5 }))); p.position.y = 12; g.add(p);
  const painel = new THREE.Mesh(new THREE.BoxGeometry(5, 3, .5), M(0x3b3f45)); painel.position.y = 25; g.add(painel); for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { const l = new THREE.Mesh(new THREE.CircleGeometry(.36, 12), MAT_REFL); l.position.set(-2 + c, 24 + r * .95 - .95 + .1, .26); g.add(l); }
  g.lookAt(0, 0, -LEN / 2); g.rotation.x = 0; add(g);
  const sp = new THREE.SpotLight(0xfff2dc, 3.2, 0, .62, .5, 0); sp.position.set(x, 25, z); sp.target.position.set(x * .15, 0, -LEN / 2 + (z > -10 ? 8 : -8)); MUNDO.add(sp); MUNDO.add(sp.target); });
const NUVENS = [...Array(8)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 5; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6 + hs(k * 7 + q) * 1.2, 1), M(0x2a3358, { roughness: 1 })); b.position.set(q * 2 - 4, hs(k + q) * .8, hs(q * 3 + k) * 1.2); g.add(b); }
  g.position.set(-25 + k * 8, 22 + hs(k) * 5, -50 - hs(k + 4) * 15); add(g); return g; });
// partículas
const bola = (c, r, o = {}) => add(new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), new THREE.MeshStandardMaterial({ color: c, roughness: .4, ...o })));
const GOTAS = [...Array(80)].map(() => bola(0x3aa4ff, .07, { emissive: 0x2a7fd0, emissiveIntensity: .35 }));
const POEIRA = [...Array(40)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.3, 8, 6), new THREE.MeshBasicMaterial({ color: 0xc9a77a, transparent: true, opacity: .5, depthWrite: false }))));
const TERRINHA = [...Array(30)].map(() => bola(0x7a5232, .045));
const BRILHOS = [...Array(12)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.2, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
