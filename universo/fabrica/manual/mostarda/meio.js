// ---------- MOSTARDA (cena escrita à mão, 07/12) · campo da Galileia na primavera; solo em corte; semente gigante em corte ----------
chao.visible = false;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = (m, g = MUNDO) => { g.add(m); return m; };
R.localClippingEnabled = true;
const CORTE = new THREE.Plane(V(0, 0, -1), 1000);   // constante 0 = some a metade da frente (z>0)
const AC = typeof ACAB !== 'undefined' ? ACAB : null;   // kit de acabamento (só com window.VISUAL_ALTO)
// ---- texturas locais do visual alto: terra com torrões, grama, folhagem, nervura da folha, células da reserva ----
const TXL = AC ? (() => { const w = 512, cz = v => { v = cl(v) * 255; return [v, v, v]; }, X = {};
  { const a = AC.ruido(w, w, 6, 6, 5, 21), b = AC.ruido(w, w, 48, 48, 2, 22), c = AC.ruido(w, w, 14, 14, 3, 23);
    X.terra = { map: AC.pinta(w, w, i => cz((.8 + .35 * (a[i] - .5) + .3 * (b[i] - .5) - (c[i] > .64 ? .2 : 0) + (b[i] > .86 ? .18 : 0)) * 1.12), true),
      bump: AC.pinta(w, w, i => cz(.45 + .35 * b[i] + .3 * a[i] - (c[i] > .64 ? .35 : 0)), false), rough: AC.pinta(w, w, i => cz(.82 + .18 * a[i]), false) }; }
  { const a = AC.ruido(w, w, 4, 4, 4, 31), f = AC.ruido(w, w, 96, 64, 2, 32), d = AC.ruido(w, w, 40, 40, 2, 33);
    X.grama = { map: AC.pinta(w, w, i => cz((.78 + .3 * (a[i] - .5) + .35 * (f[i] - .5) + (d[i] > .8 ? .14 : 0) - (d[i] < .18 ? .12 : 0)) * 1.12), true),
      bump: AC.pinta(w, w, i => cz(.3 + .6 * f[i] + .1 * d[i]), false), rough: AC.pinta(w, w, i => cz(.8 + .2 * f[i]), false) }; }
  { const a = AC.ruido(w, w, 10, 10, 3, 41), b = AC.ruido(w, w, 36, 36, 2, 42);   // folhagem: tufos de folhas claras e vãos escuros
    X.folhagem = { map: AC.pinta(w, w, i => cz((.72 + .45 * (b[i] - .5) + .25 * (a[i] - .5) - (b[i] < .3 ? .22 : 0)) * 1.15), true),
      bump: AC.pinta(w, w, i => cz(.2 + .8 * b[i] * (.6 + .4 * a[i])), false), rough: AC.pinta(w, w, i => cz(.7 + .2 * a[i]), false) }; }
  { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#d8d8d8'; x.fillRect(0, 0, 256, 256);   // nervuras (u=0 é o meio da folha)
    x.strokeStyle = '#ffffff'; x.lineCap = 'round'; x.lineWidth = 7; x.beginPath(); x.moveTo(128, 256); x.lineTo(128, 0); x.stroke(); x.lineWidth = 3;
    for (let k = 0; k < 7; k++) { const y = 230 - k * 30; [-1, 1].forEach(s => { x.beginPath(); x.moveTo(128, y); x.quadraticCurveTo(128 + s * 50, y - 25, 128 + s * 120, y - 60); x.stroke(); }); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.offset.set(.5, 0); X.nervura = t; }
  { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.fillStyle = '#e8e2d0'; x.fillRect(0, 0, 512, 512);   // reserva em corte: células cheias de grãos
    for (let gy = 0; gy < 22; gy++) for (let gx = 0; gx < 22; gx++) { const k = gy * 22 + gx, cx = (gx + .5 + (hs(k + 7000) - .5) * .5) * 512 / 22, cy = (gy + .5 + (hs(k + 7001) - .5) * .5) * 512 / 22, r = 9 + hs(k + 7002) * 3;
      x.fillStyle = `rgb(${250 - hs(k) * 18},${244 - hs(k) * 20},${226 - hs(k) * 30})`; x.strokeStyle = '#b8a77a'; x.lineWidth = 2; x.beginPath(); x.ellipse(cx, cy, r, r * (.8 + hs(k + 3) * .3), hs(k + 4) * 3, 0, 6.283); x.fill(); x.stroke();
      x.fillStyle = '#e0cf98'; for (let q = 0; q < 3; q++) { x.beginPath(); x.arc(cx + (hs(k * 3 + q) - .5) * r, cy + (hs(k * 3 + q + 1) - .5) * r, 1.6, 0, 6.283); x.fill(); } }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; X.celula = t; }
  return X; })() : null;
const repTx = (tx, ru, rv) => { const o = {}; for (const k in tx) { o[k] = tx[k].clone(); o[k].repeat.set(ru, rv); o[k].needsUpdate = true; } return o; };
const matTx = (cor, tx, ru = 1, rv = 1, o = {}) => { const x = repTx(tx, ru, rv); return new THREE.MeshStandardMaterial({ color: cor, map: x.map, bumpMap: x.bump, roughnessMap: x.rough, roughness: 1, bumpScale: 2.5, ...o }); };
// copa orgânica: esfera com calombos (sombreamento suave), no lugar do icosaedro facetado
const copaGeo = (r, sem = 0) => { const g = new THREE.IcosahedronGeometry(r, 4), p = g.attributes.position, v = new THREE.Vector3();
  for (let k = 0; k < p.count; k++) { v.fromBufferAttribute(p, k); const n = v.clone().normalize(), a = sem * 1.7;
    const d = 1 + .13 * Math.sin(n.x * 5.1 + a) * Math.sin(n.y * 4.3 + a * .7) + .09 * Math.sin(n.z * 7.7 - a) * Math.cos(n.x * 6.1 + n.y * 3) + .05 * Math.sin(n.x * 17 + n.z * 13 + a);
    v.multiplyScalar(d); p.setXYZ(k, v.x, v.y, v.z); } g.computeVertexNormals(); return g; };
const FOLHAGEM = c => AC ? matTx(c, TXL.folhagem, 2, 2, { bumpScale: 4, roughness: 1 }) : M(c);
// ---- MUNDO DESTE VÍDEO: primavera na Galileia, céu limpo, sol de manhã ----
const CEU_G = 0x8fd3ff; S.background.setHex(CEU_G); S.fog.color.setHex(CEU_G); CEU.setHex(CEU_G); S.fog.near = 55; S.fog.far = 170;
sol.color.setHex(0xfff4dc); sol.intensity = 2.7; sol.position.set(6, 11, 8); hemi.color.setHex(0xe6f6ff); hemi.groundColor.setHex(0x6a8a3a); hemi.intensity = 1.35; R.toneMappingExposure = 1.12;
Object.assign(sol.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7 }); sol.shadow.camera.updateProjectionMatrix();
const GRAMA = 0x7cc850, TERRA = [0x5e3c22, 0x7a5232, 0x93683f], TERRA_M = [0x3e2614, 0x553820, 0x6a4a2c];
const FUNDO_T = -1.8, TR_X = 3, TR_Z = 10;   // vala do corte: |x|<3, 0<z<10, fundo -1.8
// chão de grama em 4 pedaços (deixa a vala aberta na frente do corte)
{ const g = (w, d, x, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d, 1, 1), AC ? matTx(GRAMA, TXL.grama, w / 3, d / 3, { bumpScale: 1.5 }) : M(GRAMA)); m.rotation.x = -Math.PI / 2; m.position.set(x, 0, z); m.receiveShadow = true; add(m); };
  g(240, 120, 0, -60); g(120 - TR_X, 120, -(120 + TR_X) / 2, 60); g(120 - TR_X, 120, (120 + TR_X) / 2, 60); g(2 * TR_X, 110, 0, TR_Z + 55); }
