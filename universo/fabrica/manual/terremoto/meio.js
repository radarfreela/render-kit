// ---------- TERREMOTO (cena escrita à mão, 01/12) · bloco de terra cortado com camadas coloridas e uma cidadezinha em cima, manhã de céu limpo;
// o planeta aparece como globo no espaço azul-escuro (corte com o núcleo quente, placas, o Brasil) ----------
chao.visible = false;
R.toneMappingExposure = 1.05; hemi.color.setHex(0xf2f6ff); hemi.groundColor.setHex(0x9a7a5a); hemi.intensity = 1.05; sol.color.setHex(0xfff2dc); sol.intensity = 2.4; sol.position.set(6, 10, 9);
Object.assign(sol.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 }); sol.shadow.camera.updateProjectionMatrix();
C.far = 900; C.updateProjectionMatrix();
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const P2 = (x, y) => new THREE.Vector2(x, y);
const tex = (cv, rx = 1, ry = 1) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
const tela = (w, h, f) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; f(cv.getContext('2d'), w, h); return cv; };
// ---- dois céus: manhã limpa (bloco) e espaço azul-escuro com estrelas (globo) ----
const CEU_DIA = new THREE.Mesh(new THREE.SphereGeometry(500, 32, 16), new THREE.MeshBasicMaterial({ map: tex(tela(4, 256, (x) => { const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#5aa8e6'); g.addColorStop(.42, '#a8d4f2'); g.addColorStop(.5, '#fbe7c6'); g.addColorStop(1, '#e8d6b8'); x.fillStyle = g; x.fillRect(0, 0, 4, 256); })), side: THREE.BackSide, fog: false, depthWrite: false })); S.add(CEU_DIA);
const CEU_ESP = new THREE.Mesh(new THREE.SphereGeometry(480, 32, 16), new THREE.MeshBasicMaterial({ map: tex(tela(1024, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#060a1c'); g.addColorStop(.5, '#0d1a3a'); g.addColorStop(1, '#060a1c');
  x.fillStyle = g; x.fillRect(0, 0, w, h); for (let k = 0; k < 900; k++) { x.fillStyle = `rgba(255,255,255,${.3 + hs(k) * .7})`; const r = hs(k + 3) * 1.4 + .3; x.beginPath(); x.arc(hs(k + 1) * w, hs(k + 2) * h, r, 0, 6.3); x.fill(); } })), side: THREE.BackSide, fog: false, depthWrite: false })); S.add(CEU_ESP);
S.fog.near = 200; S.fog.far = 800;
const NUVENS = [...Array(5)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 4; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(2 + hs(k * 5 + q) * 1.6, 1), M(0xffffff, { roughness: 1 })); b.position.set(q * 3 - 4.5, hs(k + q) * 1.5, 0); g.add(b); }
  g.position.set(-25 + k * 8, 18 + hs(k) * 6, -60 - hs(k + 2) * 30); S.add(g); return g; });
// ================= BLOCO: duas placas cortadas, manto embaixo, cidade em cima =================
const BLOCO = new THREE.Group(); add(BLOCO);
const LP = 2.6, HP = 2.2, DP = 3.4;                           // largura de cada placa, espessura, profundidade
const camadas = (cores) => tela(64, 512, (x, w, h) => { let y = 0; cores.forEach(([c, f]) => { x.fillStyle = c; x.fillRect(0, y, w, f * h + 1); y += f * h; });
  for (let k = 0; k < 500; k++) { x.fillStyle = `rgba(${hs(k) > .5 ? '255,255,255' : '40,20,10'},.12)`; x.beginPath(); x.arc(hs(k + 1) * w, hs(k + 2) * h, 1 + hs(k + 3) * 2, 0, 6.3); x.fill(); } });
const TEX_L = tex(camadas([['#6aa84f', .05], ['#8a5a3c', .14], ['#c8743a', .16], ['#e2a54a', .18], ['#b05a3a', .16], ['#7a6a8a', .17], ['#5a4a6a', .14]]));
const TEX_R = tex(camadas([['#6aa84f', .05], ['#7a5236', .12], ['#d08a4a', .2], ['#e8c070', .14], ['#a8503a', .19], ['#6a7a9a', .16], ['#4a5a7a', .14]]));
function placa(texC, x0) { const g = new THREE.BoxGeometry(LP, HP, DP, 30, 6, 1); g.translate(x0 + LP / 2 * Math.sign(x0 || 1) * 0, -HP / 2, -DP / 2);
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: texC, roughness: .9, emissive: 0xff3a1a, emissiveIntensity: 0 })); m.castShadow = m.receiveShadow = true; m.base = Float32Array.from(g.attributes.position.array); BLOCO.add(m); return m; }
const PL = placa(TEX_L, 0); PL.geometry.translate(-LP / 2, 0, 0); PL.base = Float32Array.from(PL.geometry.attributes.position.array);
const PR = placa(TEX_R, 0); PR.geometry.translate(LP / 2, 0, 0); PR.base = Float32Array.from(PR.geometry.attributes.position.array);
// manto: rocha mole e quente embaixo
const mantoTex = tex(tela(256, 128, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#ff8a2a'); g.addColorStop(1, '#c8341a'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let k = 0; k < 40; k++) { x.strokeStyle = `rgba(255,${200 + hs(k) * 55},120,.35)`; x.lineWidth = 3; x.beginPath(); for (let p = 0; p <= w; p += 8) x.lineTo(p, hs(k) * h + Math.sin(p / 30 + k) * 8); x.stroke(); } }), 2, 1);
const MANTO = new THREE.Mesh(new THREE.BoxGeometry(LP * 2 + .6, 1.3, DP), new THREE.MeshStandardMaterial({ map: mantoTex, emissive: 0xff5a1a, emissiveMap: mantoTex, emissiveIntensity: .7, roughness: .6 })); MANTO.position.set(0, -HP - .65, -DP / 2); BLOCO.add(MANTO);
// falha: fresta escura entre as placas
const FALHA = new THREE.Mesh(new THREE.PlaneGeometry(.05, HP), new THREE.MeshBasicMaterial({ color: 0x1a0c08 })); FALHA.position.set(0, -HP / 2, .015); BLOCO.add(FALHA);
const MAT_FALHA_LUZ = new THREE.MeshBasicMaterial({ color: 0xffd21f, transparent: true, opacity: 0, depthTest: false });
const FALHA_LUZ = new THREE.Mesh(new THREE.PlaneGeometry(.12, HP), MAT_FALHA_LUZ); FALHA_LUZ.position.set(0, -HP / 2, .03); FALHA_LUZ.renderOrder = 4; BLOCO.add(FALHA_LUZ);
// altura da superfície em x (flexão das placas e degrau depois do tremor)
let FLEX = 0, SALTO = 0;
const sup = x => FLEX * Math.exp(-(((x) / 1.1) ** 2)) * (x < 0 ? 1 : .6) + (x > 0 ? SALTO : 0);
function deforma() { [[PL, 0], [PR, 1]].forEach(([m, lado]) => { const p = m.geometry.attributes.position, b = m.base; for (let k = 0; k < p.count; k++) { const x = b[k * 3], y = b[k * 3 + 1];
    const prof = 1 - (-y / HP) * .35; p.setY(k, y + sup(x) * prof); } p.needsUpdate = true; m.geometry.computeVertexNormals(); }); }
// cidade
const CORES = [0xf28b82, 0xfbbc04, 0x81c995, 0x8ab4f8, 0xc58af9, 0xffffff, 0xf6aea9, 0x4fc3c3];
const janelas = tex(tela(64, 128, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(40,60,90,.55)'; for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) x.fillRect(6 + c * 20, 8 + r * 20, 12, 12); }));
const PREDIOS = [...Array(13)].map((_, k) => { const x = -LP + .3 + k * (LP * 2 - .6) / 12 + (hs(k) - .5) * .15, hgt = .35 + hs(k + 4) * .9, wd = .22 + hs(k + 7) * .12;
  const m = new THREE.Mesh(new THREE.BoxGeometry(wd, hgt, wd), new THREE.MeshStandardMaterial({ color: CORES[k % CORES.length], map: janelas, roughness: .7 })); m.geometry.translate(0, hgt / 2, 0); sombra(m);
  m.position.set(x, 0, -.6 - hs(k + 9) * 1.6); m.x0 = m.position.x; BLOCO.add(m); return m; });
const ARVORES = [...Array(10)].map((_, k) => { const g = new THREE.Group(); const tr = new THREE.Mesh(new THREE.CylinderGeometry(.03, .04, .2, 6), M(0x7a5236)); tr.position.y = .1; g.add(tr);
  const c = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.16, 0), M(0x4caf50))); c.position.y = .3; g.add(c); g.position.set(-LP + .2 + hs(k + 20) * (LP * 2 - .4), 0, -.25 - hs(k + 30) * .25); BLOCO.add(g); return g; });
const RUA = new THREE.Mesh(new THREE.PlaneGeometry(LP * 2, .35), M(0x4a4d52)); RUA.rotation.x = -Math.PI / 2; RUA.position.set(0, .01, -2.6); BLOCO.add(RUA);
const CARROS = [...Array(4)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.2, .09, .11), M([0xe8402f, 0x2f7fd6, 0xf5c518, 0xffffff][k]))); m.position.z = -2.6 + (k % 2 ? .08 : -.08); BLOCO.add(m); return m; });
const PASSAROS = [...Array(5)].map(() => { const g = new THREE.Group(); [1, -1].forEach(s => { const a = new THREE.Mesh(new THREE.BoxGeometry(.12, .01, .04), M(0x2a2d33)); a.position.x = s * .06; a.rotation.z = s * .3; g.add(a); }); BLOCO.add(g); return g; });
// tremor: ondas saindo do ponto de quebra; hipocentro e epicentro
const ONDAS = [...Array(5)].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(.96, 1, 64), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthTest: false })); m.position.z = .04; m.renderOrder = 5; BLOCO.add(m); return m; });
const HIPO = new THREE.Mesh(new THREE.OctahedronGeometry(.16, 0), new THREE.MeshBasicMaterial({ color: 0xffd21f, depthTest: false })); HIPO.position.set(0, -1.35, .06); HIPO.renderOrder = 6; BLOCO.add(HIPO);
const MAT_TRACO = new THREE.MeshBasicMaterial({ color: 0xffd21f, transparent: true, opacity: 0, depthTest: false });
const TRACOS = [...Array(7)].map((_, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.04, .12), MAT_TRACO); m.position.set(0, -1.2 + k * .19, .05); m.renderOrder = 6; BLOCO.add(m); return m; });
const EPI = new THREE.Group(); BLOCO.add(EPI);
{ const c = new THREE.Mesh(new THREE.ConeGeometry(.09, .26, 12), new THREE.MeshStandardMaterial({ color: 0xe8402f, emissive: 0xff2a1a, emissiveIntensity: .4 })); c.rotation.x = Math.PI; c.position.y = .13; EPI.add(c);
  const b = new THREE.Mesh(new THREE.SphereGeometry(.11, 14, 10), new THREE.MeshStandardMaterial({ color: 0xe8402f, emissive: 0xff2a1a, emissiveIntensity: .4 })); b.position.y = .3; EPI.add(b); EPI.position.set(0, 0, -.15); }
