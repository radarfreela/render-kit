// ---------- VULCÃO (cena escrita à mão, 30/11) · ilha vulcânica de rocha preta, céu cinza-avermelhado; montanha cortada ao meio (z = 0) ----------
chao.visible = false;
R.toneMappingExposure = 1.12; hemi.color.setHex(0xd8a090); hemi.groundColor.setHex(0x3a2420); hemi.intensity = .95; sol.color.setHex(0xffc0a0); sol.intensity = 1.6; sol.position.set(30, 40, 40);
sol.shadow.camera.left = -60; sol.shadow.camera.right = 60; sol.shadow.camera.top = 60; sol.shadow.camera.bottom = -60; sol.shadow.camera.far = 160; sol.shadow.camera.updateProjectionMatrix();
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const P2 = (x, y) => new THREE.Vector2(x, y);
C.far = 1200; C.updateProjectionMatrix();
// ---- céu cinza-avermelhado ----
const ceuTex = (() => { const cv = document.createElement('canvas'); cv.width = 4; cv.height = 256; const x = cv.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#2a2428'); g.addColorStop(.35, '#5a3a3a'); g.addColorStop(.48, '#9a5040'); g.addColorStop(.53, '#c8784a'); g.addColorStop(1, '#4a3030'); x.fillStyle = g; x.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; })();
S.add(new THREE.Mesh(new THREE.SphereGeometry(800, 32, 16), new THREE.MeshBasicMaterial({ map: ceuTex, side: THREE.BackSide, fog: false, depthWrite: false })));
S.background.setHex(0x6a4038); S.fog.color.setHex(0x7a4a40); S.fog.near = 200; S.fog.far = 700;
// ---- perfil do cone (r, y) e corte ----
const PERFIL = [[0, 20.6], [2.6, 21.2], [4.3, 23.1], [5.6, 24], [8.2, 20.6], [12, 16.2], [16, 12.4], [22, 8], [29, 4.4], [37, 1.6], [48, -1.5]];
const MAT_BASALTO = M(0x2b2826, { roughness: .95 });
const MONTE = new THREE.Mesh(new THREE.LatheGeometry(PERFIL.map(([r, y]) => P2(r, y)), 64, Math.PI / 2, Math.PI), new THREE.MeshStandardMaterial({ color: 0x34302d, roughness: .95, flatShading: true, side: THREE.DoubleSide })); MONTE.receiveShadow = true; MONTE.castShadow = true; add(MONTE);
const YC0 = -50;
const formaCorte = new THREE.Shape([P2(-120, YC0), P2(120, YC0), P2(120, -1.5), ...PERFIL.slice().reverse().map(([r, y]) => P2(r, y)), ...PERFIL.slice(1).map(([r, y]) => P2(-r, y)), P2(-120, -1.5)]);
const texCorte = (() => { const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 512; const x = cv.getContext('2d'), W0 = 240, H0 = 60, px = X => (X + 120) / W0 * 1024, py = Y => 512 - (Y - YC0) / H0 * 512;
  const g = x.createLinearGradient(0, py(26), 0, py(YC0)); g.addColorStop(0, '#3a3532'); g.addColorStop(.45, '#4a4038'); g.addColorStop(.75, '#5a3a2a'); g.addColorStop(.92, '#8a3a1a'); g.addColorStop(1, '#c8501a'); x.fillStyle = g; x.fillRect(0, 0, 1024, 512);
  // camadas de lava antigas acompanhando a encosta
  for (let k = 0; k < 9; k++) { x.strokeStyle = k % 2 ? 'rgba(20,18,16,.55)' : 'rgba(120,100,90,.35)'; x.lineWidth = 5; x.beginPath(); PERFIL.forEach(([r, y], q) => { const s = 1 - k * .07; const X = -r * s, Y = y * s - k * 1.2; q ? x.lineTo(px(X), py(Y)) : x.moveTo(px(X), py(Y)); });
    PERFIL.slice().reverse().forEach(([r, y]) => { const s = 1 - k * .07; x.lineTo(px(r * s), py(y * s - k * 1.2)); }); x.stroke(); }
  for (let k = 0; k < 3000; k++) { const r = .8 + hs(k + 2) * 2.6; x.fillStyle = `rgba(${hs(k + 9) > .5 ? '10,8,8' : '150,130,120'},${.1 + hs(k + 1) * .2})`; x.beginPath(); x.arc(hs(k) * 1024, hs(k + 5) * 512, r, 0, 6.3); x.fill(); }
  const t = new THREE.CanvasTexture(x.canvas); t.colorSpace = THREE.SRGBColorSpace; t.repeat.set(1 / W0, 1 / H0); t.offset.set(120 / W0, -YC0 / H0); return t; })();
const CORTE = new THREE.Mesh(new THREE.ShapeGeometry(formaCorte, 24), new THREE.MeshStandardMaterial({ map: texCorte, roughness: .95, emissive: 0xff5a10, emissiveMap: texCorte, emissiveIntensity: .05 })); add(CORTE);
// crosta (bloco) atrás do corte, mar em volta da ilha, praia de areia preta
{ const b = new THREE.Mesh(new THREE.BoxGeometry(240, -1.5 - YC0, 240), MAT_BASALTO); b.position.set(0, (YC0 - 1.5) / 2, -120.05); add(b); }
const MAR = new THREE.Mesh(new THREE.PlaneGeometry(1200, 600), new THREE.MeshStandardMaterial({ color: 0x24303c, roughness: .15, metalness: .4, emissive: 0x3a1a10, emissiveIntensity: .3 })); MAR.rotation.x = -Math.PI / 2; MAR.position.set(0, -.3, -300); add(MAR);
{ const fr = new THREE.Mesh(new THREE.PlaneGeometry(240, 1.2), new THREE.MeshStandardMaterial({ color: 0x2a4050, transparent: true, opacity: .9 })); fr.position.set(0, -.9, .02); }
const PRAIA = new THREE.Mesh(new THREE.RingGeometry(46, 56, 64, 1, Math.PI, Math.PI), M(0x1e1c1b)); PRAIA.rotation.x = -Math.PI / 2; PRAIA.position.y = -.25; add(PRAIA);
// ilhas e vulcões distantes, rochas pretas soltas
for (let k = 0; k < 9; k++) { const a = Math.PI + (k / 8 - .5) * 2.2, r = 260 + hs(k + 2) * 120; const m = new THREE.Mesh(new THREE.ConeGeometry(30 + hs(k) * 30, 20 + hs(k + 1) * 30, 7), M([0x2a2628, 0x3a3234][k % 2])); m.position.set(Math.sin(a) * r, 6, Math.cos(a) * r); add(m); }
for (let k = 0; k < 40; k++) { const a = Math.PI / 2 + hs(k) * Math.PI, r = 20 + hs(k + 3) * 30; let y = 0; for (let q = 0; q < PERFIL.length - 1; q++) { const [r0, y0] = PERFIL[q], [r1, y1] = PERFIL[q + 1]; if (r >= r0 && r <= r1) y = lerp(y0, y1, (r - r0) / (r1 - r0)); }
  const m = sombra(new THREE.Mesh(new THREE.DodecahedronGeometry(.8 + hs(k + 5) * 1.6, 0), M([0x1e1c1b, 0x2f2b29, 0x3a3532][k % 3]))); m.position.set(Math.sin(a) * r, y + .3, Math.cos(a) * r); m.rotation.set(k, k * 2, 0); add(m); }
const NUVENS = [...Array(8)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 5; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(5 + hs(k * 7 + q) * 4, 1), M(0x6a5a5a, { roughness: 1 })); b.position.set(q * 7 - 14, hs(k + q) * 3, hs(q * 3 + k) * 4); g.add(b); }
  g.position.set(-25 + k * 8, 110 + hs(k) * 25, -260 - hs(k + 4) * 60); add(g); return g; });
