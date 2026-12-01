// ---------- SUBMARINO (cena escrita à mão, 30/11) · casco cortado ao meio (lado +z aberto), fundo do mar azul-escuro com raios de luz ----------
chao.visible = false;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const P2 = (x, y) => new THREE.Vector2(x, y);
const box = (x0, x1, y0, y1, z0, z1, mat, g = MUNDO) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.add(m); return m; };
const tex = (cv, rx, ry) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
const trecho = pts => { const c = new THREE.CurvePath(); for (let k = 1; k < pts.length; k++) c.add(new THREE.LineCurve3(pts[k - 1], pts[k])); return c; };
// céu em degradê (domo) — cada vídeo com o seu
const ceuDomo = (paradas, nevoa) => { const g = new THREE.SphereGeometry(170, 40, 20), p = g.attributes.position, cs = [], c = new THREE.Color(), a = new THREE.Color();
  for (let k = 0; k < p.count; k++) { const y = p.getY(k) / 170; let j = 0; while (j < paradas.length - 2 && y > paradas[j + 1][0]) j++; const [y0, h0] = paradas[j], [y1, h1] = paradas[j + 1];
    c.setHex(h0).lerp(a.setHex(h1), cl((y - y0) / (y1 - y0))); cs.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3));
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })); m.renderOrder = -10; S.add(m);
  S.fog.color.setHex(nevoa); CEU.setHex(nevoa); S.background.setHex(nevoa); return m; };
// ---- MUNDO DESTE VÍDEO: mar fundo, azul-escuro, raios de luz descendo ----
ceuDomo([[-1, 0x02101c], [-.2, 0x041a2c], [.2, 0x0a3a5a], [.6, 0x1a6a8a], [1, 0x3a9ab8]], 0x0a2c44);
S.fog.near = 14; S.fog.far = 90; sol.color.setHex(0xbfe8ff); sol.intensity = 1.6; sol.position.set(3, 14, 6); hemi.color.setHex(0x7fd0f0); hemi.groundColor.setHex(0x0a2030); hemi.intensity = 1.1; R.toneMappingExposure = 1.3;
Object.assign(sol.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 }); sol.shadow.camera.updateProjectionMatrix();
const AMB = new THREE.Group(); add(AMB);                     // tudo que não é o submarino: sobe e desce com a profundidade
// superfície vista de baixo
const SUP = new THREE.Mesh(new THREE.PlaneGeometry(200, 200, 60, 60), new THREE.MeshStandardMaterial({ color: 0x8fe0ff, emissive: 0x3aa8d8, emissiveIntensity: .6, transparent: true, opacity: .75, side: THREE.DoubleSide, roughness: .1 }));
SUP.rotation.x = -Math.PI / 2; AMB.add(SUP);
const SUP_POS = SUP.geometry.attributes.position.array.slice();
// fundo de areia, pedras, corais, algas
const AREIA = new THREE.Mesh(new THREE.PlaneGeometry(200, 120, 50, 30), M(0xc8b080, { roughness: 1 })); AREIA.rotation.x = -Math.PI / 2; AREIA.receiveShadow = true; AMB.add(AREIA);
{ const p = AREIA.geometry.attributes.position; for (let k = 0; k < p.count; k++) p.setZ(k, Math.sin(p.getX(k) * .3) * .3 + Math.cos(p.getY(k) * .4) * .3 + hs(k) * .2); AREIA.geometry.computeVertexNormals(); }
const FUNDO = new THREE.Group(); AMB.add(FUNDO);
const PEDRAS = []; for (let k = 0; k < 40; k++) { const r = sombra(new THREE.Mesh(new THREE.DodecahedronGeometry(.6 + hs(k) * 1.8, 0), M([0x4a5a6a, 0x5a6a72, 0x3a4a58][k % 3]))); r.scale.y = .6 + hs(k + 3) * .5; r.userData.x0 = (hs(k + 1) - .5) * 120; r.position.set(0, .2, -4 - hs(k + 2) * 30); FUNDO.add(r); PEDRAS.push(r); }
const CORAL = []; for (let k = 0; k < 30; k++) { const g = new THREE.Group(); const cor = [0xff6a5a, 0xffa23a, 0xe85aa8, 0xb8e05a][k % 4];
  for (let q = 0; q < 4; q++) { const b = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.06, .12, .8 + hs(k + q) * .8, 6), M(cor))); b.position.set((hs(k * 3 + q) - .5) * .6, .4, (hs(k * 5 + q) - .5) * .6); b.rotation.set((hs(q + k) - .5) * .8, 0, (hs(q * 2 + k) - .5) * .8); g.add(b); }
  g.userData.x0 = (hs(k + 30) - .5) * 120; g.position.set(0, 0, -2 - hs(k + 31) * 22); FUNDO.add(g); CORAL.push(g); }