// bloco de terra em corte (face em z=0) com camadas
const SOLO = [];
{ const lim = [0, -.42, -1.05, FUNDO_T]; for (let k = 0; k < 3; k++) { const h = lim[k] - lim[k + 1]; const m = new THREE.Mesh(new THREE.BoxGeometry(2 * TR_X, h, 3), AC ? matTx(TERRA[k], TXL.terra, 4, Math.max(1, h * 1.4), { bumpScale: 4 }) : M(TERRA[k]));
    m.position.set(0, lim[k] - h / 2, -1.5); m.receiveShadow = true; add(m); SOLO.push(m); }
  const lip = new THREE.Mesh(new THREE.BoxGeometry(2 * TR_X + .02, .07, .12), AC ? matTx(0x5aa83a, TXL.grama, 6, .3) : M(0x5aa83a)); lip.position.set(0, -.02, -.04); add(lip);
  // paredes e fundo da vala
  [-1, 1].forEach(s => { const p = new THREE.Mesh(new THREE.BoxGeometry(.3, -FUNDO_T, TR_Z), AC ? matTx(TERRA[1], TXL.terra, 6, 1.4) : M(TERRA[1])); p.position.set(s * (TR_X + .15), FUNDO_T / 2, TR_Z / 2); p.receiveShadow = true; add(p); SOLO.push(p); });
  const f = new THREE.Mesh(new THREE.BoxGeometry(2 * TR_X + .6, .2, TR_Z), AC ? matTx(TERRA[2], TXL.terra, 4, 6) : M(TERRA[2])); f.position.set(0, FUNDO_T - .1, TR_Z / 2); f.receiveShadow = true; add(f);
  const fr = new THREE.Mesh(new THREE.BoxGeometry(2 * TR_X + .6, -FUNDO_T, .3), AC ? matTx(TERRA[1], TXL.terra, 4, 1.4) : M(TERRA[1])); fr.position.set(0, FUNDO_T / 2, TR_Z + .15); add(fr); }
// pedrinhas na face do corte
for (let k = 0; k < 34; k++) { const r = .03 + hs(k + 400) * .07; const pc = new THREE.Color(0x9a948a).offsetHSL(0, 0, (hs(k + 401) - .5) * .2); const p = new THREE.Mesh(new THREE.DodecahedronGeometry(r, AC ? 1 : 0), AC ? AC.mat.pedra(pc, k) : M(pc)); if (AC) { p.scale.set(1, .7 + hs(k + 404) * .3, .9); p.castShadow = true; }
  let x = (hs(k + 402) - .5) * 5.6; if (Math.abs(x) < .7) x += Math.sign(x || 1) * .8; p.position.set(x, -.12 - hs(k + 403) * 1.6, .0); p.rotation.set(k, k * 2, 0); add(p); }
// raízes de capim na camada de cima
for (let k = 0; k < 40; k++) { const x = (hs(k + 500) - .5) * 5.8; if (Math.abs(x) < .5) continue; const l = .1 + hs(k + 501) * .22;
  const m = new THREE.Mesh(new THREE.CylinderGeometry(.006, .01, l, 4), M(0xc9b48a)); m.position.set(x, -l / 2, .01); m.rotation.z = (hs(k + 502) - .5) * .8; add(m); }
