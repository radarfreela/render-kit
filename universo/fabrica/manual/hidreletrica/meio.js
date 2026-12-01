// ---------- HIDRELÉTRICA (cena escrita à mão, 30/11) · barragem cortada na frente (z = 0): conduto, turbina, gerador, subestação, torres, vertedouro ----------
chao.visible = false;
R.toneMappingExposure = 1.08; hemi.groundColor.setHex(0xa9a49a);
sol.shadow.camera.left = -16; sol.shadow.camera.right = 16; sol.shadow.camera.top = 16; sol.shadow.camera.bottom = -16; sol.shadow.camera.updateProjectionMatrix();
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const bx = (x0, x1, y0, y1, z0, z1, mat, g = MUNDO, sb = false) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  m.receiveShadow = true; m.castShadow = sb; g.add(m); return m; };
const liga = (m, a, b) => { m.position.copy(a).add(b).multiplyScalar(.5); m.scale.set(1, Math.max(.001, a.distanceTo(b)), 1); m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); };
const P2 = (x, y) => new THREE.Vector2(x, y);
const XUP = 1.5, YCR = 7, YCV = 6.2, XTO = -4.5, YRIO = -.1, YLEITO = -.6, NRES = 6;          // face de montante, crista, crista do vertedouro, pé da barragem, rio de baixo, leito
const CONC = M(0xc9c5bc), CONC_C = M(0xa8a399), TERRA = M(0x7a5634), TERRA_C = M(0x6a4528), GRAMA = M(0x5fae3c), ROCHA = M(0x8b8580);
const mats = (resto, topo, frente) => [resto, resto, topo || resto, resto, frente || CONC_C, resto];
// ---- chão: rocha embaixo, margens de grama dos lados ----
bx(-60, 60, -4, YLEITO, -40, 0, mats(ROCHA, M(0x8a7a5a), M(0x6f6a64)));
bx(-60, 60, YLEITO, 9, -48, -40, mats(TERRA, GRAMA, TERRA_C));
bx(-60, -12, YLEITO, 1.0, -40, -6.5, mats(TERRA, GRAMA, TERRA_C));                      // margem com a subestação e as torres
// ---- água: rio de baixo, meio (antes da barragem), reservatório ----
const MAT_AGUA = new THREE.MeshStandardMaterial({ color: 0x3a9be0, transparent: true, opacity: .8, roughness: .1, metalness: .1 });
const cxAgua = () => add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), MAT_AGUA));
const AGUA_B = cxAgua(), AGUA_M = cxAgua(), AGUA_R = cxAgua();
const ponha = (m, x0, x1, y0, y1, z0, z1) => { m.visible = y1 > y0 + .005; if (!m.visible) return; m.scale.set(x1 - x0, y1 - y0, z1 - z0); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// ---- barragem: seção principal (cortada, z -1.6..0) e vertedouro atrás (z -6.2..-1.6, crista mais baixa + comportas) ----
const BARRAGEM = new THREE.Group(); add(BARRAGEM);
const perfil = yc => new THREE.Shape([P2(XTO - .3, YLEITO), P2(XUP, YLEITO), P2(XUP, yc), P2(.3, yc), P2(XTO, 0), P2(XTO - .3, 0)]);
{ const g = new THREE.ExtrudeGeometry(perfil(YCR), { depth: 1.1, bevelEnabled: false }); const m = new THREE.Mesh(g, [CONC_C, CONC]); m.position.z = -1.6; m.castShadow = m.receiveShadow = true; BARRAGEM.add(m);
  const g2 = new THREE.ExtrudeGeometry(perfil(YCV), { depth: 4.6, bevelEnabled: false }); const m2 = new THREE.Mesh(g2, [CONC, M(0xb9b4aa)]); m2.position.z = -6.2; m2.castShadow = m2.receiveShadow = true; BARRAGEM.add(m2);
  const g3 = new THREE.ExtrudeGeometry(perfil(YCR), { depth: 8, bevelEnabled: false }); const m3 = new THREE.Mesh(g3, [CONC, CONC]); m3.position.z = -14.2; m3.receiveShadow = true; BARRAGEM.add(m3);
  for (let k = 0; k < 5; k++) bx(.15, XUP + .1, YCV, YCR + .5, -6.3 + k * 1.15, -6.0 + k * 1.15, CONC, BARRAGEM, true);                   // pilares do vertedouro
  bx(-.2, XUP + .1, YCR + .5, YCR + .7, -6.3, -1.5, CONC, BARRAGEM, true); }
const MAT_COMP = M(0x3e6f9e, { metalness: .5, roughness: .4 });
const COMPORTAS = [0, 1, 2, 3].map(k => { const g = new THREE.Group(); g.position.set(XUP - .2, YCV, -6.0 + k * 1.15 + .58); BARRAGEM.add(g); bx(-.12, .12, 0, YCR - YCV + .05, -.42, .42, MAT_COMP, g, true); return g; });
// ---- roda d'água (falas 0 e 1) e lâmpada no poste ----
const RODA = new THREE.Group(); RODA.position.set(-1.5, .75, -.6); add(RODA);
const MAD = M(0x9a6a3a);
{ const a1 = new THREE.Mesh(new THREE.TorusGeometry(1.0, .06, 6, 24), MAD); a1.position.z = .3; RODA.add(a1); const a2 = a1.clone(); a2.position.z = -.3; RODA.add(a2);
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.4, .06, .7), MAD)); p.position.set(Math.cos(a) * .9, Math.sin(a) * .9, 0); p.rotation.z = a; RODA.add(p);
    const r = new THREE.Mesh(new THREE.BoxGeometry(.05, .9, .05), MAD); r.position.set(Math.cos(a) * .45, Math.sin(a) * .45, 0); r.rotation.z = a - Math.PI / 2; RODA.add(r); }
  const e = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .9, 10), M(0x5d646b)); e.rotation.x = Math.PI / 2; RODA.add(e); }
