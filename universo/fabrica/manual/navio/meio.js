// ---------- NAVIO (cena escrita à mão, 01/12) · alto-mar ao amanhecer: mar azul-marinho, céu amarelo-claro; bloco de água cortado na frente (z = 1.4) ----------
chao.visible = false;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const box = (x0, x1, y0, y1, z0, z1, mat, g = MUNDO) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.add(m); return m; };
const P2 = (x, y) => new THREE.Vector2(x, y);
const ceuDomo = (paradas, nevoa) => { const g = new THREE.SphereGeometry(170, 40, 20), p = g.attributes.position, cs = [], c = new THREE.Color(), a = new THREE.Color();
  for (let k = 0; k < p.count; k++) { const y = p.getY(k) / 170; let j = 0; while (j < paradas.length - 2 && y > paradas[j + 1][0]) j++; const [y0, h0] = paradas[j], [y1, h1] = paradas[j + 1];
    c.setHex(h0).lerp(a.setHex(h1), cl((y - y0) / (y1 - y0))); cs.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3));
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })); m.renderOrder = -10; S.add(m);
  S.fog.color.setHex(nevoa); CEU.setHex(nevoa); S.background.setHex(nevoa); return m; };
// ---- MUNDO DESTE VÍDEO: amanhecer em alto-mar, céu amarelo-claro passando a azul-acinzentado, mar azul-marinho ----
ceuDomo([[-1, 0x0c2c48], [-.02, 0x123d5e], [0, 0xf6e7b8], [.08, 0xf3dca0], [.25, 0xc8d4d8], [.6, 0x8aa6bc], [1, 0x5a7c98]], 0xe8dcb4);
S.fog.near = 40; S.fog.far = 160; R.toneMappingExposure = 1.05;
sol.color.setHex(0xffe2a8); sol.intensity = 2.8; sol.position.set(-12, 7, 9); hemi.color.setHex(0xfff0d0); hemi.groundColor.setHex(0x1a3a5a); hemi.intensity = 1.0;
Object.assign(sol.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, far: 60 }); sol.shadow.camera.updateProjectionMatrix();
{ const g = new THREE.Mesh(new THREE.CircleGeometry(9, 32), new THREE.MeshBasicMaterial({ color: 0xfff3c8, fog: false, transparent: true, opacity: .9 })); g.position.set(-120, 8, -100); g.lookAt(0, 0, 0); S.add(g); }
// mar: plano opaco com um buraco onde fica o bloco de água cortado
const XA = 9, ZF = 1.4, ZT = -9, YF = -7.5;
const MAT_MAR = M(0x0f3d63, { roughness: .2, metalness: .25, flatShading: false });
[[-250, -XA, -250, ZF], [XA, 250, -250, ZF], [-XA, XA, -250, ZT]].forEach(([x0, x1, z0, z1]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), MAT_MAR); m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); m.receiveShadow = true; add(m); });
const MAT_AGUA = new THREE.MeshStandardMaterial({ color: 0x3aa6d8, transparent: true, opacity: .38, roughness: .1, metalness: .05, emissive: 0x0a4a6a, emissiveIntensity: .35, depthWrite: false, side: THREE.DoubleSide });
const AGUA = new THREE.Mesh(new THREE.BoxGeometry(2 * XA, -YF, ZF - ZT), MAT_AGUA); AGUA.position.set(0, YF / 2, (ZF + ZT) / 2); AGUA.renderOrder = 5; add(AGUA);
const FUNDO_MAR = new THREE.Mesh(new THREE.PlaneGeometry(2 * XA, ZF - ZT), M(0x2f6a76)); FUNDO_MAR.rotation.x = -Math.PI / 2; FUNDO_MAR.position.set(0, YF + .01, (ZF + ZT) / 2); add(FUNDO_MAR);
const ESPUMAS = [...Array(70)].map((_, k) => { const m = new THREE.Mesh(new THREE.BoxGeometry(.5 + hs(k) * .9, .03, .12), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .8 }));
  m.userData.p = V((hs(k + 1) - .5) * 60, .02, -6 - hs(k + 2) * 40); add(m); return m; });
