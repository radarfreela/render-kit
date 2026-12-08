// ---------- SAL (cena escrita à mão, 07/12) · margem do Mar Morto ao meio-dia; torrão de sal em corte sobre a bancada ----------
chao.visible = false;
const AC = typeof ACAB !== 'undefined' ? ACAB : null;   // kit de acabamento (só com window.VISUAL_ALTO)
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = (m, g = MUNDO) => { g.add(m); return m; };
R.localClippingEnabled = true;
const CORTE = new THREE.Plane(V(0, 0, -1), 1000);   // constante = z do torrão: some a metade da frente
// ---- MUNDO DESTE VÍDEO: meio-dia no Mar Morto, céu claro, areia clara, água turquesa, montanhas marrons ----
const CEU_SAL = new THREE.Color(0x86cdf5), CEU_UMIDO = new THREE.Color(0x9fb0bd);
S.background = CEU_SAL.clone(); S.fog.color.setHex(0xd8edf5); S.fog.near = 50; S.fog.far = 190;
sol.color.setHex(0xfff3da); sol.intensity = 3.1; sol.position.set(3, 15, 7); hemi.color.setHex(0xeef8ff); hemi.groundColor.setHex(0xc4a77a); hemi.intensity = 1.3; R.toneMappingExposure = 1.06;
Object.assign(sol.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, far: 50 }); sol.shadow.camera.updateProjectionMatrix();
// ---- VISUAL_ALTO (08/12): sol forte de lado (sombras com direção), céu mais fundo, neblina de calor no horizonte, texturas de areia/sal/rocha ----
if (AC) { AC.clima('dia'); sol.position.set(-6, 13, 7); sol.color.setHex(0xfff0d0); sol.intensity = 3.6; hemi.intensity = 1.2; hemi.color.setHex(0xfff2e2); hemi.groundColor.setHex(0xe8c89a); R.toneMappingExposure = 1.0;
  sol.shadow.mapSize.set(2048, 2048); AC.cfg.dof = .00035; AC.cfg.bloom = [.18, .4, .92]; AC.cfg.contraste = 1.1; AC.cfg.quente = .03; }
const SOL_A = sol.intensity, HEMI_A = hemi.intensity;
// texturas locais (o kit não tem areia nem rocha em camadas): areia com ondulação do vento, rocha sedimentar do Mar Morto em faixas
const TXL = {};
if (AC) { const w = 512, cz = v => { v = Math.max(0, Math.min(1, v)) * 255; return [v, v, v]; };
  { const a = AC.ruido(w, w, 6, 6, 5, 21), b = AC.ruido(w, w, 96, 96, 1, 22), d = AC.ruido(w, w, 3, 3, 3, 23);
    const onda = i => { const x = i % w, y = (i / w) | 0; return .5 + .5 * Math.sin((y / w * 18 + x / w * 3 + d[i] * 2.2) * 6.283); };
    TXL.areia = { map: AC.pinta(w, w, i => cz((.86 + .2 * (a[i] - .5) + .16 * (b[i] - .5) - .05 * onda(i)) * 1.08), true),
      bump: AC.pinta(w, w, i => cz(.35 + .4 * onda(i) + .25 * b[i]), false), rough: AC.pinta(w, w, i => cz(.85 + .15 * b[i]), false) }; }
  { const a = AC.ruido(w, w, 4, 4, 5, 31), b = AC.ruido(w, w, 48, 48, 2, 32), d = AC.ruido(w, w, 2, 6, 4, 33);
    const faixa = i => { const y = ((i / w) | 0) / w; return .5 + .5 * Math.sin((y * 9 + d[i] * .9) * 6.283) * Math.sin((y * 23 + d[i] * .4) * 6.283); };
    TXL.estrato = { map: AC.pinta(w, w, i => cz((.78 + .2 * faixa(i) + .28 * (a[i] - .5) + .14 * (b[i] - .5)) * 1.05), true),
      bump: AC.pinta(w, w, i => cz(.3 + .45 * faixa(i) + .25 * b[i]), false), rough: AC.pinta(w, w, i => cz(.9), false) }; } }
const repTx = (tx, ru, rv) => { const o = {}; for (const k in tx) { o[k] = tx[k].clone(); o[k].repeat.set(ru, rv); o[k].needsUpdate = true; } return o; };
const matTx = (cor, tx, ru, rv, o = {}) => { const t = repTx(tx, ru, rv); return new THREE.MeshStandardMaterial({ color: cor, map: t.map, bumpMap: t.bump, roughnessMap: t.rough, roughness: 1, bumpScale: 2, ...o }); };
// rocha orgânica: icosaedro deformado com ruído (sem facetas)
const rochaGeo = (r, sem, amp = .22, det = 3) => { const g = new THREE.IcosahedronGeometry(r, det), p = g.attributes.position;
  for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k), n = 1 + amp * (Math.sin(x * 2.3 / r + sem) * Math.cos(z * 1.9 / r - sem) * .6 + Math.sin(y * 4.1 / r + x * 3.3 / r + sem * 2) * .4); p.setXYZ(k, x * n, y * n, z * n); }
  g.computeVertexNormals(); return g; };
