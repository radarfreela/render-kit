// ---------- VIDEIRA (cena escrita à mão, 07/12) · vinhedo em socalcos de pedra, manhã dourada; videira grande com o solo cortado na frente (z = 0) ----------
chao.visible = false;
const AC = typeof ACAB !== 'undefined' ? ACAB : null;   // kit de acabamento (só com window.VISUAL_ALTO)
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = (m, g = MUNDO) => { g.add(m); return m; };
R.localClippingEnabled = true;
const ZT = -.25;                                          // plano do tronco (o corte do tronco é em z = ZT)
const CORTE_T = new THREE.Plane(V(0, 0, -1), 1000);      // constante ZT = some a metade da frente do tronco
// ---- MUNDO DESTE VÍDEO: colina com socalcos de pedra, luz dourada de manhã, céu azul claro ----
const CEU_V = 0x9ed4f2; S.background.setHex(CEU_V); S.fog.color.setHex(0xcfe6f2); CEU.setHex(CEU_V); S.fog.near = 45; S.fog.far = 140;
sol.color.setHex(0xffdca8); sol.intensity = 2.9; sol.position.set(-8, 9, 10); hemi.color.setHex(0xeaf6ff); hemi.groundColor.setHex(0x7a6a40); hemi.intensity = 1.35; R.toneMappingExposure = 1.12;
Object.assign(sol.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11 }); sol.shadow.camera.updateProjectionMatrix();
// ---- VISUAL_ALTO (08/12): sol baixo e dourado de manhã vindo da esquerda (sombras compridas, contraluz nas folhas), neblina quente no fundo ----
if (AC) { AC.clima('dia'); sol.position.set(-11, 6.5, 7); sol.color.setHex(0xffcf90); sol.intensity = 3.6; hemi.intensity = 1.05; hemi.color.setHex(0xdcecff); hemi.groundColor.setHex(0x6a5a34);
  sol.shadow.mapSize.set(2048, 2048); S.fog.color.setHex(0xe6e0cc); R.toneMappingExposure = 1.08; AC.cfg.dof = .00035; AC.cfg.bloom = [.22, .45, .9]; AC.cfg.contraste = 1.1; AC.cfg.quente = .08; }
// texturas locais (o kit não tem grama nem nervura de folha)
const repTx = (tx, ru, rv) => { const o = {}; for (const k in tx) { o[k] = tx[k].clone(); o[k].repeat.set(ru, rv); o[k].needsUpdate = true; } return o; };
const matTx = (cor, tx, ru, rv, o = {}) => { const t = repTx(tx, ru, rv); return new THREE.MeshStandardMaterial({ color: cor, map: t.map, bumpMap: t.bump, roughnessMap: t.rough, roughness: 1, bumpScale: 2, ...o }); };
const TXL = {};
if (AC) { const w = 512, cz = v => { v = Math.max(0, Math.min(1, v)) * 255; return [v, v, v]; };
  { const a = AC.ruido(w, w, 5, 5, 5, 41), b = AC.ruido(w, w, 128, 128, 1, 42), c = AC.ruido(w, w, 40, 160, 2, 43);
    TXL.grama = { map: AC.pinta(w, w, i => { const v = .74 + .45 * (a[i] - .5) + .5 * (c[i] - .5) + .2 * (b[i] - .5); return cz(v).map((q, j) => q * [.92, 1, .8][j] + (a[i] > .62 ? [18, 10, -8][j] : 0)); }, true),
      bump: AC.pinta(w, w, i => cz(.3 + .5 * c[i] + .2 * b[i]), false), rough: AC.pinta(w, w, i => cz(.85 + .15 * b[i]), false) }; }
  { const W2 = 512, H2 = 512, cv2 = document.createElement('canvas'); cv2.width = W2; cv2.height = H2; const x = cv2.getContext('2d');   // folha: u = x + .5, v = y (coordenadas do contorno)
    const P2 = (u, v) => [(u + .5) * W2, (1 - v) * H2]; x.fillStyle = '#c4c4c4'; x.fillRect(0, 0, W2, H2);
    const n = AC.ruido(128, 128, 8, 8, 3, 44); for (let k = 0; k < 900; k++) { x.fillStyle = `rgba(${n[k * 18 % n.length] > .5 ? '255,255,255' : '120,120,120'},.08)`; x.fillRect(hs(k + 5) * W2, hs(k + 6) * H2, 6, 6); }
    const nerv = (bump) => { x.strokeStyle = bump ? '#ffffff' : '#fbffe0'; x.lineCap = 'round';
      [[0, .64, 7], [-.38, .48, 4], [.38, .48, 4], [-.38, .12, 3.5], [.38, .12, 3.5]].forEach(([u, v, lw]) => { x.lineWidth = lw; x.beginPath(); x.moveTo(...P2(0, 0)); x.quadraticCurveTo(...P2(u * .4, v * .55), ...P2(u, v)); x.stroke();
        for (let q = 1; q < 4; q++) { const f = q / 4, bu = u * f, bv = v * f; x.lineWidth = lw * .45; [-1, 1].forEach(s => { x.beginPath(); x.moveTo(...P2(bu, bv)); x.lineTo(...P2(bu + s * .1 + u * .08, bv + .1)); x.stroke(); }); } }); };
    nerv(false); const mapF = new THREE.CanvasTexture(cv2); mapF.colorSpace = THREE.SRGBColorSpace;
    const cb = document.createElement('canvas'); cb.width = W2; cb.height = H2; const xb = cb.getContext('2d'); xb.fillStyle = '#606060'; xb.fillRect(0, 0, W2, H2);
    xb.drawImage(cv2, 0, 0); const bF = new THREE.CanvasTexture(cb);   // relevo = mesmo desenho (nervura clara = saliente)
    [mapF, bF].forEach(t => { t.offset.set(.5, 0); t.wrapS = t.wrapT = THREE.RepeatWrapping; });
    TXL.folha = { map: mapF, bump: bF }; } }
