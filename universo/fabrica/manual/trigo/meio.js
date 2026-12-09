// ---------- TRIGO (cena escrita à mão, 07/12) · campo de trigo dourado no fim do verão, céu lilás-dourado, celeiro de pedra ao fundo ----------
chao.visible = false;
const AC = typeof ACAB !== 'undefined' ? ACAB : null;   // kit de acabamento (só com window.VISUAL_ALTO e se a montagem incluir _acabamento.js)
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = (m, g = MUNDO) => { g.add(m); return m; };
R.localClippingEnabled = true;
const CORTE = new THREE.Plane(V(0, 0, -1), 1e4);   // corte do grão (posto no espaço do grão a cada quadro)
// ---- MUNDO DESTE VÍDEO: fim de tarde de verão, luz dourada baixa, céu lilás no alto ----
const HORIZ = 0xf2c08e; S.background.setHex(HORIZ); S.fog.color.setHex(HORIZ); CEU.setHex(HORIZ); S.fog.near = 38; S.fog.far = 140;
sol.color.setHex(0xffd8a0); sol.intensity = 2.9; sol.position.set(-7, 8, 9); hemi.color.setHex(0xf4e4ff); hemi.groundColor.setHex(0xa8803e); hemi.intensity = 1.55; R.toneMappingExposure = 1.16;
Object.assign(sol.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7 }); sol.shadow.camera.updateProjectionMatrix();
let SOL_BASE = 2.9, HEMI_BASE = 1.55;
if (AC) { AC.clima('dia'); sol.color.setHex(0xffc58a); SOL_BASE = 4.4; HEMI_BASE = .8; hemi.groundColor.setHex(0x8a6030); R.toneMappingExposure = 1.12;
  Object.assign(AC.cfg, { bloom: [.3, .5, .93], vinheta: .8, contraste: 1.12, quente: .05, ao: .7 }); }   // VISUAL_ALTO: sol dourado baixo e forte, sombra marcada
// texturas procedurais locais: terra (torrões, grão) e palha (restolho/fardo); UV por caixa para não esticar
const TX_TERRA = AC ? (() => { const w = 512, a = AC.ruido(w, w, 5, 5, 5, 31), b = AC.ruido(w, w, 48, 48, 3, 32), c = AC.ruido(w, w, 16, 16, 3, 33), d = AC.ruido(w, w, 128, 128, 1, 34);
  const g = v => { v = Math.max(0, Math.min(1, v)) * 255; return [v, v, v]; }, tor = i => (1 - Math.abs(2 * c[i] - 1)) ** 8, pe = i => d[i] > .78 ? 1 : 0;
  return { map: AC.pinta(w, w, i => g((.9 + .2 * (a[i] - .5) + .2 * (b[i] - .5) - .1 * tor(i) + .1 * pe(i)) * 1.05), true),
    bump: AC.pinta(w, w, i => g(.55 + .35 * b[i] - .25 * tor(i) + .25 * pe(i)), false), rough: AC.pinta(w, w, i => g(.85 + .15 * a[i] - .3 * pe(i)), false) }; })() : null;
const TX_PALHA = AC ? (() => { const w = 512, a = AC.ruido(w, w, 4, 4, 4, 41), f = AC.ruido(w, w, 96, 6, 2, 42), q = AC.ruido(w, w, 160, 160, 1, 43);
  const g = v => { v = Math.max(0, Math.min(1, v)) * 255; return [v, v, v]; };
  return { map: AC.pinta(w, w, i => g((.86 + .22 * (a[i] - .5) + .3 * (f[i] - .5) - (q[i] > .8 ? .12 : 0)) * 1.06), true), bump: AC.pinta(w, w, i => g(.4 + .5 * f[i] - (q[i] > .8 ? .2 : 0)), false), rough: AC.pinta(w, w, i => g(.9), false) }; })() : null;
const txRep = (tx, ru, rv) => { const o = {}; for (const k in tx) { o[k] = tx[k].clone(); o[k].repeat.set(ru, rv); } return o; };
const MTX = (tx, cor, o = {}, ru = 1, rv = 1) => { const t = ru === 1 && rv === 1 ? tx : txRep(tx, ru, rv); return new THREE.MeshStandardMaterial({ color: cor, map: t.map, bumpMap: t.bump, roughnessMap: t.rough, roughness: 1, bumpScale: 2.5, ...o }); };
const MT = (cor, o = {}, ru, rv) => AC ? MTX(TX_TERRA, cor, o, ru, rv) : M(cor, o);
const uvCaixa = (geo, esc = 2.5) => { if (!AC) return geo; const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv;
  for (let k = 0; k < p.count; k++) { const ax = Math.abs(n.getX(k)), ay = Math.abs(n.getY(k)), az = Math.abs(n.getZ(k)), x = p.getX(k), y = p.getY(k), z = p.getZ(k);
    if (ay >= ax && ay >= az) uv.setXY(k, x / esc, z / esc); else if (ax >= az) uv.setXY(k, z / esc, y / esc); else uv.setXY(k, x / esc, y / esc); }
  uv.needsUpdate = true; return geo; };