const ALGAS = []; for (let k = 0; k < 40; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.12, 3 + hs(k) * 4, .04), M(0x2f8a4a)); m.geometry.translate(0, (3 + hs(k) * 4) / 2, 0); m.userData.x0 = (hs(k + 50) - .5) * 120; m.position.set(0, 0, -3 - hs(k + 51) * 25); FUNDO.add(m); ALGAS.push(m); }
// raios de luz
const RAIOS = [...Array(9)].map((_, k) => { const m = new THREE.Mesh(new THREE.ConeGeometry(1.4 + hs(k) * 1.2, 26, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xbfefff, transparent: true, opacity: .08, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false }));
  m.rotation.z = .25; m.userData.x0 = -30 + k * 8; m.position.set(0, 0, -6 - hs(k + 3) * 10); AMB.add(m); return m; });
// navio lá em cima
const NAVIO = new THREE.Group(); AMB.add(NAVIO);
{ const c = sombra(new THREE.Mesh(new THREE.BoxGeometry(9, 1.6, 2.4), M(0x2a2d33))); c.position.y = -.4; NAVIO.add(c); const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(9.2, .3, 2.5), M(0xb8322a))); p.position.y = -1.1; NAVIO.add(p);
  const s = sombra(new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.6, 1.8), M(0xe8e8e2))); s.position.set(-1.5, 1.2, 0); NAVIO.add(s); const ch = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, 1.4, 12), M(0xe0a020))); ch.position.set(.5, 1.3, 0); NAVIO.add(ch); }
NAVIO.position.set(14, 0, -12);
// peixes
const PEIXES = [...Array(24)].map((_, k) => { const g = new THREE.Group(); const cor = [0xffd23a, 0x5ad0ff, 0xff8a5a][k % 3];
  const b = new THREE.Mesh(new THREE.SphereGeometry(.18, 10, 8), M(cor)); b.scale.set(1.6, 1, .6); g.add(b); const c = new THREE.Mesh(new THREE.ConeGeometry(.14, .22, 4), M(cor)); c.rotation.z = Math.PI / 2; c.position.x = -.34; g.add(c);
  g.userData = { x0: (hs(k) - .5) * 40, y: -2 + hs(k + 1) * 6, z: -4 - hs(k + 2) * 10, v: .6 + hs(k + 3) }; add(g); return g; });
const NUVENS = [];
// ---- o submarino (casco externo fino + casco de pressão por dentro; tanques de lastro entre os dois) ----
const SUB = new THREE.Group(); add(SUB);
const RO = 1.4, RI = 1.0, X0 = -4.2, X1 = 4.0;
const MAT_EXT = new THREE.MeshStandardMaterial({ color: 0x6f7c8a, roughness: .45, side: THREE.DoubleSide }), MAT_EXT_C = M(0x22262c);
const meiaCasca = (r, len, mat) => { const m = sombra(new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 40, 1, true, Math.PI / 2, Math.PI), mat)); m.rotation.z = Math.PI / 2; return m; };
const EXT = new THREE.Group(); SUB.add(EXT);
{ const c = meiaCasca(RO, X1 - X0, MAT_EXT); c.position.x = (X0 + X1) / 2; EXT.add(c);
  const pr = sombra(new THREE.Mesh(new THREE.SphereGeometry(RO, 40, 20, Math.PI, Math.PI / 2, 0, Math.PI), MAT_EXT)); pr.scale.set(1.5, 1, 1); pr.position.x = X1; EXT.add(pr);
  const po = sombra(new THREE.Mesh(new THREE.CylinderGeometry(RO, .3, 3.2, 40, 1, true, Math.PI / 2, Math.PI), MAT_EXT)); po.rotation.z = Math.PI / 2; po.position.x = X0 - 1.6; EXT.add(po);
  [-1, 1].forEach(s => { const b = new THREE.Mesh(new THREE.BoxGeometry(X1 - X0, .05, .05), MAT_EXT_C); b.position.y = s * (RO - .02); EXT.add(b); });
  const torre = new THREE.Group(); torre.position.set(1.4, RO - .1, -.2); EXT.add(torre); const t = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.3, .5), M(0x6f7c8a))); t.position.y = .6; t.geometry.translate(0, 0, 0); torre.add(t);
  const as = sombra(new THREE.Mesh(new THREE.BoxGeometry(.7, .06, 1.6), M(0x6f7c8a))); as.position.set(0, .8, 0); torre.add(as);
  const le = sombra(new THREE.Mesh(new THREE.BoxGeometry(.8, 1.4, .06), M(0x6f7c8a))); le.position.set(X0 - 2.6, .2, 0); EXT.add(le); const lh = sombra(new THREE.Mesh(new THREE.BoxGeometry(.8, .06, 2.0), M(0x6f7c8a))); lh.position.set(X0 - 2.6, 0, -1.0); EXT.add(lh); }
