// ---------- OLHO (cena escrita à mão, 01/12) · olho gigante em corte flutuando num vazio azul-petróleo, ipê amarelo sendo visto ----------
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
// ---- MUNDO DESTE VÍDEO: vazio azul-petróleo, luz fria de estúdio, poeira de luz ----
const DOMO_CEU = ceuDomo([[-1, 0x031a20], [-.2, 0x06303a], [.15, 0x0b4a56], [.6, 0x073540], [1, 0x021418]], 0x08343e);
S.fog.near = 40; S.fog.far = 140; sol.color.setHex(0xfff4e0); sol.intensity = 2.4; sol.position.set(-6, 12, 10); hemi.color.setHex(0xbfefff); hemi.groundColor.setHex(0x0a3038); hemi.intensity = 1.25; R.toneMappingExposure = 1.1;
Object.assign(sol.shadow.camera, { left: -14, right: 14, top: 16, bottom: -14 }); sol.shadow.camera.updateProjectionMatrix();
const LUZ_AZ = new THREE.PointLight(0x5ae0ff, 40, 40); LUZ_AZ.position.set(6, -2, 8); S.add(LUZ_AZ);
const POEIRA = [...Array(90)].map((_, k) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.06 + hs(k) * .06, 0), new THREE.MeshBasicMaterial({ color: 0xbff6ff, transparent: true, opacity: .5 }));
  m.userData = { x: (hs(k + 1) - .5) * 50, y: (hs(k + 2) - .5) * 40, z: -6 - hs(k + 3) * 30, v: .1 + hs(k + 4) * .3 }; S.add(m); return m; });
const NUVENS = [];
// ---- o ipê amarelo numa ilhota de grama (o que o olho está vendo) ----
const IPE = new THREE.Group(); IPE.position.set(-5.0, 7.6, -3); add(IPE);
{ const ilha = sombra(new THREE.Mesh(new THREE.CylinderGeometry(2.2, 1.2, 1.1, 9), M(0x8a5a32))); ilha.position.y = -.55; IPE.add(ilha);
  const gr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(2.25, 2.2, .25, 9), M(0x5fae3e))); gr.position.y = .05; IPE.add(gr);
  const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.16, .26, 2.2, 7), M(0x5a3a22))); tr.position.y = 1.2; IPE.add(tr);
  [[-.5, 2.1, .6], [.55, 2.25, -.5]].forEach(([x, y, r]) => { const g = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.06, .1, 1.1, 6), M(0x5a3a22))); g.position.set(x * .6, y, 0); g.rotation.z = r; IPE.add(g); });
  const MF = M(0xffd21f, { emissive: 0xffb000, emissiveIntensity: .15 }), MF2 = M(0xffe866);
  [[0, 3.3, 0, 1.25], [-1.0, 2.9, .2, .9], [1.0, 2.95, -.1, .95], [-.3, 3.9, -.2, .8], [.5, 3.7, .4, .75]].forEach(([x, y, z, r], k) => { const b = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), k % 2 ? MF2 : MF)); b.position.set(x, y, z); IPE.add(b); }); }

// ---- o olho (eixo local: +y = frente, -y = fundo). Corte: metade de trás (z<0) fica, a da frente some ----
const OLHO = new THREE.Group(); OLHO.rotation.z = .55; add(OLHO);
const R_OLHO = 3;
const MAT_ESC = new THREE.MeshStandardMaterial({ color: 0xf6f1ea, roughness: .45, side: THREE.DoubleSide });
const MAT_ESC_IN = new THREE.MeshStandardMaterial({ color: 0x7a2a3a, roughness: .7, side: THREE.BackSide });
const ESCLERA = sombra(new THREE.Mesh(new THREE.SphereGeometry(R_OLHO, 56, 40, Math.PI, Math.PI, .44, Math.PI - .44), MAT_ESC)); OLHO.add(ESCLERA);
const CORO = new THREE.Mesh(new THREE.SphereGeometry(R_OLHO - .08, 56, 40, Math.PI, Math.PI, .55, Math.PI - .55), MAT_ESC_IN); OLHO.add(CORO);
// borda do corte (anel grosso pra ler a espessura)
{ const a0 = Math.PI / 2 + .44, a1 = Math.PI / 2 - .44 + Math.PI * 2, sh = new THREE.Shape(); sh.absarc(0, 0, R_OLHO, a0, a1, false); sh.absarc(0, 0, R_OLHO - .14, a1, a0, true);
  const b = new THREE.Mesh(new THREE.ShapeGeometry(sh, 64), new THREE.MeshStandardMaterial({ color: 0xe8d8cc, roughness: .6, side: THREE.DoubleSide })); b.position.z = .001; OLHO.add(b); }