const SAL_MAT = AC ? matTx(0xf6f4ec, AC.tex.reboco(), 1, 1, { bumpScale: 3, emissive: 0x2a2a28, roughness: .9 }) : null;
const CRISTAL = (o = {}) => new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .06, metalness: 0, clearcoat: 1, clearcoatRoughness: .04, emissive: 0xdff0ff, emissiveIntensity: .35, flatShading: true, ...o });
const NUVENS = [...Array(5)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 5; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(2 + hs(k * 7 + q) * 1.4, AC ? 3 : 1), M(0xffffff, { roughness: 1, flatShading: !AC })); b.position.set(q * 2.3 - 4.6, hs(k + q) * 1.2, hs(q * 3 + k) * 1.5); g.add(b); }
  g.scale.set(1, .45, .7); g.position.set(0, 30 + hs(k + 40) * 8, -110 - hs(k + 41) * 20); S.add(g); return g; });
const BY = 1.0, BZ = 1.6;                           // tampo da bancada
const TX = .3, TZ = 1.6, TR = .9, TSX = 1.0, TSY = 1.15, TSZ = .9, TY = BY + TR * TSY * .86;   // torrão
const RX = 4.9;                                      // estrada de terra (eixo z)
// areia da margem e areia da outra margem
{ const a = new THREE.Mesh(new THREE.PlaneGeometry(260, 130), AC ? matTx(0xe6cfa2, TXL.areia, 60, 30, { bumpScale: 1.5 }) : M(0xe6cfa2, { roughness: 1 })); a.rotation.x = -Math.PI / 2; a.position.set(0, 0, -3 + 65); a.receiveShadow = true; add(a);
  const b = new THREE.Mesh(new THREE.PlaneGeometry(320, 140), AC ? matTx(0xd7b98a, TXL.areia, 50, 22) : M(0xd7b98a, { roughness: 1 })); b.rotation.x = -Math.PI / 2; b.position.set(0, .2, -72 - 70); add(b);
  for (let k = 0; k < 26; k++) { const x = (hs(k + 300) - .5) * 70, z = 6 + hs(k + 301) * 40; if (Math.abs(x) < 9) continue;
    const d = sombra(new THREE.Mesh(new THREE.SphereGeometry(1, AC ? 32 : 7, AC ? 16 : 5), AC ? matTx(new THREE.Color(0xe0c494).offsetHSL(0, 0, (hs(k) - .5) * .08), TXL.areia, 3, 2, { bumpScale: 1.5 }) : M(new THREE.Color(0xe0c494).offsetHSL(0, 0, (hs(k) - .5) * .08)))); d.scale.set(3 + hs(k) * 5, .4 + hs(k + 2) * .9, 2 + hs(k + 3) * 3); d.position.set(x, 0, z); add(d); } }
// água turquesa (mar morto) + reflexos
const AGUA = new THREE.Mesh(new THREE.PlaneGeometry(320, 100, 40, 20), AC ? new THREE.MeshPhysicalMaterial({ color: 0x1fb0a8, roughness: .1, metalness: 0, clearcoat: 1, clearcoatRoughness: .03, emissive: 0x0a524c, envMapIntensity: .7 }) : new THREE.MeshStandardMaterial({ color: 0x38cdc2, roughness: .14, metalness: .05, emissive: 0x0d4f4a, flatShading: true }));
AGUA.rotation.x = -Math.PI / 2; AGUA.position.set(0, -.06, -3 - 50); AGUA.receiveShadow = true; add(AGUA);
const AGUA_P = AGUA.geometry.attributes.position, AGUA_Z0 = Float32Array.from(AGUA_P.array);
const RASA = new THREE.Mesh(new THREE.PlaneGeometry(320, 3), AC ? AC.mat.liquido(0x86e0d6, { emissive: 0x1a5a55, roughness: .08 }) : new THREE.MeshStandardMaterial({ color: 0x8fe6dc, roughness: .2, emissive: 0x1a5a55 })); RASA.rotation.x = -Math.PI / 2; RASA.position.set(0, -.04, -4.2); add(RASA);
const BRILHO_AGUA = [...Array(60)].map((_, k) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.09, 0), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }));
  m.scale.set(2.2, .3, 1); m.position.set((hs(k + 500) - .5) * 26, .02, -4.5 - hs(k + 501) * 18); add(m); return m; });
