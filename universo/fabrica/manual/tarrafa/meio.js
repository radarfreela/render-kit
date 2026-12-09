// ---------- TARRAFA (cena escrita à mão, 07/12) · beira do mar da Galileia ao amanhecer; água em corte (aquário) com o cardume por baixo ----------
chao.visible = false;
const AC = typeof ACAB !== 'undefined' ? ACAB : null;   // kit de acabamento (só com window.VISUAL_ALTO)
// VISUAL_ALTO: texturas locais (areia, pano, folhagem, marola da água) e céu do amanhecer como reflexo
const ACX = AC ? (() => {
  const px = v => { v = cl(v) * 255; return [v, v, v]; };
  const kit = (map, bump, rough) => ({ map: AC.pinta(512, 512, map, true), bump: AC.pinta(512, 512, bump, false), rough: AC.pinta(512, 512, rough, false) });
  const a = AC.ruido(512, 512, 5, 5, 5, 51), b = AC.ruido(512, 512, 64, 64, 2, 52), c = AC.ruido(512, 512, 160, 160, 1, 53);
  const areia = kit(i => px((.88 + .22 * (a[i] - .5) + .18 * (b[i] - .5) - (c[i] > .82 ? .12 : 0) + (c[i] < .14 ? .06 : 0)) * 1.06), i => px(.3 + .4 * b[i] + .3 * c[i]), i => px(.85 + .15 * b[i]));
  const f1 = AC.ruido(512, 512, 4, 4, 4, 61), f2 = AC.ruido(512, 512, 120, 120, 2, 62);
  const pano = kit(i => { const x = i % 512, y = (i / 512) | 0, tr = .5 + .25 * Math.sin(x * .9) + .25 * Math.sin(y * .9); return px((.88 + .14 * (f1[i] - .5) + .06 * tr) * 1.04); }, i => { const x = i % 512, y = (i / 512) | 0; return px(.5 + .2 * Math.sin(x * .9) + .2 * Math.sin(y * .9) + .1 * f2[i]); }, i => px(.85 + .15 * f2[i]));
  const g1 = AC.ruido(512, 512, 24, 24, 3, 71), g2 = AC.ruido(512, 512, 90, 90, 1, 72);
  const folha = kit(i => px((.78 + .5 * (g1[i] - .5) + .25 * (g2[i] - .5)) * 1.1), i => px(.2 + .6 * g1[i] + .2 * g2[i]), i => px(.7 + .3 * g2[i]));
  const w1 = AC.ruido(512, 512, 16, 6, 3, 81), w2 = AC.ruido(512, 512, 48, 14, 2, 82);
  const marola = AC.pinta(512, 512, (i, x, y) => px(.5 + .35 * Math.sin(y / 512 * 6.283 * 9 + w1[i] * 7) * .6 + .3 * (w2[i] - .5)), false);
  const mat = (cor, tx, o = {}) => new THREE.MeshStandardMaterial({ color: cor, map: tx.map, bumpMap: tx.bump, roughnessMap: tx.rough, roughness: 1, bumpScale: 2, ...o });
  const rep = (tx, u, v) => { const o = {}; for (const k in tx) { o[k] = tx[k].clone(); o[k].repeat.set(u, v); o[k].needsUpdate = true; } return o; };
  return { areia, pano, folha, marola, mat, rep };
})() : null;
function copaLisa(r, k) {   // VISUAL_ALTO: tufo de folhas liso e irregular no lugar do icosaedro facetado
  const g = new THREE.SphereGeometry(r, 40, 28), p = g.attributes.position;
  for (let q = 0; q < p.count; q++) { const x = p.getX(q) / r, y = p.getY(q) / r, z = p.getZ(q) / r; const n = 1 + .1 * Math.sin(x * 4 + k) * Math.sin(y * 5 + k * 2) + .07 * Math.sin(z * 7 - k) * Math.cos(x * 6 + y * 3); p.setXYZ(q, x * r * n, y * r * n, z * r * n); }
  g.computeVertexNormals(); return g; }
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = (m, g = MUNDO) => { g.add(m); return m; };
// ---- MUNDO DESTE VÍDEO: amanhecer rosa-dourado sobre o lago, praia de pedrinhas, morros ao longe ----
R.toneMappingExposure = 1.12;
{ const cv = document.createElement('canvas'); cv.width = 4; cv.height = 512; const x = cv.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#5f9fdc'); g.addColorStop(.38, '#9fc0e8'); g.addColorStop(.6, '#f2c4c4'); g.addColorStop(.76, '#ffd29a'); g.addColorStop(1, '#f6b48e'); x.fillStyle = g; x.fillRect(0, 0, 4, 512);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; S.background = tx; }
S.fog.color.setHex(0xf3c6ab); S.fog.near = 35; S.fog.far = 175;
sol.color.setHex(0xffdcbc); sol.intensity = 2.4; sol.position.set(-6, 11, 12);
Object.assign(sol.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, far: 60 }); sol.shadow.camera.updateProjectionMatrix();
hemi.color.setHex(0xfff0f2); hemi.groundColor.setHex(0x7d93ad); hemi.intensity = 1.35;
let HEMI0 = 1.35;
if (AC) {   // VISUAL_ALTO: sol do amanhecer baixo e quente vindo do lado do sol nascente (contraluz dourado), céu como reflexo na água
  AC.clima("dia"); sol.position.set(12, 6.5, 9); sol.color.setHex(0xffc898); sol.intensity = 3.4; hemi.color.setHex(0xffe6ea); hemi.groundColor.setHex(0x6a86a8); hemi.intensity = HEMI0 = 1.05;
  sol.shadow.mapSize.set(4096, 4096); sol.shadow.radius = 3; R.toneMappingExposure = 1.1; AC.cfg.dof = .0003; Object.assign(AC.cfg, { bloom: [.45, .55, .82], contraste: 1.08, quente: .05, vinheta: .82 });
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 256; const x = cv.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#5f9fdc'); g.addColorStop(.32, '#a8c4e8'); g.addColorStop(.46, '#ffd2a6'); g.addColorStop(.5, '#ffe6c0'); g.addColorStop(.56, '#8a9cb0'); g.addColorStop(1, '#4a5a6a'); x.fillStyle = g; x.fillRect(0, 0, 64, 256);
  const eq = new THREE.CanvasTexture(cv); eq.mapping = THREE.EquirectangularReflectionMapping; eq.colorSpace = THREE.SRGBColorSpace; var CEU_ENV = new THREE.PMREMGenerator(R).fromEquirectangular(eq).texture;   // só a superfície da água reflete o céu
}
// nuvens rosadas
const NUVENS = [];
{ const mn = new THREE.MeshStandardMaterial({ color: 0xffe2da, flatShading: !AC, roughness: 1, emissive: 0xf0b0a8, emissiveIntensity: .35 });
  for (let k = 0; k < 5; k++) { const g = new THREE.Group(); for (let q = 0; q < 4; q++) { const b = new THREE.Mesh(AC ? new THREE.SphereGeometry(2 + hs(k * 7 + q) * 1.6, 24, 16) : new THREE.IcosahedronGeometry(2 + hs(k * 7 + q) * 1.6, 1), mn); b.position.set(q * 2.4 - 3.6, hs(k + q) * .8, hs(k * 3 + q) * 1.5); b.scale.y = .5; g.add(b); }
    g.position.set(0, 17 + hs(k + 11) * 6, -75 - hs(k + 13) * 30); S.add(g); NUVENS.push(g); } }
