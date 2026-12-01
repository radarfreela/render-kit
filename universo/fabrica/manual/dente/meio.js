// ---------- DENTE / CÁRIE (cena escrita à mão, 01/12) · dente gigante em corte numa boca-parque creme e rosa, bactérias verdes fofas ----------
chao.visible = false;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = (m, g = MUNDO) => { g.add(m); return m; };
const P2 = (x, y) => new THREE.Vector2(x, y);
const ceuDomo = (paradas, nevoa) => { const g = new THREE.SphereGeometry(170, 40, 20), p = g.attributes.position, cs = [], c = new THREE.Color(), a = new THREE.Color();
  for (let k = 0; k < p.count; k++) { const y = p.getY(k) / 170; let j = 0; while (j < paradas.length - 2 && y > paradas[j + 1][0]) j++; const [y0, h0] = paradas[j], [y1, h1] = paradas[j + 1];
    c.setHex(h0).lerp(a.setHex(h1), cl((y - y0) / (y1 - y0))); cs.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3));
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })); m.renderOrder = -10; S.add(m);
  S.fog.color.setHex(nevoa); CEU.setHex(nevoa); S.background.setHex(nevoa); return m; };
// ---- MUNDO DESTE VÍDEO: boca gigante clarinha, creme e rosa-claro, luz suave ----
ceuDomo([[-1, 0xe88a9a], [-.3, 0xf6b8c0], [.05, 0xffe2dc], [.5, 0xfff2e4], [1, 0xfff8f0]], 0xffe2dc);
S.fog.near = 35; S.fog.far = 120; sol.color.setHex(0xfffaf0); sol.intensity = 2.0; sol.position.set(5, 12, 10); hemi.color.setHex(0xfff4f0); hemi.groundColor.setHex(0xe07a8a); hemi.intensity = 1.4; R.toneMappingExposure = 1.05;
Object.assign(sol.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 }); sol.shadow.camera.updateProjectionMatrix();
const NUVENS = [];
const MM = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .55, ...o });
// gengiva (rosa) e osso por trás das raízes; língua e dentes vizinhos no fundo
const GENG = new THREE.Group(); add(GENG);
{ const sh = new THREE.Shape(); sh.moveTo(-7, -6.5); sh.lineTo(7, -6.5); sh.lineTo(7, -.2); sh.quadraticCurveTo(4.5, .9, 2.4, .3); sh.quadraticCurveTo(0, -.3, -2.4, .3); sh.quadraticCurveTo(-4.5, .9, -7, -.2); sh.lineTo(-7, -6.5);
  const g = sombra(new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 3.2, bevelEnabled: true, bevelSize: .25, bevelThickness: .25, bevelSegments: 4 }), [MM(0xf4a0b0), MM(0xe8889a)])); g.position.z = -3.7; GENG.add(g);
  const osso = new THREE.Mesh(new THREE.ShapeGeometry((() => { const o = new THREE.Shape(); o.moveTo(-7, -6.5); o.lineTo(7, -6.5); o.lineTo(7, -1.6); o.quadraticCurveTo(0, -1.0, -7, -1.6); o.lineTo(-7, -6.5); return o; })()), MM(0xf6ead2));
  osso.position.z = -.1; GENG.add(osso); }
