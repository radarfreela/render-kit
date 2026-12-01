// ---------- CUPINZEIRO (cena escrita à mão, 01/12) · savana africana ao meio-dia; torre de barro cortada ao meio (z = 0) e o ninho no subsolo ----------
chao.visible = false;
const MUNDO = new THREE.Group(); S.add(MUNDO);                 // desliza para centralizar a peça da fala
const add = m => { MUNDO.add(m); return m; };
const P2 = (x, y) => new THREE.Vector2(x, y);
const tex = (cv, rx, ry) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
const box = (x0, x1, y0, y1, z0, z1, mat, g = MUNDO) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.add(m); return m; };
// ---- céu de savana: horizonte de poeira alaranjada, alto azul forte; sol a pino ----
{ const g = new THREE.SphereGeometry(170, 40, 20), p = g.attributes.position, cs = [], c = new THREE.Color(), a = new THREE.Color(); const par = [[-1, 0xe9a86a], [0, 0xf2b97a], [.08, 0xf7d9a4], [.3, 0x8fc6e8], [1, 0x2f7fc4]];
  for (let k = 0; k < p.count; k++) { const y = p.getY(k) / 170; let j = 0; while (j < par.length - 2 && y > par[j + 1][0]) j++; c.setHex(par[j][1]).lerp(a.setHex(par[j + 1][1]), cl((y - par[j][0]) / (par[j + 1][0] - par[j][0]))); cs.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })); m.renderOrder = -10; S.add(m); }
S.fog.color.setHex(0xeeb57c); CEU.setHex(0xeeb57c); S.background.setHex(0xeeb57c); S.fog.near = 34; S.fog.far = 120;
sol.color.setHex(0xfff0c8); sol.intensity = 3.3; sol.position.set(3, 16, 7); hemi.color.setHex(0xfff2dc); hemi.groundColor.setHex(0xa0502a); hemi.intensity = 1.0; R.toneMappingExposure = 1.08;
Object.assign(sol.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14 }); sol.shadow.camera.updateProjectionMatrix();
const SOL_DISCO = new THREE.Mesh(new THREE.SphereGeometry(4, 24, 16), new THREE.MeshBasicMaterial({ color: 0xfffbe8, fog: false })); SOL_DISCO.position.set(30, 70, -110); S.add(SOL_DISCO);
const HALO = new THREE.Mesh(new THREE.SphereGeometry(11, 24, 16), new THREE.MeshBasicMaterial({ color: 0xfff1c0, transparent: true, opacity: .25, fog: false, depthWrite: false })); HALO.position.copy(SOL_DISCO.position); S.add(HALO);
const NUVENS = [...Array(3)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 3; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6 + hs(k * 7 + q), 2), M(0xfff6ea, { roughness: 1, flatShading: false })); b.position.set(q * 1.8 - 1.8, hs(k + q) * .3, 0); b.scale.y = .35; g.add(b); }
  g.position.set(-40 + k * 30, 26 + hs(k) * 5, -70); add(g); return g; });
// ---- terra: bloco cortado na frente (z = 0) mostrando o subsolo; chão da frente some quando o corte abre ----
const terraCv = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'); x.fillStyle = '#c4622c'; x.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 1400; k++) { x.fillStyle = ['#b55424', '#d27238', '#a84c20', '#d98a4a'][k % 4]; x.globalAlpha = .45; x.fillRect(hs(k) * 256, hs(k + 40) * 256, 2 + hs(k + 3) * 4, 2 + hs(k + 5) * 3); } return cv; })();
const corteCv = (() => { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256; const x = cv.getContext('2d'); const cam = ['#c86a32', '#b0552a', '#9a4a26', '#86402a', '#733a2a'];
  cam.forEach((c, k) => { x.fillStyle = c; x.fillRect(0, k * 52, 512, 54); }); for (let k = 0; k < 500; k++) { x.fillStyle = ['#d9a070', '#6a3220', '#e0b080', '#5a2a18'][k % 4]; x.globalAlpha = .55; x.beginPath(); x.ellipse(hs(k) * 512, 10 + hs(k + 7) * 240, 1.5 + hs(k + 1) * 4, 1 + hs(k + 2) * 3, hs(k) * 3, 0, 6.3); x.fill(); } return cv; })();