const SUPORTE = new THREE.Group(); add(SUPORTE); bx(-1.6, -1.4, YLEITO, .75, -1.1, -1.0, MAD, SUPORTE, true); bx(-1.6, -1.4, YLEITO, .75, -.2, -.1, MAD, SUPORTE, true);
const MAT_LAMP = new THREE.MeshStandardMaterial({ color: 0xfff1b0, emissive: 0xffd34a, emissiveIntensity: 0 });
const POSTE = new THREE.Group(); POSTE.position.set(-3.4, YRIO, -.6); add(POSTE);
{ bx(-.05, .05, -1, 2.2, -.05, .05, M(0x5d646b), POSTE, true); const l = new THREE.Mesh(new THREE.SphereGeometry(.18, 14, 10), MAT_LAMP); l.position.y = 2.35; POSTE.add(l); }
const FIO_RODA = add(new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, 1, 5), M(0x2c3035)));
// ---- conduto forçado (cano grande dentro da barragem, cortado na frente) ----
const CONDUTO_PTS = [V(XUP + .2, 3.4, -.5), V(XUP - .5, 3.3, -.5), V(-.4, 2.0, -.5), V(-3.3, .55, -.5), V(-4.6, .55, -.5), V(-5.35, .55, -.5)];
const CURVA_C = new THREE.CatmullRomCurve3(CONDUTO_PTS, false, 'catmullrom', .2);
const MAT_COND = new THREE.MeshStandardMaterial({ color: 0x5d646b, metalness: .5, roughness: .45, side: THREE.DoubleSide });
const CONDUTO = add(new THREE.Mesh(new THREE.TubeGeometry(CURVA_C, 120, .4, 16, false), MAT_COND)); CONDUTO.castShadow = true;
const NCOND = CONDUTO.geometry.index.count;
const GRADE = bx(XUP + .05, XUP + .15, 2.9, 3.9, -1.0, 0, M(0x2c3035), MUNDO);
// ---- casa de força: prédio cortado na frente, turbina embaixo, gerador em cima ----
const CASA = new THREE.Group(); add(CASA);
const XT = -6.1, YTB = .55, ZTB = -.5;                                                      // centro da turbina
bx(-7.8, -4.4, YLEITO, 0, -2.6, 0, mats(CONC, M(0xb9b4aa)), CASA);
bx(-7.8, -4.4, 0, 4.2, -2.8, -2.6, mats(M(0xe9e3d6)), CASA);
bx(-7.95, -7.8, YLEITO, 4.2, -2.8, 0, mats(M(0xe9e3d6)), CASA); bx(-4.5, -4.4, 1.2, 4.2, -2.8, 0, mats(M(0xe9e3d6)), CASA);
bx(-7.95, -4.4, 4.2, 4.45, -2.8, 0, mats(M(0x9b9d9f), M(0x8d4a32)), CASA);
bx(-7.8, -4.4, 1.55, 1.7, -2.6, 0, mats(M(0x8c939a), M(0xa9b0b7)), CASA);                  // piso do gerador
const MAT_TURB = M(0xffa21f, { metalness: .5, roughness: .4 }), MAT_ESPIRAL = M(0x6d737a, { metalness: .5, roughness: .4 });
const TURB = new THREE.Group(); TURB.position.set(XT, YTB, ZTB); CASA.add(TURB);
const ESPIRAL = new THREE.Mesh(new THREE.TorusGeometry(.78, .28, 10, 28, Math.PI * 1.25), MAT_ESPIRAL); ESPIRAL.rotation.x = Math.PI / 2; ESPIRAL.rotation.z = -Math.PI * .1; TURB.add(ESPIRAL); ESPIRAL.castShadow = true;
const ROTOR_T = new THREE.Group(); TURB.add(ROTOR_T);
{ const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.18, .3, .4, 16), MAT_TURB)); ROTOR_T.add(c);
  for (let k = 0; k < 9; k++) { const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.42, .34, .05), MAT_TURB)); const a = k / 9 * Math.PI * 2; p.position.set(Math.cos(a) * .36, 0, Math.sin(a) * .36); p.rotation.set(.5, -a, 0); ROTOR_T.add(p); } }
