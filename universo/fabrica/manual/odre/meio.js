// ---------- ODRE (cena escrita à mão, 07/12) · adega de pedra à luz de lamparina; odre de couro sobre a mesa, em corte ----------
chao.visible = false;
const AC = typeof ACAB !== 'undefined' ? ACAB : null;   // kit de acabamento (só com window.VISUAL_ALTO e se a montagem incluir _acabamento.js)
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = (m, g = MUNDO) => { g.add(m); return m; };
R.localClippingEnabled = true;
const CORTE = new THREE.Plane(V(0, 0, -1), 1000);   // constante 0 = some a metade da frente (z>0)
// ---- MUNDO DESTE VÍDEO: adega de pedra arenito, luz quente de fim de tarde + lamparina ----
const FUNDO = 0x2c2824; S.background.setHex(FUNDO); S.fog.color.setHex(FUNDO); CEU.setHex(FUNDO); S.fog.near = 22; S.fog.far = 60;
sol.color.setHex(0xffe2b0); sol.intensity = 2.6; sol.position.set(-5, 9, 8); hemi.color.setHex(0xf2ecff); hemi.groundColor.setHex(0x4a4038); hemi.intensity = 1.45; R.toneMappingExposure = 1.18;
Object.assign(sol.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10 }); sol.shadow.camera.updateProjectionMatrix();
if (AC) { AC.clima('adega'); sol.position.set(-7, 10, 4); AC.cfg.dof = .0005; }   // VISUAL_ALTO: luz fria de janela alta à esquerda, lamparina quente, foco raso
const NUVENS = [];
const MESA_Y = -1.225, PISO_Y = -4.4;
// piso de lajotas
{ for (let x = -9; x < 9; x++) for (let z = -7; z < 6; z++) { const c = new THREE.Color(0x8f877a).offsetHSL(0, 0, (hs(x * 7 + z * 13) - .5) * .08);
  const l = new THREE.Mesh(new THREE.BoxGeometry(1.92, .2, 1.92), AC ? AC.mat.lajota(c, x * 3 + z) : M(c)); l.position.set(x * 2 + 1, PISO_Y - .1, z * 2 + 1); l.receiveShadow = true; add(l); } }
// paredes de pedra (fundo e lado esquerdo)
const pedra = (x, y, z, w, h, d, k) => { const c = new THREE.Color(0xbdb4a4).offsetHSL((hs(k) - .5) * .02, 0, (hs(k + 3) - .5) * .12); const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), AC ? AC.mat.pedra(c, k) : M(c))); p.position.set(x, y, z); add(p); return p; };
{ let k = 0; for (let r = 0; r < 9; r++) { const y = PISO_Y + .5 + r * 1.02; let x = -12 + (r % 2) * .8; while (x < 12) { const w = 1.4 + hs(k) * 1.2; pedra(x + w / 2, y, -6.6 + hs(k + 1) * .12, w - .08, .94, .8, k); x += w; k++; } }
  for (let r = 0; r < 9; r++) { const y = PISO_Y + .5 + r * 1.02; let z = -6.2 + (r % 2) * .7; while (z < 4) { const w = 1.3 + hs(k) * 1.1; pedra(-9.2 + hs(k + 2) * .1, y, z + w / 2, .8, .94, w - .08, k); z += w; k++; } } }
// prateleira com ânforas ao fundo
{ const tab = sombra(new THREE.Mesh(new THREE.BoxGeometry(7, .18, 1), AC ? AC.mat.madeira(0x6a4428) : M(0x6a4428))); tab.position.set(1.5, 1.6, -5.7); add(tab);
  const anf = new THREE.LatheGeometry([P(0, 0), P(.18, .05), P(.42, .5), P(.48, .9), P(.36, 1.3), P(.16, 1.5), P(.14, 1.8), P(.2, 1.85)].map(p => new THREE.Vector2(p.x, p.y)), AC ? 40 : 14);
  for (let k = 0; k < 5; k++) { const a = sombra(new THREE.Mesh(anf, AC ? AC.mat.barro(k % 2 ? 0xb8683a : 0xa25a30) : M(k % 2 ? 0xb8683a : 0xa25a30))); a.position.set(-1.4 + k * 1.45, 1.69, -5.6); a.scale.setScalar(.85 + hs(k) * .2); add(a); } }