// mar e praia (tsunami)
const MAR = new THREE.Mesh(new THREE.BoxGeometry(LP * 2, .5, DP, 80, 1, 1), new THREE.MeshStandardMaterial({ color: 0x1f8fd0, transparent: true, opacity: .82, roughness: .15, metalness: .1 }));
MAR.geometry.translate(0, .25, -DP / 2); MAR.base = Float32Array.from(MAR.geometry.attributes.position.array); BLOCO.add(MAR);
const PRAIA = new THREE.Group(); BLOCO.add(PRAIA);
{ const a = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.1, .65, DP), M(0xf2d9a0))); a.position.set(LP - .55, .32, -DP / 2); PRAIA.add(a);
  [0, 1, 2].forEach(k => { const g = new THREE.Group(); const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.03, .04, .6, 6), M(0x9a7a52))); tr.position.y = .3; tr.rotation.z = -.15; g.add(tr);
    for (let f = 0; f < 6; f++) { const fo = new THREE.Mesh(new THREE.ConeGeometry(.06, .5, 4), M(0x2f8a34)); fo.scale.z = .3; const a2 = f / 6 * Math.PI * 2; fo.position.set(Math.cos(a2) * .2 - .05, .6, Math.sin(a2) * .2); fo.rotation.set(Math.sin(a2) * 1.2, 0, -Math.cos(a2) * 1.2); g.add(fo); }
    g.position.set(LP - .8 + k * .25, .65, -.6 - k * .9); PRAIA.add(g); });
  [0, 1].forEach(k => { const c = sombra(new THREE.Mesh(new THREE.BoxGeometry(.28, .22, .28), M([0xf28b82, 0xfbbc04][k]))); c.position.set(LP - .3, .76, -1.6 - k * .7); PRAIA.add(c); }); }
