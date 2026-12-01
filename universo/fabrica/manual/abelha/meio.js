// ---------- ABELHA (cena escrita à mão, 30/11) · colmeia aberta na frente: favo por dentro em âmbar/dourado; flores do lado de fora ----------
chao.visible = false;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const P2 = (x, y) => new THREE.Vector2(x, y);
const box = (x0, x1, y0, y1, z0, z1, mat, g = MUNDO) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.add(m); return m; };
const tex = (cv, rx, ry) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
const trecho = pts => { const c = new THREE.CurvePath(); for (let k = 1; k < pts.length; k++) c.add(new THREE.LineCurve3(pts[k - 1], pts[k])); return c; };
// céu em degradê (domo) — cada vídeo com o seu
const ceuDomo = (paradas, nevoa) => { const g = new THREE.SphereGeometry(170, 40, 20), p = g.attributes.position, cs = [], c = new THREE.Color(), a = new THREE.Color();
  for (let k = 0; k < p.count; k++) { const y = p.getY(k) / 170; let j = 0; while (j < paradas.length - 2 && y > paradas[j + 1][0]) j++; const [y0, h0] = paradas[j], [y1, h1] = paradas[j + 1];
    c.setHex(h0).lerp(a.setHex(h1), cl((y - y0) / (y1 - y0))); cs.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3));
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })); m.renderOrder = -10; S.add(m);
  S.fog.color.setHex(nevoa); CEU.setHex(nevoa); S.background.setHex(nevoa); return m; };
// ---- MUNDO DESTE VÍDEO: campo de flores em luz dourada de manhã; colmeia âmbar por dentro ----
ceuDomo([[-1, 0xf8e6b0], [0, 0xf8e6b0], [.1, 0xffe9a8], [.35, 0x9fd4f0], [1, 0x4a9ad8]], 0xf4e2b0);
sol.color.setHex(0xffe0a0); sol.intensity = 2.8; sol.position.set(-8, 12, 9); hemi.color.setHex(0xfff0d0); hemi.groundColor.setHex(0x8a6a2a); R.toneMappingExposure = 1.1; S.fog.near = 30; S.fog.far = 110;
Object.assign(sol.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14 }); sol.shadow.camera.updateProjectionMatrix();
const LUZ_COLMEIA = new THREE.PointLight(0xffb030, 40, 16); LUZ_COLMEIA.position.set(4, 4, 4); S.add(LUZ_COLMEIA);
const NUVENS = [...Array(4)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 4; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.4 + hs(k * 7 + q) * .8, 2), M(0xfffaf0, { roughness: 1, flatShading: false })); b.position.set(q * 1.5 - 2.2, hs(k + q) * .4, 0); b.scale.y = .6; g.add(b); }
  g.position.set(-30 + k * 14, 20 + hs(k) * 4, -50); add(g); return g; });
// ---- campo de flores (esquerda) ----
{ const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'); x.fillStyle = '#7cc04a'; x.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 900; k++) { x.fillStyle = ['#6aae3a', '#8fd05a', '#9ad86a', '#5a9a32'][k % 4]; x.globalAlpha = .5; x.beginPath(); x.arc(hs(k) * 256, hs(k + 50) * 256, 2 + hs(k + 9) * 5, 0, 6.3); x.fill(); }
  const g = new THREE.Mesh(new THREE.PlaneGeometry(220, 120), new THREE.MeshStandardMaterial({ map: tex(cv, 40, 22), roughness: 1 })); g.rotation.x = -Math.PI / 2; g.position.set(0, -.6, -40); g.receiveShadow = true; add(g); }
const FLORES = []; const CORES_PET = [0xff5a8a, 0xffd23a, 0xb06ae8, 0xff8a3a, 0xffffff, 0xff4a4a];
const flor = (x, z, k, e = 1) => { const g = new THREE.Group(); g.position.set(x, -.6, z); add(g); const h = 1.2 + hs(k) * 1.0;
  const st = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.03, .04, h, 6), M(0x3f8a2a))); st.position.y = h / 2; g.add(st);
  const fo = sombra(new THREE.Mesh(new THREE.SphereGeometry(.2, 8, 6), M(0x4f9a32))); fo.scale.set(1.4, .2, .7); fo.position.set(.12, h * .4, 0); g.add(fo);
  const cab = new THREE.Group(); cab.position.y = h; cab.rotation.x = -.5 + hs(k + 1) * .3; g.add(cab); const cp = M(CORES_PET[k % CORES_PET.length], { roughness: .6 });
  for (let p = 0; p < 7; p++) { const pt = sombra(new THREE.Mesh(new THREE.SphereGeometry(.16, 10, 8), cp)); pt.scale.set(1.6, .25, .8); pt.position.set(Math.cos(p / 7 * 6.28) * .2, 0, Math.sin(p / 7 * 6.28) * .2); pt.rotation.y = -p / 7 * 6.28; cab.add(pt); }
  const mi = sombra(new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 8), M(0xffb020))); mi.scale.y = .6; cab.add(mi); g.scale.setScalar(e); g.userData.cab = cab; FLORES.push(g); return g; };