// ---- barra de ferro (fala 0) ----
const MAT_FERRO = M(0x585d63, { metalness: .7, roughness: .45 });
const BARRA = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.3, .28, .28), MAT_FERRO)); add(BARRA);
// ---- o navio (proa para +x); metade da frente (z > 0) some nos cortes ----
const PIV = new THREE.Group(); add(PIV);                           // gira (balanço) em volta da linha d'água
const NAVIO = new THREE.Group(); PIV.add(NAVIO);                  // origem = fundo do casco
const LC = 7, MB = .9, HC = 1.35, TH = .08;
const MAT_FUNDO = M(0xb0302a, { roughness: .6 }), MAT_COSTADO = M(0x23272c, { roughness: .5 }), MAT_INT = M(0x8a8f96, { roughness: .7 }), MAT_CONVES = M(0x6b4a34, { roughness: .8 });
const extrude = (pts, mat) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(p => P2(p[0], p[1]))), { depth: LC, bevelEnabled: false }); g.rotateY(-Math.PI / 2); g.translate(LC / 2, 0, 0); return sombra(new THREE.Mesh(g, mat)); };
const metade = s => { const g = new THREE.Group(); g.scale.z = s; NAVIO.add(g);   // s = 1 (fundo, z<0) ou -1 (frente, z>0)
  g.add(extrude([[0, 0], [-.75, 0], [-MB, .25], [-MB, .6], [-MB + TH, .6], [-MB + TH, .29], [-.7, TH], [0, TH]], MAT_FUNDO));
  g.add(extrude([[-MB, .6], [-MB, HC], [-MB + TH, HC], [-MB + TH, .6]], MAT_COSTADO));
  const proa = new THREE.Shape([P2(0, 0), P2(0, MB), P2(1.1, 0)]); const pg = new THREE.ExtrudeGeometry(proa, { depth: HC, bevelEnabled: false }); pg.rotateX(-Math.PI / 2); pg.translate(LC / 2, 0, 0);
  const pm = sombra(new THREE.Mesh(pg, MAT_COSTADO)); g.add(pm); const pf = new THREE.Mesh(pg.clone().scale(1, .44, 1), MAT_FUNDO); pf.position.y = -.001; g.add(pf);
  box(-LC / 2, -LC / 2 + .08, 0, HC, -MB, 0, MAT_COSTADO, g);
  return g; };
const FUNDO_N = metade(1), FRENTE_N = metade(-1);
// convés (metade de trás e da frente) e superestrutura branca na popa
const CONVES = [-1, 1].map(s => { const c = box(-LC / 2, LC / 2, HC - .04, HC + .02, 0, MB, MAT_CONVES, NAVIO); c.position.z = s * MB / 2; return c; });
const PONTE = new THREE.Group(); PONTE.position.set(-2.7, HC, 0); NAVIO.add(PONTE);
{ const w = M(0xf2f2ee, { roughness: .4 }); box(-.6, .6, 0, 1.6, -.75, .75, w, PONTE); box(-.5, .7, 1.6, 2.1, -.95, .95, w, PONTE);
  box(.69, .72, 1.68, 1.98, -.85, .85, M(0x1d3a52, { roughness: .1, metalness: .4 }), PONTE); box(-.3, .0, 2.1, 2.9, -.15, .15, M(0xd03a2a), PONTE); }
// carga: contêineres no convés
const CORES_C = [0xd8482a, 0x2f7fd6, 0xf2b81f, 0x3aa86a, 0xe9e2d4, 0x8a3fa0];
const CONT = []; for (let a = 0; a < 5; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.9, .42, .72), M(CORES_C[(a * 3 + b + c * 2) % CORES_C.length], { roughness: .7 })));
  m.userData.p = V(-1.6 + a * .98, HC + .23 + c * .43, (b ? -.4 : .4)); NAVIO.add(m); CONT.push(m); }
