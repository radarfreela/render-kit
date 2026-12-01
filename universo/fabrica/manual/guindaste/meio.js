// ---------- GUINDASTE (cena escrita à mão, 01/12) · canteiro de arranha-céu na cidade, fim de tarde roxo e laranja ----------
chao.visible = false;
const MUNDO = new THREE.Group(); S.add(MUNDO);                 // desliza para centralizar a peça da fala
const add = (m, g = MUNDO) => { g.add(m); return m; };
const tex = (cv, rx, ry) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
const box = (w, h, d, mat, x, y, z, g = MUNDO) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); m.position.set(x, y, z); g.add(m); return m; };
const UP = V(0, 1, 0);
const barra = (a, b, r, mat, g) => { const d = b.clone().sub(a), m = sombra(new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 5), mat)); m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); g.add(m); return m; };
// céu de fim de tarde (domo em degradê)
{ const paradas = [[-1, 0x2a1c3a], [-.04, 0x6a3a5a], [.03, 0xff9a4a], [.12, 0xf27a5a], [.3, 0xa04a7a], [.6, 0x3a2a6a], [1, 0x14163a]];
  const g = new THREE.SphereGeometry(170, 40, 20), p = g.attributes.position, cs = [], c = new THREE.Color(), a = new THREE.Color();
  for (let k = 0; k < p.count; k++) { const y = p.getY(k) / 170; let j = 0; while (j < paradas.length - 2 && y > paradas[j + 1][0]) j++; const [y0, h0] = paradas[j], [y1, h1] = paradas[j + 1];
    c.setHex(h0).lerp(a.setHex(h1), cl((y - y0) / (y1 - y0))); cs.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3));
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })); m.renderOrder = -10; S.add(m); }
S.fog.color.setHex(0x8a4a6a); CEU.setHex(0x8a4a6a); S.background.setHex(0x8a4a6a); S.fog.near = 50; S.fog.far = 190;
sol.color.setHex(0xffb070); sol.intensity = 2.8; sol.position.set(-12, 7, 8); hemi.color.setHex(0xffc8b0); hemi.groundColor.setHex(0x5a4a6a); hemi.intensity = 1.05;
Object.assign(sol.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, far: 60 }); sol.shadow.camera.updateProjectionMatrix(); R.toneMappingExposure = 1.08;
{ const g = new THREE.Mesh(new THREE.CircleGeometry(9, 32), new THREE.MeshBasicMaterial({ color: 0xffd08a, fog: false, transparent: true, opacity: .95 })); g.position.set(-120, 10, -95); g.lookAt(0, 0, 0); S.add(g); }
// cidade ao fundo: prédios com janelas acesas
const janelas = (() => { const cv = document.createElement('canvas'); cv.width = 64; cv.height = 128; const x = cv.getContext('2d'); x.fillStyle = '#2e2a44'; x.fillRect(0, 0, 64, 128);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 4; c++) { x.fillStyle = hs(r * 7 + c) > .45 ? '#ffd88a' : '#3e3a5a'; x.fillRect(c * 16 + 4, r * 16 + 4, 9, 10); } return cv; })();
const MAT_JAN = new THREE.MeshStandardMaterial({ map: tex(janelas, 1, 1), emissive: 0xffffff, emissiveMap: tex(janelas, 1, 1), emissiveIntensity: .35, roughness: .8, fog: true });
for (let k = 0; k < 30; k++) { const w = 7 + hs(k) * 7, h = 12 + hs(k + 40) * 40, a = -2.9 + k / 30 * 4.2, r = 95 + hs(k + 9) * 35;
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), MAT_JAN); m.material = MAT_JAN.clone(); m.material.map = tex(janelas, Math.round(w / 1.5), Math.round(h / 3)); m.material.emissiveMap = m.material.map;
  m.position.set(Math.sin(a) * r, h / 2 - 1, -Math.cos(a) * r); S.add(m); }