// sol nascendo atrás dos morros
const SOL_D = new THREE.Mesh(new THREE.SphereGeometry(7, 20, 14), new THREE.MeshBasicMaterial({ color: 0xfff1c8, fog: false })); SOL_D.position.set(26, 8, -165); S.add(SOL_D);
const HALO = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'), g = x.createRadialGradient(128, 128, 8, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,238,200,.95)'); g.addColorStop(.3, 'rgba(255,205,165,.4)'); g.addColorStop(1, 'rgba(255,190,160,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, fog: false, transparent: true, depthWrite: false }));
  s.scale.setScalar(70); s.position.copy(SOL_D.position).add(V(0, 0, 3)); S.add(s); return s; })();
// ---- terreno: praia (x < -5,4) descendo até o fundo do lago; bloco extrudado em z, a face z = 0 é o corte ----
const BED = [[-90, .3], [-6.4, .3], [-5.4, 0], [-4.6, -.4], [-2.6, -.5], [0, -1.9], [90, -1.9]];
const gy = x => { for (let k = 1; k < BED.length; k++) if (x <= BED[k][0]) { const [a, ya] = BED[k - 1], [b, yb] = BED[k]; return lerp(ya, yb, (x - a) / (b - a)); } return -1.9; };
const ZF = -120, BAIXO = -1.9, FUNDO_B = -3.6;
const texCorte = (() => { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const x = cv.getContext('2d'), py = y => (1 - (y - FUNDO_B) / (.3 - FUNDO_B)) * 256;
  const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#e2c99c'); g.addColorStop(.12, '#cfae7e'); g.addColorStop(.55, '#a97a52'); g.addColorStop(1, '#8a5e40'); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  x.fillStyle = 'rgba(90,110,120,.35)'; x.fillRect(0, py(-1.9), 256, py(-2.25) - py(-1.9));   // lodo do fundo
  for (let k = 0; k < 900; k++) { const r = 1 + hs(k + 5) * 4; x.fillStyle = hs(k) > .6 ? `rgba(240,225,200,${.2 + hs(k + 1) * .3})` : `rgba(60,40,25,${.12 + hs(k + 1) * .2})`; x.beginPath(); x.ellipse(hs(k * 3) * 256, hs(k * 7) * 256, r * 1.4, r, hs(k + 9) * 3, 0, 6.3); x.fill(); }
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(1 / 6, 1 / (.3 - FUNDO_B)); tx.offset.set(0, -FUNDO_B / (.3 - FUNDO_B)); return tx; })();
{ const s = new THREE.Shape(); s.moveTo(-90, FUNDO_B); BED.forEach(([x, y]) => s.lineTo(x, y)); s.lineTo(90, FUNDO_B); s.closePath();
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: -ZF, bevelEnabled: false }), [new THREE.MeshStandardMaterial({ map: texCorte, roughness: .95 }), AC ? ACX.mat(0xdcc49c, ACX.rep(ACX.areia, .5, .5), { bumpScale: 1.5 }) : M(0xdcc49c)]);
  m.position.z = ZF; m.receiveShadow = true; add(m); }