// casco de pressão (tubo de aço grosso) — fino até a fala 8
const MAT_PRES = new THREE.MeshStandardMaterial({ color: 0x8a9098, roughness: .35, metalness: .5, side: THREE.DoubleSide }), MAT_PRES_C = M(0xc8823a, { metalness: .4, roughness: .4 });
const PRES = new THREE.Group(); SUB.add(PRES);
{ const c = meiaCasca(RI, X1 - X0 - .4, MAT_PRES); c.position.x = (X0 + X1) / 2; PRES.add(c);
  const tp = [X0 + .2, X1 - .2].map(x => { const d = sombra(new THREE.Mesh(new THREE.CircleGeometry(RI, 32, Math.PI / 2, Math.PI), MAT_PRES)); d.rotation.y = Math.PI / 2; d.position.x = x; PRES.add(d); return d; }); }
const ESP = [-1, 1].map(s => { const b = new THREE.Mesh(new THREE.BoxGeometry(X1 - X0 - .4, 1, .06), MAT_PRES_C); b.position.set((X0 + X1) / 2, s * RI, .0); PRES.add(b); return b; });
// interior: convés, tripulação, sala do sonar
{ const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(X1 - X0 - .5, .06, 1.3), M(0x5a6068))); p.position.set((X0 + X1) / 2, -.45, -.65); PRES.add(p);
  for (let k = 0; k < 4; k++) { const tr = new THREE.Group(); tr.position.set(X0 + 1.2 + k * 1.9, -.42, -.55); PRES.add(tr); const c = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.12, .22, 4, 8), M(0x2f5f8a))); c.position.y = .3; tr.add(c); const h = sombra(new THREE.Mesh(new THREE.SphereGeometry(.11, 12, 10), M([0xe0ac80, 0xc98e64][k % 2]))); h.position.y = .58; tr.add(h); }
  for (let k = 0; k < 3; k++) { const pa = sombra(new THREE.Mesh(new THREE.BoxGeometry(.5, .45, .3), M(0x2b2d30))); pa.position.set(X0 + 2.0 + k * 2.2, -.1, -.85); PRES.add(pa); const tl = new THREE.Mesh(new THREE.BoxGeometry(.36, .22, .02), new THREE.MeshBasicMaterial({ color: 0x3aff9a })); tl.position.set(X0 + 2.0 + k * 2.2, -.05, -.69); PRES.add(tl); } }