const MAT_CHAO = new THREE.MeshStandardMaterial({ map: tex(terraCv, 20, 20), roughness: 1 });
const MAT_CORTE = new THREE.MeshStandardMaterial({ map: tex(corteCv, 2, 1), roughness: 1 });
const TERRA = sombra(new THREE.Mesh(new THREE.BoxGeometry(80, 7, 60), [MAT_CORTE, MAT_CORTE, MAT_CHAO, MAT_CORTE, MAT_CORTE, MAT_CORTE])); TERRA.position.set(0, -3.5, -30); add(TERRA);
const FRENTE = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), new THREE.MeshStandardMaterial({ map: tex(terraCv, 20, 10), roughness: 1, transparent: true })); FRENTE.rotation.x = -Math.PI / 2; FRENTE.position.set(0, 0, 20); FRENTE.receiveShadow = true; add(FRENTE);
const FUNDO_POCO = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), M(0x5a2a16, { roughness: 1 })); FUNDO_POCO.rotation.x = -Math.PI / 2; FUNDO_POCO.position.set(0, -6.98, 0); add(FUNDO_POCO);
// capim seco, acácias, morros longe
const MAT_CAPIM = M(0xd9b45a), MAT_CAPIM2 = M(0xc79a40);
const CAPIM = []; for (let k = 0; k < 170; k++) { const fr = k < 60; const x = (hs(k) - .5) * 60, z = fr ? 1 + hs(k + 1) * 18 : -2 - hs(k + 1) * 36; if (Math.abs(x) < 3 && z > -3 && z < 3) continue;
  const g = new THREE.Group(); for (let q = 0; q < 4; q++) { const f = new THREE.Mesh(new THREE.ConeGeometry(.06, .7 + hs(k + q) * .5, 4), q % 2 ? MAT_CAPIM : MAT_CAPIM2); f.position.set((hs(k + q * 3) - .5) * .3, .3, (hs(k + q * 5) - .5) * .3); f.rotation.z = (hs(k + q) - .5) * .7; g.add(f); }
  g.position.set(x, 0, z); g.userData.frente = fr; add(g); CAPIM.push(g); }
const acacia = (x, z, e) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(e); add(g); const tr = M(0x5a3a22);
  const t1 = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.12, .2, 2.6, 6), tr)); t1.position.y = 1.3; t1.rotation.z = .12; g.add(t1);
  [-1, 1].forEach(s => { const b = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.07, .1, 1.4, 5), tr)); b.position.set(s * .45, 2.8, 0); b.rotation.z = -s * .7; g.add(b); });
  const copa = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(1.7, 1), M(0x5d7a2a))); copa.scale.set(1.6, .32, 1.2); copa.position.y = 3.35; g.add(copa);
  const c2 = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(1.2, 1), M(0x6e8a34))); c2.scale.set(1.5, .3, 1.1); c2.position.set(.8, 3.6, .2); g.add(c2); return g; };