// água: mesmo perfil, só a face do corte aparece (vidro azul do aquário)
const FORMA_AGUA = (() => { const s = new THREE.Shape(); s.moveTo(-5.4, 0); BED.slice(3).forEach(([x, y]) => s.lineTo(x, y)); s.lineTo(90, 0); s.closePath(); return s; })();
const AGUA = (() => { const mf = new THREE.MeshStandardMaterial({ color: 0x2a86d0, transparent: true, opacity: .6, roughness: .1, depthWrite: false, emissive: 0x0a3a5a, emissiveIntensity: .3 });
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(FORMA_AGUA, { depth: -ZF, bevelEnabled: false }), [mf, new THREE.MeshBasicMaterial({ visible: false })]); m.position.z = ZF; m.renderOrder = 2; add(m); return m; })();
{ const fi = new THREE.Mesh(new THREE.BoxGeometry(95.4, .035, .035), new THREE.MeshBasicMaterial({ color: 0xcff0ff })); fi.position.set(42.3, 0, 0); add(fi); }   // filete da superfície no corte
// fundo azul do "aquário" (água funda atrás)
{ const m = new THREE.Mesh(new THREE.ShapeGeometry(FORMA_AGUA), new THREE.MeshStandardMaterial({ color: 0x2b7fb4, emissive: 0x0f4a72, emissiveIntensity: .6, roughness: .6 })); m.position.set(0, -.012, -7); add(m); }
// superfície: degradê azul (perto) -> rosa-dourado (longe, reflexo do céu) + brilhos que correm
const SUP_TX = (() => { const cv = document.createElement('canvas'); cv.width = 16; cv.height = 512; const x = cv.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#f4b8a4'); g.addColorStop(.35, '#f3c99a'); g.addColorStop(.62, '#9cc3e0'); g.addColorStop(.9, '#4a98d2'); g.addColorStop(1, '#3f8ccc'); x.fillStyle = g; x.fillRect(0, 0, 16, 512);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; return tx; })();
const SUP = new THREE.Mesh(new THREE.PlaneGeometry(200, -ZF), AC ? new THREE.MeshPhysicalMaterial({ map: SUP_TX, transparent: true, opacity: .86, roughness: .14, metalness: 0, clearcoat: .6, clearcoatRoughness: .05, envMap: CEU_ENV, envMapIntensity: .22, depthWrite: false,
  bumpMap: (() => { const t = ACX.marola.clone(); t.repeat.set(60, 36); t.needsUpdate = true; return t; })(), bumpScale: 1.2 }) : new THREE.MeshStandardMaterial({ map: SUP_TX, transparent: true, opacity: .8, roughness: .2, depthWrite: false }));
SUP.rotation.x = -Math.PI / 2; SUP.position.set(10, 0, ZF / 2); SUP.renderOrder = 3; add(SUP);
const BRI_TX = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d');
  for (let k = 0; k < 70; k++) { x.fillStyle = hs(k) > .5 ? `rgba(255,236,220,${.35 + hs(k + 1) * .4})` : `rgba(255,200,190,${.3 + hs(k + 1) * .3})`; x.fillRect(hs(k * 3) * 256, hs(k * 5) * 256, 10 + hs(k + 2) * 40, 2 + hs(k + 4) * 2); }
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(34, 24); return tx; })();
const BRI = new THREE.Mesh(new THREE.PlaneGeometry(200, -ZF), new THREE.MeshBasicMaterial({ map: BRI_TX, transparent: true, opacity: .5, depthWrite: false }));
BRI.rotation.x = -Math.PI / 2; BRI.position.set(10, .004, ZF / 2); BRI.renderOrder = 4; add(BRI);
// margem do outro lado e morros (lilás no ar do amanhecer)
{ const m = new THREE.Mesh(new THREE.PlaneGeometry(600, 200), M(0xc9a98a)); m.rotation.x = -Math.PI / 2; m.position.set(0, -.05, -220); S.add(m); }
{ const m = new THREE.Mesh(new THREE.PlaneGeometry(200, 400), M(0xc9a98a)); m.rotation.x = -Math.PI / 2; m.position.set(210, -.05, -120); S.add(m); }   // margem leste
const morroGeo = (r, h, k) => { const g = new THREE.ConeGeometry(r, h, 64, 12), p = g.attributes.position;   // VISUAL_ALTO: morro de encosta suave e irregular
  for (let q = 0; q < p.count; q++) { const x = p.getX(q), y = p.getY(q), z = p.getZ(q), a = Math.atan2(z, x), f = (y + h / 2) / h; const n = 1 + .12 * Math.sin(a * 5 + k) + .06 * Math.sin(a * 13 - k * 2) * (1 - f);
    p.setXYZ(q, x * n, (y + h / 2) * (1 - .25 * f * f) - h / 2 + .06 * h * Math.sin(a * 7 + k), z * n); } g.computeVertexNormals(); return g; };