const rochaGeo = (r, sem, amp = .22, det = 3) => { const g = new THREE.IcosahedronGeometry(r, det), p = g.attributes.position;
  for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k), n = 1 + amp * (Math.sin(x * 2.3 / r + sem) * Math.cos(z * 1.9 / r - sem) * .6 + Math.sin(y * 4.1 / r + x * 3.3 / r + sem * 2) * .4); p.setXYZ(k, x * n, y * n, z * n); }
  g.computeVertexNormals(); return g; };
const FOLHAGEM = AC ? [0, 1, 2].map(k => rochaGeo(.55, k * 3 + 1, .18, 3)) : null;   // copa das videirinhas do fundo: tufo orgânico
// nuvens
const NUVENS = [...Array(5)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 5; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6 + hs(k * 7 + q) * 1.4, AC ? 3 : 0), M(0xffffff, { roughness: 1, flatShading: !AC }));
  b.position.set(q * 1.8 - 3.6, hs(k + q * 3) * .9, hs(q + k) * 1.2); b.scale.y = .6; g.add(b); } g.position.set(0, 30 + hs(k) * 6, -70 - hs(k + 4) * 15); S.add(g); return g; });
// ---- solo cortado na frente: textura em camadas ----
const PROF = 4.2;
const CAM_SOLO = [[0, .14, '#5fae3c'], [.14, 1.1, '#5c3b22'], [1.1, 2.6, '#7d5332'], [2.6, 4.2, '#9c6a3c']];
const soloC = document.createElement('canvas'); soloC.width = 1024; soloC.height = 512; { const x = soloC.getContext('2d'), py = y => y / PROF * 512;
  CAM_SOLO.forEach(([a, b, c]) => { x.fillStyle = c; x.fillRect(0, py(a), 1024, py(b) - py(a)); });
  for (let k = 0; k < 3000; k++) { const y = hs(k) * 512, pr = y / 512 * PROF; const r = .8 + hs(k + 7) * 3;
    x.fillStyle = `rgba(${hs(k + 3) > .7 ? '230,200,160' : '30,18,10'},${.08 + hs(k + 1) * .14})`; x.beginPath(); x.ellipse(hs(k * 3) * 1024, y, r * 1.4, r, hs(k + 9) * 3, 0, 6.3); x.fill(); }
  x.fillStyle = '#5fae3c'; x.fillRect(0, 0, 1024, py(.12)); }
