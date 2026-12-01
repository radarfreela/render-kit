// ---------- ELEVADOR (cena escrita à mão, 30/11) · prédio cortado na frente (z = .6): poço, cabine, contrapeso, máquina ----------
chao.visible = false;
R.toneMappingExposure = 1.08; hemi.groundColor.setHex(0xa9a49a);
const MUNDO = new THREE.Group(); S.add(MUNDO);                 // tudo dentro dele: desliza em x para centralizar a peça da fala
const add = m => { MUNDO.add(m); return m; };
const bx = (x0, x1, y0, y1, z0, z1, mat, g = MUNDO, sb = false) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  m.receiveShadow = true; m.castShadow = sb; g.add(m); return m; };
const liga = (m, a, b) => { m.position.copy(a).add(b).multiplyScalar(.5); m.scale.set(1, Math.max(.001, a.distanceTo(b)), 1); m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); };
const FY = [0, 3, 6, 9], ZF = .6, ZB = -1.35, XL = -1.25, XW = -1.1, XR = 2.0, YP = -1.4, YMQ = 11.3, YTETO = 14.2;
const CONC = M(0xb3b5b7), CORTE = M(0x77797c), BEGE = M(0xefe5d2), PISO = M(0xd8cab2), TERRA = M(0x76502f), CINZA_POCO = M(0xa9adb1);
const mats = (resto, topo, frente) => [resto, resto, topo || resto, resto, frente || CORTE, resto];
// ---- terra e grama ----
const TCORTE = M(0x6a4528);
bx(-7, 2.8, -3.2, YP, -3.4, ZF, mats(TERRA, TERRA, TCORTE));
bx(-7, XL, YP, -.25, -3.4, ZF, mats(TERRA, TERRA, TCORTE)); bx(XR, 2.8, YP, 0, -3.4, ZF, mats(TERRA, M(0x5a5d63), TCORTE));
{ 
  const g2 = new THREE.Mesh(new THREE.PlaneGeometry(40, 4), M(0x5a5d63)); g2.rotation.x = -Math.PI / 2; g2.position.set(2.8 + 20, -.01, -1.4); add(g2); }
// ---- poço: fundo, parede de trás, parede direita, parede esquerda com as portas dos andares ----
bx(XL, XR, YP - .2, YP, ZB, ZF, mats(CINZA_POCO));
bx(XL, XR, YP, YTETO, ZB - .15, ZB, mats(CINZA_POCO, null, CINZA_POCO));
bx(1.85, XR, YP, YTETO, ZB, -1.0, mats(CINZA_POCO));                                       // parede direita só atrás: deixa ver contrapeso e trilhos
bx(XL, XW, YP, 0, ZB, ZF, mats(CINZA_POCO));
const ZA0 = -.55, ZA1 = .25;                                   // vão da porta (em z) em todos os andares
const PORTAS = [];
FY.forEach((y, k) => { const topo = k < 3 ? FY[k + 1] - .25 : YMQ - .3, ha = Math.min(2.1, topo - y - .1);
  bx(XL, XW, y, topo, ZB, ZA0, mats(CINZA_POCO)); bx(XL, XW, y, topo, ZA1, ZF, mats(CINZA_POCO)); bx(XL, XW, y + ha, topo, ZA0, ZA1, mats(CINZA_POCO));
  bx(-6, XL, y - .25, y, -3.2, ZF, mats(CONC, PISO));                                          // laje do andar (corredor)
  if (k > 0) bx(XL, XW, y - .25, y, ZB, ZF, mats(CONC));
  const p = new THREE.Group(); p.position.set(XW - .07, y, (ZA0 + ZA1) / 2); add(p);
  const pm = M(0xb9c0c6, { metalness: .55, roughness: .35 }); const pn = sombra(new THREE.Mesh(new THREE.BoxGeometry(.05, ha, ZA1 - ZA0), pm)); pn.position.y = ha / 2; p.add(pn);
  PORTAS.push({ g: p, m: pm, ha, y });
  bx(-4.4, -2.6, y + .9, y + 2.2, -3.0, -2.96, new THREE.MeshStandardMaterial({ color: 0x1b2a52, emissive: 0x24386e, emissiveIntensity: .6, roughness: .1 }));
  bx(XL - .06, XL - .01, y + 1.15, y + 1.35, ZA1 + .15, ZA1 + .27, M(0x3d4247)); });