const morro = (x, z, r, h, c) => { const m = new THREE.Mesh(AC ? morroGeo(r, h, x) : new THREE.ConeGeometry(r, h, 7, 1), AC ? M(c, { flatShading: false, roughness: 1 }) : M(c)); m.position.set(x, h / 2 - .5, z); m.scale.z = .6; m.rotation.y = hs(x) * 3; S.add(m); };
[[-62, -135, 22, 12, 0xa88aa8], [-28, -142, 26, 15, 0x9a86a6], [8, -150, 30, 10, 0xb391a4], [44, -140, 24, 14, 0xa08aa8], [80, -152, 30, 11, 0xb69aa8],
 [128, -30, 22, 12, 0xa88aa8], [140, -75, 28, 16, 0x9a86a6], [125, -110, 20, 10, 0xb391a4], [135, 10, 18, 9, 0xb69aa8],
 [-72, -62, 18, 10, 0xa5937f], [-78, -98, 24, 13, 0x9f8a8a], [-58, -30, 12, 6, 0xb5a079]].forEach(a => morro(...a));
// pedrinhas da praia
for (let k = 0; k < 240; k++) { const x = -5.5 - hs(k) * 15, z = -.25 - hs(k + 300) * 17, c = [0x9a948c, 0xc2b8a8, 0x7d756c, 0xb59a7a, 0xd6cbb8][k % 5];
  const p = new THREE.Mesh(new THREE.DodecahedronGeometry(.05 + hs(k + 600) * .1, AC ? 2 : 0), AC ? M(c, { flatShading: false, roughness: .7 }) : M(c)); p.position.set(x, gy(x) + .015, z); p.scale.y = .55; p.rotation.y = hs(k + 9) * 6; p.receiveShadow = true; add(p); }