// metade da frente (aparece só na vista de frente)
const MAT_ESC_F = new THREE.MeshStandardMaterial({ color: 0xf6f1ea, roughness: .45, transparent: true, opacity: 0 });
const ESCLERA_F = new THREE.Mesh(new THREE.SphereGeometry(R_OLHO, 56, 40, 0, Math.PI, .44, Math.PI - .44), MAT_ESC_F); OLHO.add(ESCLERA_F);
// gel (humor vítreo) transparente
const MAT_GEL = new THREE.MeshStandardMaterial({ color: 0x9fe8ff, transparent: true, opacity: .18, roughness: .1, depthWrite: false, side: THREE.DoubleSide });
const GEL = new THREE.Mesh(new THREE.SphereGeometry(R_OLHO - .16, 40, 28, Math.PI, Math.PI), MAT_GEL); OLHO.add(GEL);
// retina (fundo, laranja-rosado com células)
const MAT_RET = new THREE.MeshStandardMaterial({ color: 0xff9a6a, roughness: .6, emissive: 0xff5a2a, emissiveIntensity: 0, side: THREE.DoubleSide });
const RETINA = new THREE.Mesh(new THREE.SphereGeometry(R_OLHO - .2, 56, 40, Math.PI, Math.PI, Math.PI * .42, Math.PI * .58), MAT_RET); OLHO.add(RETINA);
const CELULAS = [...Array(70)].map((_, k) => { const th = Math.PI * (.45 + .53 * hs(k + 11)), ph = Math.PI * (1.02 + .96 * hs(k + 31)), r = R_OLHO - .26;
  const m = new THREE.Mesh(new THREE.CapsuleGeometry(.035, .14, 3, 6), new THREE.MeshStandardMaterial({ color: 0xffe0a0, emissive: 0xffc040, emissiveIntensity: 0 }));
  const p = V(-r * Math.cos(ph) * Math.sin(th), r * Math.cos(th), r * Math.sin(ph) * Math.sin(th)); m.position.copy(p); m.lookAt(0, 0, 0); m.rotateX(Math.PI / 2); OLHO.add(m); return m; });