const TORRE = []; for (let c = 0; c < 6; c++) { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.1, .46, 1.5), M(CORES_C[(c * 2 + 1) % CORES_C.length], { roughness: .7 }))); NAVIO.add(m); TORRE.push(m); }   // pilha alta (fala 9)
// anteparas, fundo duplo e tanques de lastro (por dentro)
const XANT = [-2.0, -.75, .5, 1.75, 3.0];
const ANTEPARAS = XANT.map(x => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.06, HC - .36, 2 * MB - .16), M(0xc9a23a, { roughness: .5, metalness: .3 }))); m.position.set(x, .36 + (HC - .36) / 2, 0); NAVIO.add(m); return m; });
const FDUPLO = box(-LC / 2 + .1, LC / 2, .34, .38, -MB + .08, MB - .08, MAT_INT, NAVIO);
const MAT_LASTRO = new THREE.MeshStandardMaterial({ color: 0x2aa0e0, transparent: true, opacity: .75, roughness: .1, emissive: 0x1a6aa0, emissiveIntensity: .3 });
const LASTRO = box(-LC / 2 + .12, LC / 2 - .05, TH, .34, -MB + .1, MB - .1, MAT_LASTRO, NAVIO);
const MAT_INUNDA = new THREE.MeshStandardMaterial({ color: 0x2a8ad0, transparent: true, opacity: .7, roughness: .1 });
const INUNDA = sombra(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 2 * MB - .16), MAT_INUNDA)); NAVIO.add(INUNDA);
const FURO = new THREE.Mesh(new THREE.CircleGeometry(.14, 12), new THREE.MeshBasicMaterial({ color: 0x050505 })); FURO.position.set(1.0, .22, MB + .01); NAVIO.add(FURO);
// linha d'água pintada (lado de fora, frente) e marca do disco
const MAT_LINHA = new THREE.MeshBasicMaterial({ color: 0xffffff });
const LINHA = new THREE.Mesh(new THREE.BoxGeometry(LC, .07, .02), MAT_LINHA); NAVIO.add(LINHA);
const DISCO_LD = new THREE.Group(); NAVIO.add(DISCO_LD);
{ const r = new THREE.Mesh(new THREE.RingGeometry(.2, .26, 24), MAT_LINHA); DISCO_LD.add(r); const b = new THREE.Mesh(new THREE.PlaneGeometry(.75, .06), MAT_LINHA); DISCO_LD.add(b); }
// hélice e leme na popa
const HELICE = new THREE.Group(); HELICE.position.set(-LC / 2 - .25, .42, 0); NAVIO.add(HELICE);
const MAT_BRONZE = M(0xc9973a, { metalness: .8, roughness: .3 });
{ const c = sombra(new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 8), MAT_BRONZE)); HELICE.add(c); const e = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .5, 8), MAT_BRONZE); e.rotation.z = Math.PI / 2; e.position.x = .25; HELICE.add(e);
  for (let k = 0; k < 4; k++) { const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.06, .34, .16), MAT_BRONZE)); const h = new THREE.Group(); h.rotation.x = k / 4 * Math.PI * 2; p.position.y = .2; p.rotation.y = .5; h.add(p); HELICE.add(h); } }
const LEME = new THREE.Group(); LEME.position.set(-LC / 2 - .6, .55, 0); NAVIO.add(LEME);
const MAT_LEME = M(0xb0302a, { roughness: .5 });
{ const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.5, .7, .06), MAT_LEME)); p.position.x = -.2; LEME.add(p); const e = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 1.3, 6), MAT_METAL_()); e.position.y = .3; LEME.add(e); }
function MAT_METAL_() { return M(0x9aa1a8, { metalness: .6 }); }
// ---- partículas ----
const BOLHAS = [...Array(40)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), new THREE.MeshBasicMaterial({ color: 0xcfefff, transparent: true, opacity: .8, depthWrite: false }))));
const RESPINGOS = [...Array(30)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
const JATO = [...Array(30)].map(() => NAVIO.add(new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), new THREE.MeshBasicMaterial({ color: 0x8fd8ff }))) && NAVIO.children[NAVIO.children.length - 1]);
const MAT_DESLOC = new THREE.MeshStandardMaterial({ color: 0x5ae0ff, transparent: true, opacity: .55, emissive: 0x2ab0e0, emissiveIntensity: .5, depthWrite: false });
const DESLOC = new THREE.Mesh(new THREE.BoxGeometry(LC + .6, 1, 2 * MB), MAT_DESLOC); DESLOC.renderOrder = 6; add(DESLOC);
const BLOCO = sombra(new THREE.Mesh(new THREE.BoxGeometry(LC + .6, HC, 2 * MB), MAT_FERRO.clone())); add(BLOCO);
const MAT_AR = new THREE.MeshStandardMaterial({ color: 0xdff6ff, transparent: true, opacity: .45, emissive: 0xbfe8ff, emissiveIntensity: .6, depthWrite: false });
const AR = new THREE.Mesh(new THREE.BoxGeometry(LC - .3, HC - TH - .06, MB - TH - .02), MAT_AR); AR.position.set(.1, TH + (HC - TH - .06) / 2, -(MB - TH) / 2); NAVIO.add(AR);
const BOLHAS_AR = [...Array(26)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .8 })); m.userData.p = V(-3 + hs(k) * 6.2, TH + .1 + hs(k + 1) * (HC - .3), -.15 - hs(k + 2) * .6); NAVIO.add(m); return m; });
const BRILHOS = [...Array(12)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.1, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
const NUVENS = [];