for (let k = 0; k < 40; k++) { const x = -4.4 + hs(k + 50) * 9, z = -.25 - hs(k + 51) * .5; const p = new THREE.Mesh(new THREE.DodecahedronGeometry(.07 + hs(k + 52) * .08, AC ? 2 : 0), AC ? M(k % 2 ? 0x8f8a80 : 0xb0a48e, { flatShading: false, roughness: .35 }) : M(k % 2 ? 0x8f8a80 : 0xb0a48e)); p.position.set(x, gy(x) + .03, z); p.scale.y = .6; add(p); }
// árvores e moitas no fundo da praia
const arvore = (x, z, s) => { const g = new THREE.Group(); g.position.set(x, gy(x), z); g.scale.setScalar(s); add(g);
  const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.12, .18, 1.6, AC ? 16 : 6), AC ? AC.mat.madeira(0x6a5038, 1, 1, { anel: 40 }) : M(0x7a5a3a))); tr.position.y = .8; g.add(tr);
  const co = sombra(new THREE.Mesh(AC ? copaLisa(.9, x) : new THREE.IcosahedronGeometry(.9, 0), AC ? ACX.mat(0x6f8a40, ACX.folha, { bumpScale: 4 }) : M(0x7f9a4c))); co.position.y = 1.9; co.scale.y = .8; g.add(co); };
[[-17, -10, 1.3], [-22, -16, 1.6], [-14, -22, 1.4], [-27, -8, 1.5], [-31, -24, 1.7]].forEach(a => arvore(...a));
[[-12, -13], [-19, -6], [-24, -20], [-10, -18]].forEach(([x, z], k) => { const m = sombra(new THREE.Mesh(AC ? copaLisa(.55 + hs(k) * .3, k + 20) : new THREE.IcosahedronGeometry(.55 + hs(k) * .3, 0), AC ? ACX.mat(0x7a9448, ACX.folha, { bumpScale: 4 }) : M(0x8aa356))); m.position.set(x, .45, z); m.scale.y = .7; add(m); });
// algas e pedras no fundo do lago (atrás da rede)
const ALGAS = [...Array(18)].map((_, k) => { const hh = .6 + hs(k) * .7, g = new THREE.ConeGeometry(.07, hh, AC ? 10 : 4, AC ? 6 : 1); g.translate(0, hh / 2, 0);
  const m = new THREE.Mesh(g, AC ? M(k % 2 ? 0x3f8a4a : 0x62a84c, { flatShading: false, roughness: .5 }) : M(k % 2 ? 0x3f8a4a : 0x62a84c)); const x = -1.5 + hs(k + 3) * 11; m.position.set(x, gy(x), -4.9 - hs(k + 5) * 1.8); add(m); return m; });
for (let k = 0; k < 10; k++) { const x = -.5 + hs(k + 40) * 10; const p = sombra(new THREE.Mesh(new THREE.DodecahedronGeometry(.18 + hs(k + 41) * .22, AC ? 2 : 0), AC ? AC.mat.pedra(0x8a8c90, k) : M(0x7f8288))); p.position.set(x, gy(x) + .05, -4.6 - hs(k + 42) * 2); p.scale.y = .6; add(p); }
// barquinho de madeira ancorado
const BARCO = new THREE.Group(); BARCO.position.set(7.5, 0, -11); BARCO.rotation.y = .5; add(BARCO);
{ const g = new THREE.BoxGeometry(3.4, .6, 1.2, 4, 1, 1), p = g.attributes.position;
  for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k), f = 1 - (x / 1.7) ** 2 * .85; p.setZ(k, z * Math.max(.08, f) * (y < 0 ? .6 : 1)); p.setX(k, x * (y < 0 ? .85 : 1)); } g.computeVertexNormals();
  const h = sombra(new THREE.Mesh(g, AC ? AC.mat.madeira(0x8a5530, 1, 1, { tabuas: 5 }) : M(0x8a5530))); h.position.y = .05; BARCO.add(h);
  const dentro = new THREE.Mesh(new THREE.PlaneGeometry(2.3, .7), AC ? AC.mat.madeira(0x4a2e18, 1, 1, { tabuas: 4 }) : M(0x4a2e18)); dentro.rotation.x = -Math.PI / 2; dentro.position.y = .33; BARCO.add(dentro);
  const faixa = new THREE.Mesh(new THREE.BoxGeometry(2.6, .07, 1.08), M(0xd8a860)); faixa.position.y = .26; BARCO.add(faixa);
  const mastro = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.05, .06, 3, AC ? 12 : 6), AC ? AC.mat.madeira(0x6a4428) : M(0x6a4428))); mastro.position.set(.3, 1.8, 0); BARCO.add(mastro);
  const vela = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.11, .11, 2.2, AC ? 16 : 6), AC ? ACX.mat(0xf0e4cc, ACX.pano, { bumpScale: .8 }) : M(0xf0e4cc))); vela.rotation.z = Math.PI / 2 - .25; vela.position.set(.25, 2.7, 0); BARCO.add(vela); }