// flores amarelas e tufos de capim no campo (instanciados)
const FLOR = (() => { const N = 1400, g = AC ? new THREE.IcosahedronGeometry(.06, 1) : new THREE.OctahedronGeometry(.07, 0), m = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: 0xffd21f, emissive: 0x8a6a00, emissiveIntensity: .25, flatShading: !AC, roughness: AC ? .55 : 1 }), N);
  const d = new THREE.Object3D(); let n = 0; for (let k = 0; n < N && k < 6000; k++) { const x = (hs(k + 700) - .5) * 60, z = 18 - hs(k + 701) * 50;
    if (Math.abs(x) < TR_X + .6 && z > -.4) continue; if (x * x + z * z < 1.2) continue; d.position.set(x, .16 + hs(k + 702) * .1, z); d.scale.set(1, .6, 1).multiplyScalar(.7 + hs(k + 703) * .7); d.rotation.y = k; d.updateMatrix(); m.setMatrixAt(n++, d.matrix); }
  m.count = n; add(m); return m; })();
const TUFO = (() => { const N = 1000, m = new THREE.InstancedMesh(new THREE.ConeGeometry(.06, .3, AC ? 6 : 4), AC ? new THREE.MeshStandardMaterial({ color: 0x4f9a30, roughness: .75 }) : M(0x4f9a30), N); const d = new THREE.Object3D(); let n = 0;
  for (let k = 0; n < N && k < 5000; k++) { const x = (hs(k + 900) - .5) * 50, z = 16 - hs(k + 901) * 40; if (Math.abs(x) < TR_X + .5 && z > -.4) continue; if (x * x + z * z < 1) continue;
    d.position.set(x, .12, z); d.rotation.set((hs(k + 902) - .5) * .4, k, 0); d.scale.setScalar(.7 + hs(k + 903)); d.updateMatrix(); m.setMatrixAt(n++, d.matrix); } m.count = n; add(m); return m; })();
// morros verdes ao fundo, lago azul, oliveiras
{ const morro = (x, z, sx, sy, sz, c) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, AC ? 64 : 14, AC ? 24 : 8, 0, Math.PI * 2, 0, Math.PI / 2), AC ? matTx(c, TXL.grama, 40, 10, { bumpScale: 1 }) : M(c)); m.scale.set(sx, sy, sz); m.position.set(x, -.2, z); add(m); return m; };
  morro(-30, -62, 30, 12, 16, 0x6fbe48); morro(26, -70, 34, 15, 18, 0x86c95a); morro(-4, -80, 30, 9, 12, 0x9ad36a); morro(-18, -26, 14, 3.5, 7, 0x79c450);
  // manchas amarelas nos morros
  for (let k = 0; k < 60; k++) { const a = hs(k + 50) * Math.PI * 2, rr = .3 + hs(k + 51) * .55, cx = k % 2 ? -30 : 26, cz = k % 2 ? -62 : -70, sx = k % 2 ? 30 : 34, sy = k % 2 ? 12 : 15, sz = k % 2 ? 16 : 18;
    const x = Math.cos(a) * rr, z = Math.sin(a) * rr, y = Math.sqrt(Math.max(0, 1 - rr * rr)); if (z < -.2) continue;
    const m = new THREE.Mesh(new THREE.CircleGeometry(1.4 + hs(k + 52) * 1.6, AC ? 18 : 7), AC ? matTx(0xf2d230, TXL.folhagem, 1, 1, { side: THREE.DoubleSide, bumpScale: 1 }) : M(0xf2d230, { side: THREE.DoubleSide })); m.position.set(cx + x * sx, -.2 + y * sy + .15, cz + z * sz); m.lookAt(cx + x * sx * 2, -.2 + y * sy * 2, cz + z * sz * 2); add(m); }
  const lago = new THREE.Mesh(new THREE.CircleGeometry(1, 40), AC ? AC.mat.liquido(0x2f7ac0, { emissive: 0x0a3a70, emissiveIntensity: .3, roughness: .06, envMapIntensity: 1.2 }) : new THREE.MeshStandardMaterial({ color: 0x2f8ad8, roughness: .15, metalness: .1, emissive: 0x0a3a70, emissiveIntensity: .35 }));
  lago.rotation.x = -Math.PI / 2; lago.scale.set(30, 11, 1); lago.position.set(6, .03, -44); add(lago);
  const areia = new THREE.Mesh(new THREE.CircleGeometry(1, 40), M(0xe8d9a0)); areia.rotation.x = -Math.PI / 2; areia.scale.set(31.5, 12.3, 1); areia.position.set(6, .02, -44); add(areia);
  // barquinho no lago
  const barco = new THREE.Group(); barco.position.set(12, .05, -40); add(barco); const cs = new THREE.Mesh(new THREE.BoxGeometry(2.2, .4, .8), AC ? AC.mat.madeira(0x8a5a34, 1, 1, { tabuas: 4 }) : M(0x8a5a34)); cs.position.y = .2; barco.add(cs);
  const ms = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 2.4, 5), M(0x6a4428)); ms.position.y = 1.4; barco.add(ms); const vela = new THREE.Mesh(new THREE.ConeGeometry(.8, 2, 3), M(0xf4ecd8)); vela.position.set(.3, 1.6, 0); vela.scale.z = .1; barco.add(vela);
  const oliva = (x, z, s) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); add(g); const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.18, .28, 1.4, AC ? 14 : 6), AC ? AC.mat.madeira(0x7b6650, 1, 1, { anel: 6 }) : M(0x6b5640))); tr.position.y = .7; tr.rotation.z = .12; g.add(tr);
    [[0, 1.7, 0, 1], [.6, 1.5, .2, .7], [-.55, 1.55, -.1, .75], [.1, 2.2, -.2, .6]].forEach(([a, b, c, r], q) => { const f = sombra(new THREE.Mesh(AC ? copaGeo(r, q + x) : new THREE.IcosahedronGeometry(r, 0), FOLHAGEM(q % 2 ? 0x7d9a6a : 0x8aa878))); f.position.set(a, b, c); f.scale.y = .75; g.add(f); }); };
  [[-9, -10, 1.2], [-14, -16, 1.4], [10, -12, 1.3], [16, -20, 1.6], [-6, -22, 1.1], [5, -26, 1.2], [-22, -8, 1.5], [20, -6, 1.4], [-12, 4, 1.2], [13, 3, 1.3]].forEach(a => oliva(...a));
  // murinho de pedra solta
  for (let k = 0; k < 26; k++) { const pc = new THREE.Color(0xcfc6b4).offsetHSL(0, 0, (hs(k + 61) - .5) * .15); const p = sombra(new THREE.Mesh(new THREE.DodecahedronGeometry(.35 + hs(k + 60) * .15, AC ? 1 : 0), AC ? AC.mat.pedra(pc, k) : M(pc))); p.position.set(-14 + k * .75, .2, -6.5 + Math.sin(k * .5) * .3); p.scale.y = .7; add(p); } }