[[-11, -6, 1.3], [12, -9, 1.5], [-20, -18, 1.8], [22, -22, 2], [6, -26, 1.6], [-30, -30, 2.2], [-7, -40, 2], [32, -40, 2.4]].forEach(a => acacia(...a));
for (let k = 0; k < 6; k++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(10 + hs(k) * 6, 1), M(0xb7774a, { roughness: 1 })); m.scale.set(2.4, .35, 1); m.position.set(-60 + k * 24, -1, -75 - hs(k + 3) * 10); add(m); }
// ---- a torre: perfil de revolução, metade de trás fixa e metade da frente (some no corte) ----
const PERF = [[1.95, 0], [1.88, .35], [1.65, 1.1], [1.38, 1.9], [1.12, 2.7], [.9, 3.35], [.66, 3.9], [.42, 4.35], [.22, 4.62], [.01, 4.72]];
const rAt = y => { for (let k = 1; k < PERF.length; k++) if (y <= PERF[k][1]) { const [r0, y0] = PERF[k - 1], [r1, y1] = PERF[k]; return lerp(r0, r1, (y - y0) / (y1 - y0)); } return 0; };
const TOPO = 4.72;
const barroCv = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'); x.fillStyle = '#c56a34'; x.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 900; k++) { x.fillStyle = ['#b45a28', '#d9814a', '#a8501f', '#e0955c'][k % 4]; x.globalAlpha = .5; x.beginPath(); x.ellipse(hs(k + 9) * 256, hs(k + 19) * 256, 3 + hs(k) * 8, 2 + hs(k + 1) * 4, 0, 0, 6.3); x.fill(); }
  x.globalAlpha = 1; for (let k = 0; k < 160; k++) { x.fillStyle = '#4a1e0c'; x.beginPath(); x.arc(hs(k + 300) * 256, hs(k + 400) * 256, 1.4 + hs(k + 500) * 1.3, 0, 6.3); x.fill(); } return cv; })();
const MAT_BARRO = new THREE.MeshStandardMaterial({ map: tex(barroCv, 3, 2), roughness: .95, flatShading: true, side: THREE.DoubleSide, emissive: 0xff5a10, emissiveIntensity: 0 });
const MAT_BARRO_F = MAT_BARRO.clone(); MAT_BARRO_F.transparent = true;
const lpts = PERF.map(([r, y]) => P2(r + Math.sin(y * 5) * .05, y));
const TORRE = new THREE.Group(); add(TORRE);
const TRAS = sombra(new THREE.Mesh(new THREE.LatheGeometry(lpts, 40, Math.PI / 2, Math.PI), MAT_BARRO)); TORRE.add(TRAS);
const FRENTE_T = sombra(new THREE.Mesh(new THREE.LatheGeometry(lpts, 40, -Math.PI / 2, Math.PI), MAT_BARRO_F)); TORRE.add(FRENTE_T);
// torrinhas laterais (chaminés pequenas)
[[-.9, 2.0, 1.1], [1.0, 1.4, .8], [.55, 3.0, .7]].forEach(([x, y, h]) => { const c = sombra(new THREE.Mesh(new THREE.ConeGeometry(.32, h, 8), MAT_BARRO)); c.position.set(x, y + h / 2 - .1, -.35); TORRE.add(c); });
// face do corte: barro mais claro, com os canais
const SH = new THREE.Shape(); SH.moveTo(-PERF[0][0], 0); for (const [r, y] of PERF) SH.lineTo(-r, y); for (const [r, y] of [...PERF].reverse()) SH.lineTo(r, y); SH.lineTo(-PERF[0][0], 0);
const CORTE_T = new THREE.Mesh(new THREE.ShapeGeometry(SH), new THREE.MeshStandardMaterial({ color: 0xdc8a52, roughness: 1, side: THREE.DoubleSide, transparent: true })); CORTE_T.position.z = .02; TORRE.add(CORTE_T);
const MAT_CANAL = new THREE.MeshStandardMaterial({ color: 0x4a1c0c, roughness: 1, transparent: true, emissive: 0xffb040, emissiveIntensity: 0 });
const curva = pts => new THREE.CatmullRomCurve3(pts.map(([x, y]) => V(x, y, .05)));
const CAN_E = curva([[-.4, -.2], [-1.35, .4], [-1.45, 1.1], [-1.15, 2.1], [-.85, 3.0], [-.5, 3.7], [-.15, 4.1]]);
const CAN_D = curva([[.4, -.2], [1.35, .4], [1.45, 1.1], [1.15, 2.1], [.85, 3.0], [.5, 3.7], [.15, 4.1]]);
const CHAMINE = curva([[0, 4.2], [0, 3.2], [0, 2.0], [0, 1.0], [0, .1], [0, -.6]]);
const CANAIS = [new THREE.Mesh(new THREE.TubeGeometry(CAN_E, 60, .13, 8), MAT_CANAL), new THREE.Mesh(new THREE.TubeGeometry(CAN_D, 60, .13, 8), MAT_CANAL), new THREE.Mesh(new THREE.TubeGeometry(CHAMINE, 30, .3, 10), MAT_CANAL)];
[[-1.2, .9, -.55, 1.6], [1.2, .7, .55, 1.4], [-.95, 2.6, -.3, 2.9], [.95, 2.4, .3, 2.8]].forEach(([x0, y0, x1, y1]) => CANAIS.push(new THREE.Mesh(new THREE.TubeGeometry(curva([[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2 + .1], [x1, y1]]), 12, .07, 6), MAT_CANAL)));
CANAIS.forEach(c => TORRE.add(c));
// ---- ninho no subsolo (desenhado na face do corte da terra, z ≈ 0) ----
const MAT_SALA = new THREE.MeshStandardMaterial({ color: 0x3a160a, roughness: 1 });
const sala = (x, y, rx, ry) => { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 40), MAT_SALA); m.scale.set(rx, ry, 1); m.position.set(x, y, .03); add(m); return m; };
const SALAS = [[0, -2.7, 1.05, .62], [-2.4, -1.7, .95, .5], [2.5, -1.9, .9, .5], [-1.6, -3.9, .85, .45], [1.8, -4.0, .9, .45], [-3.9, -3.2, .6, .35], [3.9, -3.3, .6, .35]];
SALAS.forEach(s => sala(...s));
const galeria = pts => { const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => V(x, y, .04))); add(new THREE.Mesh(new THREE.TubeGeometry(c, 30, .11, 6), MAT_SALA)); return c; };
const GAL = [galeria([[0, -.6], [-.2, -1.3], [0, -2.1]]), galeria([[-.9, -2.6], [-1.6, -2.0], [-2.0, -1.8]]), galeria([[.9, -2.7], [1.7, -2.2], [2.1, -2.0]]), galeria([[-.6, -3.1], [-1.2, -3.6], [-1.5, -3.8]]),
  galeria([[.6, -3.1], [1.3, -3.7], [1.6, -3.9]]), galeria([[-3.2, -1.9], [-3.6, -2.6], [-3.8, -3.0]]), galeria([[3.3, -2.0], [3.7, -2.7], [3.9, -3.1]]), galeria([[-.4, -.2], [-1.4, -.9], [-2.3, -1.4]]), galeria([[.4, -.2], [1.4, -1.0], [2.4, -1.6]])];