const SUCCAO = add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(XT, YTB - .2, ZTB), V(XT, -.25, ZTB), V(XT - .9, -.35, ZTB), V(-8.4, -.2, ZTB)]), 40, .3, 12, false), MAT_COND));
const MAT_EIXO = M(0x9aa2aa, { metalness: .8, roughness: .25 });
const EIXO = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 1, 10), MAT_EIXO)); CASA.add(EIXO);
const GER = new THREE.Group(); GER.position.set(XT, 2.45, ZTB); CASA.add(GER);
const MAT_COBRE = M(0xc87533, { metalness: .7, roughness: .35 }), MAT_IMA_N = M(0xd8342c), MAT_IMA_S = M(0x2f6fd6);
const ESTATOR = new THREE.Group(); GER.add(ESTATOR);
for (let k = 0; k < 14; k++) { const a = Math.PI + k / 13 * Math.PI; const b = sombra(new THREE.Mesh(new THREE.BoxGeometry(.16, .7, .22), MAT_COBRE)); b.position.set(Math.cos(a) * .82, 0, Math.sin(a) * .82); b.rotation.y = -a; ESTATOR.add(b);
  const f = new THREE.Mesh(new THREE.TorusGeometry(.12, .025, 5, 10), MAT_COBRE); f.position.copy(b.position); f.rotation.y = -a + Math.PI / 2; ESTATOR.add(f); }
{ const anel = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, .75, 28, 1, true, Math.PI / 2, Math.PI), M(0x6d737a, { side: THREE.DoubleSide })); GER.add(anel); }
const ROTOR_G = new THREE.Group(); GER.add(ROTOR_G);
{ const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, .6, 20), M(0x4a5056))); ROTOR_G.add(c);
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.18, .55, .22), k % 2 ? MAT_IMA_S : MAT_IMA_N)); m.position.set(Math.cos(a) * .55, 0, Math.sin(a) * .55); m.rotation.y = -a; ROTOR_G.add(m); } }
const LAMP_CASA = new THREE.Mesh(new THREE.SphereGeometry(.16, 14, 10), MAT_LAMP); LAMP_CASA.position.set(-5.0, 3.6, -1.2); CASA.add(LAMP_CASA);
{ const f = new THREE.Mesh(new THREE.CylinderGeometry(.01, .01, .45, 4), M(0x2c3035)); f.position.set(-5.0, 3.95, -1.2); CASA.add(f); }
// ---- subestação (transformadores) numa plataforma ao lado ----
const SUB = new THREE.Group(); add(SUB);
bx(-12, -8.2, YLEITO, 1.0, -6.4, -3.0, mats(CONC, M(0xb9b4aa)), SUB);
const MAT_TRAFO = M(0x7f8a6a, { roughness: .5 });
[[-11.0, -4.0], [-9.4, -4.0], [-11.0, -5.5], [-9.4, -5.5]].forEach(([x, z]) => { bx(x - .5, x + .5, 1.0, 2.0, z - .4, z + .4, MAT_TRAFO, SUB, true);
  for (let k = 0; k < 4; k++) bx(x - .45 + k * .3, x - .4 + k * .3, 1.1, 1.9, z + .4, z + .55, M(0x6c7759), SUB);
  for (let k = 0; k < 3; k++) { const i = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.06, .09, .5, 8), M(0xe8e3d8))); i.position.set(x - .3 + k * .3, 2.25, z); SUB.add(i); } });