// chão do canteiro: bloco grosso (topo de terra batida, lados de solo) — o pedaço da frente da base sai no corte da fundação
const SOLO_T = M(0x5e5650, { roughness: 1 }), SOLO_L = M(0x6a4a30, { roughness: 1 }), CONC = M(0xa8a39a, { roughness: .9 });
const blocoSolo = (w, d, x, z) => box(w, 3, d, [SOLO_L, SOLO_L, SOLO_T, SOLO_L, SOLO_L, SOLO_L], x, -1.5, z);
blocoSolo(60, 40, 0, -21); blocoSolo(60, 40, 0, 22); blocoSolo(27.5, 3, -16.25, .5); blocoSolo(27.5, 3, 16.25, .5);
const CORTE = blocoSolo(5, 3, 0, .5);                        // tampa da cova da fundação (some na fala 10)
const FUND = box(1.7, 1.7, 1.7, CONC, 0, -.9, 0); const MAT_FUND = FUND.material;
const COVA = box(5, .05, 3, SOLO_L, 0, -2.98, .5);
// cerca de obra e caminhos
for (let k = 0; k < 18; k++) { box(.06, .9, .06, M(0xe8c23a), -8 + k * .95, .45, 9); }
box(17, .08, .04, M(0xff7a2a), .5, .75, 9); box(17, .08, .04, M(0xff7a2a), .5, .35, 9);
// ---- prédio em obra (lajes de concreto e pilares), à direita do mastro ----
const PX0 = 2.7, PX1 = 6.7, PZ = 1.8, ANDAR = .55, NAND = 10;
const PREDIO = new THREE.Group(); add(PREDIO);
const MAT_LAJE = M(0xbdb6aa, { roughness: .85 }), MAT_PIL = M(0x9c958a);
const ANDARES = [...Array(14)].map((_, k) => { const g = new THREE.Group(); g.position.y = k * ANDAR; PREDIO.add(g);
  box(PX1 - PX0 + .2, .1, PZ * 2 + .2, MAT_LAJE, (PX0 + PX1) / 2, ANDAR, 0, g);
  for (const x of [PX0, (PX0 + PX1) / 2, PX1]) for (const z of [-PZ, 0, PZ]) box(.12, ANDAR, .12, MAT_PIL, x, ANDAR / 2, z, g);
  if (k < 8) for (let q = 0; q < 3; q++) box(.9, .32, .05, new THREE.MeshStandardMaterial({ color: 0x3a3e5a, emissive: 0xffc070, emissiveIntensity: hs(k * 3 + q) > .5 ? .6 : .05 }), PX0 + .7 + q * 1.3, ANDAR * .55, -PZ + .02, g);
  return g; });
const TOPO = NAND * ANDAR + .05;                               // laje do 10º andar
// homem no topo do prédio puxando a corda (falas 0 e 1)
const HOMEM = new THREE.Group(); HOMEM.position.set(PX0 + .3, TOPO + .02, .3); add(HOMEM);
const H_CORPO = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.13, .32, 4, 10), M(0xf2a23a))); H_CORPO.position.y = .36; HOMEM.add(H_CORPO);
const H_CAB = sombra(new THREE.Mesh(new THREE.SphereGeometry(.12, 14, 10), M(0xc98e64))); H_CAB.position.y = .72; HOMEM.add(H_CAB);
const H_CAPA = sombra(new THREE.Mesh(new THREE.SphereGeometry(.13, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(0xffd21f))); H_CAPA.position.y = .76; HOMEM.add(H_CAPA);
const H_BRACO = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.04, .3, 3, 6), M(0xf2a23a))); H_BRACO.position.set(-.16, .45, 0); H_BRACO.rotation.z = 1.1; HOMEM.add(H_BRACO);
[-1, 1].forEach(s => { const p = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.05, .2, 3, 6), M(0x2f4a7a))); p.position.set(0, .1, s * .07); HOMEM.add(p); });
const MAT_CORDA = M(0x5a3a1a);
const CORDA = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 1, 5), MAT_CORDA)); CORDA.geometry.translate(0, -.5, 0); add(CORDA);
const VIGA = box(1.25, .08, .1, M(0x8a5a2a), PX0 - .45, TOPO + .62, .3); const ROLDANA = sombra(new THREE.Mesh(new THREE.TorusGeometry(.09, .025, 6, 14), M(0x5a5e66))); ROLDANA.position.set(PX0 - .75, TOPO + .55, .3); add(ROLDANA);
const CORDA2 = barra(V(PX0 - .75, TOPO + .64, .3), V(PX0 + .15, TOPO + .5, .3), .03, MAT_CORDA, MUNDO);
const MAT_SACO = M(0xe8dcc0, { roughness: 1 });
const SACO = box(.5, .32, .36, MAT_SACO, PX0 - .75, .16, .3); box(.51, .08, .37, M(0xd83a2a), 0, 0, 0, SACO);
const SUOR = [...Array(6)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.03, 6, 5), new THREE.MeshBasicMaterial({ color: 0x9ad8ff }))));
// ---- o guindaste: tudo dentro de GIRO (pivô no pé da torre, para tombar) ----
const AMAR = M(0xffc21a, { roughness: .45, metalness: .2 }), AMAR_ESC = M(0xd89a10, { roughness: .5, metalness: .2 });
const PIVO = new THREE.Group(); PIVO.position.x = .3; add(PIVO);                      // gira em torno da quina da base (x = +0,35)
const GRUA = new THREE.Group(); GRUA.position.x = -.3; PIVO.add(GRUA);
const MW = .5, NSEG = 14, SEGH = .5, HM = NSEG * SEGH;         // mastro 7 de altura
const SEGS = [...Array(NSEG)].map((_, k) => { const g = new THREE.Group(); g.position.y = k * SEGH; GRUA.add(g); const h = MW / 2;
  const c = [V(-h, 0, -h), V(h, 0, -h), V(h, 0, h), V(-h, 0, h)];
  for (let q = 0; q < 4; q++) { const a = c[q], b = c[(q + 1) % 4]; barra(a, a.clone().setY(SEGH), .03, AMAR, g); barra(a, b, .018, AMAR, g); barra(a, b.clone().setY(SEGH), .014, AMAR_ESC, g); }
  return g; });