const VIZINHOS = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(s * 7.2, .2, -2.2); add(g); const c = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(1.7, 1.4, 8, 20), MM(0xfffaf2, { roughness: .3 }))); c.position.y = 1.6; c.scale.z = .9; g.add(c); return g; });
const LINGUA = sombra(new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), MM(0xf27a8e, { roughness: .7 }))); LINGUA.scale.set(9, 2, 3); LINGUA.position.set(0, -9.6, 1.5); add(LINGUA);
// ---- o dente (molar) em corte: dentina (miolo creme), esmalte (capa branca da coroa), polpa (rosa) com nervo e vasos ----
const DENTE = new THREE.Group(); add(DENTE);
const OUT = [P2(-1.9, 0), P2(-2.12, 1.4), P2(-2.05, 2.4), P2(-1.7, 3.1), P2(-1.15, 3.45), P2(-.6, 3.05), P2(0, 2.8), P2(.6, 3.05), P2(1.15, 3.45), P2(1.7, 3.1), P2(2.05, 2.4), P2(2.12, 1.4), P2(1.9, 0),
  P2(1.65, -1.4), P2(1.45, -3.6), P2(1.2, -4.4), P2(.85, -4.3), P2(.6, -2.2), P2(.25, -1.3), P2(0, -1.15), P2(-.25, -1.3), P2(-.6, -2.2), P2(-.85, -4.3), P2(-1.2, -4.4), P2(-1.45, -3.6), P2(-1.65, -1.4)];
const COROA_IN = [P2(-1.62, .25), P2(-1.75, 1.4), P2(-1.65, 2.25), P2(-1.3, 2.75), P2(-1.05, 2.95), P2(-.6, 2.62), P2(0, 2.42), P2(.6, 2.62), P2(1.05, 2.95), P2(1.3, 2.75), P2(1.65, 2.25), P2(1.75, 1.4), P2(1.62, .25)];
const POLPA = [P2(-.95, .4), P2(-1.0, 1.25), P2(-.85, 1.7), P2(-.55, 1.85), P2(-.3, 1.62), P2(0, 1.55), P2(.3, 1.62), P2(.55, 1.85), P2(.85, 1.7), P2(1.0, 1.25), P2(.95, .4), P2(.9, -.6),
  P2(1.1, -3.9), P2(1.0, -4.1), P2(.75, -.9), P2(.3, -.55), P2(-.3, -.55), P2(-.75, -.9), P2(-1.0, -4.1), P2(-1.1, -3.9), P2(-.9, -.6)];