// faixa branca de sal na beira
{ for (let k = 0; k < 60; k++) { const x = -40 + k * 1.35 + hs(k) * .5; const b = new THREE.Mesh(new THREE.CylinderGeometry(.9, 1, .05, AC ? 24 : 7), AC ? SAL_MAT : M(0xfbfaf4, { emissive: 0x2a2a28 })); b.scale.set(1 + hs(k + 9) * .6, 1, .45 + hs(k + 8) * .4); b.position.set(x, .01, -3.1 + (hs(k + 7) - .5) * .5); b.rotation.y = hs(k + 6) * 3; b.receiveShadow = true; add(b); } }
// crostas de sal (crescem na fala 3)
const CROSTAS = [...Array(46)].map((_, k) => { const g = new THREE.Group(); const x = -7 + hs(k + 600) * 12.5, z = -3.6 + hs(k + 601) * 2.9;
  const base = new THREE.Mesh(new THREE.CylinderGeometry(.5, .6, .07, AC ? 24 : 7), AC ? SAL_MAT : M(0xf7f6f0, { emissive: 0x303030, roughness: .55 })); base.receiveShadow = true; g.add(base);
  for (let q = 0; q < 4; q++) { const c = sombra(new THREE.Mesh(new THREE.BoxGeometry(.13, .1, .13), AC ? CRISTAL({ emissiveIntensity: .25 }) : M(0xffffff, { emissive: 0x3a3a3a, roughness: .3 }))); c.position.set((hs(k * 5 + q) - .5) * .6, .07, (hs(k * 5 + q + 1) - .5) * .6); c.rotation.y = hs(k + q) * 2; g.add(c); }
  g.scale.set(.7 + hs(k + 602) * .9, 1, .5 + hs(k + 603) * .7); g.rotation.y = hs(k + 604) * 3; g.position.set(x, .02, z); g.userData = { s: g.scale.clone(), f: hs(k + 605) }; add(g); return g; });
// formações de sal dentro d'água
{ for (let k = 0; k < 7; k++) { const g = new THREE.Group(); const p = sombra(new THREE.Mesh(AC ? rochaGeo(1, k) : new THREE.DodecahedronGeometry(1, 0), AC ? SAL_MAT : M(0xf4f2ea, { emissive: 0x2a2a28 }))); p.scale.set(1, .55, 1); g.add(p);
    const p2 = sombra(new THREE.Mesh(AC ? rochaGeo(.6, k + 9) : new THREE.DodecahedronGeometry(.6, 0), AC ? SAL_MAT : M(0xffffff, { emissive: 0x2a2a28 }))); p2.position.set(.2, .5, .1); g.add(p2);
    g.position.set(-9 + k * 3.2 + hs(k) * 1.5, 0, -8 - hs(k + 3) * 10); g.scale.setScalar(.6 + hs(k + 4) * .7); add(g); } }
// montanhas marrons do outro lado e penhascos do lado de cá
// VISUAL_ALTO: morro com encosta irregular e ravinas (cone/tronco deformado, sombreamento suave)
function montGeo(r, h, sem, topo = 0) { const g = new THREE.CylinderGeometry(topo * .7, r, h, 48, 16), p = g.attributes.position;
  for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k), a = Math.atan2(z, x), v = y / h + .5, rr = Math.hypot(x, z); if (rr < 1e-3) continue;
    const n = 1 + .16 * Math.sin(a * 5 + sem) + .1 * Math.sin(a * 13 + sem * 3 + v * 4) + .06 * Math.sin(a * 29 - sem) * (1 - v) - .14 * Math.abs(Math.sin(a * 9 + v * 3 + sem));
    p.setX(k, x * n); p.setZ(k, z * n); p.setY(k, y + h * .04 * Math.sin(a * 7 + sem) * v); }
  g.computeVertexNormals(); return g; }
{ const cores = [0x9a6a44, 0xa8784c, 0x8a5c3a, 0xb58858];
  for (let k = 0; k < 18; k++) { const h = 14 + hs(k + 700) * 18, r = 10 + hs(k + 701) * 12; const m = new THREE.Mesh(AC ? montGeo(r, h, k) : new THREE.ConeGeometry(r, h, 6), AC ? matTx(cores[k % 4], TXL.estrato, 3, 1) : M(cores[k % 4]));
    m.position.set(-110 + k * 13 + hs(k + 702) * 5, .2 + h / 2 - 1, -82 - hs(k + 703) * 18); m.rotation.y = hs(k + 704) * 2; m.scale.z = .7; add(m); }
  for (let k = 0; k < 6; k++) { const m = new THREE.Mesh(AC ? montGeo(18, 10 + hs(k + 710) * 6, k + 30, 14) : new THREE.CylinderGeometry(14, 18, 10 + hs(k + 710) * 6, 6), AC ? matTx(cores[(k + 1) % 4], TXL.estrato, 4, 1) : M(cores[(k + 1) % 4])); m.position.set(-70 + k * 28, 4, -78 - hs(k + 711) * 6); add(m); }
  for (let k = 0; k < 7; k++) { const h = 10 + hs(k + 720) * 10; const m = new THREE.Mesh(AC ? montGeo(9, h, k + 60) : new THREE.ConeGeometry(9, h, 5), AC ? matTx(cores[(k + 2) % 4], TXL.estrato, 2, 1) : M(cores[(k + 2) % 4])); m.position.set(-34 - hs(k + 721) * 8, h / 2 - .5, -16 + k * 9); add(m); } }