bx(-6, XR, YMQ - .3, YMQ, -3.2, ZF, mats(CONC, M(0xc7c9cb)));                                  // laje da casa de máquinas
bx(-6, XL, -.25, YTETO, -3.2, -3.0, mats(BEGE, null, BEGE));                                    // parede do fundo do corredor
bx(-6.2, -6, -.25, YTETO, -3.2, ZF, mats(BEGE));
bx(XL, XW, YMQ, YTETO, ZB, -1.15, mats(CINZA_POCO));
bx(-6.2, XR, YTETO, YTETO + .3, -3.4, ZF, mats(M(0x9b9d9f), M(0x8d4a32)));                       // teto
// ---- cabine (origem no piso, no centro do poço) ----
const ZC = -.2;
const CAB = new THREE.Group(); CAB.position.set(0, 0, ZC); add(CAB);
const ACO_IN = M(0xcdd3d8, { metalness: .45, roughness: .4 }), ACO_FORA = M(0x8d959c, { metalness: .4, roughness: .5 });
bx(-.8, .8, -.14, 0, -.65, .65, [ACO_FORA, ACO_FORA, M(0x6f5a46), ACO_FORA, ACO_FORA, ACO_FORA], CAB, true);
bx(-.8, .8, 2.3, 2.42, -.65, .65, ACO_FORA, CAB, true);
bx(-.8, .8, 0, 2.3, -.65, -.6, ACO_IN, CAB, true);
bx(.75, .8, 0, 2.3, -.65, .65, ACO_IN, CAB, true);
bx(-.8, -.75, 0, 2.3, -.65, -.35, ACO_IN, CAB, true); bx(-.8, -.75, 0, 2.3, .45, .65, ACO_IN, CAB, true); bx(-.8, -.75, 2.1, 2.3, -.35, .45, ACO_IN, CAB, true);
bx(-.6, .6, 2.26, 2.3, -.4, .4, new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4d0, emissiveIntensity: .9 }), CAB);
bx(-.7, .7, .95, 1.0, -.58, -.54, M(0xd8dde1, { metalness: .8, roughness: .2 }), CAB);
const CAB_PORTA = new THREE.Group(); CAB.add(CAB_PORTA); CAB_PORTA.position.set(-.83, 0, .05);
{ const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.04, 2.1, .8), M(0xc4cbd1, { metalness: .55, roughness: .3 }))); p.position.y = 1.05; CAB_PORTA.add(p); }
// travessa de cima (onde os cabos prendem) e montante do lado dos trilhos
const QUADRO = M(0xb8432c, { roughness: .55 });
bx(-.85, 1.08, 2.42, 2.6, -.08, .08, QUADRO, CAB, true); bx(.98, 1.08, -.3, 2.6, -.08, .08, QUADRO, CAB, true); bx(-.85, 1.08, -.3, -.14, -.08, .08, QUADRO, CAB, true);
bx(-.1, .1, 2.6, 2.75, -.2, .2, M(0x50565c), CAB, true);
// patins (encaixam nos trilhos) e garras do freio de segurança (embaixo, abraçando os trilhos)
const ZT = [-.55, .55], XT = .97;                                 // trilhos (relativos à cabine em z) e x do trilho
const PATINS = []; ZT.forEach(z => [2.5, -.22].forEach(y => { const m = bx(.9, 1.1, y - .07, y + .07, z - .1, z + .1, M(0x2f3439), CAB, true); PATINS.push(m); }));
const MAT_GARRA = M(0xffb21f, { roughness: .5 });
const GARRAS = []; ZT.forEach(z => [-1, 1].forEach(s => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.16, .26, .06), MAT_GARRA)); m.position.set(XT, -.42, z + s * .12); m.userData = { z, s }; CAB.add(m); GARRAS.push(m); }));
// alavanca do freio: barra em cima da cabine, ligada ao cabo do limitador (lado esquerdo) e às garras (lado direito)
const MAT_ALAV = M(0xffb21f, { roughness: .5 });
const ALAV = new THREE.Group(); ALAV.position.set(-.95, 2.62, -.45); CAB.add(ALAV);
{ const b = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.95, .05, .05), MAT_ALAV)); b.position.x = .97; ALAV.add(b); }
const HASTE_G = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 1, 6), MAT_ALAV)); CAB.add(HASTE_G);
// passageira dentro da cabine
const boneco = (cor) => { const g = new THREE.Group(); const c = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.14, .3, 4, 10), M(cor))); c.position.y = .3; g.add(c);
  const h = sombra(new THREE.Mesh(new THREE.SphereGeometry(.13, 14, 10), M(0xe0ac80))); h.position.y = .66; g.add(h);
  const cab = sombra(new THREE.Mesh(new THREE.SphereGeometry(.135, 14, 10, 0, 6.3, 0, 1.4), M(0x2b1d14))); cab.position.y = .68; g.add(cab); return g; };