const PROF = 2.6, EXT = { depth: PROF, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 2, curveSegments: 16 };
const MAT_DENT = MM(0xf4dc9a, { emissive: 0xffb020, emissiveIntensity: 0 });
const MAT_ESM = MM(0xfbfdff, { roughness: .18, metalness: .05, emissive: 0x60c0ff, emissiveIntensity: 0 });
const MAT_POL = MM(0xff8a9e, { emissive: 0xff2040, emissiveIntensity: 0 });
const DENTINA = sombra(new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape(OUT), EXT), MAT_DENT)); DENTINA.position.z = -PROF; DENTE.add(DENTINA);
const shEsm = new THREE.Shape(OUT.slice(0, 13)); shEsm.lineTo(1.62, .25); COROA_IN.slice().reverse().forEach(p => shEsm.lineTo(p.x, p.y)); shEsm.lineTo(-1.9, 0);
const ESMALTE = sombra(new THREE.Mesh(new THREE.ExtrudeGeometry(shEsm, { ...EXT, depth: PROF + .04 }), MAT_ESM)); ESMALTE.position.z = -PROF - .02 + .03; DENTE.add(ESMALTE);
const POLPA_M = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(POLPA), 16), MAT_POL); POLPA_M.position.z = .075; DENTE.add(POLPA_M);
// nervo (amarelo) e vasos (vermelho/azul) dentro da polpa
const MAT_NERVO = new THREE.MeshBasicMaterial({ color: 0xffe060 });
const NERVOS = [[V(-.95, -4.0, .1), V(-.8, -1.2, .1), V(-.5, .6, .1), V(-.45, 1.5, .1)], [V(.95, -4.0, .1), V(.8, -1.2, .1), V(.5, .6, .1), V(.45, 1.5, .1)]].map(p => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 30, .05, 6, false), MAT_NERVO); DENTE.add(m); return m; });
[[V(-1.02, -4.0, .1), V(-.88, -1.2, .1), V(-.7, .8, .1), V(-.6, 1.55, .1)], [V(1.02, -4.0, .1), V(.88, -1.2, .1), V(.7, .8, .1), V(.6, 1.55, .1)]].forEach((p, k) => DENTE.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 30, .04, 6, false), new THREE.MeshBasicMaterial({ color: 0xd8304a }))));
[[V(-.85, -4.0, .1), V(-.72, -1.2, .1), V(-.35, .7, .1), V(-.2, 1.45, .1)], [V(.85, -4.0, .1), V(.72, -1.2, .1), V(.35, .7, .1), V(.2, 1.45, .1)]].forEach(p => DENTE.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 30, .04, 6, false), new THREE.MeshBasicMaterial({ color: 0x5a6ae8 }))));
// realce do contorno de cada camada (acende quando é apresentada)
const contornoLinha = (pts, z) => { const g = new THREE.BufferGeometry().setFromPoints(pts.concat([pts[0]]).map(p => V(p.x, p.y, z))); const l = new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0xffd21f, transparent: true, opacity: 0 })); DENTE.add(l); return l; };
const LIN_ESM = contornoLinha(OUT.slice(0, 13).concat(COROA_IN.slice().reverse()), .14), LIN_DEN = contornoLinha(OUT, .14), LIN_POL = contornoLinha(POLPA, .14);
// placa bacteriana: película esbranquiçada em cima da coroa
const shPlaca = new THREE.Shape(OUT.slice(1, 12).map(p => P2(p.x * 1.08, (p.y - 1.4) * 1.1 + 1.4))); OUT.slice(1, 12).reverse().forEach(p => shPlaca.lineTo(p.x * 1.0, p.y));
const MAT_PLACA = new THREE.MeshStandardMaterial({ color: 0xf0ecd0, roughness: .9, transparent: true, opacity: 0, depthWrite: false });
const PLACA = new THREE.Mesh(new THREE.ExtrudeGeometry(shPlaca, { depth: PROF + .3, bevelEnabled: false }), MAT_PLACA); PLACA.position.z = -PROF - .15; DENTE.add(PLACA);
// cárie: mancha marrom que cresce do sulco pra dentro
const MAT_CARIE = new THREE.MeshStandardMaterial({ color: 0x5a3418, roughness: .9, emissive: 0x2a1000, emissiveIntensity: .2 });
const CARIE = new THREE.Mesh(new THREE.CircleGeometry(1, 40), MAT_CARIE); CARIE.position.set(0, 2.8, .12); DENTE.add(CARIE);
const CARIE_B = new THREE.Mesh(new THREE.RingGeometry(1, 1.12, 40), new THREE.MeshBasicMaterial({ color: 0x8a5a2a })); CARIE_B.position.set(0, 2.8, .13); DENTE.add(CARIE_B);
// dor: raios vermelhos em volta da polpa
const MAT_DOR = new THREE.MeshBasicMaterial({ color: 0xff2a3a, transparent: true, opacity: 0, depthWrite: false });
const DORES = [...Array(8)].map((_, k) => { const a = k / 8 * Math.PI * 2, pts = [0, 1, 2, 3].map(j => V(Math.cos(a) * (1.3 + j * .25) + (j % 2 ? .12 : -.12) * Math.sin(a), 1.2 + Math.sin(a) * (1.0 + j * .25) + (j % 2 ? .12 : -.12) * Math.cos(a), .3));
  const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0), 12, .05, 5, false), MAT_DOR); DENTE.add(m); return m; });