const RESPINGOS = [...Array(30)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.04, 6, 4), M(0xe8f6ff)); m.visible = false; BLOCO.add(m); return m; });
// ================= GLOBO (inteiro, com continentes e placas) e GLOBO cortado (núcleo quente) =================
const RG = 2.2;
const LL = (lo, la, w, h) => [(lo + 180) / 360 * w, (90 - la) / 180 * h];
const CONT = { am_sul: [[-80, 10], [-62, 11], [-50, 2], [-35, -6], [-39, -22], [-48, -28], [-57, -38], [-65, -55], [-72, -50], [-74, -40], [-71, -18], [-81, -5]],
  am_norte: [[-165, 65], [-140, 70], [-95, 72], [-70, 60], [-55, 50], [-80, 30], [-82, 25], [-97, 18], [-88, 15], [-78, 8], [-105, 22], [-118, 33], [-125, 48], [-150, 58]],
  africa: [[-17, 15], [-5, 35], [10, 37], [32, 31], [43, 12], [51, 11], [40, -15], [32, -28], [20, -35], [12, -18], [9, 4], [-8, 5]],
  europa_asia: [[-10, 36], [-9, 43], [0, 50], [10, 58], [25, 70], [60, 72], [100, 76], [140, 72], [175, 68], [160, 58], [140, 45], [122, 30], [108, 20], [100, 8], [90, 22], [78, 8], [72, 20], [57, 25], [48, 30], [36, 36], [26, 40], [12, 44]],
  australia: [[114, -22], [122, -15], [135, -12], [145, -15], [153, -26], [147, -38], [135, -35], [116, -34]] };