// tamareiras (fora do caminho da câmera)
{ [[-10, 4], [-12.5, 8], [-9, 12], [-15, 1], [16, -6]].forEach(([x, z], k) => { const g = new THREE.Group(); const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.18, .28, 5, AC ? 20 : 7, AC ? 10 : 1), AC ? AC.mat.madeira(0x8a6a44, 1, 3, { anel: 40 }) : M(0x8a6a44))); tr.position.y = 2.5; g.add(tr);
    for (let q = 0; q < 8; q++) { const f = sombra(new THREE.Mesh(new THREE.ConeGeometry(.35, 2.6, AC ? 16 : 4), M(q % 2 ? 0x4f9a3a : 0x5fae44, { flatShading: !AC, roughness: AC ? .6 : .8 }))); if (AC) f.scale.z = .35; const a = q / 8 * Math.PI * 2; f.position.set(Math.cos(a) * 1.1, 5, Math.sin(a) * 1.1); f.rotation.set(Math.sin(a) * 1.9, 0, -Math.cos(a) * 1.9); g.add(f); }
    g.position.set(x, 0, z); g.rotation.z = (hs(k) - .5) * .2; add(g); }); }
// estrada de terra (fala 11)
{ const e = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 70), AC ? matTx(0xb08658, TXL.areia, 1, 26, { bumpScale: 3 }) : M(0xb88e60, { roughness: 1 })); e.rotation.x = -Math.PI / 2; e.position.set(RX, .015, 10); e.receiveShadow = true; add(e);
  [-.6, .6].forEach(dx => { const s = new THREE.Mesh(new THREE.PlaneGeometry(.25, 70), M(0x9a7448, { roughness: 1 })); s.rotation.x = -Math.PI / 2; s.position.set(RX + dx, .02, 10); add(s); });
  for (let k = 0; k < 30; k++) { const p = sombra(new THREE.Mesh(AC ? rochaGeo(.12 + hs(k + 800) * .18, k, .25, 2) : new THREE.DodecahedronGeometry(.12 + hs(k + 800) * .18, 0), AC ? AC.mat.pedra(0x9c8a72, k) : M(0x9c8a72))); p.position.set(RX + (hs(k + 801) > .5 ? 1.5 : -1.5) + (hs(k + 802) - .5) * .5, .05, -8 + k * 1.2); add(p); } }
// bancada de madeira
const BANCA = new THREE.Group(); add(BANCA);
{ const tp = sombra(new THREE.Mesh(new THREE.BoxGeometry(4.8, .16, 2.0), AC ? AC.mat.madeira(0xa87848, 1, 1, { tabuas: 5, anel: 16 }) : M(0xa0703f))); tp.position.set(0, BY - .08, BZ); BANCA.add(tp);
  for (let k = 0; k < 5; k++) { const r = new THREE.Mesh(new THREE.BoxGeometry(4.78, .012, .03), M(0x7e5530)); r.position.set(0, BY + .002, BZ - .8 + k * .4); r.visible = !AC; BANCA.add(r); }
  [[-2.2, -.85], [2.2, -.85], [-2.2, .85], [2.2, .85]].forEach(([x, z]) => { const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.18, BY - .16, .18), AC ? AC.mat.madeira(0x84592f) : M(0x84592f))); p.position.set(x, (BY - .16) / 2, BZ + z); BANCA.add(p); }); }
// peixe inteiro, filé de peixe e carne (fala 1)
const PEIXE = new THREE.Group(); PEIXE.position.set(-.05, BY, BZ + .1); add(PEIXE);
{ const PEIXE_M = AC ? new THREE.MeshPhysicalMaterial({ color: 0xa8bccb, roughness: .32, metalness: .35, clearcoat: 1, clearcoatRoughness: .15, iridescence: .3 }) : null;
  const c = sombra(new THREE.Mesh(new THREE.SphereGeometry(1, AC ? 40 : 14, AC ? 24 : 10), AC ? PEIXE_M : M(0x9fb6c4, { roughness: .4, metalness: .1 }))); c.scale.set(.6, .2, .17); c.position.y = .17; PEIXE.add(c);
  const d = new THREE.Mesh(new THREE.SphereGeometry(1, AC ? 40 : 14, AC ? 24 : 10), AC ? new THREE.MeshPhysicalMaterial({ color: 0x5a7a90, roughness: .3, metalness: .3, clearcoat: 1 }) : M(0x6f8ea2, { roughness: .4 })); d.scale.set(.5, .1, .12); d.position.set(0, .3, 0); PEIXE.add(d);
  const r = sombra(new THREE.Mesh(new THREE.ConeGeometry(.2, .32, 4), M(0x7f9cb0, { flatShading: !AC, roughness: AC ? .4 : .8 }))); r.rotation.z = -Math.PI / 2; r.scale.set(1, 1, .25); r.position.set(.72, .17, 0); PEIXE.add(r); PEIXE.rotation.y = .25; }