for (let k = 0; k < 70; k++) { const x = -22 + hs(k) * 19, z = -10 + hs(k + 1) * 12; flor(x, z, k, .9 + hs(k + 2) * .5); }
for (let k = 0; k < 40; k++) flor(-30 + hs(k + 70) * 60, -14 - hs(k + 71) * 18, k + 3, 1.2);
const FLOR_ALVO = flor(-7.5, .6, 4, 1.4);
// ---- colmeia: caixa de madeira aberta na frente ----
const MAT_MAD = M(0xb07a3a, { roughness: .8 }), MAT_MAD_C = M(0x8a5a2a), MAT_FUNDO = M(0x6a3a10, { roughness: 1 });
const CX0 = -2.6, CX1 = 11, CY0 = -.6, CY1 = 8.4, CZ = -1.6;
box(CX0, CX1, CY0 - .3, CY0, CZ, .5, [MAT_MAD, MAT_MAD, MAT_MAD, MAT_MAD, MAT_MAD_C, MAT_MAD]); box(CX0, CX1, CY1, CY1 + .3, CZ, .5, [MAT_MAD, MAT_MAD, MAT_MAD, MAT_MAD, MAT_MAD_C, MAT_MAD]);
box(CX1, CX1 + .3, CY0 - .3, CY1 + .3, CZ, .5, [MAT_MAD, MAT_MAD, MAT_MAD, MAT_MAD, MAT_MAD_C, MAT_MAD]);
box(CX0 - .3, CX0, CY0 + .45, CY1 + .3, CZ, .5, [MAT_MAD, MAT_MAD, MAT_MAD, MAT_MAD, MAT_MAD_C, MAT_MAD]);       // vão embaixo = entrada
box(CX0, CX1, CY0, CY1, CZ - .1, CZ, MAT_FUNDO);
{ const tl = box(CX0 - .6, CX1 + .6, CY1 + .3, CY1 + .55, CZ - .3, .8, M(0x8a5a2a)); }
// ---- favo: células de seis lados (instanciadas) ----
const RH = .3, DZ = .9, NC = 24, NL = 14;
const HX = RH * Math.sqrt(3), HY = RH * 1.5;
const CELS = []; for (let l = 0; l < NL; l++) for (let c = 0; c < NC; c++) CELS.push({ x: -1.6 + c * HX + (l % 2) * HX / 2, y: .1 + l * HY, l, c });
const MAT_CERA = new THREE.MeshStandardMaterial({ color: 0xf6cc70, roughness: .45, side: THREE.DoubleSide, emissive: 0x6a3a00, emissiveIntensity: .25 });
const PAREDES = new THREE.InstancedMesh(new THREE.CylinderGeometry(RH, RH, DZ, 6, 1, true), MAT_CERA, CELS.length); add(PAREDES); PAREDES.castShadow = true; PAREDES.receiveShadow = true;
const FUNDOS = new THREE.InstancedMesh(new THREE.CircleGeometry(RH, 6), M(0xc88a20), CELS.length); add(FUNDOS);
const MAT_NECTAR = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .92, roughness: .05, emissive: 0x6a4a00, emissiveIntensity: .2 });
const CONTEUDO = new THREE.InstancedMesh(new THREE.CylinderGeometry(RH * .9, RH * .9, 1, 6), MAT_NECTAR, CELS.length); add(CONTEUDO);
CONTEUDO.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(CELS.length * 3), 3);
const MAT_TAMPA = new THREE.MeshStandardMaterial({ color: 0xf6e2a8, roughness: .7, emissive: 0x6a4a10, emissiveIntensity: .15 });
const TAMPAS = new THREE.InstancedMesh(new THREE.CylinderGeometry(RH * .97, RH * .97, .06, 6), MAT_TAMPA, CELS.length); add(TAMPAS);
const OVOS = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.04, .12, 4, 8), M(0xfffff0), CELS.length); add(OVOS);
const LUZ_HEX = new THREE.InstancedMesh(new THREE.RingGeometry(RH * .86, RH * 1.02, 6), new THREE.MeshBasicMaterial({ color: 0xffe060, transparent: true, opacity: .9, depthWrite: false }), CELS.length); add(LUZ_HEX);
// círculos para comparar (fala 8)
const CIRC = new THREE.InstancedMesh(new THREE.RingGeometry(RH * .85, RH, 32), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .9, depthWrite: false }), 40); add(CIRC);
const VAOS = new THREE.InstancedMesh(new THREE.CircleGeometry(RH * .22, 3), new THREE.MeshBasicMaterial({ color: 0xff3a3a, transparent: true, opacity: .9, depthWrite: false }), 40); add(VAOS);
// ---- abelhas ----
const listras = document.createElement('canvas'); listras.width = 64; listras.height = 64; { const x = listras.getContext('2d'); for (let k = 0; k < 6; k++) { x.fillStyle = k % 2 ? '#1d1a14' : '#f2b81a'; x.fillRect(k * 64 / 6, 0, 64 / 6 + 1, 64); } }
const MAT_LISTRA = new THREE.MeshStandardMaterial({ map: tex(listras, 1, 1), roughness: .5 }), MAT_TORAX = M(0x3a2a14, { roughness: .9 }), MAT_ASA = new THREE.MeshStandardMaterial({ color: 0xeaf6ff, transparent: true, opacity: .55, side: THREE.DoubleSide, roughness: .1 });
const abelha = (e = 1, rainha = false) => { const g = new THREE.Group(); add(g);
  const ab = sombra(new THREE.Mesh(new THREE.SphereGeometry(.17, 16, 12), MAT_LISTRA)); ab.scale.set(rainha ? 2.3 : 1.45, 1, 1); ab.position.x = rainha ? -.32 : -.2; ab.rotation.y = Math.PI / 2; ab.scale.set(1, 1, rainha ? 2.3 : 1.45); g.add(ab);
  const tx = sombra(new THREE.Mesh(new THREE.SphereGeometry(.13, 12, 10), MAT_TORAX)); tx.position.x = .05; g.add(tx);
  const cb = sombra(new THREE.Mesh(new THREE.SphereGeometry(.1, 12, 10), M(0x1d1a14))); cb.position.x = .2; g.add(cb);
  [-1, 1].forEach(s => { const ol = new THREE.Mesh(new THREE.SphereGeometry(.045, 8, 6), M(0x0a0a0a)); ol.position.set(.24, .04, s * .07); g.add(ol); const an = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .16, 4), M(0x1d1a14)); an.position.set(.27, .13, s * .04); an.rotation.z = -.6; g.add(an); });
  const asas = [-1, 1].map(s => { const w = new THREE.Mesh(new THREE.PlaneGeometry(.32, .14), MAT_ASA); w.geometry.translate(-.1, 0, 0); w.position.set(0, .12, s * .05); w.rotation.x = Math.PI / 2; g.add(w); w.userData.s = s; return w; });
  if (rainha) { const co = new THREE.Mesh(new THREE.TorusGeometry(.12, .025, 6, 16), M(0xffd23a, { emissive: 0xffa000, emissiveIntensity: .6, metalness: .6 })); co.rotation.x = Math.PI / 2; co.position.set(.2, .14, 0); g.add(co); }
  g.userData.asas = asas; g.scale.setScalar(e); return g; };