const pedraG = (r, k) => { if (!AC) return new THREE.DodecahedronGeometry(r, 0); const g = new THREE.SphereGeometry(r, 14, 10), p = g.attributes.position;
  for (let q = 0; q < p.count; q++) { const x = p.getX(q) / r, y = p.getY(q) / r, z = p.getZ(q) / r; const f = 1 + .16 * Math.sin(x * 3.1 + k) * Math.cos(y * 2.7 - k * .7) + .08 * Math.sin(z * 6.3 + y * 4.1 + k * 1.3);
    p.setXYZ(q, p.getX(q) * f * (1 + .2 * hs(k + 7)), p.getY(q) * f * .8, p.getZ(q) * f); }
  g.computeVertexNormals(); return g; };
// céu em degradê (dourado no horizonte, rosa, lilás no alto)
{ const g = new THREE.SphereGeometry(200, 32, 18), p = g.attributes.position, cor = []; const c0 = new THREE.Color(0xffd49a), c1 = new THREE.Color(0xf2a6ae), c2 = new THREE.Color(0x9888d6), c = new THREE.Color();
  for (let k = 0; k < p.count; k++) { const y = p.getY(k) / 200; if (y < .1) c.copy(c0).lerp(c1, cl(y / .1)); else c.copy(c1).lerp(c2, cl((y - .1) / .45)); cor.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cor, 3)); const ceu = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })); S.add(ceu); }
const DISCO = new THREE.Mesh(new THREE.CircleGeometry(7, 28), new THREE.MeshBasicMaterial({ color: 0xfff0c0, fog: false })); DISCO.position.set(-70, 13, -160); DISCO.lookAt(0, 0, 0); S.add(DISCO);
const HALO = new THREE.Mesh(new THREE.CircleGeometry(16, 28), new THREE.MeshBasicMaterial({ color: 0xffe0a0, fog: false, transparent: true, opacity: .35, depthWrite: false })); HALO.position.set(-70, 13, -161); HALO.lookAt(0, 0, 0); S.add(HALO);
const CHAO_C = 0xc99c4e, TERRA = [0x6a4424, 0x80552f, 0x966a3d], TERRA_M = [0x40280f, 0x56381c, 0x6a4a28];
const FUNDO_T = -1.8, TR_X = 3, TR_Z = 10;   // vala do corte: |x|<3, 0<z<10
// chão de restolho em 4 pedaços (deixa a vala aberta na frente do corte)
{ const g = (w, d, x, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d, 1, 1), AC ? MTX(TX_PALHA, 0xc49448, { bumpScale: 1.5 }, w / 3, d / 3) : M(CHAO_C)); m.rotation.x = -Math.PI / 2; m.position.set(x, 0, z); m.receiveShadow = true; add(m); };
  g(260, 130, 0, -65); g(130 - TR_X, 130, -(130 + TR_X) / 2, 65); g(130 - TR_X, 130, (130 + TR_X) / 2, 65); g(2 * TR_X, 120, 0, TR_Z + 60); }
// caminho de terra batida até o celeiro
{ const m = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 17), AC ? MT(0xd4b07a, { polygonOffset: true, polygonOffsetFactor: -1 }, 2.5, 6.5) : M(0xdcbb86)); m.rotation.x = -Math.PI / 2; m.position.set(-1.6, .012, -8.6); m.receiveShadow = true; add(m); }
// bloco de terra em corte (face em z=0)
const SOLO = [];
{ const lim = [0, -.42, -1.05, FUNDO_T]; for (let k = 0; k < 3; k++) { const h = lim[k] - lim[k + 1]; const m = new THREE.Mesh(uvCaixa(new THREE.BoxGeometry(2 * TR_X, h, 3)), MT(TERRA[k]));
    m.position.set(0, lim[k] - h / 2, -1.5); m.receiveShadow = true; add(m); SOLO.push(m); }
  const lip = new THREE.Mesh(new THREE.BoxGeometry(2 * TR_X + .02, .07, .12), AC ? MTX(TX_PALHA, 0xb08a44, {}, 6, .2) : M(0xb08a44)); lip.position.set(0, -.02, -.04); add(lip);
  [-1, 1].forEach(s => { const p = new THREE.Mesh(uvCaixa(new THREE.BoxGeometry(.3, -FUNDO_T, TR_Z)), MT(TERRA[1])); p.position.set(s * (TR_X + .15), FUNDO_T / 2, TR_Z / 2); p.receiveShadow = true; add(p); SOLO.push(p); });
  const f = new THREE.Mesh(uvCaixa(new THREE.BoxGeometry(2 * TR_X + .6, .2, TR_Z)), MT(TERRA[2])); f.position.set(0, FUNDO_T - .1, TR_Z / 2); f.receiveShadow = true; add(f);
  const fr = new THREE.Mesh(uvCaixa(new THREE.BoxGeometry(2 * TR_X + .6, -FUNDO_T, .3)), MT(TERRA[1])); fr.position.set(0, FUNDO_T / 2, TR_Z + .15); add(fr); }
for (let k = 0; k < 34; k++) { const r = .03 + hs(k + 400) * .07; const p = new THREE.Mesh(pedraG(r, k), (AC ? AC.mat.pedra : M)(new THREE.Color(0xa89a84).offsetHSL(0, 0, (hs(k + 401) - .5) * .2), k));
  let x = (hs(k + 402) - .5) * 5.6; if (Math.abs(x) < 1.2) x += Math.sign(x || 1) * 1.3; p.position.set(x, -.12 - hs(k + 403) * 1.6, .0); p.rotation.set(k, k * 2, 0); add(p); }