const FILE = new THREE.Group(); FILE.position.set(-1.55, BY, BZ + .1); add(FILE);
const FILE_M = AC ? new THREE.MeshPhysicalMaterial({ color: 0xf2916c, roughness: .45, clearcoat: .5, clearcoatRoughness: .3, sheen: .6, sheenColor: 0xffc8b0 }) : M(0xf2916c, { roughness: .5 });
{ const b = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.0, .24, .62), FILE_M)); b.position.y = .12; FILE.add(b);
  for (let k = 0; k < 5; k++) { const l = new THREE.Mesh(new THREE.BoxGeometry(.03, .245, .63), M(0xffd2c0)); l.position.set(-.4 + k * .2, .12, 0); l.rotation.y = .3; FILE.add(l); } }
const CARNE = new THREE.Group(); CARNE.position.set(1.75, BY, BZ - .35); add(CARNE);
const CARNE_M = AC ? matTx(0xb8473a, AC.tex.couro(), 1, 1, { bumpScale: 1.2, roughness: .55 }) : M(0xb8473a, { roughness: .6 });
{ const b = sombra(new THREE.Mesh(new THREE.BoxGeometry(.75, .3, .55), CARNE_M)); b.position.y = .15; CARNE.add(b); const g = new THREE.Mesh(new THREE.BoxGeometry(.76, .07, .56), M(0xf3e6d0, { flatShading: !AC, roughness: AC ? .5 : .8 })); g.position.y = .24; CARNE.add(g); }
// pontinhos de sal em cima de cada um
const salpica = (alvo, n, lx, lz, y, k0) => [...Array(n)].map((_, k) => { const m = new THREE.Mesh(new THREE.BoxGeometry(.045, .03, .045), M(0xffffff, { emissive: 0x555555 }));
  m.position.set((hs(k + k0) - .5) * lx, y, (hs(k + k0 + 1) - .5) * lz); m.rotation.y = hs(k + k0 + 2) * 3; alvo.add(m); m.visible = false; return m; });
const SAL_P = salpica(PEIXE, 34, .9, .22, .36, 900), SAL_C = salpica(CARNE, 30, .68, .48, .29, 950), SAL_F = salpica(FILE, 34, .92, .55, .25, 1000);
// tigela de barro que salga (fala 1) e grãos caindo
const TIGELA = new THREE.Group(); add(TIGELA);
{ const t = sombra(new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [.25, .02], [.42, .18], [.48, .34], [.46, .36]].map(([x, y]) => new THREE.Vector2(x, y)), AC ? 40 : 16), AC ? AC.mat.barro(0xc9784a, { side: THREE.DoubleSide }) : M(0xc9784a, { side: THREE.DoubleSide }))); TIGELA.add(t);
  const s = new THREE.Mesh(new THREE.CircleGeometry(.43, AC ? 40 : 16), AC ? SAL_MAT : M(0xffffff, { emissive: 0x444444 })); s.rotation.x = -Math.PI / 2; s.position.y = .28; TIGELA.add(s); }
const GRAOS = [...Array(50)].map((_, k) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.03 + hs(k + 1100) * .02, 0), M(0xffffff, { emissive: 0x666666 })); m.visible = false; add(m); return m; });
// ---- o torrão de sal (gigante, em corte) ----
const ruido = (x, y, z) => 1 - .07 * Math.abs(Math.sin(x * 4.1 + z * 2.3) * Math.cos(y * 3.7 - x * 1.9)) - .05 * Math.abs(Math.sin(z * 6.3 + y * 5.1 + x)) + .03 * Math.sin(x * 9 + y * 7);
const geoTorrao = (() => { const g = new THREE.IcosahedronGeometry(1, 4), p = g.attributes.position, cor = [], cc = new THREE.Color();
  const BR = new THREE.Color(0xf6f3ea), MA = new THREE.Color(0xc9ab82), CI = new THREE.Color(0xb9b5ac);
  for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k), n = ruido(x, y, z); p.setXYZ(k, x * n, y * n, z * n);
    const sp = Math.sin(x * 7 + y * 3) * Math.cos(z * 6 - y * 4), sp2 = Math.sin(x * 11 - z * 8 + y * 2);
    cc.copy(BR); if (sp > .5) cc.lerp(MA, .7); else if (sp2 > .8) cc.lerp(CI, .8); cor.push(cc.r, cc.g, cc.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cor, 3)); g.computeVertexNormals(); return g; })();
const tampaTorrao = (() => { const s = new THREE.Shape(); for (let k = 0; k <= 72; k++) { const a = k / 72 * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a), r = ruido(c, sn, 0) * .975;
  const x = c * r * TR * TSX, y = sn * r * TR * TSY; k ? s.lineTo(x, y) : s.moveTo(x, y); } return new THREE.ShapeGeometry(s, 4); })();