const texSolo = new THREE.CanvasTexture(soloC); texSolo.colorSpace = THREE.SRGBColorSpace; texSolo.wrapS = THREE.RepeatWrapping; texSolo.repeat.set(4, 1);
const MAT_TERRA = AC ? matTx(0x6a4428, AC.tex.reboco({ sem: 31 }), 8, 2, { bumpScale: 3 }) : M(0x6a4428), MAT_GRAMA = AC ? matTx(0x6fae3e, TXL.grama, 30, 4, { bumpScale: 3 }) : M(0x78b844, { roughness: 1 });
{ const m = new THREE.Mesh(new THREE.BoxGeometry(60, PROF, 6), [MAT_TERRA, MAT_TERRA, MAT_GRAMA, MAT_TERRA, AC ? (() => { const b = repTx(AC.tex.pedra({ sem: 33, quina: .001 }), 8, 2); return new THREE.MeshStandardMaterial({ map: texSolo, bumpMap: b.bump, roughnessMap: b.rough, roughness: 1, bumpScale: 5 }); })() : new THREE.MeshStandardMaterial({ map: texSolo, roughness: 1 }), MAT_TERRA]);
  m.position.set(0, -PROF / 2, -3); m.receiveShadow = true; add(m); }
// pedras na face do corte
for (let k = 0; k < 46; k++) { const p = new THREE.Mesh(AC ? rochaGeo(.1 + hs(k + 5) * .18, k, .25, 2) : new THREE.DodecahedronGeometry(.1 + hs(k + 5) * .18, 0), AC ? AC.mat.pedra(0x9a9286, k) : M(0x9a9286)); p.position.set((hs(k) - .5) * 16, -.7 - hs(k + 1) * 3.3, 0); p.scale.z = .5; p.rotation.set(hs(k) * 3, hs(k + 2) * 3, 0); add(p); }
// gotinhas de água na terra (a raiz puxa)
const AGUA_S = [...Array(34)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.045, 8, 6), new THREE.MeshBasicMaterial({ color: 0x5ac8ff })); m.position.set((hs(k + 40) - .5) * 4.4, -.5 - hs(k + 41) * 2.6, .03); add(m); return m; });
// socalco de baixo (na frente) com grama
{ const g = new THREE.Mesh(new THREE.BoxGeometry(60, 1, 40), AC ? matTx(0x6fae3e, TXL.grama, 30, 20, { bumpScale: 1.5 }) : MAT_GRAMA); g.position.set(0, -PROF - .5, 20); g.receiveShadow = true; add(g); }
// ---- socalcos de cima (atrás): muros de pedra seca + fileiras de videiras ----
const pedra = (x, y, z, w, h, d, k) => { const c = new THREE.Color(0xcab89a).offsetHSL((hs(k) - .5) * .03, 0, (hs(k + 3) - .5) * .14); const p = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), AC ? AC.mat.pedra(c, k) : M(c)); if (AC) p.castShadow = true; p.position.set(x, y, z); p.receiveShadow = true; add(p); return p; };
const MAT_TRONQUINHO = AC ? AC.mat.madeira(0x6b4a2e, 1, 2, { anel: 12 }) : M(0x6b4a2e), MAT_COPINHA = [0x5ea33a, 0x6fb544, 0x4f9432].map(c => AC ? new THREE.MeshStandardMaterial({ color: c, roughness: .75 }) : M(c)), MAT_UVINHA = AC ? new THREE.MeshPhysicalMaterial({ color: 0x4a1a58, roughness: .45, clearcoat: .5 }) : M(0x5a2266);
const videirinha = (x, y, z, k) => { const tr = new THREE.Mesh(new THREE.CylinderGeometry(.06, .09, .8, AC ? 10 : 5), MAT_TRONQUINHO); tr.position.set(x, y + .4, z); add(tr);
  const c = new THREE.Mesh(AC ? FOLHAGEM[((k % 3) + 3) % 3] : new THREE.DodecahedronGeometry(.55, 0), MAT_COPINHA[((k % 3) + 3) % 3]); if (AC) c.receiveShadow = true; c.position.set(x, y + 1.0, z); c.scale.set(1.75, .7, .85); c.castShadow = true; add(c);
  if (hs(k + 9) > .35) { const u = new THREE.Mesh(new THREE.IcosahedronGeometry(.16, AC ? 2 : 0), MAT_UVINHA); u.position.set(x + (hs(k) - .5) * .9, y + .62, z + .3); u.scale.y = 1.5; add(u); } };