// palhinha do restolho cortada na camada de cima
for (let k = 0; k < 40; k++) { const x = (hs(k + 500) - .5) * 5.8; if (Math.abs(x) < .9) continue; const l = .1 + hs(k + 501) * .2;
  const m = new THREE.Mesh(new THREE.CylinderGeometry(.006, .01, l, AC ? 8 : 4), M(0xd8c08a, { flatShading: !AC })); m.position.set(x, -l / 2, .01); m.rotation.z = (hs(k + 502) - .5) * .8; add(m); }
// ---- CAMPO DE TRIGO (instanciado, balança com o vento) ----
const livre = (x, z) => { if (x * x + z * z < 9.5) return false; if (z > -1.2 && Math.abs(x) < 3.7 + Math.max(0, z) * 1.05) return false; if (x > -5.4 && x < 2.2 && z > -17.5 && z < 0) return false; return true; };
const CAMPO = (() => { const N = 9000, d = [];
  for (let k = 0; d.length < N && k < 60000; k++) { const near = k % 3 !== 0; const x = (hs(k + 7000) - .5) * (near ? 34 : 80), z = near ? 14 - hs(k + 7001) * 40 : 16 - hs(k + 7001) * 75;
    if (!livre(x, z)) continue; d.push({ x, z, h: 1.5 + hs(k + 7002) * .6, s: .9 + hs(k + 7003) * .4, f: hs(k + 7004) * 6.28 }); }
  const mh = new THREE.InstancedMesh(new THREE.CylinderGeometry(.012, .02, 1, AC ? 6 : 4).translate(0, .5, 0), M(0xd6ad58, { flatShading: !AC }), d.length);
  const mc = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.05, .28, AC ? 4 : 2, AC ? 10 : 6).translate(0, .19, 0), AC ? new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .6, map: TX_PALHA.map, bumpMap: TX_PALHA.bump, bumpScale: 1.5 }) : M(0xffffff), d.length);
  const c = new THREE.Color(); d.forEach((u, k) => { mc.setColorAt(k, c.setHex([0xe8bf5a, 0xdcae48, 0xf0cc6a, 0xd4a040][k % 4])); mh.setColorAt(k, c.setHex([0xd6ad58, 0xc89c48, 0xe0b864][k % 3])); });
  add(mh); add(mc); mh.receiveShadow = true; mc.receiveShadow = true; return { d, mh, mc }; })();
// ---- CELEIRO DE PEDRA (fundo, no fim do caminho) ----
const CELEIRO = new THREE.Group(); CELEIRO.position.set(-2.2, 0, -14.6); add(CELEIRO);
{ const corpo = sombra(new THREE.Mesh(new THREE.BoxGeometry(5, 3.2, 3.6), AC ? AC.mat.reboco(0xb9ab92, 2, 1.4) : M(0xb9ab92))); corpo.position.y = 1.6; CELEIRO.add(corpo);
  let k = 0; for (let r = 0; r < 6; r++) { const y = .28 + r * .54; let x = -2.5 + (r % 2) * .3; while (x < 2.45) { const w = Math.min(.5 + hs(k + 3100) * .45, 2.5 - x); const cx = x + w / 2;
      if (!(Math.abs(cx) < .95 && y < 2.3) && w > .12) { const p = new THREE.Mesh(new THREE.BoxGeometry(w - .05, .49, .1), (AC ? AC.mat.pedra : M)(new THREE.Color(0xc8b89c).offsetHSL((hs(k + 3101) - .5) * .03, 0, (hs(k + 3102) - .5) * .14), k)); if (AC) p.castShadow = true; p.position.set(cx, y, 1.83); CELEIRO.add(p); }
      x += w; k++; } }
  const vao = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 2.3), AC ? M(0x2a1e16, { flatShading: false }) : M(0x5a4230)); vao.position.set(0, 1.15, 1.81); CELEIRO.add(vao);
  [-1, 1].forEach(s => { const pv = new THREE.Group(); pv.position.set(s * .85, 0, 1.85); CELEIRO.add(pv); for (let q = 0; q < 4; q++) { const tb = sombra(new THREE.Mesh(new THREE.BoxGeometry(.2, 2.3, .06), AC ? AC.mat.madeira(q % 2 ? 0x8a5a32 : 0x7a4e2a) : M(q % 2 ? 0x8a5a32 : 0x7a4e2a))); tb.position.set(s * (.11 + q * .21), 1.15, 0); pv.add(tb); }
    const tr = new THREE.Mesh(new THREE.BoxGeometry(.85, .12, .08), AC ? AC.mat.madeira(0x6a4226) : M(0x6a4226)); tr.position.set(s * .42, 1.15, .04); tr.rotation.z = s * .45; pv.add(tr); pv.rotation.y = s * 1.15; });
  const verga = new THREE.Mesh(new THREE.BoxGeometry(2.1, .25, .16), AC ? AC.mat.madeira(0x7a5a3a) : M(0x7a5a3a)); verga.position.set(0, 2.42, 1.86); CELEIRO.add(verga);
  const tri = new THREE.Shape(); tri.moveTo(-2.5, 0); tri.lineTo(2.5, 0); tri.lineTo(0, 1.55); tri.closePath();
  const emp = new THREE.ExtrudeGeometry(tri, { depth: 3.6, bevelEnabled: false }); const ep = sombra(new THREE.Mesh(emp, AC ? AC.mat.reboco(0xb3a48a, .2, .3) : M(0xb3a48a))); ep.position.set(0, 3.2, -1.8); CELEIRO.add(ep);
  [-1, 1].forEach(s => { const tl = sombra(new THREE.Mesh(new THREE.BoxGeometry(3.15, .14, 4.0), AC ? AC.mat.barro(s < 0 ? 0xb2583a : 0xa24e32) : M(s < 0 ? 0xb2583a : 0xa24e32))); tl.position.set(s * 1.3, 3.95, 0); tl.rotation.z = -s * .555; CELEIRO.add(tl); });
  const jan = new THREE.Mesh(new THREE.PlaneGeometry(.6, .6), AC ? M(0x2a1e16, { flatShading: false }) : M(0x4a3626)); jan.position.set(0, 3.75, 1.81); CELEIRO.add(jan);
  [[3.3, .55, .2], [3.0, .55, 1.4], [-3.3, .55, .9]].forEach(([x, y, z], q) => { const f = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, 1.0, AC ? 40 : 14), AC ? MTX(TX_PALHA, 0xe2c070, { bumpScale: 3 }, 2, 1) : M(0xe2c070))); f.rotation.x = Math.PI / 2; f.rotation.z = q * .7; f.position.set(x, y, z); CELEIRO.add(f); }); }