const dentro = (k, esc) => { const a = hs(k) * Math.PI * 2, r = Math.sqrt(hs(k + 1)) * esc, c = Math.cos(a), sn = Math.sin(a), lim = ruido(c, sn, 0) * .9; return [c * r * lim * TR * TSX, sn * r * lim * TR * TSY]; };
const TOR_TX = AC ? AC.tex.reboco({ sem: 17 }) : null;   // casca do torrão: manchas e trincas finas
function criarTorrao(corte) {
  const G = new THREE.Group(); add(G); const cp = corte ? [CORTE] : [];
  const mat = AC ? new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, roughnessMap: TOR_TX.rough, bumpMap: TOR_TX.bump, bumpScale: 4, map: TOR_TX.map, side: THREE.DoubleSide, clippingPlanes: cp, emissive: 0x1c1c1c })
    : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .55, flatShading: true, side: THREE.DoubleSide, clippingPlanes: cp, emissive: 0x1c1c1c });
  const casca = sombra(new THREE.Mesh(geoTorrao, mat)); casca.scale.set(TR * TSX, TR * TSY, TR * TSZ); G.add(casca);
  const capM = AC ? matTx(0xa47b52, AC.tex.barro(), .6, .6, { bumpScale: 2 }) : new THREE.MeshStandardMaterial({ color: 0xa47b52, roughness: .9, flatShading: true }); const cap = new THREE.Mesh(tampaTorrao, capM); cap.position.z = .003; G.add(cap);
  const terra = [...Array(26)].map((_, k) => { const [x, y] = dentro(k * 3 + 1300, .95); const m = new THREE.Mesh(new THREE.SphereGeometry(.06 + hs(k + 1301) * .07, AC ? 16 : 6, AC ? 10 : 4), new THREE.MeshStandardMaterial({ color: k % 2 ? 0x7a5636 : 0x8c6744, flatShading: !AC, roughness: AC ? .95 : 1 }));
    m.scale.z = .25; m.position.set(x, y, .01); G.add(m); return m; });
  const graos = [...Array(46)].map((_, k) => { const [x, y] = dentro(k * 3 + 1400, .95); const m = new THREE.Mesh(new THREE.DodecahedronGeometry(.04 + hs(k + 1401) * .045, 0), new THREE.MeshStandardMaterial({ color: k % 3 ? 0x8d8a85 : 0x63605b, flatShading: true }));
    m.position.set(x, y, .02); m.rotation.set(hs(k) * 3, hs(k + 2) * 3, 0); G.add(m); return m; });
  const cubos = [...Array(28)].map((_, k) => { const [x, y] = k === 0 ? [.05, .1] : dentro(k * 3 + 1500, .92); const s = k === 0 ? .2 : .1 + hs(k + 1501) * .09;
    const m = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), AC ? CRISTAL() : new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .12, emissive: 0xdff0ff, emissiveIntensity: .35, flatShading: true }));
    m.position.set(x, y, .03); m.rotation.set(hs(k + 1502) * .8, hs(k + 1503) * .8, hs(k + 1504) * 1.5); m.userData = { p: V(x, y, .03), s }; G.add(m); return m; });
  [...terra, ...graos, ...cubos].forEach(m => m.visible = corte);
  return { G, mat, casca, cap, capM, terra, graos, cubos };
}
const TOR = criarTorrao(true), TOR2 = criarTorrao(false);
// pedaços que formam o torrão (fala 4): sal, terra e minerais raspados da beira
const PEDACOS = [...Array(42)].map((_, k) => { const tipo = k % 3, cor = [0xf8f7f2, 0x9a7048, 0x85827c][tipo];
  const m = sombra(new THREE.Mesh(tipo === 0 ? new THREE.BoxGeometry(.2, .14, .2) : AC ? rochaGeo(.13, k, .25, 2) : new THREE.DodecahedronGeometry(.13, 0), AC ? (tipo === 0 ? SAL_MAT : AC.mat.pedra(cor, k)) : M(cor, { emissive: tipo === 0 ? 0x333333 : 0 }))); m.visible = false; add(m);
  m.userData = { de: V(-6 + hs(k + 1600) * 11, .1, -3.4 + hs(k + 1601) * 2.4), para: V((hs(k + 1602) - .5) * 1.2, (hs(k + 1603) - .5) * 1.4, (hs(k + 1604) - .5) * 1.0) }; return m; });
// filé com cubos de sal em cima (fala 6) e as gotas que saem dele
const CUBOS_F = [...Array(14)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.11, .11, .11), AC ? CRISTAL({ emissiveIntensity: .3 }) : new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .15, emissive: 0xdff0ff, emissiveIntensity: .3, flatShading: true })));
  m.position.set((hs(k + 1700) - .5) * .8, .3, (hs(k + 1701) - .5) * .45); m.rotation.set(hs(k) * .6, hs(k + 1) * 3, hs(k + 2) * .6); FILE.add(m); m.visible = false; return m; });
