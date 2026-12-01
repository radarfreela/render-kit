// ---------- ECLUSA (cena escrita à mão, 30/11) · rio cortado na frente (z = .5): câmara, comportas, túneis com válvulas, barcos ----------
chao.visible = false;
R.toneMappingExposure = 1.08; hemi.groundColor.setHex(0xa9a49a);
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const bx = (x0, x1, y0, y1, z0, z1, mat, g = MUNDO, sb = false) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  m.receiveShadow = true; m.castShadow = sb; g.add(m); return m; };
const liga = (m, a, b) => { m.position.copy(a).add(b).multiplyScalar(.5); m.scale.set(1, Math.max(.001, a.distanceTo(b)), 1); m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); };
const ZF = .5, ZBK = -1.05, XG0 = -3.35, XG1 = -3.1, XU0 = 3.2, XU1 = 3.6, YF = -1.2, YTOP = 3.6, YUP = 1.2, NB = 0, NA = 3;   // NB / NA: nível do rio de baixo / de cima
const CONC = M(0xc3c0b8), CONC_C = M(0x9b978e), TERRA = M(0x7a5634), TERRA_C = M(0x6a4528), GRAMA = M(0x5fae3c);
const mats = (resto, topo, frente) => [resto, resto, topo || resto, resto, frente || CONC_C, resto];
// ---- terreno: leito de baixo (y = -1.2), leito de cima (y = 1.2), margens ----
bx(-30, XG0, -3, YF, -40, ZF, mats(TERRA, M(0x8a7a5a), TERRA_C));
bx(XU1, 30, -3, YUP, -40, ZF, mats(TERRA, M(0x8a7a5a), TERRA_C));
bx(XG0, XU0, -3, -2.3, -1.45, ZF, mats(TERRA, TERRA, TERRA_C));
bx(-30, 30, -3, 4.2, -48, -40, mats(TERRA, GRAMA, TERRA_C));                                     // margem do fundo
// ---- câmara: piso (com os túneis por dentro), parede do fundo, borda ----
const CAMARA = new THREE.Group(); add(CAMARA);
bx(XG0, XU0, -2.3, YF, -1.45, ZF, mats(CONC, M(0xb5b1a8)), CAMARA);
bx(XG0 - .3, XU0, YF, YTOP, -1.45, ZBK, mats(CONC, M(0xd8d4cb), CONC), CAMARA, true);
bx(XG0 - .3, XU0, YTOP, YTOP + .15, -1.6, ZBK + .1, mats(M(0xe2ded5)), CAMARA);
// marcas de nível na parede (listras escuras)
for (let k = 0; k < 6; k++) bx(-2.6 + k * 1.1, -2.55 + k * 1.1, YF + .1, YTOP - .1, ZBK + .001, ZBK + .02, M(0xb0aca2), CAMARA);
// ---- barragem atrás (atravessa o rio) e o pedaço da frente (vira a comporta de cima) ----
const BARRAGEM = new THREE.Group(); add(BARRAGEM);
bx(XU0, XU1, -3, YTOP, -40, -1.45, mats(CONC, M(0xd8d4cb), CONC), BARRAGEM, true);
for (let k = 0; k < 5; k++) bx(XU0 - .05, XU0, 0, YTOP - .2, -4 - k * 7, -2 - k * 7, M(0xa9a59c), BARRAGEM);
const SOLEIRA = bx(XU0, XU1, -3, YUP, -1.45, ZF, mats(CONC, CONC), MUNDO);                       // degrau de concreto embaixo da comporta de cima
const MURO_FRENTE = bx(XU0, XU1, YUP, YTOP, -1.45, ZF, mats(CONC, M(0xd8d4cb), CONC), MUNDO, true);
// ---- água: rio de baixo, rio de cima, câmara, os vãos das comportas, o rio largo atrás ----
const MAT_AGUA = new THREE.MeshStandardMaterial({ color: 0x3a9be0, transparent: true, opacity: .78, roughness: .1, metalness: .1 });
const MAT_AGUA2 = new THREE.MeshStandardMaterial({ color: 0x3a8fd0, roughness: .15, metalness: .1 });
const cxAgua = () => add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), MAT_AGUA));
const AGUA_B = cxAgua(), AGUA_C = cxAgua(), AGUA_A = cxAgua(), VAO_B = cxAgua(), VAO_A = cxAgua();
const ponha = (m, x0, x1, y0, y1, z0 = -1.05, z1 = ZF) => { m.visible = y1 > y0 + .005; if (!m.visible) return; m.scale.set(x1 - x0, y1 - y0, z1 - z0); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
const RIO_B = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), MAT_AGUA2); RIO_B.rotation.x = -Math.PI / 2; add(RIO_B);
const RIO_A = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), MAT_AGUA2); RIO_A.rotation.x = -Math.PI / 2; add(RIO_A);
// ---- comportas (sobem para abrir) com torres ----
const MAT_COMP = M(0x3e6f9e, { metalness: .5, roughness: .4 }), MAT_COMP2 = M(0x3e6f9e, { metalness: .5, roughness: .4 });
const comporta = (x0, x1, y0, y1, mat) => { const g = new THREE.Group(); add(g); bx(x0, x1, y0, y1, ZBK, ZF - .02, mat, g, true);
  for (let k = 1; k < 5; k++) bx(x0 - .03, x1 + .03, y0 + k * (y1 - y0) / 5 - .04, y0 + k * (y1 - y0) / 5 + .04, ZBK, ZF - .01, M(0x2c4a68), g); return g; };