// fungo (horta): esponjas claras dentro das salas laterais
const FUNGO = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.1, 1), M(0xf1e6c8, { roughness: 1 }), 220); add(FUNGO);
const FUNGO_P = []; [[-2.4, -1.7, .95, .5], [2.5, -1.9, .9, .5], [-1.6, -3.9, .85, .45], [1.8, -4.0, .9, .45]].forEach(([x, y, rx, ry], s) => { for (let k = 0; k < 55; k++) { const a = hs(k + s * 60) * 6.28, r = Math.sqrt(hs(k + s * 60 + 7)) * .85;
  FUNGO_P.push({ x: x + Math.cos(a) * r * rx, y: y - ry * .35 + Math.abs(Math.sin(a)) * r * ry * .8, s, k, e: .8 + hs(k + 3) * .9 }); } });
// cupins (instanciados: corpo + cabeça)
const NCUP = 170;
const CUP_C = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.045, .12, 3, 8), M(0xf3e4c4, { roughness: .6 }), NCUP); add(CUP_C);
const CUP_H = new THREE.InstancedMesh(new THREE.SphereGeometry(.05, 8, 6), M(0xb85a1e, { roughness: .5 }), NCUP); add(CUP_H);
const BOLINHAS = new THREE.InstancedMesh(new THREE.SphereGeometry(.05, 6, 5), M(0x9a4a1e), NCUP); add(BOLINHAS);
const PEDACO = new THREE.InstancedMesh(new THREE.BoxGeometry(.12, .04, .04), M(0xc9a070), NCUP); add(PEDACO);
// rainha e ovos
const RAINHA = new THREE.Group(); RAINHA.position.set(0, -2.78, .2); add(RAINHA);
{ const ab = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.26, .9, 6, 16), M(0xf6ead2, { roughness: .4, flatShading: false }))); ab.rotation.z = Math.PI / 2; ab.position.x = -.25; RAINHA.add(ab);
  for (let k = 0; k < 6; k++) { const an = new THREE.Mesh(new THREE.TorusGeometry(.265, .018, 6, 20), M(0xc79a6a)); an.rotation.y = Math.PI / 2; an.position.x = -.8 + k * .17; RAINHA.add(an); }
  const tx = sombra(new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 10), M(0xb0601e))); tx.position.x = .42; RAINHA.add(tx); const cb = sombra(new THREE.Mesh(new THREE.SphereGeometry(.1, 12, 10), M(0x8a4612))); cb.position.x = .58; RAINHA.add(cb); }