function P(x, y) { return { x, y }; }
// barril e cachos ao fundo à direita
{ const b = sombra(new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 2.4, AC ? 48 : 16), AC ? AC.mat.madeira(0x7a4e2c, 1, 1, { tabuas: 14, anel: 8 }) : M(0x7a4e2c))); b.rotation.z = Math.PI / 2; b.position.set(6.2, PISO_Y + 1.1, -4.2); add(b);
  [-.8, 0, .8].forEach(x => { const a = new THREE.Mesh(new THREE.TorusGeometry(1.12, .06, 6, AC ? 48 : 20), AC ? AC.mat.metal(0x9a9590) : M(0x3a3a3a)); a.rotation.y = Math.PI / 2; a.position.set(6.2 + x, PISO_Y + 1.1, -4.2); add(a); }); }
// mesa
const MESA = new THREE.Group(); add(MESA);
{ const tampo = sombra(new THREE.Mesh(new THREE.BoxGeometry(8, .25, 4.2), AC ? AC.mat.madeira(0x7a5236, 1, 1, { tabuas: 6, anel: 14 }) : M(0x5e3e26))); tampo.position.y = MESA_Y - .125; MESA.add(tampo);
  for (let k = 0; k < 6; k++) { const r = new THREE.Mesh(new THREE.BoxGeometry(7.9, .01, .03), M(0x6a4428)); r.position.set(0, MESA_Y + .002, -1.9 + k * .76); r.visible = !AC; MESA.add(r); }
  [[-3.7, -1.8], [3.7, -1.8], [-3.7, 1.8], [3.7, 1.8]].forEach(([x, z]) => { const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.3, MESA_Y - PISO_Y - .25, .3), AC ? AC.mat.madeira(0x6a4428) : M(0x6a4428))); p.position.set(x, (MESA_Y - .25 + PISO_Y) / 2, z); MESA.add(p); }); }
// lamparina de barro com chama (luz quente que tremula)
const LAMP = new THREE.Group(); LAMP.position.set(-3.0, MESA_Y, -1.3); add(LAMP);
{ const c = sombra(new THREE.Mesh(new THREE.SphereGeometry(.32, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), AC ? AC.mat.barro(0xb5683a) : M(0xb5683a))); c.scale.set(1.3, .55, 1); c.rotation.x = Math.PI; c.position.y = .18; LAMP.add(c);
  const bico = new THREE.Mesh(new THREE.CylinderGeometry(.06, .1, .3, 8), M(0xb5683a)); bico.rotation.z = Math.PI / 2.4; bico.position.set(.42, .2, 0); LAMP.add(bico); }
const CHAMA = new THREE.Mesh(new THREE.ConeGeometry(.09, .32, 10), new THREE.MeshBasicMaterial({ color: 0xffc040 })); CHAMA.position.set(.56, .42, 0); LAMP.add(CHAMA);
const LUZ_L = new THREE.PointLight(0xffa040, 14, 9, 1.6); LUZ_L.position.set(.56, .7, 0); LAMP.add(LUZ_L);
// ---- jarro de barro (fala 0 derrama, fala 1 pesado) ----
const JARRO = new THREE.Group(); add(JARRO);
{ const g = new THREE.LatheGeometry([[0, 0], [.4, .02], [.62, .45], [.66, .9], [.5, 1.35], [.26, 1.6], [.24, 1.85], [.32, 1.92]].map(([x, y]) => new THREE.Vector2(x, y)), AC ? 40 : 18);
  const j = sombra(new THREE.Mesh(g, AC ? AC.mat.barro(0xc0703c) : M(0xc0703c))); JARRO.add(j); const al = new THREE.Mesh(new THREE.TorusGeometry(.32, .07, 6, 12, Math.PI), M(0xc0703c)); al.position.set(.45, 1.25, 0); al.rotation.z = -Math.PI / 2; JARRO.add(al); }
