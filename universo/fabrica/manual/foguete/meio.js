// ---------- FOGUETE (cena escrita à mão, 30/11) · base de lançamento à beira-mar ao amanhecer → espaço escuro com a Terra azul ----------
chao.visible = false; R.toneMappingExposure = 1.08;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = (m, g = MUNDO) => { g.add(m); return m; };
const caixa = (x0, x1, y0, y1, z0, z1, mat, g = MUNDO) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.add(m); return m; };
// ---- céu do amanhecer: esfera com degradê (laranja no horizonte, roxo em cima) ----
const ceuC = document.createElement('canvas'); ceuC.width = 4; ceuC.height = 512; { const x = ceuC.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#1b1440'); g.addColorStop(.35, '#4a2a6e'); g.addColorStop(.47, '#b8577a'); g.addColorStop(.5, '#ff9a4a'); g.addColorStop(.53, '#ffcf7a'); g.addColorStop(1, '#3a2a4a'); x.fillStyle = g; x.fillRect(0, 0, 4, 512); }
const ceuT = new THREE.CanvasTexture(ceuC); ceuT.colorSpace = THREE.SRGBColorSpace;
const MAT_CEU = new THREE.MeshBasicMaterial({ map: ceuT, side: THREE.BackSide, fog: false, transparent: true });
const CEU_ESF = new THREE.Mesh(new THREE.SphereGeometry(180, 32, 24), MAT_CEU); S.add(CEU_ESF);
S.background = new THREE.Color(0x05060f); S.fog = new THREE.Fog(0xd08a7a, 60, 170);
const ESTRELAS = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([...Array(900)].flatMap((_, k) => { const a = hs(k) * Math.PI * 2, e = (hs(k + 900) - .3) * 1.6, r = 150; return [Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r, Math.sin(a) * Math.cos(e) * r]; }), 3)),
  new THREE.PointsMaterial({ color: 0xffffff, size: .7, transparent: true, opacity: 0, fog: false })); S.add(ESTRELAS);
// ---- chão da base (sobe e desce junto: SOLO) ----
const SOLO = new THREE.Group(); MUNDO.add(SOLO);
{ const mar = new THREE.Mesh(new THREE.PlaneGeometry(400, 200), new THREE.MeshStandardMaterial({ color: 0x5a4f8a, roughness: .15, metalness: .5 })); mar.rotation.x = -Math.PI / 2; mar.position.set(0, -1.4, -110); SOLO.add(mar);
  const areia = new THREE.Mesh(new THREE.PlaneGeometry(400, 30), M(0xd9b98a)); areia.rotation.x = -Math.PI / 2; areia.position.set(0, -1.38, 0); areia.receiveShadow = true; SOLO.add(areia);
  const sol = new THREE.Mesh(new THREE.CircleGeometry(9, 40), new THREE.MeshBasicMaterial({ color: 0xffd27a, fog: false })); sol.position.set(25, 2, -170); SOLO.add(sol); }
const MAT_CONC = M(0xb4b0a8);
caixa(-4, 4, -1.4, -.8, -3, 3, MAT_CONC, SOLO); caixa(-.9, .9, -1.39, -.79, -.9, .9, M(0x2a2420), SOLO);              // plataforma e fosso das chamas
caixa(-4, 4, -1.4, -1.1, 2.9, 3.1, M(0xe0c040), SOLO);
// torre de lançamento (treliça vermelha) com braços
const MAT_TORRE = M(0xc0392b, { metalness: .4, roughness: .5 });
{ const xT = -2.1; [[-.4, -.4], [.4, -.4], [-.4, .4], [.4, .4]].forEach(([dx, dz]) => caixa(xT + dx - .05, xT + dx + .05, -.8, 9.6, dz - .05, dz + .05, MAT_TORRE, SOLO));
  for (let k = 0; k < 14; k++) { const y = -.6 + k * .72; caixa(xT - .45, xT + .45, y, y + .05, -.45, -.38, MAT_TORRE, SOLO); caixa(xT - .45, xT + .45, y, y + .05, .38, .45, MAT_TORRE, SOLO); caixa(xT - .45, xT - .38, y, y + .05, -.45, .45, MAT_TORRE, SOLO); caixa(xT + .38, xT + .45, y, y + .05, -.45, .45, MAT_TORRE, SOLO);
    const d = new THREE.Mesh(new THREE.BoxGeometry(.04, 1, .04), MAT_TORRE); d.position.set(xT, y + .36, .42); d.rotation.z = k % 2 ? .9 : -.9; SOLO.add(d); }
  caixa(xT + .4, -.55, 6.3, 6.42, -.12, .12, MAT_TORRE, SOLO); caixa(xT + .4, -.55, 3.2, 3.32, -.12, .12, MAT_TORRE, SOLO); }