const BORDAS = [[[-35, 70], [-30, 50], [-40, 30], [-45, 15], [-30, 5], [-15, -10], [-14, -30], [-18, -50], [-10, -58]], [[-82, 8], [-80, -5], [-76, -20], [-74, -35], [-76, -48], [-70, -58]],
  [[-110, 25], [-125, 40], [-130, 52], [-155, 58], [-180, 55]], [[-82, 8], [-95, 15], [-110, 25]], [[180, 55], [160, 50], [145, 40], [140, 30], [128, 10], [125, -5], [150, -8], [170, -20], [178, -38]], [[-10, -58], [30, -50], [70, -40], [80, -10], [60, 15], [43, 12]], [[-10, 36], [20, 38], [40, 36], [60, 30], [80, 30], [95, 25], [100, 8], [105, -8], [125, -5]]];
const desenhaGlobo = (destaque) => tela(1024, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2a6ab0'); g.addColorStop(.5, '#2f8fd0'); g.addColorStop(1, '#2a6ab0'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  Object.entries(CONT).forEach(([n, ps]) => { x.fillStyle = n === 'am_sul' && destaque ? '#7ccf5a' : '#5aa84a'; x.beginPath(); ps.forEach((p, k) => { const [a, b] = LL(p[0], p[1], w, h); k ? x.lineTo(a, b) : x.moveTo(a, b); }); x.closePath(); x.fill(); x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 2; x.stroke(); });
  if (destaque) { const [a, b] = LL(-50, -12, w, h); x.fillStyle = '#ffd21f'; x.beginPath(); [[-74, -8], [-60, 5], [-50, 4], [-35, -6], [-39, -22], [-53, -33], [-58, -30], [-57, -20], [-65, -10]].forEach((p, k) => { const [u, v] = LL(p[0], p[1], w, h); k ? x.lineTo(u, v) : x.moveTo(u, v); }); x.closePath(); x.globalAlpha = .85; x.fill(); x.globalAlpha = 1; }
  x.fillStyle = '#e8f4ff'; x.fillRect(0, 0, w, 20); x.fillRect(0, h - 26, w, 26);
  BORDAS.forEach(ps => { x.strokeStyle = '#ff5a1a'; x.lineWidth = 6; x.lineJoin = 'round'; x.shadowColor = '#ffaa3a'; x.shadowBlur = 10; x.beginPath(); ps.forEach((p, k) => { const [a, b] = LL(p[0], p[1], w, h); k ? x.lineTo(a, b) : x.moveTo(a, b); }); x.stroke(); x.shadowBlur = 0; }); });