// nuvens
const NUVENS = [...Array(6)].map((_, k) => { const g = new THREE.Group(); [[0, 0, 0, 2.2], [2, .3, 0, 1.7], [-2, -.1, .3, 1.6], [.8, 1.1, 0, 1.5]].forEach(([x, y, z, r]) => { const m = new THREE.Mesh(AC ? copaGeo(r, x + y) : new THREE.IcosahedronGeometry(r, 1), new THREE.MeshStandardMaterial({ color: 0xffffff, flatShading: !AC, emissive: AC ? 0xf0dcc8 : 0xdfeaf5, emissiveIntensity: AC ? .45 : .35, roughness: 1 })); m.position.set(x, y, z); g.add(m); });
  g.position.set(0, 11 + hs(k + 80) * 4, -45 - hs(k + 81) * 20); g.scale.setScalar(1 + hs(k + 82) * .8); S.add(g); return g; });

// ---- MÃO com centenas de sementes (fala 1) ----
const PELE_C = 0xc98d63;
const PELE = AC ? (() => { const cm = AC.mat.couro(PELE_C); return new THREE.MeshPhysicalMaterial({ color: 0xb0704a, roughness: .6, bumpMap: cm.bumpMap, bumpScale: .5, sheen: .25, sheenColor: 0xffb890, sheenRoughness: .5 }); })() : null;
const MP = c => AC ? PELE : M(c);
const MAO = new THREE.Group(); add(MAO);
{ const palma = sombra(new THREE.Mesh(new THREE.SphereGeometry(1, AC ? 40 : 14, AC ? 24 : 8), MP(PELE_C))); palma.scale.set(.44, .11, .52); MAO.add(palma);
  [-.28, -.095, .095, .28].forEach((x, q) => { const L = .36 - Math.abs(q - 1.5) * .04; const d = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.075, L, AC ? 8 : 4, AC ? 16 : 8), MP(PELE_C))); d.rotation.x = -Math.PI / 2 + .3; d.position.set(x, .1, -.36 - L / 2); MAO.add(d); });
  const pol = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.085, .3, AC ? 8 : 4, AC ? 16 : 8), MP(PELE_C))); pol.rotation.set(-Math.PI / 2, 0, -1.0); pol.position.set(.4, .06, .0); pol.rotation.x = -1.2; MAO.add(pol);
  const pulso = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.19, 1.3, AC ? 8 : 4, AC ? 20 : 10), MP(PELE_C))); pulso.rotation.x = Math.PI / 2 + .35; pulso.position.set(0, -.3, 1.0); MAO.add(pulso);
  const manga = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.3, .32, 1.2, AC ? 24 : 10), AC ? AC.mat.couro(0xe8dcc0, { roughness: .95, bumpScale: 1 }) : M(0xe2d2a8))); manga.rotation.x = Math.PI / 2 + .35; manga.position.set(0, -.62, 1.9); MAO.add(manga); }
const GRAOS = (() => { const N = 420, m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.022, AC ? 3 : 1), AC ? new THREE.MeshPhysicalMaterial({ roughness: .45, clearcoat: .3, clearcoatRoughness: .35 }) : new THREE.MeshStandardMaterial({ roughness: .5, flatShading: true }), N); const d = new THREE.Object3D(); const c = new THREE.Color();
  for (let k = 0; k < N; k++) { const a = hs(k + 1100) * Math.PI * 2, r = Math.sqrt(hs(k + 1101)); const x = Math.cos(a) * r * .34, z = Math.sin(a) * r * .4 - .02;
    d.position.set(x, .1 + (1 - r * r) * .12 * (.4 + .6 * hs(k + 1102)), z); d.updateMatrix(); m.setMatrixAt(k, d.matrix); m.setColorAt(k, c.setHex([0x6a2e16, 0x7a3a1c, 0x5a2410, 0x8a4a24][k % 4])); }
  MAO.add(m); return m; })();