// ---- torres de transmissão até a cidade ----
const MAT_TORRE = M(0x9aa2aa, { metalness: .6, roughness: .4 });
const torre = (x, z, h = 7) => { const g = new THREE.Group(); g.position.set(x, 1.0, z); add(g);
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.04, .05, 1, 5), MAT_TORRE); liga(p, V(a * .7, 0, b * .7), V(a * .15, h, b * .15)); g.add(p); });
  for (let k = 1; k < 5; k++) { const y = k * h / 5, w = .7 - .55 * k / 5; [[-1, -1, 1, 1], [1, -1, -1, 1]].forEach(([a, b, c, d]) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 1, 4), MAT_TORRE); liga(p, V(a * w, y - h / 5, b * w), V(c * (w - .1), y, d * (w - .1))); g.add(p); }); }
  [h * .78, h * .95].forEach(y => { const b = new THREE.Mesh(new THREE.BoxGeometry(.08, .08, 2.4), MAT_TORRE); b.position.y = y; g.add(b); }); return g; };
const XTORRES = [-14, -21, -28, -35, -42];
const TORRES = XTORRES.map(x => torre(x, -4.7));
const MAT_FIO = M(0x2c3035);
const FIOS = [];
for (let k = 0; k < XTORRES.length; k++) [-1.1, 0, 1.1].forEach((dz, q) => { const a = k === 0 ? V(-10.2, 2.4, -4.7 + dz * .6) : V(XTORRES[k - 1], 1 + 7 * .78, -4.7 + dz), b = V(XTORRES[k], 1 + 7 * .78, -4.7 + dz);
  const pts = []; for (let s = 0; s <= 12; s++) { const p = a.clone().lerp(b, s / 12); p.y -= Math.sin(s / 12 * Math.PI) * .6; pts.push(p); }
  const m = add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, .02, 4), MAT_FIO)); m.userData = { k, pts }; FIOS.push(m); });
const CABO_GER = add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(XT, 2.9, ZTB), V(XT - .6, 3.9, -1.5), V(-8.6, 3.0, -2.8), V(-9.4, 2.4, -4.0)]), 30, .04, 6), MAT_FIO));
const CURVA_GER = new THREE.CatmullRomCurve3([V(XT, 2.9, ZTB), V(XT - .6, 3.9, -1.5), V(-8.6, 3.0, -2.8), V(-9.4, 2.4, -4.0)]);
// cidade lá longe
const CIDADE = new THREE.Group(); add(CIDADE);
const MAT_JAN = new THREE.MeshStandardMaterial({ color: 0x40484f, emissive: 0xffd34a, emissiveIntensity: 0 });
for (let k = 0; k < 14; k++) { const h = 2 + hs(k) * 6, x = -47 - (k % 7) * 2.2, z = -2 - Math.floor(k / 7) * 3.5; bx(x - .8, x + .8, 1.0, 1.0 + h, z - .8, z + .8, M([0xd8d2c4, 0xbfc7cf, 0xe3cfa9][k % 3]), CIDADE, true);
  for (let q = 0; q < Math.floor(h / .8); q++) bx(x - .5, x + .5, 1.4 + q * .8, 1.7 + q * .8, z + .81, z + .83, MAT_JAN, CIDADE); }