const TEX_G = tex(desenhaGlobo(false)), TEX_G2 = tex(desenhaGlobo(true));
const MAT_GLOBO = new THREE.MeshStandardMaterial({ map: TEX_G, roughness: .7, emissive: 0xffffff, emissiveMap: TEX_G, emissiveIntensity: .12 });
const GLOBO = new THREE.Mesh(new THREE.SphereGeometry(RG, 64, 40), MAT_GLOBO); add(GLOBO);
const AURA = new THREE.Mesh(new THREE.SphereGeometry(RG * 1.06, 48, 32), new THREE.MeshBasicMaterial({ color: 0x7fc8ff, transparent: true, opacity: .18, side: THREE.BackSide })); add(AURA);
// globo cortado: metade de trás + disco do corte com crosta, manto e núcleo
const GCORTE = new THREE.Group(); add(GCORTE);
{ const casca = new THREE.Mesh(new THREE.SphereGeometry(RG, 48, 32, Math.PI, Math.PI), new THREE.MeshStandardMaterial({ map: TEX_G, roughness: .7, side: THREE.DoubleSide })); GCORTE.add(casca);
  const disco = new THREE.Mesh(new THREE.CircleGeometry(RG, 64), new THREE.MeshStandardMaterial({ map: tex(tela(512, 512, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, '#fff6c0'); g.addColorStop(.18, '#ffd23a'); g.addColorStop(.34, '#ffa02a'); g.addColorStop(.55, '#ff6a1a'); g.addColorStop(.9, '#c8341a'); g.addColorStop(.93, '#6a4a3a'); g.addColorStop(.985, '#8a6a4a'); g.addColorStop(1, '#5aa84a'); x.fillStyle = g; x.fillRect(0, 0, w, h); })),
    emissive: 0xff7a1a, emissiveIntensity: .55, roughness: .6 })); disco.position.z = .001; GCORTE.add(disco);
  disco.material.emissiveMap = disco.material.map; }
// unha crescendo (comparação da velocidade das placas)
const DEDO = new THREE.Group(); add(DEDO);
{ const d = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.32, 1.4, 6, 12), M(0xd8a07a, { roughness: .6 }))); d.rotation.z = Math.PI / 2; DEDO.add(d);
  const u = new THREE.Mesh(new THREE.BoxGeometry(.5, .06, .44), M(0xf8e0d4, { roughness: .3 })); u.position.set(.6, .3, 0); DEDO.add(u);
  const ponta = new THREE.Mesh(new THREE.BoxGeometry(.2, .06, .44), M(0xffffff, { roughness: .3, emissive: 0xffffff, emissiveIntensity: .3 })); ponta.position.set(.95, .3, 0); DEDO.add(ponta); DEDO.ponta = ponta;
  const regua = new THREE.Mesh(new THREE.BoxGeometry(1.6, .05, .3), M(0xf5c518)); regua.position.set(.6, -.45, .2); DEDO.add(regua);
  for (let k = 0; k <= 8; k++) { const r = new THREE.Mesh(new THREE.BoxGeometry(.02, .02, k % 4 ? .1 : .18), M(0x1c1c1e)); r.position.set(-.2 + k * .2, -.41, .3); DEDO.add(r); } }
const BRILHOS = [...Array(14)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.07, 0), new THREE.MeshBasicMaterial({ color: 0xfff2b0 }))));