// ---- magma no corte (tudo um pouco à frente do plano z = 0) ----
const magmaMat = (c = 0xff6a10, e = 1.4) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: e, roughness: .4 });
const MAT_MAGMA = magmaMat(0xff6a10, 1.3);
const FUNDO = new THREE.Mesh(new THREE.PlaneGeometry(240, 16), MAT_MAGMA); FUNDO.position.set(0, YC0 + 8, .03); add(FUNDO);
const ondaFundo = (() => { const sh = new THREE.Shape(); sh.moveTo(-120, 0); for (let k = 0; k <= 60; k++) sh.lineTo(-120 + k * 4, Math.sin(k * .9) * .8 + .8); sh.lineTo(120, -1); sh.lineTo(-120, -1); return new THREE.Mesh(new THREE.ShapeGeometry(sh), MAT_MAGMA); })(); ondaFundo.position.set(0, YC0 + 16, .03); add(ondaFundo);
const BOLHAS = [...Array(9)].map((_, k) => { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 28), magmaMat(0xff7a1a, 1.5)); m.position.z = .05; m.visible = false; return add(m); });
const CAMARA = new THREE.Mesh(new THREE.CircleGeometry(1, 48), magmaMat(0xff5a10, 1.35)); CAMARA.position.set(0, -10, .04); CAMARA.scale.set(10, 4.6, 1); add(CAMARA);
const MAT_CAM_LUZ = new THREE.MeshBasicMaterial({ color: 0xffd21f, transparent: true, opacity: 0 }); const CAM_LUZ = new THREE.Mesh(new THREE.RingGeometry(.96, 1.08, 48), MAT_CAM_LUZ); CAM_LUZ.position.set(0, -10, .06); CAM_LUZ.scale.set(10, 4.6, 1); add(CAM_LUZ);
const GAS = [...Array(30)].map(() => { const m = new THREE.Mesh(new THREE.CircleGeometry(.45, 16), new THREE.MeshBasicMaterial({ color: 0xfff2c0, transparent: true, opacity: .85 })); m.position.z = .07; m.visible = false; return add(m); });
const MAT_RACHA = new THREE.MeshBasicMaterial({ color: 0x0a0606 });
const RACHAS = [[-3, -5.2, -7, 6], [3, -5.2, 6, 5], [-1, -5.4, -2, 10], [1.5, -5.4, 3.5, 12], [-6, -6, -12, 2], [6.5, -6, 13, 1]].map(([x0, y0, x1, y1]) => { const g = new THREE.Group(); const pts = []; for (let q = 0; q <= 6; q++) pts.push(V(lerp(x0, x1, q / 6) + (q % 2 ? .7 : -.5), lerp(y0, y1, q / 6), .06));
  const tubo = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, .18, 4), MAT_RACHA); g.add(tubo); g.visible = false; g.tubo = tubo; return add(g); });