// prédio de montagem e tanques da base, ao fundo
caixa(-16, -9, -1.4, 8, -16, -10, M(0xd8d2c8), SOLO); [[9, -12], [12, -13]].forEach(([x, z]) => { const t = sombra(new THREE.Mesh(new THREE.SphereGeometry(1.6, 18, 12), M(0xeeeae2))); t.position.set(x, .4, z); SOLO.add(t); });
const NUVENS = [...Array(7)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 5; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1 + hs(k * 7 + q) * .8, 1), M(0xffc7b0, { roughness: 1 })); b.position.set(q * 1.3 - 2.6, hs(k + q) * .6, hs(q * 3 + k) * .8); g.add(b); }
  g.position.set(-25 + k * 8, 12 + hs(k) * 6, -24 - hs(k + 4) * 8); SOLO.add(g); return g; });
// ---- foguete em corte (metade de trás da casca; tanques à mostra) ----
const RF = .5;
const FOGUETE = new THREE.Group(); MUNDO.add(FOGUETE);
const EST1 = new THREE.Group(), EST2 = new THREE.Group(); FOGUETE.add(EST1); FOGUETE.add(EST2);
const MAT_CASCA = new THREE.MeshStandardMaterial({ color: 0xf4f2ee, roughness: .45, side: THREE.DoubleSide }), MAT_PRETO = new THREE.MeshStandardMaterial({ color: 0x2a2b30, roughness: .5, side: THREE.DoubleSide });
const casca = (y0, y1, mat, g, r = RF) => { const m = sombra(new THREE.Mesh(new THREE.CylinderGeometry(r, r, y1 - y0, 32, 1, true, Math.PI / 2, Math.PI), mat)); m.position.y = (y0 + y1) / 2; g.add(m);
  [-1, 1].forEach(s => { const b = new THREE.Mesh(new THREE.BoxGeometry(.04, y1 - y0, .02), M(0xd0d0d0)); b.position.set(s * (r - .01), (y0 + y1) / 2, 0); g.add(b); }); return m; };
casca(0, 4.4, MAT_CASCA, EST1); casca(4.4, 4.75, MAT_PRETO, EST1); casca(4.75, 6.6, MAT_CASCA, EST2);
// tanques: parede de vidro fosco + líquido que enche
const MAT_LOX = new THREE.MeshStandardMaterial({ color: 0x4aa8ff, emissive: 0x2a78d0, emissiveIntensity: .35, roughness: .2, side: THREE.DoubleSide });
const MAT_RP = new THREE.MeshStandardMaterial({ color: 0xff8a2a, emissive: 0xd05a10, emissiveIntensity: .35, roughness: .2, side: THREE.DoubleSide });
const MAT_TQ = new THREE.MeshStandardMaterial({ color: 0xd8dde2, roughness: .3, metalness: .5, side: THREE.DoubleSide, emissive: 0xffa21f, emissiveIntensity: 0 });
const tanque = (y0, y1, matL, g) => { const r = RF - .07; const w = new THREE.Mesh(new THREE.CylinderGeometry(r, r, y1 - y0, 28, 1, true, Math.PI / 2, Math.PI), MAT_TQ); w.position.y = (y0 + y1) / 2; g.add(w);
  [y0, y1].forEach(y => { const c = new THREE.Mesh(new THREE.CircleGeometry(r, 28, 0, Math.PI), MAT_TQ); c.rotation.x = -Math.PI / 2; c.rotation.z = Math.PI; c.position.y = y; g.add(c); });
  const liq = new THREE.Mesh(new THREE.CylinderGeometry(r - .03, r - .03, 1, 28, 1, false, Math.PI / 2, Math.PI), matL); g.add(liq); liq.userData = { y0, h: y1 - y0 - .04 }; return liq; };
const LIQ1 = [tanque(.45, 2.25, MAT_RP, EST1), tanque(2.4, 4.25, MAT_LOX, EST1)], LIQ2 = [tanque(4.85, 5.6, MAT_RP, EST2), tanque(5.7, 6.5, MAT_LOX, EST2)];
// canos dos tanques até a câmara de queima
const MAT_CANO = M(0x9aa0a6, { metalness: .7, roughness: .3 });
const cano = (pts, g) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, .035, 6), MAT_CANO); g.add(m); return m; };
cano([V(-.15, 2.4, -.2), V(-.3, 1.4, -.25), V(-.12, .3, -.15)], EST1); cano([V(.15, .45, -.2), V(.1, .3, -.15)], EST1);
cano([V(-.15, 5.7, -.2), V(-.3, 5.2, -.25), V(-.08, 4.62, -.12)], EST2); cano([V(.15, 4.85, -.2), V(.08, 4.62, -.12)], EST2);
// motores: câmara + bocal (sino)
const MAT_MOTOR = M(0x5a5f66, { metalness: .8, roughness: .3, flatShading: false, emissive: 0xffa21f, emissiveIntensity: 0 });
const motor = (y, esc, g) => { const m = new THREE.Group(); m.position.y = y; g.add(m); const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.17, .17, .3, 16), MAT_MOTOR)); c.position.y = .1; m.add(c);
  const b = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.09, .4, .6, 24, 1, true), MAT_MOTOR)); b.material.side = THREE.DoubleSide; b.position.y = -.35; m.add(b); m.scale.setScalar(esc); return m; };