// ---- pescadores: boneco simples, sem rosto, túnica ----
function boneco(cor) { const G = new THREE.Group(); G.rotation.order = 'YXZ'; add(G);
  const pele = AC ? M(0xb98256, { flatShading: false, roughness: .6 }) : M(0xb98256), tun = AC ? ACX.mat(cor, ACX.rep(ACX.pano, 2, 2), { bumpScale: .8 }) : M(cor);
  const pernas = [-1, 1].map(s => { const p = new THREE.Group(); p.position.set(s * .1, .6, 0); G.add(p); const m = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.075, .065, .6, AC ? 16 : 8), pele)); m.position.y = -.3; p.add(m); return p; });
  const corpo = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.2, .3, .95, AC ? 32 : 10, AC ? 4 : 1), tun)); corpo.position.y = .9; G.add(corpo);
  const cinto = new THREE.Mesh(new THREE.TorusGeometry(.245, .03, AC ? 10 : 6, AC ? 40 : 14), AC ? AC.mat.couro(0x6a4a2a) : M(0x6a4a2a)); cinto.rotation.x = Math.PI / 2; cinto.position.y = .98; G.add(cinto);
  const cab = sombra(new THREE.Mesh(new THREE.SphereGeometry(.16, 14, 10), pele)); cab.position.y = 1.55; G.add(cab);
  const pano = new THREE.Mesh(new THREE.SphereGeometry(.172, AC ? 32 : 14, AC ? 16 : 8, 0, Math.PI * 2, 0, Math.PI / 2.2), AC ? ACX.mat(0xeee2c6, ACX.pano, { bumpScale: .6 }) : M(0xeee2c6)); pano.position.y = 1.56; G.add(pano);
  const bracos = [-1, 1].map(s => { const b = new THREE.Group(); b.position.set(s * .27, 1.3, 0); G.add(b); const m = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.07, .06, .56, AC ? 16 : 8), tun)); m.position.y = -.28; b.add(m);
    const mao = new THREE.Mesh(new THREE.SphereGeometry(.075, 8, 6), pele); mao.position.y = -.6; b.add(mao); b.userData.mao = mao; return b; });
  return { G, pernas, bracos, cab };
}
const P1 = boneco(0x3f6fb5), P2 = boneco(0xc2643c);
// ---- a tarrafa: malha de fios (raios + anéis), véu claro, chumbos na borda ----
const NA = 24, NRr = 8, RREDE = 1.6, NN = 1 + NA * NRr;
const NETG = new THREE.Group(); add(NETG);
const NP = new Float32Array(NN * 3);
const nIdx = (j, a) => j === 0 ? 0 : 1 + (j - 1) * NA + ((a % NA) + NA) % NA;
const SEGS = []; for (let a = 0; a < NA; a++) for (let j = 0; j < NRr; j++) SEGS.push([nIdx(j, a), nIdx(j + 1, a)]); for (let j = 1; j <= NRr; j++) for (let a = 0; a < NA; a++) SEGS.push([nIdx(j, a), nIdx(j, a + 1)]);
const FIO = new THREE.InstancedMesh(new THREE.CylinderGeometry(.015, .015, 1, 5, 1, true), new THREE.MeshStandardMaterial({ color: 0xf3e4bc, roughness: .7, emissive: 0xffc840, emissiveIntensity: 0 }), SEGS.length);
FIO.frustumCulled = false; FIO.castShadow = true; NETG.add(FIO);
const VEU = (() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(NP, 3)); const ix = [];
  for (let a = 0; a < NA; a++) ix.push(0, nIdx(1, a + 1), nIdx(1, a)); for (let j = 1; j < NRr; j++) for (let a = 0; a < NA; a++) ix.push(nIdx(j, a), nIdx(j, a + 1), nIdx(j + 1, a + 1), nIdx(j, a), nIdx(j + 1, a + 1), nIdx(j + 1, a));
  g.setIndex(ix); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xeedcae, transparent: true, opacity: .2, side: THREE.DoubleSide, depthWrite: false, roughness: .8, emissive: 0xffc840, emissiveIntensity: 0 }));
  m.frustumCulled = false; m.renderOrder = 5; NETG.add(m); return m; })();