// ---- SACO DE GRÃOS E RELÓGIO DE SOL na porta do celeiro (fala 4) ----
const SACO = new THREE.Group(); SACO.position.set(-1.85, 0, -11.9); add(SACO);
const SACO_MAT = AC ? AC.mat.couro(0xc9ad80, { bumpScale: 1.2, roughness: 1 }) : M(0xc9ad80);
{ const g = new THREE.LatheGeometry([[0, 0], [.42, .02], [.52, .3], [.5, .68], [.42, .88], [.46, .95], [.5, .98]].map(([x, y]) => new THREE.Vector2(x, y)), AC ? 40 : 16);
  const s = sombra(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xc9ad80, flatShading: true, roughness: .95, side: THREE.DoubleSide }))); s.material = SACO_MAT; SACO_MAT.side = THREE.DoubleSide; SACO.add(s);
  const corda = new THREE.Mesh(new THREE.TorusGeometry(.43, .03, AC ? 8 : 5, AC ? 40 : 18), AC ? MTX(TX_PALHA, 0x8a6a3a) : M(0x8a6a3a)); corda.rotation.x = Math.PI / 2; corda.position.y = .86; SACO.add(corda); }
const GRAOS_SACO = (() => { const N = 150, m = new THREE.InstancedMesh(new THREE.SphereGeometry(1, AC ? 14 : 8, AC ? 10 : 6), M(0xd39c4a, { flatShading: !AC, roughness: AC ? .5 : .8 }), N); const d = new THREE.Object3D();
  for (let k = 0; k < N; k++) { const a = hs(k + 3300) * 6.28, r = Math.sqrt(hs(k + 3301)) * .44; d.position.set(Math.cos(a) * r, .9 + (1 - r * r / .2) * .12 + hs(k + 3302) * .03, Math.sin(a) * r);
    d.scale.set(.032, .052, .032); d.rotation.set(hs(k + 3303) * 3, hs(k + 3304) * 3, hs(k + 3305) * 3); d.updateMatrix(); m.setMatrixAt(k, d.matrix); } SACO.add(m); return m; })();
const RELOGIO = new THREE.Group(); RELOGIO.position.set(-.55, 0, -11.55); add(RELOGIO);
const SOMBRA_R = new THREE.Group();
{ const pe = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.16, .22, .7, AC ? 24 : 8), AC ? AC.mat.pedra(0xcfc4b0, 1) : M(0xcfc4b0))); pe.position.y = .35; RELOGIO.add(pe);
  const disco = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.44, .44, .06, AC ? 48 : 24), AC ? AC.mat.pedra(0xe4dac6, 2) : M(0xe4dac6))); disco.position.y = .73; RELOGIO.add(disco);
  for (let k = 0; k < 12; k++) { const a = k / 12 * 6.28; const mk = new THREE.Mesh(new THREE.BoxGeometry(.025, .01, .09), M(0x6a5a44)); mk.position.set(Math.sin(a) * .35, .765, Math.cos(a) * .35); mk.rotation.y = a; RELOGIO.add(mk); }
  const tri = new THREE.Shape(); tri.moveTo(0, 0); tri.lineTo(.32, 0); tri.lineTo(0, .26); tri.closePath(); const gn = sombra(new THREE.Mesh(new THREE.ExtrudeGeometry(tri, { depth: .025, bevelEnabled: false }), (AC ? AC.mat.metal(0xd0a060, { metalness: .8 }) : M(0xa07a3a, { metalness: .4, roughness: .4 }))));
  gn.position.set(-.16, .76, -.012); RELOGIO.add(gn);
  SOMBRA_R.position.y = .767; RELOGIO.add(SOMBRA_R); const sb = new THREE.Mesh(new THREE.BoxGeometry(.05, .005, .34), new THREE.MeshBasicMaterial({ color: 0x3a3028 })); sb.position.z = .17; SOMBRA_R.add(sb); }