const JATO = new THREE.Mesh(new THREE.CylinderGeometry(.07, .05, 1, 8), AC ? AC.mat.liquido(0x7a1838, { emissive: 0x3a0818 }) : new THREE.MeshStandardMaterial({ color: 0x7a1838, roughness: .2, emissive: 0x3a0818 })); add(JATO);
// ---- pele aberta do cabrito (fala 2) ----
const PELE = (() => { const s = new THREE.Shape(); s.moveTo(-1.4, -.5); s.lineTo(-2.1, -1.2); s.lineTo(-1.7, -1.35); s.lineTo(-1.0, -.8); s.lineTo(.9, -.85); s.lineTo(1.7, -1.4); s.lineTo(2.1, -1.2); s.lineTo(1.4, -.5);
  s.lineTo(1.5, .3); s.lineTo(2.2, .7); s.lineTo(2.6, .55); s.lineTo(2.3, .95); s.lineTo(1.6, .95); s.lineTo(1.3, .6); s.lineTo(-1.2, .7); s.lineTo(-2.0, 1.25); s.lineTo(-2.3, 1.05); s.lineTo(-1.5, .4); s.closePath();
  const m = sombra(new THREE.Mesh(new THREE.ShapeGeometry(s, 4), AC ? AC.mat.couro(0xb98552, { side: THREE.DoubleSide }) : M(0xb98552, { side: THREE.DoubleSide }))); m.rotation.x = -Math.PI / 2; m.position.y = MESA_Y + .02; add(m);
  if (AC) {   // VISUAL_ALTO (08/12): pele de cabrito de verdade (contorno arredondado, borda macia, caimento, pelo castanho), não uma tábua em X
    const pts = s.getPoints().map(q => V(q.x, q.y, 0)); const cv = new THREE.CatmullRomCurve3(pts, true, 'centripetal', .5);
    const sh = new THREE.Shape(cv.getPoints(220).map(q => new THREE.Vector2(q.x, q.y)));
    const g = new THREE.ExtrudeGeometry(sh, { depth: .02, bevelEnabled: true, bevelThickness: .025, bevelSize: .05, bevelSegments: 3, curveSegments: 1, steps: 1 });
    const pp = g.attributes.position; for (let k = 0; k < pp.count; k++) { const x = pp.getX(k), y = pp.getY(k), r = Math.hypot(x / 2, y);
      pp.setZ(k, pp.getZ(k) + .05 * Math.sin(x * 2.3 + y * 1.7) * Math.cos(y * 2.9 - x) + .1 * cl(r - .9) + .03 * Math.sin(x * 7 + y * 5)); }
    g.computeVertexNormals(); m.geometry.dispose(); m.geometry = g; m.position.y = MESA_Y - .005;
    m.material = AC.mat.couro(0x7a4e2c, { side: THREE.DoubleSide, roughness: .95, bumpScale: 4 }); }
  return m; })();
// ---- odre: fábrica de odres (principal em corte; o segundo inteiro) ----
const RX = 1.3, RY = .9, RZ = 1.0, ODRE_Y = MESA_Y + RY + .02;
const enrugada = (() => { const g = new THREE.SphereGeometry(1, 56, 36), p = g.attributes.position, m = [];
  for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k); const n = 1 - .045 * Math.abs(Math.sin(x * 9 + z * 5) * Math.cos(y * 11 - x * 3)) - .03 * Math.abs(Math.sin(z * 17 + y * 7)); m.push(x * n, y * n * .97, z * n); }
  g.morphAttributes.position = [new THREE.Float32BufferAttribute(m, 3)];
  if (AC) { const e = new THREE.BufferGeometry(); e.setAttribute('position', new THREE.Float32BufferAttribute(m, 3)); e.setIndex(g.index); e.computeVertexNormals();   // normais das rugas (sombreamento suave)
    const nb = g.attributes.normal.array, nm = e.attributes.normal.array; g.morphAttributes.normal = [new THREE.Float32BufferAttribute(nm.map((v, k) => v - nb[k]), 3)]; g.morphTargetsRelative = true;
    g.morphAttributes.position = [new THREE.Float32BufferAttribute(m.map((v, k) => v - g.attributes.position.array[k]), 3)]; }
  return g; })();