const GOTA_M = AC ? AC.mat.liquido(0x4aa8ff, { emissive: 0x0a3f80, emissiveIntensity: .5, roughness: .05 }) : new THREE.MeshStandardMaterial({ color: 0x4aa8ff, roughness: .1, emissive: 0x0a3f80, emissiveIntensity: .5 });
const GOTAS_F = [...Array(22)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.045, 10, 8), GOTA_M); m.visible = false; FILE.add(m); return m; });
// cubo grande que derrete na gota (fala 7)
const CUBAO = sombra(new THREE.Mesh(new THREE.BoxGeometry(.42, .42, .42), AC ? CRISTAL({ transparent: true }) : new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .1, emissive: 0xdff0ff, emissiveIntensity: .35, flatShading: true, transparent: true }))); add(CUBAO);
const CUBAO_X = -1.85, CUBAO_Z = BZ + .74;
const GOTAO = new THREE.Mesh(new THREE.SphereGeometry(.2, AC ? 32 : 16, AC ? 24 : 12), GOTA_M); add(GOTAO);
const POCA_C = new THREE.Mesh(new THREE.CircleGeometry(1, AC ? 48 : 28), AC ? AC.mat.liquido(0x8fd0f0, { transparent: true, opacity: .85, emissive: 0x204a60 }) : new THREE.MeshStandardMaterial({ color: 0x8fd0f0, roughness: .1, transparent: true, opacity: .85, emissive: 0x204a60 })); POCA_C.rotation.x = -Math.PI / 2; add(POCA_C);
// umidade que entra no torrão (fala 8) e água que escorre (fala 9)
const GOTAS_U = [...Array(34)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 8), GOTA_M); m.visible = false; add(m); return m; });
const ESCORRE = [...Array(16)].map((_, k) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(.03, .18, 4, 8), AC ? AC.mat.liquido(0xbfe8f8, { emissive: 0x2a5a70, transparent: true, opacity: .9 }) : new THREE.MeshStandardMaterial({ color: 0xbfe8f8, roughness: .1, emissive: 0x2a5a70, transparent: true, opacity: .9 })); m.visible = false; add(m); return m; });
const POCA = new THREE.Mesh(new THREE.CircleGeometry(1, AC ? 48 : 32), AC ? AC.mat.liquido(0xa8dcef, { transparent: true, opacity: .8, emissive: 0x1f4a5a }) : new THREE.MeshStandardMaterial({ color: 0xa8dcef, roughness: .08, transparent: true, opacity: .8, emissive: 0x1f4a5a })); POCA.rotation.x = -Math.PI / 2; add(POCA);
const NEVOA = [...Array(40)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.25 + hs(k + 1800) * .3, AC ? 16 : 8, AC ? 12 : 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); m.visible = false; add(m); return m; });
// moscas na carne estragada (fala 10)
const MOSCAS = [...Array(6)].map((_, k) => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.SphereGeometry(.035, 8, 6), M(0x1a1a1a)));
  [-1, 1].forEach(s => { const w = new THREE.Mesh(new THREE.CircleGeometry(.04, 8), new THREE.MeshBasicMaterial({ color: 0xdde8f0, transparent: true, opacity: .7, side: THREE.DoubleSide })); w.position.set(0, .02, s * .035); w.rotation.x = Math.PI / 2; g.add(w); });
  g.visible = false; add(g); return g; });
const MIG_C = [...Array(14)].map((_, k) => { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(.04, 0), M(0x8d877c)); m.visible = false; add(m); return m; });
// boneco que pisa (fala 11): cápsula + esfera, sem rosto
const BONECO = new THREE.Group(); add(BONECO);
const PANO = c => AC ? matTx(c, AC.tex.reboco({ sem: 23 }), 3, 3, { bumpScale: 1, roughness: .95 }) : M(c);   // tecido grosso (VISUAL_ALTO)
const PERNAS = [-1, 1].map(s => { const q = new THREE.Group(); q.position.set(s * .14, .78, 0); BONECO.add(q);
  const p = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.09, .5, AC ? 8 : 4, AC ? 16 : 8), AC ? PANO(0x6a4a32) : M(0x6a4a32))); p.position.y = -.38; q.add(p);
  const pe = sombra(new THREE.Mesh(new THREE.BoxGeometry(.18, .08, .32), AC ? AC.mat.couro(0x4a3020) : M(0x4a3020))); pe.position.set(0, -.74, .07); q.add(pe); return q; });
{ const tun = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.3, .55, AC ? 8 : 4, AC ? 24 : 10), AC ? PANO(0x4f86c0) : M(0x4f86c0))); tun.position.y = 1.15; BONECO.add(tun);
  const cab = sombra(new THREE.Mesh(new THREE.SphereGeometry(.2, AC ? 32 : 14, AC ? 20 : 10), M(0xc98e5c, { flatShading: !AC, roughness: AC ? .65 : .8 }))); cab.position.y = 1.85; BONECO.add(cab);
  const pano = sombra(new THREE.Mesh(new THREE.SphereGeometry(.22, AC ? 32 : 12, AC ? 16 : 8, 0, Math.PI * 2, 0, Math.PI / 2), AC ? PANO(0xece2c8) : M(0xece2c8))); pano.position.y = 1.87; BONECO.add(pano);
  [-1, 1].forEach(s => { const b = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.07, .5, AC ? 8 : 4, AC ? 16 : 8), AC ? PANO(0x4f86c0) : M(0x4f86c0))); b.position.set(s * .36, 1.15, 0); b.rotation.z = s * .15; BONECO.add(b); }); }