const bate = (g, t, v = 1) => g.userData.asas.forEach(w => w.rotation.x = Math.PI / 2 + w.userData.s * (.2 + .7 * Math.abs(Math.sin(t * 60 * v))));
const HEROI = abelha(2.2);
const OPERARIAS = [...Array(40)].map((_, k) => abelha(1.25));
const RAINHA = abelha(2.3, true);
// ---- partículas ----
const pt = (c, r, o = 1) => add(new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .3, transparent: o < 1, opacity: o, roughness: .2 })));
const GOTA = sombra(new THREE.Mesh(new THREE.SphereGeometry(.22, 20, 14), new THREE.MeshStandardMaterial({ color: 0xfff6c0, transparent: true, opacity: .8, roughness: .05, emissive: 0x6a5a10, emissiveIntensity: .25 }))); add(GOTA);
const ENZ = [...Array(20)].map(() => pt(0xc060ff, .035));
const AGUA = [...Array(40)].map(() => pt(0x5ac8ff, .04, .9));
const VENTO = [...Array(40)].map(() => add(new THREE.Mesh(new THREE.BoxGeometry(.35, .015, .015), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .6 }))));
const CERA = [...Array(16)].map(() => add(new THREE.Mesh(new THREE.BoxGeometry(.08, .01, .06), M(0xfff8e0))));
const MOFO = [...Array(14)].map(() => pt(0x8aa060, .03, .9));
const BRILHOS = [...Array(14)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.08, 0), new THREE.MeshBasicMaterial({ color: 0xfff6c0 }))));
