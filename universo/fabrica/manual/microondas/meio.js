// ---------- MICRO-ONDAS (cena escrita à mão, 01/12) · cozinha de manhã: parede amarelo-mostarda, bancada de mármore branco, sol entrando ----------
chao.visible = false;
// nome de várias palavras: só a última sequência da fala vira rótulo
for (const i of Object.keys(NOMES)) { if (+i >= INI.length) continue; const a = INI[i][0], b = INI[+i + 1] ? INI[+i + 1][0] : PAL.length; const js = [...REV].filter(j => j >= a && j < b).sort((x, y) => x - y);
  let ini = js.length - 1; while (ini > 0 && js[ini - 1] === js[ini] - 1) ini--; js.slice(0, ini).forEach(j => REV.delete(j)); }
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = (m, g = MUNDO) => { g.add(m); return m; };
const box = (w, h, d, mat, x, y, z, g = MUNDO) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); m.position.set(x, y, z); g.add(m); return m; };
const tex = (cv, rx, ry) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
S.background.setHex(0xf3d98a); S.fog.color.setHex(0xf3d98a); S.fog.near = 30; S.fog.far = 80;
sol.color.setHex(0xfff0d0); sol.intensity = 2.4; sol.position.set(-6, 8, 7); hemi.color.setHex(0xfff6e0); hemi.groundColor.setHex(0xc8b090); hemi.intensity = 1.25; R.toneMappingExposure = 1.04;
Object.assign(sol.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); sol.shadow.camera.updateProjectionMatrix();
// ---- cozinha ----
const ZW = -1.7;
const PAREDE = box(30, 14, .2, M(0xf0cf6a, { roughness: .95 }), 0, 4, ZW - .1);
// janela com céu de manhã
{ const j = new THREE.Group(); j.position.set(-4.2, 3.2, ZW); MUNDO.add(j); box(2.6, 2.2, .05, new THREE.MeshBasicMaterial({ color: 0xa8dcff }), 0, 0, 0, j);
  box(2.8, .12, .12, M(0xffffff), 0, 1.1, .05, j); box(2.8, .12, .12, M(0xffffff), 0, -1.1, .05, j); box(.12, 2.3, .12, M(0xffffff), -1.35, 0, .05, j); box(.12, 2.3, .12, M(0xffffff), 1.35, 0, .05, j); box(.08, 2.2, .1, M(0xffffff), 0, 0, .05, j);
  const nuv = new THREE.MeshBasicMaterial({ color: 0xffffff }); [[-.5, .4], [.6, .6], [.2, -.3]].forEach(([x, y]) => { const n = new THREE.Mesh(new THREE.SphereGeometry(.22, 10, 8), nuv); n.scale.set(2, .7, .3); n.position.set(x, y, .02); j.add(n); }); }
// prateleiras de madeira clara com potes
for (const [y, x0] of [[3.4, 1.6], [2.6, 1.9]]) { box(3, .08, .45, M(0xd8b07a), x0 + 1.2, y, ZW + .22);
  for (let k = 0; k < 5; k++) { const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .32 + hs(k + y) * .2, 14), M([0x6fb0a0, 0xe07a5a, 0xffffff, 0x4a6ab0, 0xe8b03a][k]))); c.position.set(x0 + .2 + k * .55, y + .2, ZW + .25); MUNDO.add(c); } }
// bancada: mármore branco com veios, armário cinza-azulado
const marmore = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'); x.fillStyle = '#f6f5f2'; x.fillRect(0, 0, 256, 256); x.strokeStyle = 'rgba(140,140,150,.35)'; x.lineWidth = 1.5;
  for (let k = 0; k < 9; k++) { x.beginPath(); let px = hs(k) * 256, py = 0; x.moveTo(px, py); while (py < 256) { px += (hs(px + py) - .5) * 30; py += 14; x.lineTo(px, py); } x.stroke(); } return cv; })();