for (let n = 1; n <= 4; n++) { const zf = -6 - (n - 1) * 4.6, y0 = (n - 1) * 1.5, y1 = n * 1.5;
  const topo = new THREE.Mesh(new THREE.BoxGeometry(60, y1 + PROF, 4.6), AC ? matTx(0x6fae3e, TXL.grama, 30, 3, { bumpScale: 1.5 }) : MAT_GRAMA); topo.position.set(0, (y1 - PROF) / 2, zf - 2.3); topo.receiveShadow = true; add(topo);
  let k = n * 1000; for (let r = 0; r < 3; r++) { const y = y0 + .25 + r * .5; let x = -30 + (r % 2) * .5; while (x < 30) { const w = .8 + hs(k) * .7; pedra(x + w / 2, y, zf + .1 + hs(k + 1) * .06, w - .06, .46, .4, k); x += w; k++; } }
  for (let x = -26 + (n % 2) * .8; x < 26; x += 1.7) videirinha(x + (hs(x * 3 + n) - .5) * .3, y1, zf - 2.2, Math.round(x * 10 + n)); }
// colinas e ciprestes ao fundo
[[-30, -70, 22, 0x8fbf6a], [8, -80, 26, 0x9cc77a], [40, -66, 18, 0x86b663], [-8, -95, 30, 0xa9cfa0]].forEach(([x, z, r, c]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, AC ? 48 : 14, AC ? 20 : 8, 0, 6.3, 0, Math.PI / 2), AC ? matTx(c, TXL.grama, 12, 4, { bumpScale: 1 }) : M(c)); m.position.set(x, 4, z); m.scale.y = .45; S.add(m); });
[[-9, -24], [-12, -26], [11, -22], [14, -27], [17, -24], [-16, -20]].forEach(([x, z], k) => { const y = Math.min(6, Math.floor((-z - 6) / 4.6 + 1) * 1.5);
  const c = new THREE.Mesh(new THREE.ConeGeometry(.6, 4.2, AC ? 24 : 7, AC ? 6 : 1), AC ? matTx(0x2f6a34, TXL.grama, 2, 3, { bumpScale: 3 }) : M(0x2f6a34)); c.position.set(x, y + 2.3, z); c.castShadow = true; add(c); });
// ---- espaldeira (postes e arame) ----
const MAT_POSTE = AC ? AC.mat.madeira(0x8a6a48, 1, 1, { anel: 10 }) : M(0x8a6a48);
[-3.1, 3.1].forEach(x => { const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.14, 3, .14), MAT_POSTE)); p.position.set(x, 1.5, ZT - .05); add(p); });
{ const a = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 6.2, AC ? 8 : 4), AC ? AC.mat.metal(0xb0aaa4) : M(0x9a9a9a, { roughness: .4 })); a.rotation.z = Math.PI / 2; a.position.set(0, 2.5, ZT - .1); add(a); }
// ---- a videira grande ----
const cv = pts => new THREE.CatmullRomCurve3(pts.map(([x, y, z = ZT]) => V(x, y, z)));
const TR = cv([[0, -.08], [.24, .55], [-.2, 1.2], [.16, 1.85], [0, 2.4]]);
const AL = cv([[0, 2.4], [-.5, 2.62], [-1.2, 2.55], [-1.9, 2.62]]), PL = cv([[-1.9, 2.62], [-2.25, 2.85], [-2.45, 3.2], [-2.5, 3.55]]);
const AR = cv([[0, 2.4], [.5, 2.6], [1.2, 2.52], [1.9, 2.6]]), PR = cv([[1.9, 2.6], [2.2, 2.85], [2.4, 3.2], [2.45, 3.55]]);
const SC0 = cv([[0, 2.4], [-.04, 2.55], [-.08, 2.68]]), SC1 = cv([[-.08, 2.68], [-.2, 3.05], [-.35, 3.45], [-.3, 3.9], [-.15, 4.25]]);
const PC = SC1.getPointAt(0).clone();                     // ponto do corte do ramo (fala 7)
// VISUAL_ALTO: casca com fissuras ao longo do tronco (veio da madeira esticado), ramos lisos, broto verde brilhante
const CASCA = AC ? AC.tex.madeira({ sem: 9, anel: 9 }) : null;
const MAT_TRONCO = AC ? matTx(0x6e4b2c, CASCA, 3, 2, { bumpScale: 6, clippingPlanes: [CORTE_T], side: THREE.DoubleSide }) : M(0x6e4b2c, { clippingPlanes: [CORTE_T], side: THREE.DoubleSide }),
  MAT_RAMO = AC ? matTx(0x7a5634, CASCA, 2, 1, { bumpScale: 3 }) : M(0x7a5634), MAT_RAMO_C = AC ? matTx(0x7a5634, CASCA, 2, 1, { bumpScale: 3 }) : M(0x7a5634),
  MAT_PONTA = AC ? new THREE.MeshStandardMaterial({ color: 0x86a24a, roughness: .5 }) : M(0x86a24a);