const HEROI = new THREE.Mesh(new THREE.IcosahedronGeometry(.026, AC ? 3 : 1), new THREE.MeshStandardMaterial({ color: 0x8a4a24, emissive: 0xffa030, emissiveIntensity: 0, flatShading: !AC, roughness: AC ? .4 : 1 })); add(HEROI);
const AURA = new THREE.Mesh(new THREE.RingGeometry(.9, 1, 32), new THREE.MeshBasicMaterial({ color: 0xffd21f, transparent: true, opacity: 0, side: THREE.DoubleSide })); add(AURA);

// ---- SEMENTE (gigante em corte nas falas 2–3; a mesma vai pra terra e vira planta) ----
const SEM = new THREE.Group(); add(SEM);
const CASCA_C = 0x6b3a1e, RESERVA_C = 0xf3dc9a;
const cascaMat = AC ? AC.mat.couro(0x5e2e16, { roughness: .5, bumpScale: 3, side: THREE.DoubleSide, clippingPlanes: [CORTE] }) : new THREE.MeshStandardMaterial({ color: CASCA_C, roughness: .6, flatShading: true, side: THREE.DoubleSide, clippingPlanes: [CORTE] });
// casca em duas metades (esquerda/direita) para rachar
const CASCA = [-1, 1].map(s => { const g = new THREE.Group(); SEM.add(g); const geo = new THREE.SphereGeometry(1, AC ? 72 : 36, AC ? 48 : 24, s < 0 ? Math.PI : 0, Math.PI, 0, Math.PI);
  const p = geo.attributes.position; for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k); const n = 1 - .03 * Math.abs(Math.sin(x * 14 + z * 9) * Math.cos(y * 13 - z * 5)); p.setXYZ(k, x * n, y * n, z * n); }
  geo.computeVertexNormals(); geo.rotateY(Math.PI / 2);   // metade s<0 fica em x<0
  const m = sombra(new THREE.Mesh(geo, cascaMat)); g.add(m);
  // tampa do corte (reserva) e anel (casca) desta metade
  const tampa = new THREE.Mesh(new THREE.CircleGeometry(.955, AC ? 80 : 40, s < 0 ? Math.PI / 2 : -Math.PI / 2, Math.PI), new THREE.MeshStandardMaterial({ color: RESERVA_C, roughness: .7, emissive: 0xffb020, emissiveIntensity: 0, map: AC ? TXL.celula : null, bumpMap: AC ? TXL.celula : null, bumpScale: AC ? 1.5 : 1 })); g.add(tampa);
  const anel = new THREE.Mesh(new THREE.RingGeometry(.94, 1.0, AC ? 80 : 40, 1, s < 0 ? Math.PI / 2 : -Math.PI / 2, Math.PI), new THREE.MeshStandardMaterial({ color: 0x4a2412, roughness: .6, side: THREE.DoubleSide })); g.add(anel);
  g.userData = { s, tampa, anel, m }; return g; });
// grânulos da reserva (comida) desenhados na face
const GRANULOS = [...Array(46)].map((_, k) => { const a = hs(k + 1300) * Math.PI * 2, r = .45 + hs(k + 1301) * .42;
  const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.035 + hs(k + 1302) * .03, AC ? 2 : 0), new THREE.MeshStandardMaterial({ color: 0xe8c060, emissive: 0xffa000, emissiveIntensity: 0, flatShading: !AC, roughness: AC ? .45 : 1 }));
  m.userData = { x: Math.cos(a) * r, y: Math.sin(a) * r }; SEM.add(m); return m; });
// embrião: plantinha dobrada (raizinha + caule curvo + duas folhinhas dobradas)
const EMB_MAT = AC ? new THREE.MeshPhysicalMaterial({ color: 0x9fd45a, roughness: .42, clearcoat: .35, clearcoatRoughness: .4, sheen: .8, sheenColor: 0xe8ffb0, emissive: 0x6aff20, emissiveIntensity: 0 }) : new THREE.MeshStandardMaterial({ color: 0x9fd45a, roughness: .55, flatShading: true, emissive: 0x6aff20, emissiveIntensity: 0 });
const EMB = new THREE.Group(); SEM.add(EMB);
const EMB_PTS = [V(0, -.74, .02), V(-.26, -.42, .03), V(-.36, .02, .04), V(-.2, .42, .04), V(.12, .52, .04), V(.34, .32, .04)];
{ const tb = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(EMB_PTS), AC ? 80 : 40, .12, AC ? 24 : 10, false), EMB_MAT); EMB.add(tb);
  const ponta = new THREE.Mesh(new THREE.SphereGeometry(.12, AC ? 24 : 10, AC ? 16 : 8), EMB_MAT); ponta.position.copy(EMB_PTS[0]); EMB.add(ponta);
  [[.3, -.02, .07, .2], [.14, -.06, .1, -.15]].forEach(([x, y, z, r]) => { const f = new THREE.Mesh(new THREE.SphereGeometry(1, AC ? 32 : 14, AC ? 24 : 10), EMB_MAT); f.scale.set(.15, .38, .08); f.position.set(x, y, z); f.rotation.z = r; EMB.add(f); }); }
// gotas de água entrando na semente (fala 4)
const AGUA = [...Array(22)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.035, AC ? 16 : 8, AC ? 12 : 6), AC ? AC.mat.liquido(0x4aa8ff, { emissive: 0x1a60c0, emissiveIntensity: .5 }) : new THREE.MeshStandardMaterial({ color: 0x4aa8ff, emissive: 0x1a60c0, emissiveIntensity: .5, roughness: .1 })); m.scale.y = 1.3; add(m); m.visible = false; return m; });