// ---- GRÃO DE TRIGO (gigante em corte nas falas 1–3; o mesmo vai pra terra) ----
const GR_X = .78, GR_Y = 1.5;
// esfera -> grão: alongado, pontas arredondadas, SULCO de cima a baixo no lado +x
const deform = (x, y, z) => { const ph = Math.atan2(z, x), cr = .32 * Math.exp(-((ph / .3) ** 2)) * Math.sqrt(Math.max(0, 1 - y * y)), tp = 1 - .12 * Math.abs(y) ** 3, r = tp * (1 - cr); return [x * GR_X * r, y * GR_Y, z * GR_X * r]; };
const grGeo = (() => { const g = new THREE.SphereGeometry(1, 48, 32), p = g.attributes.position, m = [];
  for (let k = 0; k < p.count; k++) { const [a, b, c] = deform(p.getX(k), p.getY(k), p.getZ(k)); p.setXYZ(k, a, b, c);
    const n = 1 - .08 * Math.abs(Math.sin(a * 11 + b * 5) * Math.cos(b * 9 - c * 7)) - .04 * Math.abs(Math.sin(c * 15 + b * 13)); m.push(a * n * .8, b * n * .95, c * n * .8); }
  g.computeVertexNormals(); g.morphAttributes.position = [new THREE.Float32BufferAttribute(m, 3)];
  if (AC) { const e = new THREE.BufferGeometry(); e.setAttribute('position', new THREE.Float32BufferAttribute(m, 3)); e.setIndex(g.index); e.computeVertexNormals();   // normais das rugas (grão murcho com sombreamento suave)
    const nb = g.attributes.normal.array, nm = e.attributes.normal.array; g.morphAttributes.normal = [new THREE.Float32BufferAttribute(nm.map((v, k) => v - nb[k]), 3)]; g.morphTargetsRelative = true;
    g.morphAttributes.position = [new THREE.Float32BufferAttribute(m.map((v, k) => v - g.attributes.position.array[k]), 3)]; }
  return g; })();
const GRAO = new THREE.Group(); add(GRAO);
const CASCA_C = new THREE.Color(0xd39a48), CASCA_M = new THREE.Color(0x5e3c1e);
const cascaMat = AC ? new THREE.MeshPhysicalMaterial({ color: 0xd39a48, roughness: .5, side: THREE.DoubleSide, clippingPlanes: [CORTE], emissive: 0x000000, clearcoat: .35, clearcoatRoughness: .45, bumpMap: SACO_MAT.bumpMap, bumpScale: .8 })
  : new THREE.MeshStandardMaterial({ color: 0xd39a48, roughness: .55, flatShading: true, side: THREE.DoubleSide, clippingPlanes: [CORTE], emissive: 0x000000 });
const CASCA = sombra(new THREE.Mesh(grGeo, cascaMat)); GRAO.add(CASCA);
// pincel de pelinhos na ponta de cima
for (let k = 0; k < 14; k++) { const a = k / 14 * 6.28; const p = new THREE.Mesh(new THREE.CylinderGeometry(.006, .016, .22, AC ? 8 : 4).translate(0, .11, 0), new THREE.MeshStandardMaterial({ color: 0xf0dcae, clippingPlanes: [CORTE] }));
  p.position.set(Math.cos(a) * .07, GR_Y - .03, Math.sin(a) * .07); p.rotation.set(Math.sin(a) * .5, 0, -Math.cos(a) * .5); GRAO.add(p); }
// face do corte: casca (anel), interior vazio, endosperma (farinha), embrião
const perfil = s => { const sh = new THREE.Shape(); for (let k = 0; k <= 72; k++) { const a = k / 72 * Math.PI * 2, [x, y] = deform(Math.cos(a), Math.sin(a), 0); k ? sh.lineTo(x * s, y * s) : sh.moveTo(x * s, y * s); } return sh; };
const CAPS = new THREE.Group(); GRAO.add(CAPS);
const FUNDO_V = new THREE.Mesh(new THREE.ShapeGeometry(perfil(.93), 2), (AC ? MT(0x5a3a1c, {}, .6, .6) : new THREE.MeshStandardMaterial({ color: 0x5a3a1c, roughness: .9 }))); FUNDO_V.position.z = .006; CAPS.add(FUNDO_V);
const ENDO_MAT = AC ? MTX(TX_TERRA, 0xd8ceb8, { roughness: 1, emissive: 0x8a6a30, emissiveIntensity: 0, bumpScale: 1.2 }, .8, .8) : new THREE.MeshStandardMaterial({ color: 0xfaf4e6, roughness: .75, emissive: 0xffd890, emissiveIntensity: 0, flatShading: true });   // farinha com grão fino
const ENDO = new THREE.Mesh(new THREE.ShapeGeometry(perfil(.93), 2).translate(0, -GR_Y * .93, 0), ENDO_MAT); ENDO.position.set(0, GR_Y * .93, .014); CAPS.add(ENDO);
const ANEL = (() => { const sh = perfil(1); sh.holes.push(perfil(.93)); const m = new THREE.Mesh(new THREE.ShapeGeometry(sh, 2), new THREE.MeshStandardMaterial({ color: 0xa8682a, roughness: .6, bumpMap: AC ? TX_PALHA.bump : null, bumpScale: AC ? 1.5 : 1 })); m.position.z = .02; CAPS.add(m); return m; })();
const hwE = y => { const yn = y / GR_Y; return GR_X * Math.sqrt(Math.max(0, 1 - yn * yn)) * (1 - .12 * Math.abs(yn) ** 3) * .9; };
const EMB_P = V(-.2, -1.08, 0);
const EMB_MAT = new THREE.MeshStandardMaterial({ color: 0xf2cf6a, roughness: .55, emissive: AC ? 0xa86a10 : 0xffb020, emissiveIntensity: 0, flatShading: !AC, bumpMap: AC ? SACO_MAT.bumpMap : null, bumpScale: AC ? .6 : 1 });
const EMB = new THREE.Group(); EMB.position.set(EMB_P.x, EMB_P.y, .026); CAPS.add(EMB);
{ const sh = new THREE.Shape(); for (let k = 0; k <= 40; k++) { const a = k / 40 * Math.PI * 2; let x = EMB_P.x + Math.cos(a) * .27, y = EMB_P.y + Math.sin(a) * .33; x = Math.max(x, -hwE(y)); y = Math.max(y, -GR_Y * .9);
    k ? sh.lineTo(x - EMB_P.x, y - EMB_P.y) : sh.moveTo(x - EMB_P.x, y - EMB_P.y); }
  EMB.add(new THREE.Mesh(new THREE.ShapeGeometry(sh, 2), EMB_MAT));
  // escutelo (lâmina entre o embrião e a farinha)
  const esc = new THREE.Mesh(new THREE.RingGeometry(.29, .34, 20, 1, -1.1, 1.9), new THREE.MeshStandardMaterial({ color: 0xe0a83a, roughness: .6 })); esc.position.set(.0, .0, .002); EMB.add(esc);
  // plantinha dobrada dentro: raizinha pra baixo, broto pra cima
  const pm = new THREE.MeshStandardMaterial({ color: 0x9fd060, roughness: .5, emissive: 0x60c020, emissiveIntensity: .15 });
  const tb = (pts, r) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), AC ? 32 : 16, r, AC ? 12 : 6, false), pm); m.scale.z = .3; EMB.add(m); };
  tb([V(-.02, .02, .01), V(-.05, -.12, .01), V(-.04, -.24, .01)], .03); tb([V(-.02, .02, .01), V(.0, .14, .01), V(.06, .22, .01)], .035);
  const f = new THREE.Mesh(new THREE.SphereGeometry(.05, AC ? 16 : 8, AC ? 12 : 6), pm); f.scale.set(1, 1.6, .3); f.position.set(.07, .2, .01); f.rotation.z = -.5; EMB.add(f); }