const TRONCO = new THREE.Group(); add(TRONCO);
{ const t = sombra(new THREE.Mesh(new THREE.TubeGeometry(TR, AC ? 96 : 48, .24, AC ? 28 : 10, false), MAT_TRONCO)); TRONCO.add(t);
  const b = sombra(new THREE.Mesh(new THREE.SphereGeometry(.34, AC ? 28 : 10, AC ? 18 : 8), MAT_TRONCO)); b.position.set(0, -.02, ZT); b.scale.y = .55; TRONCO.add(b);
  const c = sombra(new THREE.Mesh(new THREE.SphereGeometry(.27, AC ? 28 : 10, AC ? 18 : 8), MAT_TRONCO)); c.position.set(0, 2.4, ZT); TRONCO.add(c);
  [[.18, .62], [-.17, 1.22], [.14, 1.86]].forEach(([x, y]) => { const n = sombra(new THREE.Mesh(AC ? rochaGeo(.13, x * 10, .2, 2) : new THREE.DodecahedronGeometry(.13, 0), MAT_TRONCO)); n.position.set(x + Math.sign(x) * .16, y, ZT); TRONCO.add(n); }); }
// face do corte do tronco (madeira clara) e os canos (seiva) por dentro
function fita(curva, larg, z, n = 48) { const pos = [], idx = [];
  for (let q = 0; q <= n; q++) { const u = q / n, p = curva.getPointAt(u), d = curva.getTangentAt(u), nx = -d.y, ny = d.x, L = Math.hypot(nx, ny) || 1;
    pos.push(p.x - nx / L * larg, p.y - ny / L * larg, z, p.x + nx / L * larg, p.y + ny / L * larg, z); if (q) { const a = (q - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  if (AC) g.setAttribute('uv', new THREE.Float32BufferAttribute([...Array(n + 1)].flatMap((_, q) => [q / n, 0, q / n, 1]), 2)); return g; }
const FACE_T = new THREE.Mesh(fita(TR, .235, ZT + .004, AC ? 96 : 48), AC ? matTx(0xe8c890, AC.tex.madeira({ sem: 12, anel: 6 }), 4, 1, { bumpScale: 1.5, side: THREE.DoubleSide }) : M(0xe0bf86, { side: THREE.DoubleSide })); add(FACE_T);
const MAT_CANO = AC ? new THREE.MeshPhysicalMaterial({ color: 0x9fe0a0, emissive: 0x3aa050, emissiveIntensity: .3, roughness: .35, clearcoat: .8, clearcoatRoughness: .2 }) : new THREE.MeshStandardMaterial({ color: 0x9fe0a0, emissive: 0x3aa050, emissiveIntensity: .3, roughness: .5 });
const lado = (curva, off) => cv([...Array(13)].map((_, q) => { const u = q / 12, p = curva.getPointAt(u), d = curva.getTangentAt(u), L = Math.hypot(d.x, d.y) || 1; return [p.x - d.y / L * off, p.y + d.x / L * off]; }));
const CANOS_C = [-.13, -.045, .045, .13].map(o => lado(TR, o));
const CANOS = CANOS_C.map(c => { const m = new THREE.Mesh(new THREE.TubeGeometry(c, AC ? 80 : 40, .03, AC ? 12 : 6, false), MAT_CANO); m.position.z = .01; add(m); return m; });
// raízes no corte do solo
const MAT_RAIZ = AC ? matTx(0xe6c08e, AC.tex.couro({ sem: 14 }), 4, 1, { bumpScale: 1.5, emissive: 0xffb050, emissiveIntensity: 0 }) : M(0xe6c08e, { emissive: 0xffb050, emissiveIntensity: 0 });
const RAIZ_C = [], RAIZES = [];
{ const base = V(0, -.1, ZT); const raiz = (pts, r) => { const c = new THREE.CatmullRomCurve3(pts); RAIZ_C.push(c); const m = sombra(new THREE.Mesh(new THREE.TubeGeometry(c, AC ? 48 : 30, r, AC ? 12 : 6, false), MAT_RAIZ)); add(m); RAIZES.push(m); return c; };
  [[-1.75, 2.0], [-1.1, 2.7], [-.45, 3.2], [.2, 3.4], [.85, 2.9], [1.4, 2.3], [1.85, 1.5]].forEach(([dx, dp], k) => {
    const pts = [base, V(dx * .15, -.45, -.05), V(dx * .45 + (hs(k) - .5) * .3, -.4 - dp * .35, 0), V(dx * .75 + (hs(k + 1) - .5) * .3, -.3 - dp * .7, 0), V(dx, -.2 - dp, 0)];
    const c = raiz(pts, .075);
    [.45, .7].forEach((u, q) => { const p = c.getPointAt(u), s = (q ? -1 : 1) * (dx >= 0 ? 1 : -1); raiz([p, V(p.x + s * .25, p.y - .25, 0), V(p.x + s * .42 + (hs(k + q) - .5) * .2, p.y - .55, 0)], .035); }); }); }
// ---- folhas ----
const FOLHA_G = (() => { const s = new THREE.Shape(); s.moveTo(0, 0); [[-.16, .06], [-.42, .1], [-.32, .28], [-.44, .5], [-.2, .5], [-.12, .72], [0, .62], [.12, .72], [.2, .5], [.44, .5], [.32, .28], [.42, .1], [.16, .06]].forEach(([x, y]) => s.lineTo(x, y)); s.closePath();
  return new THREE.ShapeGeometry(s); })();
// VISUAL_ALTO: folha com nervuras, brilho de cera e luz atravessando (sheen)
const matFolha = c => AC ? new THREE.MeshPhysicalMaterial({ color: c, map: TXL.folha.map, bumpMap: TXL.folha.bump, bumpScale: 2, roughness: .5, sheen: .6, sheenColor: 0xd8ff90, sheenRoughness: .5, clearcoat: .25, clearcoatRoughness: .4, side: THREE.DoubleSide }) : M(c, { side: THREE.DoubleSide });
const MAT_FOLHA = matFolha(0x5fae3a), MAT_FOLHA_C = matFolha(0x5fae3a), MAT_FOLHA_P = matFolha(0x7cc24c);
const MAT_PECIOLO = M(0x6f9a3a, { flatShading: !AC });
function folha(g, p, k, esc, mat) { const f = new THREE.Group(); f.position.copy(p); const pe = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, .22, AC ? 8 : 4), MAT_PECIOLO); pe.position.y = .1; f.add(pe);
  const b = sombra(new THREE.Mesh(FOLHA_G, mat)); b.position.set(0, .18, .02); b.rotation.x = -.35 - hs(k) * .3; f.add(b);
  f.rotation.z = (hs(k + 3) - .5) * 1.4; f.rotation.y = (hs(k + 5) - .5) * .6; f.scale.setScalar(esc); f.userData = { b, k, z0: f.rotation.z }; g.add(f); return f; }
// ---- cachos de uva ----
const MAT_UVA_L = AC ? new THREE.MeshPhysicalMaterial({ color: 0x4e1a5e, roughness: .42, clearcoat: .7, clearcoatRoughness: .25, sheen: .8, sheenColor: 0x9a8ab8, sheenRoughness: .5, emissive: 0xc060ff, emissiveIntensity: 0 })
  : M(0x4e1a5e, { flatShading: false, roughness: .35, emissive: 0xc060ff, emissiveIntensity: 0 }), MAT_UVA_R = MAT_UVA_L.clone(), MAT_UVA_C = MAT_UVA_L.clone();
const UVA_G = new THREE.SphereGeometry(.085, AC ? 20 : 10, AC ? 14 : 7);
function cacho(g, p, mat, k) { const c = new THREE.Group(); c.position.copy(p).add(V(0, -.08, .08));
  for (let q = 0; q < 30; q++) { const y = -.12 - q * .021, r = .2 * (1 - q / 36); const u = sombra(new THREE.Mesh(UVA_G, mat)); const a = q * 2.4 + k; u.position.set(Math.cos(a) * r * (.5 + hs(q + k) * .5), y, Math.sin(a) * r * (.5 + hs(q + k + 1) * .5)); c.add(u); }
  const ca = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, .18, AC ? 8 : 5), MAT_PECIOLO); ca.position.y = -.04; c.add(ca); g.add(c); return c; }