const PASSAG = boneco(0x2f9e5f); PASSAG.scale.setScalar(2.2); PASSAG.position.set(.15, 0, .05); CAB.add(PASSAG);
// ---- caixote de madeira na corda (falas 0 e 1) ----
const CAIXOTE = new THREE.Group(); add(CAIXOTE);
{ const MAD = M(0xb67b3e), MAD2 = M(0x8c5a2b);
  bx(-.6, .6, 0, .08, -.55, .55, MAD, CAIXOTE, true); bx(-.6, .6, 0, .9, -.55, -.48, MAD, CAIXOTE, true); bx(.52, .6, 0, .9, -.55, .55, MAD, CAIXOTE, true); bx(-.6, -.52, 0, .9, -.55, .55, MAD, CAIXOTE, true);
  bx(-.6, .6, .35, .45, .48, .55, MAD2, CAIXOTE, true); bx(-.6, .6, .8, .9, .48, .55, MAD2, CAIXOTE, true); bx(-.6, -.5, 0, .9, .48, .55, MAD2, CAIXOTE, true); bx(.5, .6, 0, .9, .48, .55, MAD2, CAIXOTE, true);
  [[-.25, -.2], [.2, -.15], [0, .2]].forEach(([x, z], k) => { const s = sombra(new THREE.Mesh(new THREE.DodecahedronGeometry(.24, 0), M(0xcdb489))); s.scale.set(1, .75, 1); s.position.set(x, .26, z); s.userData.saco = 1; CAIXOTE.add(s); });
  [[-.5, .9, 0, .9], [.5, .9, 0, .9]].forEach(() => {}); }