function criarOdre(corte) {
  const G = new THREE.Group(); add(G); const cp = corte ? [CORTE] : [];
  const mat = AC ? AC.mat.couro(0xb07a45, { roughness: .75, side: THREE.DoubleSide, clippingPlanes: cp, emissive: 0x000000 }) : new THREE.MeshStandardMaterial({ color: 0xb07a45, roughness: .75, flatShading: true, side: THREE.DoubleSide, clippingPlanes: cp, emissive: 0x000000 });
  const corpo = sombra(new THREE.Mesh(enrugada, mat)); corpo.scale.set(RX, RY, RZ); G.add(corpo);
  const membro = (a, b, r) => { const c = new THREE.CatmullRomCurve3([a, b]); const m = sombra(new THREE.Mesh(new THREE.TubeGeometry(c, 4, r, 10, false), mat)); G.add(m);
    const n = new THREE.Mesh(new THREE.TorusGeometry(r * 1.05, .045, 6, 14), new THREE.MeshStandardMaterial({ color: AC ? 0xb8a070 : 0xd8c49a, roughness: AC ? .95 : 1, clippingPlanes: cp })); n.position.copy(b); n.lookAt(b.clone().add(b.clone().sub(a))); G.add(n);
    const tampa = new THREE.Mesh(new THREE.SphereGeometry(r * .95, 10, 8), mat); tampa.position.copy(b); G.add(tampa); return [m, n, tampa]; };
  const patas = [[-.75, -.45, .6], [.75, -.45, .6], [-.75, -.45, -.6], [.75, -.45, -.6]].map(([x, y, z]) => membro(V(x * .9, y * .8, z * .8), V(x * 1.25, y - .32, z * 1.2), .13));
  const pescoco = membro(V(1.0, .45, 0), V(1.55, 1.05, 0), .2);
  const vinho = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), AC ? AC.mat.liquido(0x4a0820, { clippingPlanes: cp, side: THREE.DoubleSide }) : new THREE.MeshStandardMaterial({ color: 0x6a1030, roughness: .3, clippingPlanes: cp, side: THREE.DoubleSide })); vinho.scale.set(RX - .14, RY - .14, RZ - .14); G.add(vinho);
  const tampaV = new THREE.Mesh(new THREE.CircleGeometry(1, 64), AC ? AC.mat.liquido(0x6a1230, { emissive: 0x3a0614, roughness: .18 }) : new THREE.MeshStandardMaterial({ color: 0x7a1838, roughness: .25, emissive: 0x2a0410 })); tampaV.scale.set(RX - .07, RY - .07, 1); tampaV.position.z = .003; G.add(tampaV);
  const anel = new THREE.Mesh(new THREE.RingGeometry(.955, 1.0, 64), AC ? AC.mat.couro(0xc89868, { side: THREE.DoubleSide }) : new THREE.MeshStandardMaterial({ color: 0xe0b888, roughness: .7, side: THREE.DoubleSide })); anel.scale.set(RX, RY, 1); anel.position.z = .004; G.add(anel);
  return { G, mat, corpo, patas, pescoco, vinho, tampaV, anel };
}
const OD = criarOdre(true), OD2 = criarOdre(false);
// rachaduras (linhas vermelhas na frente da pele velha)
const RACHAS = [...Array(7)].map((_, k) => { const pts = []; let th = .9 + hs(k) * 1.3, ph = Math.PI / 2 + (hs(k + 4) - .5) * 1.6;
  for (let q = 0; q < 7; q++) { th += (hs(k * 9 + q) - .5) * .28; ph += (hs(k * 5 + q + 2) - .3) * .16; pts.push(V(RX * 1.012 * Math.sin(th) * Math.cos(ph), RY * 1.012 * Math.cos(th), RZ * 1.012 * Math.sin(th) * Math.sin(ph))); }
  const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, .022, 5, false), new THREE.MeshBasicMaterial({ color: 0xff3020, transparent: true, opacity: 0 })); OD.G.add(m); return m; });