// córnea (janela transparente na frente)
const MAT_COR = new THREE.MeshStandardMaterial({ color: 0xbff4ff, transparent: true, opacity: .45, roughness: .05, metalness: .1, emissive: 0x40c8ff, emissiveIntensity: 0, side: THREE.DoubleSide, depthWrite: false });
const CORNEA = new THREE.Mesh(new THREE.SphereGeometry(1.55, 40, 20, 0, Math.PI * 2, 0, .95), MAT_COR); CORNEA.position.y = 1.75; OLHO.add(CORNEA);
const CORNEA_BORDA = new THREE.Mesh(new THREE.TorusGeometry(1.26, .05, 8, 48), new THREE.MeshBasicMaterial({ color: 0x7fe0ff })); CORNEA_BORDA.rotation.x = Math.PI / 2; CORNEA_BORDA.position.y = 2.66; OLHO.add(CORNEA_BORDA);
// íris (anel colorido com raios) e pupila (o furo)
const irisTex = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'); const g = x.createRadialGradient(128, 128, 20, 128, 128, 128);
  g.addColorStop(0, '#3a2a10'); g.addColorStop(.35, '#7a5a1a'); g.addColorStop(.6, '#3f8a5a'); g.addColorStop(.92, '#1f5a46'); g.addColorStop(1, '#0a2a20'); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 140; k++) { const a = k / 140 * Math.PI * 2 + hs(k) * .05; x.strokeStyle = `rgba(${k % 3 ? '255,220,140' : '20,40,20'},${.15 + hs(k + 9) * .25})`; x.lineWidth = 1 + hs(k + 3) * 2; x.beginPath(); x.moveTo(128 + Math.cos(a) * 30, 128 + Math.sin(a) * 30); x.lineTo(128 + Math.cos(a) * 122, 128 + Math.sin(a) * 122); x.stroke(); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const IRIS = new THREE.Group(); IRIS.position.y = 2.42; OLHO.add(IRIS);
const MAT_IRIS = new THREE.MeshStandardMaterial({ map: irisTex, roughness: .5, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: irisTex, emissiveIntensity: .15 });
let irisMesh = null; const setPupila = r => { if (irisMesh && irisMesh.userData.r === r) return; if (irisMesh) { IRIS.remove(irisMesh); irisMesh.geometry.dispose(); }
  const g = new THREE.RingGeometry(r, 1.28, 64, 1); const uv = g.attributes.uv, p = g.attributes.position; for (let k = 0; k < p.count; k++) uv.setXY(k, .5 + p.getX(k) / 2.56, .5 + p.getY(k) / 2.56);
  irisMesh = new THREE.Mesh(g, MAT_IRIS); irisMesh.rotation.x = -Math.PI / 2; irisMesh.userData.r = r; IRIS.add(irisMesh); };
setPupila(.42);
const PUPILA = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ color: 0x020202 })); PUPILA.rotation.x = -Math.PI / 2; PUPILA.position.y = -.02; IRIS.add(PUPILA);
const BRILHO_P = new THREE.Mesh(new THREE.CircleGeometry(.12, 16), new THREE.MeshBasicMaterial({ color: 0xffffff })); BRILHO_P.rotation.x = -Math.PI / 2; BRILHO_P.position.set(.3, .05, -.3); IRIS.add(BRILHO_P);
// cristalino (lente mole) + músculos ciliares
const MAT_LENTE = new THREE.MeshStandardMaterial({ color: 0xe8fbff, transparent: true, opacity: .7, roughness: .05, emissive: 0x80e0ff, emissiveIntensity: .1 });
const LENTE = sombra(new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24), MAT_LENTE)); LENTE.position.y = 1.85; OLHO.add(LENTE);
const MAT_MUSC = new THREE.MeshStandardMaterial({ color: 0xd8606a, roughness: .6, emissive: 0xff3030, emissiveIntensity: 0 });
const MUSCULOS = [-1, 1].map(s => { const m = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.16, .5, 4, 8), MAT_MUSC)); m.rotation.z = Math.PI / 2; OLHO.add(m); m.userData.s = s; return m; });
const FIBRAS = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, 1, 4), new THREE.MeshBasicMaterial({ color: 0xffd8c0 })); m.rotation.z = Math.PI / 2; OLHO.add(m); m.userData.s = s; return m; });
// nervo óptico (cabo) e cérebro
const C_NERVO = new THREE.CatmullRomCurve3([V(.55, -2.75, -.3), V(.75, -3.7, -.3), V(1.2, -4.8, -.4), V(2.0, -5.7, -.6)]);
const MAT_NERVO = new THREE.MeshStandardMaterial({ color: 0xf2d8a8, roughness: .5, emissive: 0xffd060, emissiveIntensity: 0 });
const NERVO = sombra(new THREE.Mesh(new THREE.TubeGeometry(C_NERVO, 60, .36, 12, false), MAT_NERVO)); OLHO.add(NERVO);
const PONTO_CEGO = new THREE.Mesh(new THREE.CircleGeometry(.38, 24), new THREE.MeshBasicMaterial({ color: 0x1a0a0a, transparent: true, opacity: .9, side: THREE.DoubleSide })); PONTO_CEGO.position.set(.55, -2.74, -.3); PONTO_CEGO.rotation.x = Math.PI / 2; OLHO.add(PONTO_CEGO);
const ANEL_CEGO = new THREE.Mesh(new THREE.RingGeometry(.45, .6, 32), new THREE.MeshBasicMaterial({ color: 0xff3a3a, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })); ANEL_CEGO.position.set(.55, -2.6, .1); OLHO.add(ANEL_CEGO);
const CEREBRO = new THREE.Group(); CEREBRO.position.set(3.1, -6.6, -1.0); OLHO.add(CEREBRO);
const MAT_CER = new THREE.MeshStandardMaterial({ color: 0xf5a8b8, roughness: .55, emissive: 0xff6090, emissiveIntensity: 0 });
{ for (let k = 0; k < 14; k++) { const b = sombra(new THREE.Mesh(new THREE.SphereGeometry(.7 + hs(k + 40) * .35, 16, 12), MAT_CER)); b.position.set((hs(k + 1) - .5) * 2.6, (hs(k + 2) - .5) * 1.6, (hs(k + 3) - .5) * 1.4); CEREBRO.add(b); }
  const sulco = new THREE.MeshStandardMaterial({ color: 0xd8788c, roughness: .7 });
  for (let k = 0; k < 9; k++) { const c = new THREE.Mesh(new THREE.TorusGeometry(.6 + hs(k + 60) * .5, .06, 6, 20, Math.PI * (.6 + hs(k + 61) * .6)), sulco); c.position.set((hs(k + 62) - .5) * 2.2, (hs(k + 63) - .5) * 1.2, .9 + hs(k) * .3); c.rotation.z = hs(k + 64) * 6; CEREBRO.add(c); } }