// grânulos de amido (o estoque de farinha)
const GRAN = [...Array(44)].map((_, k) => { let x, y, q = 0; do { const a = hs(k * 3 + q + 1300) * 6.28, r = Math.sqrt(hs(k * 3 + q + 1301)) * .8; y = Math.sin(a) * r * GR_Y * .85; x = Math.cos(a) * r * hwE(y) * .85; q += 7; } while ((x - EMB_P.x) ** 2 / .12 + (y - EMB_P.y) ** 2 / .2 < 1 && q < 200);
  const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.032 + hs(k + 1302) * .03, AC ? 2 : 0), new THREE.MeshStandardMaterial({ color: AC ? 0xe0d0aa : 0xeadcb8, emissive: AC ? 0x9a7a3a : 0xffc860, emissiveIntensity: 0, flatShading: !AC, roughness: AC ? .9 : 1 })); if (AC) m.scale.set(1.15, .85, 1);
  m.userData = { x, y }; CAPS.add(m); return m; });
// gotas de água entrando no grão (fala 5)
const AGUA = [...Array(22)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.03, AC ? 14 : 8, AC ? 10 : 6), AC ? AC.mat.liquido(0x4aa8ff, { emissive: 0x1a60c0, emissiveIntensity: .45 }) : new THREE.MeshStandardMaterial({ color: 0x4aa8ff, emissive: 0x1a60c0, emissiveIntensity: .5, roughness: .1 })); m.scale.y = 1.3; add(m); m.visible = false; return m; });

// ---- PLANTA DE TRIGO (nasce do embrião do grão enterrado) ----
const SPS = V(.36, -.62, .02), SSS = .3, ROT_S = -1.15;   // grão na terra: posição, escala, inclinação
const EMB_W = EMB_P.clone().multiplyScalar(SSS).applyAxisAngle(V(0, 0, 1), ROT_S).add(SPS);
const PLANTA = new THREE.Group(); add(PLANTA);
const tuboCresce = (pts, r, mat) => { const c = new THREE.CatmullRomCurve3(pts), g = new THREE.TubeGeometry(c, 48, r, 6, false);   /* 6 lados: a lógica conta o drawRange com 36 índices por anel */ const m = new THREE.Mesh(g, mat); m.userData.curve = c; g.setDrawRange(0, 0); PLANTA.add(m); return m; };
const RAIZ_MAT = M(0xf4ecd4, { flatShading: !AC, roughness: AC ? .6 : .8 });
const RAIZES = [...Array(5)].map((_, k) => { const a = (k - 2) * .34 + (hs(k + 40) - .5) * .12; const pts = [V(EMB_W.x, EMB_W.y - .02, .04)]; let x = EMB_W.x, y = EMB_W.y - .02;
  for (let q = 1; q <= 6; q++) { y -= .165; x += Math.sin(a) * .14 + (hs(k * 7 + q) - .5) * .07; pts.push(V(x, y, .04)); } return tuboCresce(pts, .017, RAIZ_MAT); });
const LATS = [...Array(14)].map((_, k) => { const r = RAIZES[k % 5].userData.curve, f = .3 + hs(k + 90) * .55, p = r.getPoint(f), s = hs(k + 91) > .5 ? 1 : -1, L = .18 + hs(k + 92) * .2;
  const pts = [p.clone()]; for (let q = 1; q <= 3; q++) pts.push(V(p.x + s * L * q / 3, p.y - q * .05, .04)); const m = tuboCresce(pts, .008, RAIZ_MAT); m.userData.f = f; m.userData.r = k % 5; return m; });