// leveduras e bolhas (na face cortada do vinho)
const LEV = [...Array(26)].map((_, k) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(.05, .07, 4, 8), new THREE.MeshStandardMaterial({ color: 0xf0dca0, emissive: 0xc8a040, emissiveIntensity: .4 }));
  const a = hs(k + 50) * 6.28, r = Math.sqrt(hs(k + 70)) * .85; m.userData = { x: Math.cos(a) * r * (RX - .15), y: Math.sin(a) * r * (RY - .2) - .1 }; OD.G.add(m); return m; });
const BOLHAS = [...Array(70)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.035 + hs(k + 90) * .03, 8, 6), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .8, roughness: .1 })); OD.G.add(m); return m; });
// uvas (fala 4)
const UVAS = new THREE.Group(); add(UVAS);
{ const mu = AC ? new THREE.MeshPhysicalMaterial({ color: 0x3a0f3e, roughness: .45, clearcoat: .6, clearcoatRoughness: .3, sheen: 1, sheenColor: 0x8a7aa0, sheenRoughness: .6 }) : M(0x5a1a5a, { flatShading: false, roughness: .35 }); for (let k = 0; k < 34; k++) { const y = -k * .028, r = .32 * (1 - k / 40); const u = sombra(new THREE.Mesh(new THREE.SphereGeometry(.12, AC ? 24 : 12, AC ? 16 : 8), mu)); const a = k * 2.4; u.position.set(Math.cos(a) * r * hs(k + 3), y, Math.sin(a) * r * hs(k + 3)); UVAS.add(u); }
  const ca = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .35, 5), M(0x5a7a2a)); ca.position.y = .18; UVAS.add(ca); }
// cacos e gotas do estouro (fala 9)
const CACOS = [...Array(14)].map((_, k) => { const g = new THREE.SphereGeometry(1, 8, 6, hs(k) * 6, .7 + hs(k + 1) * .5, .4 + hs(k + 2) * 1.8, .5 + hs(k + 3) * .4);
  const m = sombra(new THREE.Mesh(g, AC ? AC.mat.couro(0x5a3820, { side: THREE.DoubleSide }) : new THREE.MeshStandardMaterial({ color: 0x4a2e1a, roughness: .9, flatShading: true, side: THREE.DoubleSide }))); m.scale.set(RX, RY, RZ); m.visible = false; add(m);
  const d = V(hs(k + 20) - .5, .6 + hs(k + 21) * .8, hs(k + 22) - .2).normalize(); m.userData = { v: d.multiplyScalar(3 + hs(k + 23) * 3), w: V(hs(k + 24) * 6, hs(k + 25) * 6, hs(k + 26) * 6) }; return m; });
const GOTAS = [...Array(160)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.05 + hs(k + 7) * .05, AC ? 12 : 6, AC ? 8 : 5), AC ? AC.mat.liquido(0x6a1230, { emissive: 0x2a0410 }) : new THREE.MeshStandardMaterial({ color: 0x7a1838, roughness: .2, emissive: 0x2a0410 })); m.visible = false; add(m);
  const d = V(hs(k + 30) - .5, .3 + hs(k + 31) * .9, hs(k + 32) - .25).normalize(); m.userData = { v: d.multiplyScalar(2.5 + hs(k + 33) * 4.5) }; return m; });