const COMP_B = comporta(XG0, XG1, YF, YTOP + .1, MAT_COMP), COMP_A = comporta(XU0, XU0 + .25, YUP, YTOP + .1, MAT_COMP2);
const TORRES = new THREE.Group(); add(TORRES);
[[XG0 - .35, XG1 + .15], [XU0 - .15, XU0 + .4]].forEach(([a, b]) => { bx(a, a + .15, YTOP, 9, -1.55, -1.25, M(0x5d646b), TORRES, true); bx(b - .15, b, YTOP, 9, -1.55, -1.25, M(0x5d646b), TORRES, true); bx(a, b, 8.8, 9.1, -1.55, -1.25, M(0x5d646b), TORRES, true); });
// ---- túneis no fundo: enchimento (do rio de cima pra câmara) e esvaziamento (da câmara pro rio de baixo) ----
const ZT = .42;
const TUNEL_E = [V(5.0, YUP + .12, ZT), V(4.1, YUP + .05, ZT), V(3.45, .2, ZT), V(3.0, -1.55, ZT), V(-2.6, -1.55, ZT)];
const TUNEL_S = [V(2.6, -1.95, ZT), V(-3.0, -1.95, ZT), V(-3.7, -1.6, ZT), V(-4.6, -1.05, ZT)];
const MAT_TUN = M(0x1d2a33), MAT_TUN_E = M(0x1d2a33), MAT_TUN_S = M(0x1d2a33);
const tubo = (pts, mat) => add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', .1), 80, .13, 10), mat));
const TUN_E = tubo(TUNEL_E, MAT_TUN_E), TUN_S = tubo(TUNEL_S, MAT_TUN_S);
const BOCAS_E = [-2.2, -1.1, 0, 1.1, 2.2].map(x => tubo([V(x, -1.55, ZT), V(x, YF + .02, ZT)], MAT_TUN_E));
const BOCAS_S = [-2.2, -1.1, 0, 1.1, 2.2].map(x => tubo([V(x + .45, YF + .02, ZT), V(x + .45, -1.95, ZT)], MAT_TUN_S));
const CURVA_E = new THREE.CatmullRomCurve3(TUNEL_E, false, 'catmullrom', .1), CURVA_S = new THREE.CatmullRomCurve3(TUNEL_S, false, 'catmullrom', .1);
// válvulas (portinhas que sobem dentro do túnel)
const MAT_VAL_E = M(0xffb21f, { roughness: .45 }), MAT_VAL_S = M(0xff7a1a, { roughness: .45 });
const VAL_E = new THREE.Group(); VAL_E.position.copy(CURVA_E.getPointAt(.25)); add(VAL_E); { const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.1, .36, .34), MAT_VAL_E)); VAL_E.add(p); const h = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 1.2, 6), M(0x5d646b)); h.position.y = .78; VAL_E.add(h); }
const VAL_S = new THREE.Group(); VAL_S.position.copy(CURVA_S.getPointAt(.62)); add(VAL_S); { const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.1, .36, .34), MAT_VAL_S)); VAL_S.add(p); const h = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .8, 6), M(0x5d646b)); h.position.y = .58; VAL_S.add(h); }
const VAL_E_Y = VAL_E.position.y, VAL_S_Y = VAL_S.position.y;
// ---- barcos ----
const barco = (cor, carga) => { const g = new THREE.Group(); add(g);
  const sh = new THREE.Shape([new THREE.Vector2(-1.45, .12), new THREE.Vector2(-1.3, 0), new THREE.Vector2(1.05, 0), new THREE.Vector2(1.5, .82), new THREE.Vector2(-1.5, .82)]);
  const casco = sombra(new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 1.1, bevelEnabled: false }), M(cor, { roughness: .5 }))); casco.position.z = -.55; g.add(casco);
  bx(-1.5, 1.4, .82, .88, -.55, .55, M(0x3d4247), g, true);
  bx(-1.35, -.55, .88, 1.55, -.45, .4, M(0xf4f4f0), g, true); bx(-1.25, -.65, 1.25, 1.42, .4, .41, new THREE.MeshStandardMaterial({ color: 0x9fd7ff, emissive: 0x6fb8ef, emissiveIntensity: .4 }), g);
  bx(-1.0, -.85, 1.55, 1.9, -.1, .05, M(0x2c3035), g, true);
  carga.forEach((c, k) => bx(-.4 + k * .52, .05 + k * .52, .88, 1.32, -.42, .42, M(c), g, true));
  return g; };