const TAMPO = box(14, .14, 3.2, M(0xffffff, { map: tex(marmore, 4, 1), roughness: .25, flatShading: false }), 0, -.07, -.05);
box(14, 2.4, 3, M(0x8aa0b0, { roughness: .7 }), 0, -1.35, -.1); for (let k = 0; k < 6; k++) { box(2.2, 2.1, .04, M(0x96acbc), -5.75 + k * 2.3, -1.35, 1.42); box(.4, .05, .06, M(0xd8d8d0, { metalness: .6 }), -5.75 + k * 2.3, -.5, 1.46); }
// ---- fogão de uma boca (fala 0): carne congelada na frigideira ----
const XF = -3.4;
const FOGAO = new THREE.Group(); FOGAO.position.set(XF, 0, .2); MUNDO.add(FOGAO);
box(1.3, .14, 1.1, M(0x2b2d30, { roughness: .4 }), 0, .07, 0, FOGAO);
const MAT_CHAMA = new THREE.MeshStandardMaterial({ color: 0x4a8aff, emissive: 0x2a6aff, emissiveIntensity: 1.3, transparent: true, opacity: .9 });
const CHAMAS = [...Array(14)].map((_, k) => { const a = k / 14 * Math.PI * 2, c = new THREE.Mesh(new THREE.ConeGeometry(.05, .2, 6), MAT_CHAMA); c.position.set(Math.cos(a) * .3, .24, Math.sin(a) * .3); FOGAO.add(c); return c; });
const FRIG = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.55, .45, .12, 28, 1, true), new THREE.MeshStandardMaterial({ color: 0x3a3c40, metalness: .6, roughness: .35, side: THREE.DoubleSide }))); FRIG.position.y = .38; FOGAO.add(FRIG);
box(.9, .03, .9, M(0x3a3c40, { metalness: .6 }), 0, .33, 0, FOGAO).geometry = new THREE.CylinderGeometry(.45, .45, .03, 28);
box(.9, .05, .08, M(0x1a1a1a), .9, .4, 0, FOGAO);
// carne cortada ao meio: casca quente por fora, miolo azul gelado
const CARNE = new THREE.Group(); CARNE.position.y = .58; FOGAO.add(CARNE);
const MAT_CASCA = M(0xb0502a, { roughness: .8 }), MAT_MIOLO = new THREE.MeshStandardMaterial({ color: 0x8ac8ff, emissive: 0x3a7ad0, emissiveIntensity: .3, flatShading: true });
box(.7, .3, .32, MAT_CASCA, 0, 0, -.16, CARNE); const MIOLO_C = box(.46, .14, .02, MAT_MIOLO, 0, 0, .005, CARNE); box(.7, .08, .02, M(0xd8703a), 0, .11, .005, CARNE); box(.7, .08, .02, M(0xd8703a), 0, -.11, .005, CARNE);
box(.12, .3, .02, M(0xd8703a), -.29, 0, .005, CARNE); box(.12, .3, .02, M(0xd8703a), .29, 0, .005, CARNE);
// ---- micro-ondas (corte: sem porta na frente da câmara e sem a tampa do compartimento do magnetron) ----
const MO = new THREE.Group(); MO.position.y = 0; MUNDO.add(MO);
const XC0 = -1.15, XC1 = .45, YC0 = .12, YC1 = 1.3, ZC0 = -.75, ZC1 = .75;   // câmara
const MAT_CASCO = M(0xf4f4f2, { roughness: .4 }), MAT_INOX = new THREE.MeshStandardMaterial({ color: 0xbfc4ca, metalness: .75, roughness: .32, flatShading: true });
box(2.5, .08, 1.6, MAT_CASCO, -.1, .04, 0, MO);                                  // base
const TETO = box(2.5, .08, 1.6, MAT_CASCO, -.1, 1.38, 0, MO);                   // tampa de cima
const LAT_E = box(.08, 1.42, 1.6, MAT_CASCO, -1.31, .71, 0, MO);
const LAT_D = box(.08, 1.42, 1.6, MAT_CASCO, 1.11, .71, 0, MO);
const FUNDO = box(2.5, 1.42, .06, MAT_CASCO, -.1, .71, -.8, MO);
// paredes de metal da câmara (somem na fala 5 e voltam na 6)
const MAT_CAM = new THREE.MeshStandardMaterial({ color: 0xd8dce0, metalness: .65, roughness: .3, transparent: true, opacity: 1 });
const CAMARA = new THREE.Group(); MO.add(CAMARA);
box(XC1 - XC0, .03, ZC1 - ZC0, MAT_CAM, (XC0 + XC1) / 2, YC0, 0, CAMARA); box(XC1 - XC0, .03, ZC1 - ZC0, MAT_CAM, (XC0 + XC1) / 2, YC1, 0, CAMARA);
box(.03, YC1 - YC0, ZC1 - ZC0, MAT_CAM, XC0, (YC0 + YC1) / 2, 0, CAMARA); box(.03, YC1 - YC0, ZC1 - ZC0, MAT_CAM, XC1, (YC0 + YC1) / 2, 0, CAMARA); box(XC1 - XC0, YC1 - YC0, .03, MAT_CAM, (XC0 + XC1) / 2, (YC0 + YC1) / 2, ZC0, CAMARA);
const LUZ_CAM = new THREE.PointLight(0xffd890, 0, 3); LUZ_CAM.position.set(-.35, 1.1, .2); MO.add(LUZ_CAM);
// magnetron (compartimento da direita) e guia de onda
const MAG = new THREE.Group(); MAG.position.set(.8, .78, -.1); MO.add(MAG);
const MAT_MAG = new THREE.MeshStandardMaterial({ color: 0xc87a3a, metalness: .7, roughness: .35, flatShading: true });
const CORPO_MAG = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, .32, 18), MAT_MAG)); MAG.add(CORPO_MAG);
for (let k = 0; k < 6; k++) { const a = sombra(new THREE.Mesh(new THREE.BoxGeometry(.46, .015, .46), M(0xd8dce0, { metalness: .6 }))); a.position.y = -.14 + k * .055; MAG.add(a); }
const IMAS = [-1, 1].map(s => { const m = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, .07, 16), M(0x3a3d44))); m.position.y = s * .24; MAG.add(m); return m; });
const ANTENA = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .2, 8), M(0xe8e8e8, { metalness: .7 }))); ANTENA.position.set(0, .26, 0); MAG.add(ANTENA);
box(.34, .1, .8, MAT_INOX, .55, 1.18, -.1, MO);                                  // guia de onda (magnetron → câmara)
const MAT_PAINEL = M(0x2a2d33, { roughness: .4 });
const PAINEL = box(.62, 1.26, .04, MAT_PAINEL, .8, .71, .79, MO); PAINEL.visible = false;                 // frente do compartimento (só no fim)
const VISOR = box(.4, .14, .02, new THREE.MeshStandardMaterial({ color: 0x0a1a10, emissive: 0x3aff7a, emissiveIntensity: .8 }), .8, 1.15, .82, MO);
const BOTOES = [...Array(6)].map((_, k) => box(.14, .1, .03, M(0xd8dce0), .7 + (k % 2) * .2, .92 - (k >> 1) * .16, .82, MO));
// porta: vidro escuro + grade de furinhos; dobradiça na esquerda
const PORTA = new THREE.Group(); PORTA.position.set(-1.33, .71, .82); MO.add(PORTA);
const MAT_PORTA = M(0xf4f4f2, { roughness: .4 });
box(1.82, .14, .06, MAT_PORTA, .91, .64, 0, PORTA); box(1.82, .14, .06, MAT_PORTA, .91, -.64, 0, PORTA); box(.14, 1.42, .06, MAT_PORTA, .07, 0, 0, PORTA); box(.14, 1.42, .06, MAT_PORTA, 1.75, 0, 0, PORTA);
const VIDRO = new THREE.Mesh(new THREE.BoxGeometry(1.54, 1.14, .02), new THREE.MeshStandardMaterial({ color: 0x1a2a3a, transparent: true, opacity: .25, roughness: .05, metalness: .2 })); VIDRO.position.set(.91, 0, 0); PORTA.add(VIDRO);
const furos = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d'); x.fillStyle = '#20242a'; x.fillRect(0, 0, 64, 64); x.globalCompositeOperation = 'destination-out';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { x.beginPath(); x.arc(c * 16 + 8 + (r % 2) * 4, r * 16 + 8, 5.2, 0, 7); x.fill(); } return cv; })();
const MAT_GRADE = new THREE.MeshStandardMaterial({ map: tex(furos, 16, 12), transparent: true, alphaTest: .3, metalness: .6, roughness: .4, side: THREE.DoubleSide });
const GRADE = new THREE.Mesh(new THREE.PlaneGeometry(1.54, 1.14), MAT_GRADE); GRADE.position.set(.91, 0, -.015); PORTA.add(GRADE);
// travas: ganchos na porta e chaves no batente
const MAT_TRAVA = M(0xff6a1a, { roughness: .4 });
const GANCHOS = [.35, -.35].map(y => { const g = box(.05, .1, .22, MAT_TRAVA, 1.78, y, -.12, PORTA); return g; });
const CHAVES = [.35, -.35].map(y => { const g = new THREE.Group(); g.position.set(.47, .71 + y, .55); MO.add(g); box(.12, .16, .14, M(0x2a2d33), 0, 0, 0, g); const b = box(.05, .05, .08, M(0xff3a2a), 0, 0, .1, g); g.userData.b = b; return g; });
const MAT_LED = new THREE.MeshStandardMaterial({ color: 0x3aff7a, emissive: 0x3aff7a, emissiveIntensity: 1 });
const LED = sombra(new THREE.Mesh(new THREE.SphereGeometry(.04, 10, 8), MAT_LED)); LED.position.set(.8, 1.3, .82); MO.add(LED);
// prato giratório de vidro e a comida (lasanha) com pontos quentes e frios
const PRATO = new THREE.Group(); PRATO.position.set((XC0 + XC1) / 2, YC0 + .05, 0); MO.add(PRATO);
const MAT_PRATO = new THREE.MeshStandardMaterial({ color: 0xdff2f2, transparent: true, opacity: .55, roughness: .05 });
PRATO.add(sombra(new THREE.Mesh(new THREE.CylinderGeometry(.62, .58, .05, 40), MAT_PRATO)));
const RODINHAS = [...Array(3)].map((_, k) => { const r = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .04, 10), M(0x2a2d33)); r.rotation.z = Math.PI / 2; r.position.set(Math.cos(k * 2.1) * .35, -.04, Math.sin(k * 2.1) * .35); PRATO.add(r); return r; });
const COMIDA = new THREE.Group(); COMIDA.position.y = .03; PRATO.add(COMIDA);
const MAT_COMIDA = M(0xe8a04a, { roughness: .8 }), MAT_TOPO = new THREE.MeshStandardMaterial({ color: 0xe8b05a, roughness: .8, emissive: 0xff5a1a, emissiveIntensity: 0, flatShading: true });
box(.8, .22, .6, MAT_COMIDA, 0, .11, 0, COMIDA); box(.8, .03, .6, MAT_TOPO, 0, .235, 0, COMIDA);
for (let k = 0; k < 3; k++) box(.82, .03, .62, M(0xc8502a), 0, .05 + k * .06, 0, COMIDA);
const MAT_QUENTE = new THREE.MeshBasicMaterial({ color: 0xff3a1a, transparent: true, opacity: 0 }), MAT_FRIO = new THREE.MeshBasicMaterial({ color: 0x3aa0ff, transparent: true, opacity: 0 });
const MANCHAS = [...Array(8)].map((_, k) => { const m = new THREE.Mesh(new THREE.CircleGeometry(.09, 16), k % 2 ? MAT_FRIO : MAT_QUENTE); m.rotation.x = -Math.PI / 2; m.position.set(-.27 + (k % 4) * .18, .255, k < 4 ? -.14 : .14); COMIDA.add(m); return m; });
// ondas: contas brilhantes ao longo de trajetos (InstancedMesh)
const NOND = 700;
const ONDAS = new THREE.InstancedMesh(new THREE.SphereGeometry(.028, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff4ad0 }), NOND); ONDAS.frustumCulled = false; MUNDO.add(ONDAS);
const ONDAS2 = new THREE.InstancedMesh(new THREE.SphereGeometry(.05, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff4ad0, transparent: true, opacity: .25, depthWrite: false }), NOND); ONDAS2.frustumCulled = false; MUNDO.add(ONDAS2);
// ---- zoom na comida: gotinhas de água (H2O) ----
const XZ = 30;
const ZOOM = new THREE.Group(); ZOOM.position.set(XZ, 1.2, 0); MUNDO.add(ZOOM);
{ const fundo = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.MeshBasicMaterial({ color: 0xc8783a })); fundo.position.z = -3; ZOOM.add(fundo);
  for (let k = 0; k < 40; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.2 + hs(k) * .5, 12, 10), new THREE.MeshBasicMaterial({ color: hs(k + 3) > .5 ? 0xd8904a : 0xb8682a })); b.position.set((hs(k + 1) - .5) * 9, (hs(k + 2) - .5) * 9, -2.5 + hs(k + 4)); ZOOM.add(b); } }