// ---- PLANTA ----
const SY = -.45;   // profundidade da semente
const PLANTA = new THREE.Group(); add(PLANTA);
const TUBO_RAD = AC ? 10 : 6;   // lados do tubo (a lógica cresce a raiz pelo drawRange: 6 índices por lado)
const tuboCresce = (pts, r, cor) => { const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, r, TUBO_RAD, false); const m = sombra(new THREE.Mesh(g, AC ? new THREE.MeshPhysicalMaterial({ color: cor, roughness: .5, sheen: .7, sheenColor: 0xffffff }) : M(cor))); m.userData.curve = new THREE.CatmullRomCurve3(pts); g.setDrawRange(0, 0); PLANTA.add(m); return m; };
const RAIZ_C = 0xf2ead2;
const RAIZ = tuboCresce([V(0, SY - .17, .03), V(.04, SY - .5, .03), V(-.05, -1.05, .03), V(.03, -1.45, .03), V(-.02, -1.75, .03)], .035, RAIZ_C);
const LATS = [...Array(10)].map((_, k) => { const y0 = SY - .35 - k * .12, s = k % 2 ? 1 : -1, L = .35 + hs(k + 1500) * .5; const pts = [V(0, y0, .03)];
  for (let q = 1; q <= 4; q++) pts.push(V(s * L * q / 4, y0 - q * .07 - hs(k + q) * .06, .03)); return tuboCresce(pts, .016, RAIZ_C); });
const PELOS = [...Array(30)].map((_, k) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.004, .004, .1, 3), M(0xffffff)); m.rotation.z = (k % 2 ? 1 : -1) * 1.2; PLANTA.add(m); return m; });
const CAULE_C = 0x6fb83a;
const CAULE = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.55, 1, 1, AC ? 20 : 8).translate(0, .5, 0), AC ? matTx(0x7aaa40, TXL.grama, 1, 3, { bumpScale: 1.5, roughness: .9 }) : M(CAULE_C))); PLANTA.add(CAULE);
const FOLHA_MAT = AC ? new THREE.MeshPhysicalMaterial({ color: 0x56b034, map: TXL.nervura, bumpMap: TXL.nervura, bumpScale: 2, roughness: .5, sheen: .5, sheenColor: 0xd0ffa0, side: THREE.DoubleSide, emissive: 0x40ff20, emissiveIntensity: 0 }) : new THREE.MeshStandardMaterial({ color: 0x5cc23a, roughness: .6, flatShading: true, side: THREE.DoubleSide, emissive: 0x40ff20, emissiveIntensity: 0 });
const folhaGeo = (() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(.5, .15, .7, .7, .35, .95); s.bezierCurveTo(.2, 1.05, .05, .9, 0, .8); s.bezierCurveTo(-.05, .9, -.2, 1.05, -.35, .95); s.bezierCurveTo(-.7, .7, -.5, .15, 0, 0);
  const g = new THREE.ShapeGeometry(s, AC ? 16 : 6); g.rotateX(-Math.PI / 2); return g; })();   // folha deitada apontando -z (gira em y)
const COTIL = [-1, 1].map(s => { const piv = new THREE.Group(); PLANTA.add(piv); const f = sombra(new THREE.Mesh(folhaGeo, FOLHA_MAT)); f.scale.setScalar(.2); f.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2; piv.add(f); piv.userData.s = s; return piv; });
// folhas verdadeiras ao longo do caule (recortadas, de mostarda)
const FOLHAS = [...Array(9)].map((_, k) => { const piv = new THREE.Group(); PLANTA.add(piv); const f = sombra(new THREE.Mesh(folhaGeo, FOLHA_MAT)); f.scale.set(.32, .32, .46); f.rotation.y = Math.PI / 2; piv.add(f);
  piv.userData = { a: k * 2.4 + .6, h: k < 2 ? 1 : .15 + k * .07, k }; return piv; });
// galhos com copa, flores amarelas e vagens
const GALHOS = [...Array(11)].map((_, k) => { const g = new THREE.Group(); PLANTA.add(g); const a = k * 2.39 + .3, el = .55 + hs(k + 1600) * .35, Lm = 1.35 - k * .07;
  const br = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.5, 1, 1, AC ? 12 : 6).translate(0, .5, 0), AC ? matTx(0x86a448, TXL.grama, 1, 3, { bumpScale: 1.5 }) : M(0x7aa040))); g.add(br);
  const copa = new THREE.Group(); g.add(copa);
  [[0, 0, 0, .42], [.25, .15, .1, .3], [-.2, .12, -.15, .32], [.05, .32, .05, .28]].forEach(([x, y, z, r], q) => { const f = sombra(new THREE.Mesh(AC ? copaGeo(r, k * 4 + q) : new THREE.IcosahedronGeometry(r, 0), FOLHAGEM(q % 2 ? 0x4ea830 : 0x5fbe3c))); f.position.set(x, y, z); copa.add(f); });
  const flores = new THREE.Group(); copa.add(flores);
  for (let q = 0; q < 9; q++) { const fl = new THREE.Mesh(AC ? new THREE.IcosahedronGeometry(.065, 1) : new THREE.OctahedronGeometry(.07, 0), new THREE.MeshStandardMaterial({ color: 0xffd21f, emissive: 0xa07800, emissiveIntensity: .3, flatShading: !AC, roughness: AC ? .55 : 1 }));
    const u = hs(k * 20 + q), v = hs(k * 20 + q + 7); fl.position.set(Math.cos(u * 6.28) * .4 * (.5 + v * .5), .2 + v * .35, Math.sin(u * 6.28) * .4 * (.5 + v * .5)); flores.add(fl); }
  const vagens = new THREE.Group(); copa.add(vagens);
  for (let q = 0; q < 6; q++) { const vg = new THREE.Mesh(new THREE.CapsuleGeometry(.025, .16, AC ? 6 : 3, AC ? 10 : 5), AC ? new THREE.MeshStandardMaterial({ color: 0xb8b060, roughness: .6 }) : M(0xb8b060)); const u = hs(k * 30 + q + 3); vg.position.set(Math.cos(u * 6.28) * .38, -.05 + hs(k * 30 + q) * .25, Math.sin(u * 6.28) * .38); vg.rotation.z = (u - .5) * 1.2; vagens.add(vg); }
  g.userData = { a, el, Lm, br, copa, flores, vagens, f: .3 + (k / 11) * .62, k }; return g; });