const CHAMINE = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1), magmaMat(0xff7a1a, 1.5)); CHAMINE.geometry.translate(0, .5, 0); CHAMINE.position.set(0, -5.4, .16); add(CHAMINE);
const CHAMINE_PAREDE = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 26.2), new THREE.MeshBasicMaterial({ color: 0x120c0a })); CHAMINE_PAREDE.geometry.translate(0, 13.1, 0); CHAMINE_PAREDE.position.set(0, -5.4, .1); add(CHAMINE_PAREDE);
// cratera: anel no topo
const MAT_CRAT = new THREE.MeshBasicMaterial({ color: 0xffb21f, transparent: true, opacity: 0 }); const CRAT = new THREE.Mesh(new THREE.TorusGeometry(5, .35, 8, 48, Math.PI), MAT_CRAT); CRAT.rotation.x = -Math.PI / 2; CRAT.rotation.z = Math.PI; CRAT.position.y = 24.1; add(CRAT);
const LAGO_LAVA = new THREE.Mesh(new THREE.CircleGeometry(3.6, 32, Math.PI, Math.PI), magmaMat(0xff6a10, 1.6)); LAGO_LAVA.rotation.x = -Math.PI / 2; LAGO_LAVA.position.y = 21.6; add(LAGO_LAVA);
// lava escorrendo pela encosta (dois lados do corte + duas línguas atrás)
const MAT_LAVA = magmaMat(0xff7a1a, 1.5);
const lavaCurva = (s, ang) => new THREE.CatmullRomCurve3(PERFIL.slice(3).map(([r, y]) => V(s * r * Math.cos(ang), y + .35, -r * Math.sin(ang))));
const LAVAS = [[-1, .06], [1, .06], [-1, .9], [1, .6]].map(([s, a]) => { const m = new THREE.Mesh(new THREE.TubeGeometry(lavaCurva(s, a), 80, .7, 8), MAT_LAVA); m.visible = false; return add(m); });
// camadas novas (crescimento do cone): faixas no corte + cascas no relevo
const MAT_CAMADA = [0, 1, 2].map(() => new THREE.MeshStandardMaterial({ color: 0xff6a10, emissive: 0xff5a10, emissiveIntensity: 1.2, roughness: .9, side: THREE.DoubleSide }));
const CAMADAS = [1.05, 1.1, 1.15].map((s, k) => { const s0 = k ? [1.05, 1.1][k - 1] : 1, g = new THREE.Group();
  const pts = [...PERFIL.slice(3).map(([r, y]) => P2(-r * s, y * s + (s - 1) * 4)), ...PERFIL.slice(3).reverse().map(([r, y]) => P2(-r * s0, y * s0 + (s0 - 1) * 4))]; const pts2 = pts.map(p => P2(-p.x, p.y));
  [pts, pts2].forEach(ps => { const m = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(ps)), MAT_CAMADA[k]); m.position.z = .08 + k * .01; g.add(m); });
  const casca = new THREE.Mesh(new THREE.LatheGeometry(PERFIL.slice(3).map(([r, y]) => P2(r * s, y * s + (s - 1) * 4)), 64, Math.PI / 2, Math.PI), MAT_CAMADA[k]); casca.receiveShadow = true; g.add(casca); g.visible = false; return add(g); });