const MOTOR1 = motor(.05, 1, EST1), MOTOR2 = motor(4.6, .75, EST2);
const chama = esc => { const g = new THREE.Group(); const a = new THREE.Mesh(new THREE.ConeGeometry(.36, 2.2, 18, 1, true), new THREE.MeshBasicMaterial({ color: 0xffb03a, transparent: true, opacity: .9, side: THREE.DoubleSide, depthWrite: false }));
  a.rotation.x = Math.PI; a.position.y = -1.1; g.add(a); const b = new THREE.Mesh(new THREE.ConeGeometry(.2, 1.4, 14, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff2c0, transparent: true, opacity: .95, depthWrite: false })); b.rotation.x = Math.PI; b.position.y = -.7; g.add(b);
  g.scale.setScalar(esc); g.visible = false; return g; };
const CHAMA1 = chama(1); CHAMA1.position.y = -.64; MOTOR1.add(CHAMA1); const CHAMA2 = chama(1); CHAMA2.position.y = -.64; MOTOR2.add(CHAMA2);
// coifa (inteira, duas metades que abrem) e a carga (satélite)
const MAT_COIFA = M(0xf4f2ee, { roughness: .4, flatShading: false, side: THREE.DoubleSide, emissive: 0xffa21f, emissiveIntensity: 0 });
const COIFA = [0, 1].map(k => { const g = new THREE.Group(); g.position.set(k ? RF : -RF, 6.6, 0); EST2.add(g); const t0 = k ? 0 : Math.PI;
  const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(RF + .02, RF + .02, 1.1, 24, 1, true, t0, Math.PI), MAT_COIFA)); c.position.set(k ? -RF : RF, .55, 0); g.add(c);
  const p = sombra(new THREE.Mesh(new THREE.ConeGeometry(RF + .02, 1.1, 24, 1, true, t0, Math.PI), MAT_COIFA)); p.position.set(k ? -RF : RF, 1.65, 0); g.add(p); return g; });
const SAT = new THREE.Group(); SAT.position.y = 7.25; EST2.add(SAT);
const MAT_OURO = M(0xd9a838, { metalness: .8, roughness: .3, emissive: 0xffa21f, emissiveIntensity: 0 }); caixa(-.25, .25, -.3, .3, -.25, .25, MAT_OURO, SAT);
const PAINEIS = [-1, 1].map(s => { const g = new THREE.Group(); g.position.x = s * .25; SAT.add(g); const m = new THREE.Mesh(new THREE.BoxGeometry(1.2, .5, .03), new THREE.MeshStandardMaterial({ color: 0x2a3f8a, metalness: .6, roughness: .2, emissive: 0x1a2a6a, emissiveIntensity: .4 }));
  m.position.x = s * .6; g.add(m); return g; });
{ const a = new THREE.Mesh(new THREE.CylinderGeometry(.01, .01, .4, 6), M(0xcccccc)); a.position.y = .5; SAT.add(a); const d = new THREE.Mesh(new THREE.ConeGeometry(.15, .1, 14, 1, true), M(0xeeeeee, { side: THREE.DoubleSide })); d.position.y = .7; d.rotation.x = Math.PI; SAT.add(d); }
// ---- avião (fala 0), balão (fala 3), ar, fumaça, partículas da mistura ----
const AVIAO = new THREE.Group(); { const f = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.16, 1.2, 4, 10), M(0xf2f2f2))); f.rotation.z = Math.PI / 2; AVIAO.add(f);
  caixa(-.15, .2, -.03, .03, -.9, .9, M(0xdadada), AVIAO); caixa(-.75, -.55, 0, .35, -.03, .03, M(0x2f6fd0), AVIAO); caixa(-.75, -.55, -.02, .02, -.3, .3, M(0xdadada), AVIAO);
  [-.45, .45].forEach(z => { const e = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .3, 10), M(0x777777))); e.rotation.z = Math.PI / 2; e.position.set(-.02, -.1, z); AVIAO.add(e); }); } AVIAO.scale.setScalar(1.5); add(AVIAO);