BONECO.visible = false;
// migalhas cinzas do torrão pisado
const MIGALHAS = [...Array(40)].map((_, k) => { const m = sombra(new THREE.Mesh(AC ? rochaGeo(.04 + hs(k + 1900) * .07, k, .25, 1) : new THREE.DodecahedronGeometry(.04 + hs(k + 1900) * .07, 0), AC ? AC.mat.pedra([0x8a857c, 0x9a7a58, 0xd8d4ca][k % 3], k) : M([0x8a857c, 0x9a7a58, 0xd8d4ca][k % 3]))); m.visible = false; add(m);
  const a = hs(k + 1901) * Math.PI * 2, r = .15 + hs(k + 1902) * .75; m.userData = { d: V(Math.cos(a) * r, 0, Math.sin(a) * r * .8) }; return m; });
// brilhos (sal de verdade cintila) e poeira cinza
const BRILHOS = [...Array(36)].map((_, k) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.05, 0), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 })); m.scale.set(.4, 1.6, .4); m.visible = false; add(m); return m; });
const PO = [...Array(40)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.08 + hs(k + 2000) * .1, 6, 4), new THREE.MeshBasicMaterial({ color: 0xa89c88, transparent: true, opacity: 0, depthWrite: false })); m.visible = false; add(m); return m; });
// vapor da água (fala 3)
const VAPOR = [...Array(46)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.22 + hs(k + 2100) * .25, AC ? 16 : 8, AC ? 12 : 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); m.visible = false; add(m); return m; });
// pergaminho com a referência (fala 11)
const PERG = new THREE.Group(); add(PERG);
const PERG_CV = document.createElement('canvas'); PERG_CV.width = 1024; PERG_CV.height = 512;
const pergTex = new THREE.CanvasTexture(PERG_CV); pergTex.colorSpace = THREE.SRGBColorSpace; let pergFeito = false;
const desenhaPerg = () => { if (pergFeito) return; pergFeito = true; const x = PERG_CV.getContext('2d'); x.fillStyle = '#ecdcb4'; x.fillRect(0, 0, 1024, 512);
  for (let k = 0; k < 400; k++) { x.fillStyle = `rgba(140,100,50,${hs(k) * .12})`; x.fillRect(hs(k + 1) * 1024, hs(k + 2) * 512, 3 + hs(k + 3) * 20, 2 + hs(k + 4) * 8); }
  x.fillStyle = '#3a2210'; x.textAlign = 'center'; x.font = '900 130px Int'; x.fillText('MATEUS 5:13', 512, 215); x.font = 'italic 700 50px Int'; x.fillText('"Vocês são o sal da terra."', 512, 335); pergTex.needsUpdate = true; };
const PERG_F = new THREE.Mesh(new THREE.PlaneGeometry(4, 2), new THREE.MeshStandardMaterial({ map: pergTex, roughness: .9, side: THREE.DoubleSide, emissive: 0x222018 })); PERG.add(PERG_F);
const ROLOS = [-1, 1].map(s => { const r = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, 2.3, AC ? 24 : 12), AC ? AC.mat.madeira(0x8a5a34) : M(0x8a5a34))); PERG.add(r); r.userData.s = s; return r; });
// ---- VISUAL_ALTO (08/12): sombras de contato na bancada, reflexo do céu e das montanhas na água ----
let SOMBRA_TOR = null;
if (AC) {
  [PEIXE, FILE, CARNE].forEach(g => AC.contato(g, V(0, .006, 0), .75, .45, .45));
  SOMBRA_TOR = AC.contato(MUNDO, V(TX, BY + .005, TZ), 1.05, .95, .55);
  AC.suavizar(TIGELA); AC.ambiente(V(0, 2, 0), [BANCA, TOR.G, TOR2.G, PEIXE, FILE, CARNE], .25);
  const _fp = V(0, 0, 0); AC.foco(() => { const g = TOR2.G.visible ? TOR2.G : TOR.G.visible ? TOR.G : null; return g ? C.position.distanceTo(g.getWorldPosition(_fp)) : C.position.length(); });   // foco no torrão quando ele está em cena
}