// ---- partículas: água (no conduto, saindo da turbina, por cima da barragem, no vertedouro), energia ----
const gota = c => add(new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .5 })));
const AGUA_P = [...Array(90)].map(() => gota(0x8fd8ff));
const ESPUMA = [...Array(60)].map(() => add(new THREE.Mesh(new THREE.IcosahedronGeometry(.13, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
const ENERGIA = [...Array(40)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.1, 0), new THREE.MeshBasicMaterial({ color: 0xffe14a }))));
const RAIOS = [...Array(10)].map(() => add(new THREE.Mesh(new THREE.BoxGeometry(.03, .3, .03), new THREE.MeshBasicMaterial({ color: 0xfff27a }))));
// ---- MUNDO DESTE VÍDEO: vale fechado de serra, floresta densa de pinheiros, neblina da manhã ----
S.background = new THREE.Color(0xc4d2da); S.fog = new THREE.Fog(0xc4d2da, 18, 75);
sol.color.setHex(0xffdcae); sol.intensity = 2.1; sol.position.set(-9, 9, 7); hemi.color.setHex(0xd6e4ee); hemi.groundColor.setHex(0x51624a);
GRAMA.color.setHex(0x3d6b3a);
const MAT_PINHO = [M(0x1f4a2c), M(0x24573a), M(0x2c6a40), M(0x1a3f26)], MAT_ROCHA_V = M(0x6f6b66), TRONCO = M(0x4a3524);
const pinho = (x, y, z, k, e = 1) => { const g = new THREE.Group(); g.position.set(x, y, z); const tr = new THREE.Mesh(new THREE.CylinderGeometry(.1, .15, .9, 5), TRONCO); tr.position.y = .45; g.add(tr);
  for (let q = 0; q < 3; q++) { const c = new THREE.Mesh(new THREE.ConeGeometry(.95 - q * .25, 1.5, 7), MAT_PINHO[(k + q) % 4]); c.position.y = 1.2 + q * .75; c.castShadow = q === 0; g.add(c); }
  g.scale.setScalar(e * (1.5 + hs(k + 5) * 1.3)); g.rotation.y = hs(k) * 6; add(g); return g; };
// encostas do vale: dois paredões de pedra subindo dos dois lados do lago e atrás do rio, cobertos de pinheiro
const encosta = (x0, x1, z0, z1, y0, y1, sx, k0) => { const sh = new THREE.Shape([P2(0, 0), P2(1, 0), P2(1, 1), P2(0, .25)]);
  const g = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), MAT_ROCHA_V); g.scale.set(x1 - x0, y1 - y0, z1 - z0); g.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.receiveShadow = true; add(g);
  for (let k = 0; k < 70; k++) pinho(x0 + hs(k + k0) * (x1 - x0), y1 - .1, z0 + hs(k + k0 + 300) * (z1 - z0), k + k0, .9 + hs(k + k0 + 7) * .5); };
encosta(-60, 60, -64, -44, YLEITO, 16, 1, 0);
encosta(-60, -14, -44, -30, YLEITO, 7, 1, 100);
encosta(14, 60, -44, -20, YLEITO, 11, 1, 200);
for (let k = 0; k < 60; k++) pinho(-60 + hs(k + 400) * 46, 1.0, -8 - hs(k + 500) * 22, k + 400, .8);
for (let k = 0; k < 30; k++) pinho(16 + hs(k + 600) * 40, YLEITO, -12 - hs(k + 700) * 8, k + 600, .9);
// faixas de neblina baixas sobre o vale
const NEBLINA = [...Array(7)].map((_, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(40, 6), new THREE.MeshBasicMaterial({ color: 0xe9f0f4, transparent: true, opacity: .32, depthWrite: false }));
  m.position.set(-30 + k * 12, 5 + hs(k) * 6, -26 - hs(k + 2) * 14); add(m); return m; });
const NUVENS = [...Array(6)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 5; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(2 + hs(k * 7 + q), 1), M(0xf2f5f7, { roughness: 1 })); b.position.set(q * 2.2 - 4.4, hs(k + q) * .6, hs(q * 3 + k) * .8); g.add(b); }
  g.position.set(-35 + k * 13, 25 + hs(k) * 4, -50 - hs(k + 4) * 8); add(g); return g; });
const BRILHOS = [...Array(12)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.2, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