const TELA = PRES.children[PRES.children.length - 1];
// água de lastro (faixas de cima e de baixo entre os cascos) e ar
const MAT_LASTRO = new THREE.MeshStandardMaterial({ color: 0x2a9ad8, transparent: true, opacity: .8, roughness: .1, emissive: 0x0a4a7a, emissiveIntensity: .3 });
const MAT_AR_T = new THREE.MeshStandardMaterial({ color: 0xe8f6ff, transparent: true, opacity: .35, roughness: .1 });
const banda = (y0, y1, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(X1 - X0 - .3, 1, .9), mat); m.position.set((X0 + X1) / 2, 0, -.47); m.userData = { y0, y1 }; SUB.add(m); return m; };
const LAS_B = banda(-RO + .04, -RI - .02, MAT_LASTRO), LAS_C = banda(RI + .02, RO - .04, MAT_LASTRO), AR_B = banda(-RO + .04, -RI - .02, MAT_AR_T), AR_C = banda(RI + .02, RO - .04, MAT_AR_T);
const MAT_TQ_LUZ = new THREE.MeshBasicMaterial({ color: 0xffb21f, transparent: true, opacity: 0, depthWrite: false });
const TQ_LUZ = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.PlaneGeometry(X1 - X0 - .2, RO - RI + .05), MAT_TQ_LUZ); m.position.set((X0 + X1) / 2, s * (RI + RO) / 2, .03); SUB.add(m); return m; });
// válvulas (furos embaixo e respiros em cima)
const MAT_VALV = M(0xffb21f, { roughness: .4 });
const VALVS = []; for (let k = 0; k < 4; k++) [-1, 1].forEach(s => { const v = sombra(new THREE.Mesh(new THREE.BoxGeometry(.3, .08, .3), MAT_VALV)); v.position.set(X0 + .9 + k * 2.1, s * (RO + .02), -.25); SUB.add(v); VALVS.push(v); });
// garrafas de ar comprimido
const MAT_GARRAFA = M(0x3aa85a, { roughness: .35 });
const GARRAFAS = new THREE.Group(); SUB.add(GARRAFAS);
for (let k = 0; k < 4; k++) { const g = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.16, .9, 6, 14), MAT_GARRAFA)); g.rotation.z = Math.PI / 2; g.position.set(X0 + 1.0 + k * 1.2, .55, -.55); GARRAFAS.add(g);
  const v = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .14, 8), M(0xd5d9dd))); v.position.set(X0 + 1.0 + k * 1.2 + .62, .55, -.55); v.rotation.z = Math.PI / 2; GARRAFAS.add(v); }
// hélice
const MAT_HEL = M(0xd8a43a, { metalness: .6, roughness: .3 });
const HELICE = new THREE.Group(); HELICE.position.set(X0 - 3.3, 0, 0); SUB.add(HELICE);
{ const c = sombra(new THREE.Mesh(new THREE.ConeGeometry(.25, .5, 12), MAT_HEL)); c.rotation.z = Math.PI / 2; HELICE.add(c); for (let k = 0; k < 7; k++) { const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.08, .9, .35), MAT_HEL)); p.geometry.translate(0, .45, 0); p.rotation.x = k / 7 * 6.28; p.children; HELICE.add(p); } }
// sonar (cúpula no nariz) e periscópio
const MAT_SONAR = M(0x4a8ab8, { roughness: .3 });
const SONAR = sombra(new THREE.Mesh(new THREE.SphereGeometry(.55, 20, 14, Math.PI, Math.PI / 2, 0, Math.PI), MAT_SONAR)); SONAR.position.set(X1 + 1.1, 0, 0); SUB.add(SONAR);
const ONDAS = [...Array(5)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshBasicMaterial({ color: 0x8ff0ff, transparent: true, opacity: .25, wireframe: true, depthWrite: false })); add(m); return m; });
const ECOS = [...Array(3)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), new THREE.MeshBasicMaterial({ color: 0xffd25a, transparent: true, opacity: .3, wireframe: true, depthWrite: false })); add(m); return m; });
const MAT_PERI = M(0x9aa0a8, { metalness: .6, roughness: .3 });
const PERI = new THREE.Group(); PERI.position.set(1.4, RO + 1.1, -.2); SUB.add(PERI);
{ const t = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 1, 10), MAT_PERI)); t.geometry.translate(0, .5, 0); PERI.add(t); PERI.userData.tubo = t; const c = sombra(new THREE.Mesh(new THREE.BoxGeometry(.3, .2, .16), MAT_PERI)); PERI.add(c); PERI.userData.cab = c;
  const vi = new THREE.Mesh(new THREE.BoxGeometry(.02, .1, .1), new THREE.MeshBasicMaterial({ color: 0x8fe0ff })); vi.position.x = .16; c.add(vi); }
// partículas: bolhas, água entrando/saindo, setas de pressão
const BOLHAS = [...Array(60)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), new THREE.MeshStandardMaterial({ color: 0xe8f8ff, transparent: true, opacity: .7, roughness: .1 }))));
const JORRO = [...Array(40)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), new THREE.MeshStandardMaterial({ color: 0x6fd0ff, emissive: 0x2a8ad0, emissiveIntensity: .5 }))));
const BRILHOS = [...Array(14)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.1, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
const LUZ_SUB = new THREE.SpotLight(0xfff2c0, 0, 30, .35, .5); LUZ_SUB.position.set(X1 + 1.5, -.3, .2); LUZ_SUB.target.position.set(X1 + 12, -2, 0); SUB.add(LUZ_SUB); SUB.add(LUZ_SUB.target);