const ANEIS_DOR = [...Array(2)].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(1, 1.1, 40), new THREE.MeshBasicMaterial({ color: 0xff4a5a, transparent: true, opacity: 0, depthWrite: false })); m.position.set(0, 1.1, .3); DENTE.add(m); return m; });
// bactérias fofas: bolinha verde com pelinhos, olhos e boca
const bacteria = k => { const g = new THREE.Group(); const cor = [0x6ad86a, 0x8ae05a, 0x4ac88a][k % 3];
  const b = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.32, 2), MM(cor, { roughness: .8 }))); b.scale.set(1.15, 1, 1); g.add(b);
  for (let j = 0; j < 10; j++) { const p = new THREE.Mesh(new THREE.ConeGeometry(.04, .14, 4), MM(cor)); const a = j * 2.4, e = (hs(j + k) - .5) * 2.4; p.position.set(Math.cos(a) * .34 * Math.cos(e * .5), Math.sin(e * .5) * .32 + .02, Math.sin(a) * .34); p.lookAt(p.position.clone().multiplyScalar(2)); p.rotateX(Math.PI / 2); g.add(p); }
  [-1, 1].forEach(s => { const o = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), MM(0xffffff)); o.position.set(s * .12, .08, .28); g.add(o); const pu = new THREE.Mesh(new THREE.SphereGeometry(.045, 8, 6), MM(0x1a1a1a)); pu.position.set(s * .12, .08, .36); g.add(pu); });
  const boca = new THREE.Mesh(new THREE.TorusGeometry(.08, .02, 6, 12, Math.PI), MM(0x1a3a1a)); boca.position.set(0, -.06, .31); boca.rotation.z = Math.PI; g.add(boca); g.userData.boca = boca;
  add(g); return g; };
const BACTS = [...Array(14)].map((_, k) => bacteria(k));
// açúcar (cubinhos) e doces, gotas de ácido
const ACUCAR = [...Array(16)].map((_, k) => { const m = sombra(new THREE.Mesh(k % 4 === 3 ? new THREE.SphereGeometry(.2, 12, 10) : new THREE.BoxGeometry(.26, .26, .26), MM(k % 4 === 3 ? 0xff6aa8 : 0xffffff, { roughness: .3 }))); add(m); return m; });
const ACIDOS = [...Array(20)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), MM(0xb06aff, { emissive: 0x8040ff, emissiveIntensity: .4, transparent: true, opacity: .9 })); add(m); return m; });
// gelo e bala (fala da dor com doce e gelado)
const GELO = sombra(new THREE.Mesh(new THREE.BoxGeometry(.7, .7, .7), new THREE.MeshStandardMaterial({ color: 0xc8f0ff, transparent: true, opacity: .8, roughness: .05 }))); add(GELO);
const BALA = new THREE.Group(); add(BALA);
{ const c = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.28, .5, 6, 12), MM(0xff4a8a))); c.rotation.z = Math.PI / 2; BALA.add(c); [-1, 1].forEach(s => { const p = new THREE.Mesh(new THREE.ConeGeometry(.22, .35, 8), MM(0xff4a8a)); p.rotation.z = s * Math.PI / 2; p.position.x = -s * .62; BALA.add(p); }); }
// escova de dente
const ESCOVA = new THREE.Group(); add(ESCOVA);
{ const cabo = sombra(new THREE.Mesh(new THREE.BoxGeometry(5.5, .45, .6), MM(0x3ab8e8, { roughness: .3 }))); cabo.position.x = 3.0; ESCOVA.add(cabo);
  const cab = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.8, .3, .8), MM(0x3ab8e8))); ESCOVA.add(cab);
  for (let k = 0; k < 8; k++) for (let j = 0; j < 3; j++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .6, 5), MM(k % 3 === 0 ? 0xffffff : 0x8ae0ff)); c.position.set(-.75 + k * .21, -.42, -.22 + j * .22); ESCOVA.add(c); } }
// flúor: brilhinhos azuis
const FLUOR = [...Array(26)].map(() => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.08, 0), new THREE.MeshBasicMaterial({ color: 0x5ac8ff })); add(m); return m; });
const ESCUDO = new THREE.Mesh(new THREE.ShapeGeometry(shPlaca), new THREE.MeshBasicMaterial({ color: 0x6ad0ff, transparent: true, opacity: 0, depthWrite: false })); ESCUDO.position.z = .2; ESCUDO.scale.set(1.03, 1.03, 1); DENTE.add(ESCUDO);
const BRILHOS = [...Array(14)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.1, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