// copa do topo
const TOPO = new THREE.Group(); PLANTA.add(TOPO);
[[0, 0, 0, .5], [.3, .2, .1, .35], [-.28, .18, -.1, .36], [0, .42, 0, .3]].forEach(([x, y, z, r], q) => { const f = sombra(new THREE.Mesh(AC ? copaGeo(r, 90 + q) : new THREE.IcosahedronGeometry(r, 0), FOLHAGEM(q % 2 ? 0x4ea830 : 0x5fbe3c))); f.position.set(x, y, z); TOPO.add(f); });
for (let q = 0; q < 10; q++) { const fl = new THREE.Mesh(AC ? new THREE.IcosahedronGeometry(.065, 1) : new THREE.OctahedronGeometry(.07, 0), new THREE.MeshStandardMaterial({ color: 0xffd21f, emissive: 0xa07800, emissiveIntensity: .3, flatShading: !AC, roughness: AC ? .55 : 1 })); const u = hs(q + 1700);
  fl.position.set(Math.cos(u * 6.28) * .35, .35 + hs(q + 1701) * .3, Math.sin(u * 6.28) * .35); TOPO.add(fl); }
// ninhos e passarinhos low-poly
const NINHOS = [3, 6].map(k => { const n = new THREE.Mesh(new THREE.TorusGeometry(.17, .07, AC ? 12 : 6, AC ? 28 : 12), AC ? AC.mat.madeira(0x9a7040, 3, 1, { anel: 60 }) : M(0x8a6034)); n.rotation.x = Math.PI / 2; PLANTA.add(n); n.userData.k = k; return n; });
const AVES = [...Array(4)].map((_, k) => { const g = new THREE.Group(); add(g); const cor = [0x3a6fd0, 0xd04a3a, 0x8a5a34, 0x3a6fd0][k];
  const corpo = sombra(new THREE.Mesh(new THREE.SphereGeometry(.12, AC ? 20 : 8, AC ? 14 : 6), M(cor, { flatShading: !AC }))); corpo.scale.set(1.5, 1, 1); g.add(corpo);
  const cab = new THREE.Mesh(new THREE.SphereGeometry(.075, AC ? 16 : 8, AC ? 12 : 6), M(cor, { flatShading: !AC })); cab.position.set(.16, .08, 0); g.add(cab);
  const bico = new THREE.Mesh(new THREE.ConeGeometry(.025, .08, 4), M(0xffa020)); bico.rotation.z = -Math.PI / 2; bico.position.set(.25, .07, 0); g.add(bico);
  const cauda = new THREE.Mesh(new THREE.ConeGeometry(.05, .15, 3), M(cor)); cauda.rotation.z = Math.PI / 2; cauda.position.set(-.22, .02, 0); g.add(cauda);
  const asas = [-1, 1].map(s => { const p = new THREE.Group(); p.position.set(0, .05, s * .06); g.add(p); const w = new THREE.Mesh(new THREE.BoxGeometry(.18, .02, .28), M(new THREE.Color(cor).offsetHSL(0, 0, -.08))); w.position.z = s * .14; p.add(w); p.userData.s = s; return p; });
  g.userData = { asas }; g.visible = false; return g; });
// boneco simples (escala humana 1,75 m)
const BONECO = new THREE.Group(); add(BONECO);
{ const corpo = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.24, .95, AC ? 8 : 4, AC ? 24 : 10), AC ? AC.mat.couro(0xe0ceaa, { roughness: .95, bumpScale: 1 }) : M(0xd8c49a))); corpo.position.y = .72; BONECO.add(corpo);
  const cab = sombra(new THREE.Mesh(new THREE.SphereGeometry(.17, AC ? 32 : 12, AC ? 24 : 10), AC ? PELE : M(0xa8744c))); cab.position.y = 1.55; BONECO.add(cab);
  const manto = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.27, .33, .55, AC ? 28 : 10), AC ? AC.mat.couro(0x5a7aa4, { roughness: .95, bumpScale: 1 }) : M(0x6a8ab0))); manto.position.y = .35; BONECO.add(manto); }
// régua de 3 metros (faixas de 1 m) e mudinhas novas (falas 10 e 12)
const REGUA = new THREE.Group(); add(REGUA);
for (let k = 0; k < 6; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.09, .5, .09), M(k % 2 ? 0xffffff : 0xff7a1a)); m.position.y = .25 + k * .5; REGUA.add(m); }
const MUDAS = [...Array(9)].map((_, k) => { const g = new THREE.Group(); add(g); const a = hs(k + 1800) * Math.PI * 2, r = 2.2 + hs(k + 1801) * 3.5; let x = Math.cos(a) * r, z = Math.sin(a) * r * .8 - 1.5; if (Math.abs(x) < TR_X + .4 && z > -.3) z = -1.2 - hs(k) * 2;
  g.position.set(x, 0, z); const c = new THREE.Mesh(new THREE.CylinderGeometry(.015, .02, .18, 5).translate(0, .09, 0), M(CAULE_C)); g.add(c);
  [-1, 1].forEach(s => { const f = new THREE.Mesh(folhaGeo, FOLHA_MAT); f.scale.setScalar(.12); f.rotation.set(0, s > 0 ? -Math.PI / 2 : Math.PI / 2, 0); f.position.y = .18; g.add(f); }); g.visible = false; return g; });