const SACOS = CAIXOTE.children.filter(m => m.userData.saco);
const GENTE_CX = boneco(0x2f9e5f); GENTE_CX.scale.setScalar(1.7); GENTE_CX.position.set(0, .08, 0); CAIXOTE.add(GENTE_CX);
const MAT_CORDA = M(0xd9b87a, { roughness: .9 });
const CORDA = [...Array(3)].map(() => add(new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 1, 6), MAT_CORDA)));
const ROLD = new THREE.Group(); add(ROLD); ROLD.position.set(0, 10.85, -.2);
{ const r = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .08, 16), M(0x6d737a))); r.rotation.x = Math.PI / 2; ROLD.add(r); const v = bx(-.04, .04, .1, .15, -.2, .2, M(0x6d737a), ROLD); v.scale.y = 1; }
const PUXA = boneco(0x2f7fd6); PUXA.scale.setScalar(2.2); add(PUXA);
const SUOR = [...Array(5)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.05, 6, 4), new THREE.MeshBasicMaterial({ color: 0x8fd0ff }))));
// ---- máquina de tração: polia com sulcos + motor, na casa de máquinas ----
const RP = .675, XP = .675, YPOL = 12.35, ZPOL = -.3;            // polia: cabo da cabine desce em x = 0, do contrapeso em x = 1.35
const MAQ = new THREE.Group(); add(MAQ);
const MAT_POLIA = M(0x9aa2aa, { metalness: .7, roughness: .3 }), MAT_MOTOR = M(0x3f8f5a, { roughness: .5 });
const POLIA = new THREE.Group(); POLIA.position.set(XP, YPOL, ZPOL); MAQ.add(POLIA);
{ const d = sombra(new THREE.Mesh(new THREE.CylinderGeometry(RP, RP, .34, 40), MAT_POLIA)); d.rotation.x = Math.PI / 2; POLIA.add(d);
  [-.1, 0, .1].forEach(z => { const s = new THREE.Mesh(new THREE.TorusGeometry(RP, .022, 6, 40), M(0x4a5056)); s.position.z = z; POLIA.add(s); });
  [0, 1, 2].forEach(k => { const r = new THREE.Mesh(new THREE.BoxGeometry(RP * 1.8, .09, .36), M(0xff8a1f)); r.rotation.z = k * Math.PI / 3; POLIA.add(r); }); }
{ const ei = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .9, 12), M(0x5d646b))); ei.rotation.x = Math.PI / 2; ei.position.set(XP, YPOL, ZPOL - .45); MAQ.add(ei);
  const mo = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .7, 20), MAT_MOTOR)); mo.rotation.x = Math.PI / 2; mo.position.set(XP, YPOL, -.85); MAQ.add(mo); mo.name = 'motor';
  bx(XP - .5, XP + .5, YMQ, YPOL - .35, -1.25, .05, M(0x4b5157), MAQ, true);
  [-1, 1].forEach(s => bx(XP + s * .5 - .05, XP + s * .5 + .05, YMQ, YPOL + .1, -.2, -.4, M(0x4b5157), MAQ, true)); }
const MOTOR = MAQ.getObjectByName('motor');
// cabos de aço (3 de cada lado + o arco em cima da polia)
const MAT_CABO = M(0x2c3035, { metalness: .6, roughness: .4 });
const ZCB = [-.4, -.3, -.2];
const CABOS_C = ZCB.map(() => add(sombra(new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, 1, 6), MAT_CABO))));
const CABOS_P = ZCB.map(() => add(sombra(new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, 1, 6), MAT_CABO))));
const ARCOS = ZCB.map(z => { const m = new THREE.Mesh(new THREE.TorusGeometry(RP + .02, .022, 6, 30, Math.PI), MAT_CABO); m.position.set(XP, YPOL, z); add(m); return m; });
const PONTAS = [...Array(6)].map(() => add(new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, 1, 6), MAT_CABO)));
// ---- contrapeso (blocos de ferro numa moldura) ----
const XCP = 1.35, HCP = 1.6;
const CP = new THREE.Group(); add(CP);
const MAT_CP = M(0x5a6068, { roughness: .6 }), MAT_CP_Q = M(0xb8432c, { roughness: .55 });
{ for (let k = 0; k < 8; k++) bx(-.2, .2, .1 + k * .18, .26 + k * .18, -.55, -.05, MAT_CP, CP, true);
  bx(-.24, -.2, 0, HCP, -.6, 0, MAT_CP_Q, CP, true); bx(.2, .24, 0, HCP, -.6, 0, MAT_CP_Q, CP, true); bx(-.24, .24, HCP - .08, HCP, -.6, 0, MAT_CP_Q, CP, true); bx(-.24, .24, 0, .08, -.6, 0, MAT_CP_Q, CP, true); }
// ---- guias: trilhos de aço do lado direito ----
const MAT_TRILHO = M(0x5f666d, { metalness: .7, roughness: .3 });
const TRILHOS = ZT.map(z => { const g = new THREE.Group(); g.position.set(XT, YP, ZC + z); add(g);
  const a = sombra(new THREE.Mesh(new THREE.BoxGeometry(.16, 1, .03), MAT_TRILHO)); a.position.set(.06, .5, 0); g.add(a);
  const b = sombra(new THREE.Mesh(new THREE.BoxGeometry(.04, 1, .14), MAT_TRILHO)); b.position.set(.14, .5, 0); g.add(b); return g; });