const YT = HM;                                                  // topo do mastro
// base parafusada (pés) e cabine com o limitador
const PES = new THREE.Group(); GRUA.add(PES); box(1.1, .12, 1.1, M(0x5a5e66), 0, .06, 0, PES);
const PARAF = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => box(.08, .5, .08, M(0x9aa0a8, { metalness: .6 }), a * .42, -.1, b * .42, PES));
const GIRA = new THREE.Group(); GIRA.position.y = YT; GRUA.add(GIRA);   // parte que gira (lança, contralança, cabine)
box(.7, .14, .7, AMAR_ESC, 0, .07, 0, GIRA);
const CABINE = new THREE.Group(); CABINE.position.set(.55, -.15, .4); GIRA.add(CABINE);
box(.5, .5, .45, AMAR, 0, 0, 0, CABINE); const VIDRO = box(.42, .3, .02, new THREE.MeshStandardMaterial({ color: 0x8fc8e8, roughness: .1, metalness: .3 }), 0, .05, .23, CABINE);
const PAINEL = new THREE.Group(); PAINEL.position.set(0, .02, .26); CABINE.add(PAINEL);    // limitador de carga: barra que enche
box(.3, .16, .01, M(0x1a1c22), 0, 0, 0, PAINEL);
const MAT_BARRA = new THREE.MeshStandardMaterial({ color: 0x3ad16a, emissive: 0x3ad16a, emissiveIntensity: .9 });
const BARRA = box(.26, .04, .012, MAT_BARRA, 0, -.02, .005, PAINEL); BARRA.geometry.translate(.13, 0, 0); BARRA.position.x = -.13;
box(.012, .1, .014, M(0xff3a3a), .08, 0, .006, PAINEL);
const MAT_LAMP = new THREE.MeshStandardMaterial({ color: 0xff2a2a, emissive: 0xff2a2a, emissiveIntensity: 0 });
const LAMP = sombra(new THREE.Mesh(new THREE.SphereGeometry(.07, 12, 10), MAT_LAMP)); LAMP.position.set(0, .32, 0); CABINE.add(LAMP);
const LUZ_LAMP = new THREE.PointLight(0xff3a2a, 0, 3); LUZ_LAMP.position.set(0, .4, .2); CABINE.add(LUZ_LAMP);
// torre do topo (pináculo) com tirantes
const PICO = new THREE.Group(); GIRA.add(PICO);
[[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => barra(V(a * .25, .14, b * .25), V(0, 1.5, 0), .03, AMAR, PICO));
// lança (treliça triangular, para +x)
const LX = 7.4, LY = .25;
const MAT_L = AMAR.clone(), MAT_CT = AMAR.clone();
const LANCA = new THREE.Group(); LANCA.position.y = LY; GIRA.add(LANCA);
for (let k = 0; k < 15; k++) { const x0 = .3 + k * .48, x1 = x0 + .48, g = LANCA;
  barra(V(x0, 0, -.2), V(x1, 0, -.2), .022, MAT_L, g); barra(V(x0, 0, .2), V(x1, 0, .2), .022, MAT_L, g); barra(V(x0, .38, 0), V(x1, .38, 0), .022, MAT_L, g);
  barra(V(x0, 0, -.2), V(x1, .38, 0), .012, AMAR_ESC, g); barra(V(x0, 0, .2), V(x1, .38, 0), .012, AMAR_ESC, g); barra(V(x1, 0, -.2), V(x1, 0, .2), .012, AMAR_ESC, g); }
const TIR_L = barra(V(0, 1.5 - LY, 0), V(5, .38, 0), .012, M(0x6a6e76), LANCA);
// contralança com contrapeso (para -x)
const CONTRA = new THREE.Group(); CONTRA.position.y = LY; GIRA.add(CONTRA);
for (let k = 0; k < 5; k++) { const x0 = -.3 - k * .48, x1 = x0 - .48; barra(V(x0, 0, -.22), V(x1, 0, -.22), .024, MAT_CT, CONTRA); barra(V(x0, 0, .22), V(x1, 0, .22), .024, MAT_CT, CONTRA); barra(V(x1, 0, -.22), V(x1, 0, .22), .014, AMAR_ESC, CONTRA); }
box(2.4, .04, .44, M(0x7a7e86), -1.5, .02, 0, CONTRA);
const TIR_C = barra(V(0, 1.5 - LY, 0), V(-2.5, .1, 0), .012, M(0x6a6e76), CONTRA);
const MAT_CP = M(0x9c978e, { roughness: .9 });
const BLOCOS = [0, 1, 2, 3].map(k => { const m = box(.4, .5, .55, MAT_CP, -2.45 + (k % 2) * .42, -.22 - Math.floor(k / 2) * .52, 0, CONTRA); m.userData.y0 = m.position.y; return m; });
// tambor com motor (no começo da contralança)
const TAMBOR = new THREE.Group(); TAMBOR.position.set(-.75, .2, 0); GIRA.add(TAMBOR);
const TAMB = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, .4, 16), M(0x3a3e46, { metalness: .5 }))); TAMB.rotation.x = Math.PI / 2; TAMBOR.add(TAMB);
for (let k = 0; k < 6; k++) { const r = new THREE.Mesh(new THREE.TorusGeometry(.17, .012, 5, 16), M(0x9aa0a8, { metalness: .6 })); r.position.z = -.15 + k * .06; TAMBOR.add(r); }
box(.3, .26, .3, M(0x2f6fd0), -.32, 0, 0, TAMBOR);
// carro, cabo e gancho
const CARRO = new THREE.Group(); CARRO.position.set(3, LY - .08, 0); GIRA.add(CARRO);
const MAT_CARRO = M(0xff6a1a, { roughness: .5 }); box(.45, .14, .5, MAT_CARRO, 0, 0, 0, CARRO);
[-1, 1].forEach(s => [-1, 1].forEach(q => { const r = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .04, 10), M(0x2b2d30))); r.rotation.x = Math.PI / 2; r.position.set(s * .15, .09, q * .2); CARRO.add(r); }));
const CABO = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 1, 5), M(0x2b2d30))); CABO.geometry.translate(0, -.5, 0); CARRO.add(CABO);
const GANCHO = new THREE.Group(); CARRO.add(GANCHO);
box(.2, .22, .14, M(0xffc21a), 0, 0, 0, GANCHO); { const h = sombra(new THREE.Mesh(new THREE.TorusGeometry(.07, .02, 6, 14, Math.PI * 1.4), M(0x5a5e66, { metalness: .6 }))); h.position.y = -.2; h.rotation.z = -.6; GANCHO.add(h); }
// carga: palete com sacos de cimento (pendura no gancho)
const CARGA = new THREE.Group(); add(CARGA);
box(.7, .08, .55, M(0x9a6a3a), 0, .04, 0, CARGA);
for (let k = 0; k < 6; k++) box(.3, .14, .22, MAT_SACO, -.17 + (k % 2) * .34, .15 + Math.floor(k / 2) * 0 + (k > 3 ? .15 : 0), -.13 + (Math.floor(k / 2) % 2) * .26, CARGA);
const CINTA = [-1, 1].map(s => barra(V(s * .3, .1, 0), V(0, .7, 0), .01, M(0x2f6fd0), CARGA));
const EXTRAS = [...Array(4)].map((_, k) => { const g = new THREE.Group(); box(.7, .08, .55, M(0x9a6a3a), 0, .04, 0, g); for (let q = 0; q < 4; q++) box(.3, .14, .22, MAT_SACO, -.17 + (q % 2) * .34, .15, -.13 + (q >> 1) * .26, g); CARGA.add(g); g.position.y = -.25 * (k + 1); g.visible = false; return g; });
// partículas: vento, poeira, brilhos
const VENTO = [...Array(36)].map(() => add(new THREE.Mesh(new THREE.BoxGeometry(1.4, .02, .02), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7 }))));
const POEIRA = [...Array(24)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.14, 6, 5), new THREE.MeshBasicMaterial({ color: 0xc9a880, transparent: true, opacity: .5, depthWrite: false }))));
const BRILHOS = [...Array(16)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.1, 0), new THREE.MeshBasicMaterial({ color: 0xfff2c0 }))));
const NUVENS = [];