// ---- os ramos (grupos para cair/crescer) ----
const tubo = (curva, r, mat, seg = 30) => sombra(new THREE.Mesh(new THREE.TubeGeometry(curva, AC ? seg * 2 : seg, r, AC ? 14 : 7, false), mat));
const COPA = new THREE.Group(); add(COPA);
const RAMO_L = tubo(AL, .085, MAT_RAMO), RAMO_R = tubo(AR, .085, MAT_RAMO); COPA.add(RAMO_L, RAMO_R);
const FOLHAS_L = [.18, .45, .62, .9].map((u, k) => folha(COPA, AL.getPointAt(u), k, 1, MAT_FOLHA)), FOLHAS_R = [.15, .42, .6, .88].map((u, k) => folha(COPA, AR.getPointAt(u), k + 20, 1, MAT_FOLHA));
FOLHAS_L.forEach((f, k) => f.userData.u = [.18, .45, .62, .9][k]); FOLHAS_R.forEach((f, k) => f.userData.u = [.15, .42, .6, .88][k]);
const CACHOS_L = [.35, .75].map((u, k) => { const c = cacho(COPA, AL.getPointAt(u), MAT_UVA_L, k); c.userData.u = u; return c; }), CACHOS_R = [.35, .75].map((u, k) => { const c = cacho(COPA, AR.getPointAt(u), MAT_UVA_R, k + 5); c.userData.u = u; return c; });
const CACHOS_EXTRA = [[AL, .55], [AR, .55], [AL, .12], [AR, .14]].map(([c, u], k) => cacho(COPA, c.getPointAt(u), k % 2 ? MAT_UVA_R : MAT_UVA_L, k + 11));
// pontas (as que só gastam seiva; caem na poda) — grupo com pivô na base da ponta
function ponta(curva, k0) { const g = new THREE.Group(), p0 = curva.getPointAt(0).clone(); g.position.copy(p0); COPA.add(g); const inner = new THREE.Group(); inner.position.copy(p0).multiplyScalar(-1); g.add(inner);
  inner.add(tubo(curva, .05, MAT_PONTA, 20)); [.35, .7, 1].forEach((u, k) => folha(inner, curva.getPointAt(u), k0 + k, .7, MAT_FOLHA_P));
  const gav = new THREE.Mesh(new THREE.TorusGeometry(.1, .012, AC ? 8 : 4, AC ? 32 : 16, 4.5), MAT_PONTA); gav.position.copy(curva.getPointAt(.55)).add(V(.12, 0, .05)); inner.add(gav); g.userData.p0 = p0; return g; }