const AR = [...Array(140)].map((_, k) => add(new THREE.Mesh(new THREE.SphereGeometry(.04, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7 }))));
const BALAO = new THREE.Group(); { const b = new THREE.Mesh(new THREE.SphereGeometry(.38, 18, 14), M(0xff4f8a, { flatShading: false, roughness: .3 })); b.scale.y = 1.2; BALAO.add(b); const n = new THREE.Mesh(new THREE.ConeGeometry(.08, .16, 10), M(0xff4f8a)); n.position.y = -.48; n.rotation.x = Math.PI; BALAO.add(n); } add(BALAO);
const FUMACA = [...Array(40)].map((_, k) => add(new THREE.Mesh(new THREE.IcosahedronGeometry(.5 + hs(k) * .5, 1), new THREE.MeshStandardMaterial({ color: 0xf0e8e4, roughness: 1, transparent: true, opacity: .85 }))));
const MISTURA = [...Array(40)].map((_, k) => add(new THREE.Mesh(new THREE.SphereGeometry(.035, 6, 4), new THREE.MeshBasicMaterial({ color: k % 2 ? 0x4aa8ff : 0xff8a2a }))));
// ---- espaço: Terra grande no horizonte e o esquema da órbita (x = 30) ----
const terraC = document.createElement('canvas'); terraC.width = 512; terraC.height = 256; { const x = terraC.getContext('2d'); x.fillStyle = '#1d5fb8'; x.fillRect(0, 0, 512, 256);
  for (let k = 0; k < 26; k++) { x.fillStyle = k % 3 ? '#3f9a4a' : '#b89a5a'; x.beginPath(); x.ellipse(hs(k) * 512, 40 + hs(k + 3) * 176, 20 + hs(k + 5) * 50, 12 + hs(k + 7) * 30, hs(k + 9) * 3, 0, 6.3); x.fill(); }
  x.fillStyle = 'rgba(255,255,255,.75)'; for (let k = 0; k < 40; k++) { x.beginPath(); x.ellipse(hs(k + 50) * 512, hs(k + 60) * 256, 15 + hs(k + 70) * 40, 4 + hs(k + 80) * 6, hs(k + 90), 0, 6.3); x.fill(); } }
const terraT = new THREE.CanvasTexture(terraC); terraT.colorSpace = THREE.SRGBColorSpace;
const MAT_TERRA = new THREE.MeshStandardMaterial({ map: terraT, roughness: .7, emissive: 0x123a80, emissiveIntensity: .25 });
const TERRA_G = new THREE.Mesh(new THREE.SphereGeometry(60, 64, 40), MAT_TERRA); TERRA_G.position.set(0, -66, -25); MUNDO.add(TERRA_G);
const HALO_G = new THREE.Mesh(new THREE.SphereGeometry(61.2, 64, 40), new THREE.MeshBasicMaterial({ color: 0x6ab8ff, transparent: true, opacity: .25, side: THREE.BackSide, fog: false })); TERRA_G.add(HALO_G);
const XO = 30, ESQ = new THREE.Group(); ESQ.position.set(XO, 4.5, 0); MUNDO.add(ESQ);
const TERRA_P = new THREE.Mesh(new THREE.SphereGeometry(2.4, 48, 32), MAT_TERRA); ESQ.add(TERRA_P);
TERRA_P.add(new THREE.Mesh(new THREE.SphereGeometry(2.55, 48, 32), new THREE.MeshBasicMaterial({ color: 0x6ab8ff, transparent: true, opacity: .25, side: THREE.BackSide })));
const MAT_ORB = new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, opacity: .9 }); const ANEL = new THREE.Mesh(new THREE.TorusGeometry(3.4, .025, 8, 120), MAT_ORB); ESQ.add(ANEL);
const MINI = new THREE.Group(); { const c = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .32, 10), M(0xf4f2ee)); MINI.add(c); const p = new THREE.Mesh(new THREE.ConeGeometry(.07, .14, 10), M(0xf4f2ee)); p.position.y = .23; MINI.add(p);
  const f = new THREE.Mesh(new THREE.ConeGeometry(.06, .3, 10), new THREE.MeshBasicMaterial({ color: 0xffb03a })); f.rotation.x = Math.PI; f.position.y = -.3; MINI.add(f); MINI.userData.f = f; } ESQ.add(MINI);
const TRILHA = [...Array(60)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.03, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .8 })); ESQ.add(m); return m; });
const LUZ_ESPACO = new THREE.DirectionalLight(0xffffff, 0); LUZ_ESPACO.position.set(XO + 10, 12, 10); LUZ_ESPACO.target.position.set(XO, 4, 0); S.add(LUZ_ESPACO); S.add(LUZ_ESPACO.target);
const BRILHOS = [...Array(10)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.1, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