const ALTURA_TRILHO = YMQ - .3 - YP;
// ---- limitador de velocidade: roda lá em cima (esquerda), cabo em laço até a roda do fundo do poço ----
const XG = -.95, YG = 11.9, RG = .32, ZG = -.45 + ZC;            // cabo do lado da frente (preso na alavanca) em z = ZG + RG... cabo de trás em ZG - RG
const GOV = new THREE.Group(); GOV.position.set(XG, YG, ZG - RG); add(GOV);
const MAT_GOV = M(0xffb21f, { roughness: .5 });
const RODA_G = new THREE.Group(); GOV.add(RODA_G);
{ const d = sombra(new THREE.Mesh(new THREE.CylinderGeometry(RG, RG, .08, 26), MAT_GOV)); d.rotation.z = Math.PI / 2; RODA_G.add(d);
  const r = new THREE.Mesh(new THREE.BoxGeometry(.1, RG * 1.8, .05), M(0x3d4247)); RODA_G.add(r); const r2 = r.clone(); r2.rotation.x = Math.PI / 2; RODA_G.add(r2);
  bx(-.12, .12, -RG - .48, -RG + .02, -.06, .06, M(0x4b5157), GOV, true); }
const RODA_FUNDO = sombra(new THREE.Mesh(new THREE.CylinderGeometry(RG, RG, .08, 20), M(0x6d737a))); RODA_FUNDO.rotation.z = Math.PI / 2; RODA_FUNDO.position.set(XG, YP + .35, ZG - RG); add(RODA_FUNDO);
const MAT_CGOV = M(0x3a3f44);
const CABO_GA = add(new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, 1, 5), MAT_CGOV)), CABO_GB = add(new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, 1, 5), MAT_CGOV)), CABO_GC = add(new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, 1, 5), MAT_CGOV));
// ---- para-choques: molas grossas no fundo do poço ----
const MAT_MOLA = M(0xffb21f, { roughness: .45 });
const MOLAS = ZT.map(z => { const g = new THREE.Group(); g.position.set(0, YP, ZC + z * .55); add(g);
  const base = bx(-.22, .22, 0, .12, -.22, .22, M(0x4b5157), g, true);
  const pts = []; for (let k = 0; k <= 120; k++) { const a = k / 120 * Math.PI * 2 * 7; pts.push(V(Math.cos(a) * .15, .12 + k / 120 * .8, Math.sin(a) * .15)); }
  const mola = sombra(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 240, .035, 6, false), MAT_MOLA)); g.add(mola);
  const topo = bx(-.18, .18, .92, .98, -.18, .18, M(0x4b5157), g, true); g.userData = { mola, topo }; return g; });
// ---- trava da porta (gancho em cima da porta do andar 1, do lado do poço) ----
const MAT_TRAVA = M(0xd8342c, { roughness: .5 });
const TRAVA = new THREE.Group(); TRAVA.position.set(XW + .02, FY[1] + 2.0, ZA1 - .1); add(TRAVA);
{ const c = sombra(new THREE.Mesh(new THREE.BoxGeometry(.1, .16, .26), MAT_TRAVA)); TRAVA.add(c);
  const g = sombra(new THREE.Mesh(new THREE.BoxGeometry(.06, .06, .3), MAT_TRAVA)); g.position.set(.02, -.11, -.18); g.name = 'gancho'; TRAVA.add(g); }