const BARCO1 = barco(0xc2402f, [0x2f7fd6, 0xffb21f, 0x2f9e5f]), BARCO2 = barco(0x2f9e5f, [0xc2402f, 0xf4f4f0]);
// ---- trava das comportas (luz + pino em cima da comporta de baixo) ----
const MAT_LUZ = M(0xd8342c, { roughness: .4 });
const LUZ = new THREE.Group(); LUZ.position.set(XG0 - .5, YTOP + .15, -1.3); add(LUZ);
{ const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .7, 8), M(0x5d646b))); p.position.y = .35; LUZ.add(p); const l = new THREE.Mesh(new THREE.SphereGeometry(.18, 16, 12), MAT_LUZ); l.position.y = .8; LUZ.add(l); }
const PINO = bx(XG0 - .55, XG0 + .1, YTOP + .02, YTOP + .14, -.5, -.3, MAT_LUZ, MUNDO, true);
// ---- gotas no túnel, espuma da onda ----
const GOTAS = [...Array(40)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), new THREE.MeshStandardMaterial({ color: 0x8fd8ff, emissive: 0x3aa4ff, emissiveIntensity: .6 }))));
const BOLHAS = [...Array(25)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), new THREE.MeshBasicMaterial({ color: 0xe8f6ff, transparent: true, opacity: .85 }))));
const ESPUMA = [...Array(40)].map(() => add(new THREE.Mesh(new THREE.IcosahedronGeometry(.12, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
// ---- MUNDO DESTE VÍDEO: rio largo e barrento, céu nublado, porto com guindastes e armazéns na margem ----
S.background = new THREE.Color(0x98a4ad); S.fog = new THREE.Fog(0x98a4ad, 28, 95);
sol.color.setHex(0xe8ecef); sol.intensity = 1.5; sol.position.set(6, 14, 8); hemi.color.setHex(0xc9d1d6); hemi.groundColor.setHex(0x6b5a44); hemi.intensity = 1.25;
MAT_AGUA.color.setHex(0x8b7748); MAT_AGUA.opacity = .72; MAT_AGUA2.color.setHex(0x7f6d43);
GRAMA.color.setHex(0x8f6a46);
const MAT_ARM = [M(0xb9c2c7), M(0xd3c7a8), M(0x8fa3b0)], MAT_GUIND = M(0xe07a1f, { roughness: .5 });
for (let k = 0; k < 7; k++) { const x = -34 + k * 11 + hs(k) * 3, z = -43.5 - hs(k + 2) * 2.5; bx(x - 3.2, x + 3.2, 4.2, 7.2 + hs(k + 5) * 1.5, z - 2.5, z + 2.5, MAT_ARM[k % 3], MUNDO, true);
  const tel = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 6.4, 3, 1, false, 0, Math.PI), MAT_ARM[(k + 1) % 3]); tel.rotation.set(0, 0, Math.PI / 2); tel.scale.set(1, 1, .35); tel.position.set(x, 7.2 + hs(k + 5) * 1.5, z); add(tel); }
const guindaste = (x, z) => { const g = new THREE.Group(); g.position.set(x, 4.2, z); add(g);
  [[-1.2, -1], [1.2, -1], [-1.2, 1], [1.2, 1]].forEach(([a, b]) => bx(a - .15, a + .15, 0, 7, b - .15, b + .15, MAT_GUIND, g, true));
  bx(-1.4, 1.4, 6.8, 7.4, -1.2, 1.2, MAT_GUIND, g, true); bx(-.25, .25, 7.4, 7.9, -1.2, 12, MAT_GUIND, g, true); bx(-.4, .4, 7.9, 8.6, -2.5, -1.2, M(0x3d4247), g, true); return g; };
guindaste(-16, -42.5); guindaste(-5, -42.5); guindaste(9, -42.5);
for (let k = 0; k < 24; k++) { const x = -28 + (k % 8) * 2.6, y = 4.2 + Math.floor(k / 8) * 1.1; bx(x, x + 2.4, y, y + 1.05, -38.5 - (k % 3) * 1.1, -37.5 - (k % 3) * 1.1, M([0xc2402f, 0x2f7fd6, 0xffb21f, 0x2f9e5f, 0xe8e3d8][k % 5]), MUNDO, true); }
for (let k = 0; k < 10; k++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.08, .12, 5, 5), M(0x5d646b)); m.position.set(-40 + k * 9, 6.7, -40.5); add(m); }
// navio cargueiro grande parado no rio, lá atrás
{ const g = new THREE.Group(); g.position.set(-14, -.5, -22); add(g); bx(-7, 7, 0, 2.2, -1.6, 1.6, M(0x2f4a6b), g, true); bx(-7, 7, 2.2, 2.35, -1.6, 1.6, M(0x8a2a22), g);
  for (let k = 0; k < 18; k++) bx(-5.5 + (k % 9) * 1.15, -4.45 + (k % 9) * 1.15, 2.35 + Math.floor(k / 9) * .8, 3.1 + Math.floor(k / 9) * .8, -1.3, 1.3, M([0xc2402f, 0x2f7fd6, 0xffb21f, 0x2f9e5f, 0xe8e3d8][k % 5]), g, true);
  bx(5, 6.8, 2.35, 5.2, -1.2, 1.2, M(0xf4f4f0), g, true); }
// nuvens cinzentas baixas
const NUVENS = [...Array(9)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 6; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(2.2 + hs(k * 7 + q) * 1.2, 1), M(0x8d98a1, { roughness: 1 })); b.position.set(q * 2.4 - 6, hs(k + q) * .8, hs(q * 3 + k) * 1.2); g.add(b); }
  g.position.set(-40 + k * 10, 15 + hs(k) * 4, -32 - hs(k + 4) * 10); add(g); return g; });
const BRILHOS = [...Array(10)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.14, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