const MAT_CHUMBO = AC ? AC.mat.metal(0x9a9ea8, { metalness: .75, roughness: .38, bumpScale: 1, emissive: 0xff7a1a, emissiveIntensity: 0 }) : new THREE.MeshStandardMaterial({ color: 0x5d6168, roughness: .45, metalness: .35, flatShading: true, emissive: 0xff7a1a, emissiveIntensity: 0 });
const CHUMBOS = [...Array(NA)].map(() => { const m = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.07, AC ? 3 : 0), MAT_CHUMBO)); m.scale.set(1, 1.3, 1); NETG.add(m); return m; });
const NO_C = new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), M(0xb8925a)); NETG.add(NO_C);   // argola do centro
// corda (do centro até o pulso) e o nó no pulso
const CORDA = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.024, .024, 1, AC ? 10 : 6), AC ? M(0xcaa36a, { flatShading: false, roughness: .9 }) : M(0xcaa36a))); add(CORDA);
const NO_P = new THREE.Mesh(new THREE.TorusGeometry(.09, .03, 6, 12), new THREE.MeshStandardMaterial({ color: 0xcaa36a, emissive: 0xffc840, emissiveIntensity: 0, flatShading: true })); add(NO_P);
// rede do André (trouxinha pendurada)
const REDE2 = new THREE.Group(); add(REDE2);
{ const cg = new THREE.ConeGeometry(.42, .9, 16, 3, true); cg.translate(0, -.45, 0);
  REDE2.add(new THREE.Mesh(cg, new THREE.MeshStandardMaterial({ color: 0xe9dbb5, transparent: true, opacity: .5, side: THREE.DoubleSide, roughness: .8, depthWrite: false })));
  REDE2.add(new THREE.Mesh(cg, new THREE.MeshBasicMaterial({ color: 0xf6ead0, wireframe: true })));
  for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2, m = new THREE.Mesh(new THREE.IcosahedronGeometry(.06, AC ? 3 : 0), MAT_CHUMBO); m.position.set(Math.cos(a) * .42, -.9, Math.sin(a) * .42); REDE2.add(m); } }
// ---- peixes (cardume) ----
const PEIXES = [...Array(20)].map((_, k) => { const g = new THREE.Group(); add(g); const cor = [0xd9b45a, 0x9fb4c4, 0x7f97a8, 0xc8a27a][k % 4];
  const corpo = sombra(new THREE.Mesh(new THREE.SphereGeometry(.2, AC ? 32 : 10, AC ? 20 : 7), AC ? new THREE.MeshPhysicalMaterial({ color: cor, roughness: .32, metalness: .1, clearcoat: .8, clearcoatRoughness: .2, iridescence: .4, emissive: cor, emissiveIntensity: .12 }) : M(cor, { roughness: .4, metalness: .2 }))); corpo.scale.set(1.2, .6, .38); g.add(corpo);
  const barriga = new THREE.Mesh(new THREE.SphereGeometry(.2, AC ? 32 : 10, AC ? 20 : 7), M(0xf2eee0, { roughness: .4, flatShading: !AC })); barriga.scale.set(1.0, .4, .34); barriga.position.y = -.04; g.add(barriga);
  const rabo = new THREE.Group(); rabo.position.x = -.22; g.add(rabo); const rm = new THREE.Mesh(new THREE.ConeGeometry(.13, .2, 4), M(cor)); rm.rotation.z = -Math.PI / 2; rm.position.x = -.09; rm.scale.set(1, 1, .3); rabo.add(rm);
  const bat = new THREE.Mesh(new THREE.ConeGeometry(.07, .14, 4), M(cor)); bat.position.set(.02, .13, 0); bat.scale.z = .3; g.add(bat);
  [-1, 1].forEach(s => { const o = new THREE.Mesh(new THREE.SphereGeometry(.025, 6, 5), M(0x111111)); o.position.set(.17, .03, s * .065); g.add(o); });
  g.userData.rabo = rabo; return g; });