const COLEO = tuboCresce([V(EMB_W.x, EMB_W.y + .02, .04), V(EMB_W.x - .05, -.45, .04), V(-.02, -.2, .04), V(0, .03, .04)], .026, M(0xc8e090, { flatShading: !AC }));
const CROWN = V(0, 0, .05), Y0 = V(0, 1, 0);
const TALO_MAT = M(0x78b844, { emissive: 0x60ff20, emissiveIntensity: 0, flatShading: !AC, roughness: AC ? .45 : .8 }), TALO2_MAT = M(0x78b844, { emissive: 0x60ff20, emissiveIntensity: 0, flatShading: !AC, roughness: AC ? .45 : .8 });
const FOLHA_MAT = AC ? new THREE.MeshPhysicalMaterial({ color: 0x6cb83c, roughness: .5, side: THREE.DoubleSide, sheen: .6, sheenColor: 0xe0ffb0, sheenRoughness: .5 }) : new THREE.MeshStandardMaterial({ color: 0x6cb83c, roughness: .6, flatShading: true, side: THREE.DoubleSide });
const ESP_MAT = M(0x9ccc58, { emissive: 0xffb020, emissiveIntensity: 0, flatShading: !AC, roughness: AC ? .5 : .8 }), BARBA_MAT = M(0xbcd478, { flatShading: !AC });
// folha de trigo: lâmina comprida e fina que verga
const folhaGeo = (() => { const g = new THREE.PlaneGeometry(1, 1, AC ? 2 : 1, AC ? 20 : 10), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const x = p.getX(k), u = p.getY(k) + .5;
    p.setXYZ(k, x * .075 * (1 - .85 * u), u * .85 * (1 - .3 * u), .38 * u * u); } g.computeVertexNormals(); return g; })();
function criaEspiga() { const e = new THREE.Group(); const raq = new THREE.Mesh(new THREE.CylinderGeometry(.012, .015, .64, AC ? 10 : 5).translate(0, .32, 0), TALO_MAT); e.add(raq);
  const gS = new THREE.SphereGeometry(1, AC ? 16 : 8, AC ? 12 : 6), gB = new THREE.CylinderGeometry(.003, .006, 1, AC ? 5 : 3).translate(0, .5, 0);
  for (let j = 0; j < 10; j++) for (const s of [-1, 1]) { const y = .05 + j * .056 + (s > 0 ? .028 : 0), sc = 1 - Math.abs(j - 4) * .045 - (j > 7 ? .12 : 0);
    const gr = sombra(new THREE.Mesh(gS, ESP_MAT)); gr.scale.set(.048 * sc, .072 * sc, .052 * sc); gr.position.set(s * .044 * sc, y, 0); gr.rotation.z = -s * .35; e.add(gr);
    const b = new THREE.Mesh(gB, BARBA_MAT); b.scale.set(1, .4, 1); b.position.set(s * .064 * sc, y + .05, 0); b.rotation.z = -s * .26; e.add(b); }
  return e; }
const TALOS = [...Array(6)].map((_, k) => { const g = new THREE.Group(); PLANTA.add(g); g.position.copy(CROWN);
  const a = k * 1.05 + .4, el = k ? .17 + .08 * (k % 2) + hs(k + 60) * .05 : .03; const d = V(Math.sin(el) * Math.cos(a), Math.cos(el), Math.sin(el) * Math.sin(a));
  g.quaternion.setFromUnitVectors(Y0, d); const mat = k ? TALO2_MAT : TALO_MAT;
  const haste = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.022, .034, 1, AC ? 14 : 7).translate(0, .5, 0), mat)); g.add(haste);
  const nos = [.28, .52, .74].map(f => { const n = new THREE.Mesh(new THREE.TorusGeometry(.032, .013, AC ? 8 : 5, AC ? 20 : 10), mat); n.rotation.x = Math.PI / 2; g.add(n); n.userData.f = f; return n; });
  const folhas = [0, 1, 2].map(q => { const p = new THREE.Group(); g.add(p); const f = sombra(new THREE.Mesh(folhaGeo, FOLHA_MAT)); p.add(f); p.userData = { q, yaw: q * 2.5 + k * 1.3 + .5, fr: [.04, .22, .45][q] }; return p; });
  const esp = criaEspiga(); esp.rotation.y = k * .8; g.add(esp);
  return { g, k, d, haste, nos, folhas, esp, v0: k ? .3 + k * .045 : .1, gk: k ? .84 + .1 * hs(k + 61) : 1 }; });