// milhares de sementes caindo (fala 11)
const CHUVA_S = (() => { const N = 1500, m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.028, AC ? 2 : 0), new THREE.MeshStandardMaterial({ color: 0x7a3a1c, flatShading: !AC, roughness: AC ? .38 : .5 }), N); m.visible = false; add(m); return m; })();
// partículas da fotossíntese: luz, água, ar
const LUZP = [...Array(40)].map((_, k) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.045, 0), new THREE.MeshBasicMaterial({ color: 0xfff070, transparent: true, opacity: 0 })); add(m); m.visible = false; return m; });
const RAIOS = [...Array(7)].map((_, k) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 1, 4), new THREE.MeshBasicMaterial({ color: 0xffef80, transparent: true, opacity: 0 })); add(m); m.visible = false; return m; });
const AR = [...Array(14)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.025, 8, 6), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0, roughness: .1 })); add(m); m.visible = false; return m; });
// sol de verdade no céu
const DISCO = new THREE.Mesh(new THREE.CircleGeometry(4, 24), new THREE.MeshBasicMaterial({ color: 0xfff6c0, fog: false })); DISCO.position.set(30, 40, -90); add(DISCO);
// pergaminho com a referência (fala 12)
const PERG = new THREE.Group(); add(PERG);
const PERG_CV = document.createElement('canvas'); PERG_CV.width = 1024; PERG_CV.height = 512;
const pergTex = new THREE.CanvasTexture(PERG_CV); pergTex.colorSpace = THREE.SRGBColorSpace; let pergFeito = false;
const desenhaPerg = () => { if (pergFeito) return; pergFeito = true; const x = PERG_CV.getContext('2d'); x.fillStyle = '#ecdcb4'; x.fillRect(0, 0, 1024, 512);
  for (let k = 0; k < 400; k++) { x.fillStyle = `rgba(140,100,50,${hs(k) * .12})`; x.fillRect(hs(k + 1) * 1024, hs(k + 2) * 512, 3 + hs(k + 3) * 20, 2 + hs(k + 4) * 8); }
  x.fillStyle = '#3a2210'; x.textAlign = 'center'; x.font = '900 104px Int'; x.fillText('MATEUS 13:31-32', 512, 210); x.font = 'italic 700 44px Int'; x.fillText('"O reino é como um grão de mostarda."', 512, 330); pergTex.needsUpdate = true; };
const PERG_F = new THREE.Mesh(new THREE.PlaneGeometry(4, 2), new THREE.MeshStandardMaterial({ map: pergTex, roughness: .9, side: THREE.DoubleSide })); PERG.add(PERG_F);
const ROLOS = [-1, 1].map(s => { const r = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, 2.3, AC ? 24 : 12), AC ? AC.mat.madeira(0x8a5a34) : M(0x8a5a34))); PERG.add(r); r.userData.s = s; return r; });

// ---- VISUAL ALTO: manhã de primavera (sol baixo e quente, céu em degradê, ar com pólen, sombras macias) ----
let CEU_DOMO = null;
if (AC) {
  AC.clima('dia'); hemi.intensity = .8; hemi.color.setHex(0xd6ecff); hemi.groundColor.setHex(0x55602a); sol.intensity = 3.6; sol.color.setHex(0xffe2b4); R.toneMappingExposure = 1.08;
  Object.assign(AC.cfg, { bloom: [.3, .55, .86], vinheta: .82, contraste: 1.1, quente: .025, dof: .00025 });
  const HZ = 0xc4e0f2; S.fog.color.setHex(HZ); S.fog.near = 45; S.fog.far = 200;
  CEU_DOMO = new THREE.Mesh(new THREE.SphereGeometry(230, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { zen: { value: new THREE.Color(0x2f7fd6) }, hor: { value: new THREE.Color(HZ) }, sd: { value: V(.3, .4, -.9).normalize() } },
    vertexShader: 'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform vec3 zen,hor;uniform vec3 sd;varying vec3 vD;void main(){float h=clamp(vD.y,0.,1.);vec3 c=mix(hor,zen,pow(h,.55));float s=max(dot(vD,sd),0.);c+=vec3(1.,.85,.6)*(pow(s,8.)*.25+pow(s,200.)*.8);gl_FragColor=vec4(c,1.);}' }));
  CEU_DOMO.renderOrder = -10; S.add(CEU_DOMO);
  DISCO.material.color.setHex(0xfff2c8); DISCO.scale.setScalar(.8);
  AC.suavizar(MAO); AC.suavizar(PLANTA); AC.suavizar(BONECO); AVES.forEach(a => AC.suavizar(a)); MUDAS.forEach(m => AC.suavizar(m));
  AC.poeira(420, V(0, 1.6, .8), V(9, 4.5, 6), 0xfff2c0, MUNDO);   // pólen/poeira no ar, brilha contra o sol
  AC.contato(BONECO, V(0, .012, 0), .42, .42, .45);
  AC.ambiente(V(0, 3, -8), [], .35);
}