// ---- água em movimento: ondinhas, respingos, gotas ----
const ONDAS = [...Array(26)].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(.9, 1, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
  m.rotation.x = -Math.PI / 2; m.visible = false; m.renderOrder = 6; add(m); return m; });
const RESP = [...Array(40)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.035 + hs(k + 3) * .03, 6, 5), new THREE.MeshStandardMaterial({ color: 0xdff4ff, roughness: .1, emissive: 0x5aa8d8, emissiveIntensity: .3 })); m.visible = false; add(m);
  const a = hs(k) * 6.283; m.userData = { a, v: 1.6 + hs(k + 7) * 2.2, up: 2.2 + hs(k + 8) * 2.4 }; return m; });
const GOTAS = [...Array(36)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.03 + hs(k + 9) * .02, 6, 5), new THREE.MeshStandardMaterial({ color: 0xdff4ff, roughness: .1, emissive: 0x5aa8d8, emissiveIntensity: .3 })); m.scale.y = 1.6; m.visible = false; add(m); return m; });
// ---- placa com a referência (fala 11): pergaminho que abre de frente para a câmera ----
const PERG = new THREE.Group(); S.add(PERG);
const PERG_CV = document.createElement('canvas'); PERG_CV.width = 1024; PERG_CV.height = 512;
const pergTex = new THREE.CanvasTexture(PERG_CV); pergTex.colorSpace = THREE.SRGBColorSpace; let pergFeito = false;
const desenhaPerg = () => { if (pergFeito) return; pergFeito = true; const x = PERG_CV.getContext('2d'); x.fillStyle = '#ecdcb4'; x.fillRect(0, 0, 1024, 512);
  for (let k = 0; k < 400; k++) { x.fillStyle = `rgba(140,100,50,${hs(k) * .12})`; x.fillRect(hs(k + 1) * 1024, hs(k + 2) * 512, 3 + hs(k + 3) * 20, 2 + hs(k + 4) * 8); }
  x.fillStyle = '#3a2210'; x.textAlign = 'center'; x.font = '900 120px Int'; x.fillText('MATEUS 4:18-20', 512, 220); x.font = 'italic 700 50px Int'; x.fillText('Pedro e André, no mar da Galileia', 512, 330); pergTex.needsUpdate = true; };
const PERG_F = new THREE.Mesh(new THREE.PlaneGeometry(4, 2), new THREE.MeshStandardMaterial({ map: pergTex, roughness: .9, side: THREE.DoubleSide })); PERG.add(PERG_F);
const ROLOS = [-1, 1].map(s => { const r = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, 2.3, AC ? 24 : 12), AC ? AC.mat.madeira(0x8a5a34) : M(0x8a5a34))); PERG.add(r); r.userData.s = s; return r; });

// ---- VISUAL_ALTO (08/12): tudo liso, brilho de névoa do amanhecer sobre a água ----
if (AC) {
  Object.assign(AGUA.material[0], { opacity: .72 }); AGUA.material[0].color.setHex(0x1e92d4); AGUA.material[0].emissive.setHex(0x0a5a82); AGUA.material[0].emissiveIntensity = .6;   // corte da água bem azul (legível no celular)
  [P1, P2].forEach(P => AC.suavizar(P.G)); AC.suavizar(BARCO); PEIXES.forEach(g => AC.suavizar(g));
  AC.poeira(220, V(-1, 1.2, -3), V(14, 2.4, 8), 0xffe8d0, MUNDO);
}