const PONTA_L = ponta(PL, 40), PONTA_R = ponta(PR, 50);
// ramo de cima (o que é cortado na fala 7): toco fica, o resto cai
const TOCO = tubo(SC0, .07, MAT_RAMO_C, 8); COPA.add(TOCO);
const RAMO_C = new THREE.Group(); RAMO_C.position.copy(PC); COPA.add(RAMO_C);
const RC_IN = new THREE.Group(); RC_IN.position.copy(PC).multiplyScalar(-1); RAMO_C.add(RC_IN);
RC_IN.add(tubo(SC1, .07, MAT_RAMO_C, 24));
const FOLHAS_C = [.25, .5, .75, 1].map((u, k) => folha(RC_IN, SC1.getPointAt(u), k + 60, .95, MAT_FOLHA_C));
const CACHO_C = cacho(RC_IN, SC1.getPointAt(.45), MAT_UVA_C, 70);
// ---- seiva: pontinhos de luz (água azul, alimento amarelo) ----
const MAT_GOTA_A = new THREE.MeshBasicMaterial({ color: 0x6ad4ff }), MAT_GOTA_S = new THREE.MeshBasicMaterial({ color: 0xffe25a });
const GOTA_G = new THREE.SphereGeometry(.05, 8, 6);
const SEIVA = [...Array(90)].map((_, k) => { const m = new THREE.Mesh(GOTA_G, k % 3 ? MAT_GOTA_S : MAT_GOTA_A); m.visible = false; add(m); return m; });
const AGUA_R = [...Array(42)].map((_, k) => { const m = new THREE.Mesh(GOTA_G, MAT_GOTA_A); m.visible = false; add(m); return m; });
const ANEL = new THREE.Mesh(new THREE.TorusGeometry(.32, .05, 6, 20), new THREE.MeshBasicMaterial({ color: 0xffe070, transparent: true, opacity: .9 })); ANEL.visible = false; add(ANEL);
// ---- tesoura de poda ----
const TESOURA = new THREE.Group(); add(TESOURA);
const LAMINAS = [1, -1].map(s => { const g = new THREE.Group(); TESOURA.add(g);
  const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.quadraticCurveTo(.25, .1 * s, .55, .02 * s); sh.lineTo(.5, -.04 * s); sh.quadraticCurveTo(.25, 0, 0, -.05 * s); sh.closePath();
  const l = sombra(new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .03, bevelEnabled: false }), AC ? new THREE.MeshPhysicalMaterial({ color: 0xd4dae0, roughness: .18, metalness: .9, clearcoat: .5 }) : M(0xd4dae0, { roughness: .25, metalness: .6 }))); l.position.z = s > 0 ? 0 : -.035; g.add(l);
  const c = sombra(new THREE.Mesh(new THREE.BoxGeometry(.6, .09, .07), AC ? new THREE.MeshPhysicalMaterial({ color: 0xd8282a, roughness: .35, clearcoat: .6 }) : M(0xd8282a))); c.position.set(-.36, -.03 * s, -.015); c.rotation.z = .12 * s; g.add(c); return g; });
{ const p = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .1, 10), M(0x555555)); p.rotation.x = Math.PI / 2; TESOURA.add(p); }
TESOURA.visible = false;
// ---- fogo (ramo seco, fala 8) ----
const FOGO = new THREE.Group(); add(FOGO);
const CHAMAS = [...Array(9)].map((_, k) => { const m = new THREE.Mesh(new THREE.ConeGeometry(.12 + hs(k) * .08, .55 + hs(k + 1) * .4, 7), new THREE.MeshBasicMaterial({ color: k % 3 ? 0xffa020 : 0xffe060, transparent: true, opacity: .9 }));
  m.position.set(-1.6 * hs(k + 3) + .1, .25, (hs(k + 4) - .5) * .3); FOGO.add(m); return m; });