const POCA = new THREE.Mesh(new THREE.CircleGeometry(1, 40), AC ? AC.mat.liquido(0x2a030c, { emissive: 0x1a0208, roughness: .08, clearcoat: .7, envMapIntensity: .45 }) : new THREE.MeshStandardMaterial({ color: 0x5a0c24, roughness: .15, emissive: 0x200410 })); POCA.rotation.x = -Math.PI / 2; POCA.position.set(0, MESA_Y + .006, .2); add(POCA);
const POCA2 = POCA.clone(); POCA2.position.set(.8, PISO_Y + .01, 2.6); add(POCA2);
// pergaminho com a referência (fala 11)
const PERG = new THREE.Group(); add(PERG);
const PERG_CV = document.createElement('canvas'); PERG_CV.width = 1024; PERG_CV.height = 512;
const pergTex = new THREE.CanvasTexture(PERG_CV); pergTex.colorSpace = THREE.SRGBColorSpace; let pergFeito = false;
const desenhaPerg = () => { if (pergFeito) return; pergFeito = true; const x = PERG_CV.getContext('2d'); x.fillStyle = '#ecdcb4'; x.fillRect(0, 0, 1024, 512);
  for (let k = 0; k < 400; k++) { x.fillStyle = `rgba(140,100,50,${hs(k) * .12})`; x.fillRect(hs(k + 1) * 1024, hs(k + 2) * 512, 3 + hs(k + 3) * 20, 2 + hs(k + 4) * 8); }
  x.fillStyle = '#3a2210'; x.textAlign = 'center'; x.font = '900 120px Int'; x.fillText('MARCOS 2:18-22', 512, 210); x.font = 'italic 700 46px Int'; x.fillText('"Vinho novo em odres novos."', 512, 330); pergTex.needsUpdate = true; };
const PERG_F = new THREE.Mesh(new THREE.PlaneGeometry(4, 2), new THREE.MeshStandardMaterial({ map: pergTex, roughness: .9, side: THREE.DoubleSide })); PERG.add(PERG_F);
const ROLOS = [-1, 1].map(s => { const r = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, 2.3, 12), AC ? AC.mat.madeira(0x8a5a34) : M(0x8a5a34))); PERG.add(r); r.userData.s = s; return r; });
// poeira dourada do final e do "jeito velho" virando pó
const PO = [...Array(80)].map((_, k) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.04 + hs(k + 3) * .04, 0), new THREE.MeshBasicMaterial({ color: k % 3 ? 0xffd88a : 0x9a6a40, transparent: true, opacity: 0 })); add(m); return m; });
// ---- VISUAL_ALTO (08/12): lamparina com sombra no odre, feixe de janela com poeira, sombra de contato, reflexo da adega no vinho ----
let PRAT = null;
if (AC) {
  LAMP.remove(LUZ_L); PRAT = AC.pratica(LAMP, CHAMA.position.clone().add(V(0, .08, 0)), 0xff9a3a, 1, V(3.3, ODRE_Y - MESA_Y, 1.3));
  CHAMA.material.color.setHex(0xffd070); AC.suavizar(LAMP); AC.suavizar(JARRO); AC.suavizar(OD.G); AC.suavizar(OD2.G);
  AC.raio(V(-8.5, 8.5, 2.5), V(-.5, MESA_Y - .5, 0), .6, 3.2, 0xdfe8ff, .28, MUNDO);
  AC.poeira(500, V(-3, 1.5, .5), V(9, 7, 5), 0xfff0d8, MUNDO);
  [OD, OD2].forEach(o => AC.contato(o.G, V(0, -RY * .97, 0), RX * 1.25, RZ * 1.15, .7));
  AC.contato(JARRO, V(0, .01, 0), .8, .8, .5);
  AC.ambiente(V(0, 0, 3), [OD.G, OD2.G, JARRO], 1);
}