const MAT_O = new THREE.MeshStandardMaterial({ color: 0x3a8aff, emissive: 0x1a3aff, emissiveIntensity: .2, roughness: .3, flatShading: false }), MAT_H = M(0xf4f6ff, { flatShading: false, roughness: .3 });
const MOLS = [...Array(14)].map((_, k) => { const g = new THREE.Group(); const o = new THREE.Mesh(new THREE.SphereGeometry(.28, 18, 14), MAT_O); g.add(o);
  [-1, 1].forEach(s => { const h = new THREE.Mesh(new THREE.SphereGeometry(.17, 14, 10), MAT_H); h.position.set(s * .26, -.2, 0); g.add(h); });
  g.userData.p = V((hs(k + 7) - .5) * 4.2, (hs(k + 8) - .5) * 5.2, (hs(k + 9) - .5) * 1.5); g.position.copy(g.userData.p); ZOOM.add(g); return g; });
const VAPOR = [...Array(26)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.08, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .5, depthWrite: false }))));
// pessoa (falas 5 e 11)
const PESSOA = new THREE.Group(); PESSOA.position.set(2.2, 0, 1.4); MUNDO.add(PESSOA);
const MAT_CAMISA = M(0x2f6fd0), MAT_PELE = M(0xc98e64);
const P_CORPO = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.32, .9, 4, 12), MAT_CAMISA)); P_CORPO.position.y = .2; PESSOA.add(P_CORPO);
const P_CAB = sombra(new THREE.Mesh(new THREE.SphereGeometry(.28, 16, 12), MAT_PELE)); P_CAB.position.y = 1.18; PESSOA.add(P_CAB);
const P_CAB2 = sombra(new THREE.Mesh(new THREE.SphereGeometry(.29, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2.2), M(0x2a1a10))); P_CAB2.position.y = 1.22; PESSOA.add(P_CAB2);
const P_BRACO = new THREE.Group(); P_BRACO.position.set(-.3, .55, 0); PESSOA.add(P_BRACO);
{ const b = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.09, .55, 4, 8), MAT_CAMISA)); b.position.y = -.3; P_BRACO.add(b); const m = sombra(new THREE.Mesh(new THREE.SphereGeometry(.1, 10, 8), MAT_PELE)); m.position.y = -.65; P_BRACO.add(m); }
const BRILHOS = [...Array(16)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.06, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
const NUVENS = [];