const LUZ_F = new THREE.PointLight(0xff8a30, 0, 6, 1.6); LUZ_F.position.set(-.8, .8, .3); FOGO.add(LUZ_F);
// ---- placa com a referência (fala 12) ----
const PERG = new THREE.Group(); add(PERG);
const PERG_CV = document.createElement('canvas'); PERG_CV.width = 1024; PERG_CV.height = 512;
const pergTex = new THREE.CanvasTexture(PERG_CV); pergTex.colorSpace = THREE.SRGBColorSpace; let pergFeito = false;
const desenhaPerg = () => { if (pergFeito) return; pergFeito = true; const x = PERG_CV.getContext('2d'); x.fillStyle = '#9a6a3c'; x.fillRect(0, 0, 1024, 512);
  for (let k = 0; k < 60; k++) { x.strokeStyle = `rgba(70,40,18,${.15 + hs(k) * .2})`; x.lineWidth = 2 + hs(k + 1) * 4; x.beginPath(); const y = hs(k + 2) * 512; x.moveTo(0, y); x.bezierCurveTo(300, y + (hs(k + 3) - .5) * 30, 700, y + (hs(k + 4) - .5) * 30, 1024, y + (hs(k + 5) - .5) * 20); x.stroke(); }
  x.strokeStyle = '#5a3818'; x.lineWidth = 22; x.strokeRect(11, 11, 1002, 490);
  x.fillStyle = '#fff3d6'; x.textAlign = 'center'; x.font = '900 136px Int'; x.fillText('JOÃO 15:1-6', 512, 225); x.font = 'italic 700 46px Int'; x.fillText('"Eu sou a videira, vocês os ramos."', 512, 345); pergTex.needsUpdate = true; };
const PERG_F = new THREE.Mesh(new THREE.PlaneGeometry(4, 2), new THREE.MeshStandardMaterial({ map: pergTex, roughness: .9, side: THREE.DoubleSide })); PERG.add(PERG_F);
const ROLOS = [-1, 1].map(s => { const r = sombra(new THREE.Mesh(new THREE.BoxGeometry(.16, 2.3, .16), AC ? AC.mat.madeira(0x5a3818) : M(0x5a3818))); PERG.add(r); r.userData.s = s; return r; });
// ---- pólen dourado (luz da manhã) ----
const PO = [...Array(70)].map((_, k) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.035 + hs(k + 3) * .035, 0), new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0 })); add(m); return m; });
// ---- VISUAL_ALTO (08/12): sombra de contato no pé da videira, pólen no ar contra o sol, reflexo do céu nas uvas ----
if (AC) {
  AC.contato(MUNDO, V(0, .006, ZT + .1), .9, .55, .55);
  AC.poeira(260, V(0, 2.5, 1), V(9, 5, 5), 0xffe8b0, MUNDO);
  AC.ambiente(V(0, 3, 4), [TRONCO, COPA], .35);
}