const CONE_LINHA = (() => { const pts = [V(-50, -1.5, .3), V(0, 30, .3), V(50, -1.5, .3)]; const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0), 40, .35, 6), new THREE.MeshBasicMaterial({ color: 0xffd21f, transparent: true, opacity: 0 })); return add(m); })();
// ---- partículas: fonte de lava, bombas, cinza, fumaça; avião ----
const FONTE = [...Array(60)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.45, 8, 6), magmaMat(0xff8a1a, 1.7)); m.visible = false; return add(m); });
const BOMBAS = [...Array(26)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.DodecahedronGeometry(.8 + hs(k) * .9, 0), new THREE.MeshStandardMaterial({ color: 0x2a2220, emissive: 0xff4a10, emissiveIntensity: .5, flatShading: true }))); m.visible = false; return add(m); });
const CINZA = [...Array(90)].map((_, k) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: [0x4a4444, 0x5a5250, 0x3a3434][k % 3], roughness: 1, transparent: true, opacity: .92, flatShading: true })); m.visible = false; return add(m); });
const FUMACA = [...Array(14)].map(() => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0x8a8080, transparent: true, opacity: .5, roughness: 1, flatShading: true })); return add(m); });
const AVIAO = new THREE.Group(); add(AVIAO);
{ const b = new THREE.Mesh(new THREE.CapsuleGeometry(1.1, 9, 4, 12), M(0xf4f4f0)); b.rotation.z = Math.PI / 2; AVIAO.add(b); const asa = new THREE.Mesh(new THREE.BoxGeometry(2.6, .25, 13), M(0xd8dce0)); AVIAO.add(asa);
  const cauda = new THREE.Mesh(new THREE.BoxGeometry(1.8, 3, .3), M(0x2f7fd6)); cauda.position.set(-4.8, 1.6, 0); AVIAO.add(cauda); const est = new THREE.Mesh(new THREE.BoxGeometry(1.4, .2, 5), M(0xd8dce0)); est.position.set(-4.8, .2, 0); AVIAO.add(est); AVIAO.scale.setScalar(1.6); AVIAO.visible = false; }
const BRILHOS = [...Array(14)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.8, 0), new THREE.MeshBasicMaterial({ color: 0xffd9a0 }))));
const LUZ_LAVA = new THREE.PointLight(0xff6a20, 0, 90, 1.4); LUZ_LAVA.position.set(0, 32, -8); add(LUZ_LAVA);