const OVOS = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.03, .05, 3, 6), M(0xfffdf2), 60); add(OVOS);
// ar: partículas (quente = laranja; fresco = azul; gás carbônico = cinza)
const pt = (c, r, o = 1) => add(new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .45, transparent: true, opacity: o, roughness: .3 })));
const AR_Q = [...Array(36)].map(() => pt(0xff7a2a, .07)), AR_F = [...Array(30)].map(() => pt(0x4ab4ff, .07)), CO2 = [...Array(30)].map(() => pt(0x8a8a8a, .065, .9));
const CALOR = [...Array(26)].map(() => pt(0xff4a1a, .09, .8));
const RAIOS = [...Array(7)].map((_, k) => add(new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 9, 5), new THREE.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: .55, depthWrite: false }))));
// pessoa para escala
const PESSOA = new THREE.Group(); PESSOA.position.set(3.2, 0, .9); add(PESSOA);
{ const pele = M(0x7a4a2e), roupa = M(0x2f6ab0), calca = M(0x3a3a3a);
  [-1, 1].forEach(s => { const p = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.1, .7, 4, 8), calca)); p.position.set(s * .13, .45, 0); PESSOA.add(p); });
  const t = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.23, .5, 4, 10), roupa)); t.position.y = 1.15; PESSOA.add(t);
  [-1, 1].forEach(s => { const b = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.07, .5, 4, 8), roupa)); b.position.set(s * .32, 1.15, 0); b.rotation.z = s * .12; PESSOA.add(b); });
  const c = sombra(new THREE.Mesh(new THREE.SphereGeometry(.17, 14, 12), pele)); c.position.y = 1.65; PESSOA.add(c); const h = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.24, .24, .05, 14), M(0xd8c08a))); h.position.y = 1.78; PESSOA.add(h);
  const ch = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.13, .15, .16, 14), M(0xd8c08a))); ch.position.y = 1.86; PESSOA.add(ch); }
// prédio que copiou a ideia (fala 12): bloco claro com chaminés no telhado
const PREDIO = new THREE.Group(); PREDIO.position.set(9, 0, -5); add(PREDIO);
{ const par = M(0xd8d2c4), jan = M(0x3a5a78, { roughness: .2, metalness: .3 });
  for (let a = 0; a < 6; a++) { const b = box(-2.4, 2.4, a * 1.0, a * 1.0 + .95, -1.6, 1.6, par, PREDIO); for (let c = 0; c < 6; c++) box(-2.2 + c * .78, -1.75 + c * .78, a + .3, a + .75, 1.6, 1.64, jan, PREDIO); }
  for (let c = 0; c < 5; c++) { const ch = box(-2 + c * 1, -1.7 + c * 1, 6, 7.1, -.3, .1, M(0xb8b0a0), PREDIO); } }
const PREDIO_AR = [...Array(24)].map((_, k) => pt(k % 2 ? 0x4ab4ff : 0xff7a2a, .09));
const BRILHOS = [...Array(14)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.1, 0), new THREE.MeshBasicMaterial({ color: 0xfff6c0 }))));