// ---- POTE com um grão guardado sozinho (falas 11–12) ----
const POTE = new THREE.Group(); POTE.position.set(-1.65, 0, -.55); add(POTE);
const GR_POTE_MAT = M(0xd39a48, { emissive: 0xffc040, emissiveIntensity: 0 });
{ const ped = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.34, .4, .5, AC ? 32 : 8), AC ? AC.mat.pedra(0xbfb29a, 3) : M(0xbfb29a))); ped.position.y = .25; POTE.add(ped);
  const vidro = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .66, AC ? 48 : 20), AC ? new THREE.MeshPhysicalMaterial({ color: 0xe8f6ff, transparent: true, opacity: .22, roughness: .03, clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 2, depthWrite: false }) : new THREE.MeshStandardMaterial({ color: 0xdff4ff, transparent: true, opacity: .28, roughness: .05, metalness: .1, depthWrite: false })); vidro.position.y = .83; POTE.add(vidro);
  const aro = new THREE.Mesh(new THREE.TorusGeometry(.3, .02, AC ? 10 : 6, AC ? 48 : 20), M(0xcfe8f4, { flatShading: !AC, roughness: AC ? .1 : .8 })); aro.rotation.x = Math.PI / 2; aro.position.y = 1.16; POTE.add(aro);
  const rolha = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.27, .24, .14, AC ? 32 : 14), AC ? AC.mat.madeira(0xa8784a, 1, 1, { anel: 40 }) : M(0xa8784a))); rolha.position.y = 1.22; POTE.add(rolha);
  const g = sombra(new THREE.Mesh(grGeo, GR_POTE_MAT)); g.scale.setScalar(.13); g.position.y = .52 + .2; g.rotation.z = .25; POTE.add(g); POTE.userData.g = g; }
// ---- monte de grãos novos que saem das espigas (fala 11) ----
const MONTE_P = V(.85, 0, -.5);
const MONTE = (() => { const N = 90, m = new THREE.InstancedMesh(new THREE.SphereGeometry(1, AC ? 14 : 8, AC ? 10 : 6), M(0xe0aa50, { flatShading: !AC, roughness: AC ? .5 : .8 }), N); m.castShadow = true; add(m);
  const fim = [...Array(N)].map((_, k) => { const a = hs(k + 3600) * 6.28, r = Math.sqrt(hs(k + 3601)) * .34; return V(MONTE_P.x + Math.cos(a) * r, .04 + (1 - r * r / .1156) * .2 * (.6 + .4 * hs(k + 3602)), MONTE_P.z + Math.sin(a) * r); });
  return { m, fim, N }; })();
// pergaminho com a referência (fala 12)
const PERG = new THREE.Group(); add(PERG);
const PERG_CV = document.createElement('canvas'); PERG_CV.width = 1024; PERG_CV.height = 512;
const pergTex = new THREE.CanvasTexture(PERG_CV); pergTex.colorSpace = THREE.SRGBColorSpace; let pergFeito = false;
const desenhaPerg = () => { if (pergFeito) return; pergFeito = true; const x = PERG_CV.getContext('2d'); x.fillStyle = '#ecdcb4'; x.fillRect(0, 0, 1024, 512);
  for (let k = 0; k < 400; k++) { x.fillStyle = `rgba(140,100,50,${hs(k) * .12})`; x.fillRect(hs(k + 1) * 1024, hs(k + 2) * 512, 3 + hs(k + 3) * 20, 2 + hs(k + 4) * 8); }
  x.fillStyle = '#3a2210'; x.textAlign = 'center'; x.font = '900 120px Int'; x.fillText('JOÃO 12:24-25', 512, 210); x.font = 'italic 700 46px Int'; x.fillText('"Se morrer, dá muito fruto."', 512, 330); pergTex.needsUpdate = true; };
const PERG_F = new THREE.Mesh(new THREE.PlaneGeometry(4, 2), new THREE.MeshStandardMaterial({ map: pergTex, roughness: .9, side: THREE.DoubleSide })); PERG.add(PERG_F);
const ROLOS = [-1, 1].map(s => { const r = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, 2.3, 12), AC ? AC.mat.madeira(0x8a5a34) : M(0x8a5a34))); PERG.add(r); r.userData.s = s; return r; });
// poeirinha dourada no ar (sempre se mexendo)
const PO = [...Array(60)].map((_, k) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.018 + hs(k + 3) * .02, 0), new THREE.MeshBasicMaterial({ color: 0xffe6a0, transparent: true, opacity: .7 })); add(m); return m; });
// nuvens rosadas do fim de tarde
const NUVENS = [...Array(6)].map((_, k) => { const g = new THREE.Group(); [[0, 0, 0, 2.2], [2, .3, 0, 1.7], [-2, -.1, .3, 1.6], [.8, 1.1, 0, 1.5]].forEach(([x, y, z, r]) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, AC ? 3 : 1), new THREE.MeshStandardMaterial({ color: 0xffe2d0, flatShading: !AC, emissive: 0xf0a8a0, emissiveIntensity: .45 })); m.position.set(x, y, z); g.add(m); });
  g.position.set(0, 13 + hs(k + 80) * 5, -55 - hs(k + 81) * 25); g.scale.set(1.6, .7, 1).multiplyScalar(1 + hs(k + 82) * .8); S.add(g); return g; });
// ---- VISUAL_ALTO (08/12): raios dourados do sol baixo sobre o trigal, poeira de palha no ar, sombra de contato, reflexo do céu no vidro e na água ----
if (AC) {
  AC.raio(V(-40, 22, -40), V(-1, .2, -6), 2, 9, 0xffd49a, .14, S); AC.raio(V(-44, 20, -30), V(4, .2, -2), 1.5, 7, 0xffdcaa, .1, S);
  AC.poeira(320, V(0, 1.6, 0), V(10, 4, 8), 0xffe8b0, MUNDO);
  AC.contato(SACO, V(0, .012, 0), .7, .7, .55); AC.contato(RELOGIO, V(0, .012, 0), .45, .45, .5); AC.contato(POTE, V(0, .012, 0), .55, .55, .5);
  AC.contato(CELEIRO, V(0, .015, 0), 3.4, 2.6, .45);
  AC.ambiente(V(0, 2, 5), [GRAO, PLANTA], .7);
}