// telinha "o que o cérebro mostra" (balão) com o ipê em pé, de cabeça pra baixo, ou com buraco
const telaTex = (inv, buraco) => { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const x = cv.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#8fe0ff'); g.addColorStop(1, '#d8f6ff'); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  x.save(); if (inv) { x.translate(128, 128); x.rotate(Math.PI); x.translate(-128, -128); }
  x.fillStyle = '#5fae3e'; x.fillRect(0, 200, 256, 56); x.fillStyle = '#5a3a22'; x.fillRect(118, 120, 20, 84);
  [[128, 92, 54], [86, 110, 38], [170, 108, 40], [116, 62, 34], [148, 70, 32]].forEach(([cx, cy, r]) => { x.fillStyle = '#ffd21f'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); });
  x.restore(); if (buraco) { x.fillStyle = '#101010'; x.beginPath(); x.arc(150, 120, 30, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; };
const TEX_TELA = { reta: telaTex(false, false), inv: telaTex(true, false), buraco: telaTex(false, true) };
const TELA = new THREE.Group(); TELA.position.set(2.6, -6.9, 1.6); add(TELA);
const MAT_TELA = new THREE.MeshBasicMaterial({ map: TEX_TELA.reta, transparent: true, opacity: 0 });
{ const moldura = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 3.3), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 })); moldura.position.z = -.01; TELA.add(moldura); TELA.userData.moldura = moldura;
  const q = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), MAT_TELA); TELA.add(q); }
// imagem invertida do ipê dentro do olho, encostada na retina (3D pequeno, de cabeça pra baixo)
const MINI = new THREE.Group(); OLHO.add(MINI);
{ const tr = new THREE.Mesh(new THREE.CylinderGeometry(.04, .06, .5, 6), M(0x5a3a22)); tr.position.y = .3; MINI.add(tr);
  [[0, .75, .3], [-.25, .65, .22], [.25, .66, .22], [0, .95, .2]].forEach(([x, y, r]) => { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), M(0xffd21f, { emissive: 0xffb000, emissiveIntensity: .3 })); b.position.set(x, y, 0); MINI.add(b); });
  const gr = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, .06, 10), M(0x5fae3e)); MINI.add(gr); }
// segundo olho (fala 12)
const OLHO2 = new THREE.Group(); add(OLHO2);
{ const e = sombra(new THREE.Mesh(new THREE.SphereGeometry(1.4, 32, 24), M(0xf6f1ea, { flatShading: false, roughness: .4 }))); OLHO2.add(e);
  const ir = new THREE.Mesh(new THREE.CircleGeometry(.6, 32), new THREE.MeshStandardMaterial({ map: irisTex })); ir.position.z = 1.36; OLHO2.add(ir);
  const pu = new THREE.Mesh(new THREE.CircleGeometry(.22, 24), new THREE.MeshBasicMaterial({ color: 0x020202 })); pu.position.z = 1.37; OLHO2.add(pu); }
// raios de luz (tubos finos que acendem) e fótons andando
const MAT_RAIO = c => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, depthWrite: false });
const raio = (pts, c) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0), 40, .045, 6, false), MAT_RAIO(c)); add(m); return m; };
const FOTONS = [...Array(60)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.08, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff2a0 })); add(m); return m; });
const BRILHOS = [...Array(14)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.1, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
// objeto de perto (livro aberto) pra fala do cristalino
const LIVRO = new THREE.Group(); LIVRO.position.set(-.5, 3.7, 2.2); add(LIVRO);
{ [-1, 1].forEach(s => { const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.9, .06, 1.2), M(0xfaf6ee))); p.position.x = s * .46; p.rotation.z = s * -.15; LIVRO.add(p); });
  const capa = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.95, .04, 1.3), M(0xd84a3a))); capa.position.y = -.06; LIVRO.add(capa); LIVRO.rotation.set(.9, 0, .55); }