const GANCHO = TRAVA.getObjectByName('gancho');
const RAMPA = bx(-.86, -.8, 1.55, 2.15, .3, .38, M(0xd8342c), CAB, true);       // came da cabine que destrava a porta
// pessoa no corredor do andar 1 (falas 13 e 14)
const ESPERA = boneco(0xe0a030); ESPERA.scale.setScalar(2.2); add(ESPERA);
// ---- MUNDO DESTE VÍDEO: cidade à noite, prédios com janelas acesas, lua, rua de asfalto ----
S.background = new THREE.Color(0x0e1838); S.fog = new THREE.Fog(0x0e1838, 30, 110);
R.toneMappingExposure = 1.15;
sol.color.setHex(0xa9bfff); sol.intensity = .9; sol.position.set(-6, 14, 9); hemi.color.setHex(0x8ea2d8); hemi.groundColor.setHex(0x2a2630); hemi.intensity = .75;
const FRENTE = new THREE.DirectionalLight(0xffe9cc, 1.1); FRENTE.position.set(2, 6, 14); S.add(FRENTE);
const QUENTE = new THREE.PointLight(0xffc27a, 6, 9, 1.5); QUENTE.position.set(-3.5, 5, -1); add(QUENTE);
const QUENTE2 = new THREE.PointLight(0xffc27a, 6, 9, 1.5); QUENTE2.position.set(-3.5, 11, -1); add(QUENTE2);
// rua escura na frente e atrás
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(220, 120), M(0x23252b)); g.rotation.x = -Math.PI / 2; g.position.set(0, -.02, -60); g.receiveShadow = true; add(g);
  for (let k = 0; k < 20; k++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .15), new THREE.MeshBasicMaterial({ color: 0xd9d27a })); f.rotation.x = -Math.PI / 2; f.position.set(-40 + k * 4, 0, -6.5); add(f); } }
const janelasTex = (sem, cor) => { const cv = document.createElement('canvas'); cv.width = 128; cv.height = 256; const x = cv.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 128, 256);
  for (let r = 0; r < 16; r++) for (let c = 0; c < 6; c++) if (hs(sem * 97 + r * 13 + c) > .45) { x.fillStyle = hs(sem + r + c * 7) > .3 ? cor : '#9fd0ff'; x.fillRect(8 + c * 20, 6 + r * 16, 12, 9); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; };
const TEXJ = [0, 1, 2, 3].map(k => janelasTex(k + 1, ['#ffd27a', '#ffe9b0', '#ffc46a', '#fff0c8'][k]));
for (let k = 0; k < 46; k++) { const h = 6 + hs(k) * 26, w = 3 + hs(k + 1) * 4, x = (hs(k + 2) - .5) * 120, z = -14 - hs(k + 3) * 50;
  const tex = TEXJ[k % 4].clone(); tex.needsUpdate = true; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(Math.max(1, w / 3), Math.max(1, h / 6));
  const mt = new THREE.MeshStandardMaterial({ color: [0x2a3348, 0x323a4f, 0x262d3f, 0x3a3346][k % 4], emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 1.1, roughness: .8 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), mt); m.position.set(x, h / 2, z); add(m);
  if (hs(k + 9) > .7) { const l = new THREE.Mesh(new THREE.SphereGeometry(.12, 6, 4), new THREE.MeshBasicMaterial({ color: 0xff3030 })); l.position.set(x, h + .2, z); add(l); } }
// lua e estrelas
{ const lua = new THREE.Mesh(new THREE.SphereGeometry(3.2, 24, 16), new THREE.MeshBasicMaterial({ color: 0xf4f1df })); lua.position.set(-38, 42, -95); add(lua);
  for (let k = 0; k < 160; k++) { const e = new THREE.Mesh(new THREE.SphereGeometry(.12 + hs(k) * .14, 4, 3), new THREE.MeshBasicMaterial({ color: 0xffffff })); e.position.set((hs(k + 5) - .5) * 220, 26 + hs(k + 9) * 60, -100 - hs(k + 2) * 10); add(e); } }
// postes de rua acesos
for (let k = 0; k < 8; k++) { const x = -22 + k * 7; const p = new THREE.Mesh(new THREE.CylinderGeometry(.06, .08, 4, 6), M(0x4a4f57)); p.position.set(x, 2, -7.5); add(p);
  const l = new THREE.Mesh(new THREE.SphereGeometry(.22, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd98a })); l.position.set(x, 4.1, -7.5); add(l); }
const NUVENS = [];
// ---- faíscas, brilhos ----
const FAISCAS = [...Array(30)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.03, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffd34a }))));
const BRILHOS = [...Array(10)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.12, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
const PERIGO = new THREE.Mesh(new THREE.PlaneGeometry(.8, 2.1), new THREE.MeshBasicMaterial({ color: 0xff2020, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
PERIGO.rotation.y = Math.PI / 2; PERIGO.position.set(XW + .02, FY[1] + 1.05, (ZA0 + ZA1) / 2); add(PERIGO);
