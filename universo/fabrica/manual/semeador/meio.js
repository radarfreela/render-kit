// ---------- SEMEADOR (cena escrita à mão, 07/12) · encosta arada de manhã cedo, névoa leve; quatro faixas de chão em corte ----------
chao.visible = false;
const AC = typeof ACAB !== 'undefined' ? ACAB : null;   // kit de acabamento (só com window.VISUAL_ALTO e se a montagem incluir _acabamento.js)
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = (m, g = MUNDO) => { g.add(m); return m; };
// ---- MUNDO DESTE VÍDEO: manhã cedo, céu rosado-claro, névoa leve, terra marrom-avermelhada ----
const FUNDO = 0xf4d6d0; S.background.setHex(FUNDO); S.fog.color.setHex(0xf3dcd6); CEU.setHex(FUNDO); S.fog.near = 45; S.fog.far = 160;
sol.color.setHex(0xffe0c4); sol.intensity = 2.7; sol.position.set(-9, 9, 10); hemi.color.setHex(0xfff0f2); hemi.groundColor.setHex(0x9a6450); hemi.intensity = 1.45; R.toneMappingExposure = 1.15;
Object.assign(sol.shadow.camera, { left: -17, right: 17, top: 15, bottom: -15, far: 70 }); sol.shadow.camera.updateProjectionMatrix();
let SOL_BASE = 2.7;
if (AC) { AC.clima('dia'); sol.color.setHex(0xffcf9e); sol.position.set(-12, 7.5, 9); SOL_BASE = 4.3; hemi.intensity = .72; hemi.groundColor.setHex(0x7a4434); R.toneMappingExposure = 1.12;
  Object.assign(AC.cfg, { bloom: [.3, .55, .88], vinheta: .82, contraste: 1.12, quente: .04, dof: 0, ao: .7 }); }   // VISUAL_ALTO: sol baixo e quente da manhã, sombras longas e macias
// terra procedural (torrões, grão, pedrisco) com UV por caixa: a textura fica do mesmo tamanho em toda face, sem esticar
const TERRA = AC ? (() => { const w = 512, a = AC.ruido(w, w, 5, 5, 5, 21), b = AC.ruido(w, w, 48, 48, 3, 22), c = AC.ruido(w, w, 16, 16, 3, 23), d = AC.ruido(w, w, 128, 128, 1, 24);
  const g = v => { v = Math.max(0, Math.min(1, v)) * 255; return [v, v, v]; }, torrao = i => (1 - Math.abs(2 * c[i] - 1)) ** 8, pedr = i => d[i] > .78 ? 1 : 0;
  return { map: AC.pinta(w, w, i => g((.9 + .2 * (a[i] - .5) + .2 * (b[i] - .5) - .1 * torrao(i) + .1 * pedr(i)) * 1.05), true),
    bump: AC.pinta(w, w, i => g(.55 + .35 * b[i] - .25 * torrao(i) + .25 * pedr(i)), false), rough: AC.pinta(w, w, i => g(.85 + .15 * a[i] - .3 * pedr(i)), false) }; })() : null;
const MT = (cor, o = {}) => AC ? new THREE.MeshStandardMaterial({ color: cor, map: TERRA.map, bumpMap: TERRA.bump, roughnessMap: TERRA.rough, roughness: 1, bumpScale: 2.5, ...o }) : M(cor, o);
const uvCaixa = (geo, esc = 3.4) => { if (!AC) return geo; const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv;
  for (let k = 0; k < p.count; k++) { const ax = Math.abs(n.getX(k)), ay = Math.abs(n.getY(k)), az = Math.abs(n.getZ(k)), x = p.getX(k), y = p.getY(k), z = p.getZ(k);
    if (ay >= ax && ay >= az) uv.setXY(k, x / esc, z / esc); else if (ax >= az) uv.setXY(k, z / esc, y / esc); else uv.setXY(k, x / esc, y / esc); }
  uv.needsUpdate = true; return geo; };
// pedra arredondada (esfera deformada, sombreamento suave) no lugar do dodecaedro facetado
const pedraG = (r, k) => { if (!AC) return new THREE.DodecahedronGeometry(r, 0); const g = new THREE.SphereGeometry(r, 18, 12), p = g.attributes.position;
  for (let q = 0; q < p.count; q++) { const x = p.getX(q) / r, y = p.getY(q) / r, z = p.getZ(q) / r; const f = 1 + .16 * Math.sin(x * 3.1 + k) * Math.cos(y * 2.7 - k * .7) + .08 * Math.sin(z * 6.3 + y * 4.1 + k * 1.3) - .12 * Math.max(0, y - .55);
    p.setXYZ(q, p.getX(q) * f * (1 + .15 * hs(k + 7)), p.getY(q) * f * .8, p.getZ(q) * f); }
  g.computeVertexNormals(); return g; };
// céu em degradê (creme no horizonte, rosa, lilás-azulado no alto)
{ const g = new THREE.SphereGeometry(230, 32, 18), p = g.attributes.position, cols = [];
  const a = new THREE.Color(0xfde6d8), b = new THREE.Color(0xf4bcc4), c = new THREE.Color(0xc8d4f2);
  for (let k = 0; k < p.count; k++) { const y = p.getY(k) / 230; const col = y < .04 ? a.clone() : y < .3 ? a.clone().lerp(b, (y - .04) / .26) : b.clone().lerp(c, cl((y - .3) / .5)); cols.push(col.r, col.g, col.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); S.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false }))); }
// sol baixo da manhã
const SOL_D = new THREE.Mesh(new THREE.CircleGeometry(9, 32), new THREE.MeshBasicMaterial({ color: 0xfff2dc, fog: false })); SOL_D.position.set(-55, 16, -170); SOL_D.lookAt(0, 0, 0); S.add(SOL_D);
const SOL_H = new THREE.Mesh(new THREE.CircleGeometry(20, 32), new THREE.MeshBasicMaterial({ color: 0xffe4c8, transparent: true, opacity: .35, fog: false, depthWrite: false })); SOL_H.position.set(-55, 16, -172); SOL_H.lookAt(0, 0, 0); S.add(SOL_H);
// nuvens rosadas
const NUVENS = [...Array(5)].map((_, k) => { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: 0xfff0f0, flatShading: true, roughness: 1, emissive: 0xf0c8c8, emissiveIntensity: .35 });
  for (let q = 0; q < 5; q++) { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(2.2 + hs(k * 7 + q) * 1.6, 1), m); s.position.set(q * 2.4 - 5, hs(k + q) * 1.2, hs(q * 3 + k) * 1.5); s.scale.y = .55; g.add(s); }
  g.position.set(0, 26 + hs(k) * 8, -90 - hs(k + 9) * 30); S.add(g); return g; });
// ---- terreno: quatro faixas lado a lado, frente cortada em z = 0 ----
const SX = [-4.2, -1.4, 1.4, 4.2], LW = 2.8, ZB = -8, FUNDO_Y = -3.5;
const bloco = (x, y0, y1, cor, w = LW) => { const m = sombra(new THREE.Mesh(uvCaixa(new THREE.BoxGeometry(w, y0 - y1, -ZB)), typeof cor === 'number' ? MT(cor) : cor)); m.position.set(x, (y0 + y1) / 2, ZB / 2); add(m); return m; };
const sulcos = (x, w, mat, passo = .7) => { for (let u = -w / 2 + passo / 2; u < w / 2 - .05; u += passo) { const r = sombra(new THREE.Mesh(AC ? uvCaixa(new THREE.CylinderGeometry(.16, .16, -ZB, 10, 1).rotateX(Math.PI / 2), 1.2) : new THREE.BoxGeometry(.2, .2, -ZB), mat)); r.rotation.z = Math.PI / 4; if (AC) { r.scale.set(1.1, .9, 1); r.position.y = -.03; } r.position.set(x + u, 0, ZB / 2); add(r); } };
const TOPO = [0x9c8270, 0xb05a3c, 0xa8553a, 0x6a3a26].map(c => MT(c));
// 0 · caminho: chão batido em camadas compactadas
bloco(SX[0], 0, -.35, TOPO[0]);
for (let k = 0, y = -.35; y > FUNDO_Y + .01; k++, y -= .22) bloco(SX[0], y, Math.max(FUNDO_Y, y - .22), k % 2 ? 0x86684f : 0x7a5c46);
const PEGADAS = [...Array(9)].map((_, k) => { const m = new THREE.Mesh(new THREE.CircleGeometry(.1, AC ? 24 : 10), AC ? MT(0x6c5442, { polygonOffset: true, polygonOffsetFactor: -2 }) : M(0x7c6452)); m.scale.set(1, 1.9, 1); m.rotation.set(-Math.PI / 2, 0, (k % 2 ? .2 : -.2)); m.position.set(SX[0] + (k % 2 ? .25 : -.25) + (hs(k) - .5) * .3, .006, -.9 - k * .75); add(m); return m; });
[...Array(10)].forEach((_, k) => { const p = sombra(new THREE.Mesh(pedraG(.05 + hs(k + 3) * .05, k), AC ? AC.mat.pedra(0x9a9088, k) : M(0x9a9088))); p.position.set(SX[0] + (hs(k) - .5) * 2.5, .02, -.4 - hs(k + 1) * 7); add(p); });
// 1 · pedregal: um palmo de terra em cima de uma laje de pedra
const PALMO = -.45;
bloco(SX[1], 0, PALMO, TOPO[1]); sulcos(SX[1], LW, TOPO[1]);
const LAJE_M = AC ? MT(0x8e8c88, { bumpScale: 4 }) : M(0x9c978f); bloco(SX[1], PALMO, FUNDO_Y, LAJE_M);   // laje: textura granulada em cinza de pedra
[...Array(16)].forEach((_, k) => { const r = .22 + hs(k + 40) * .3; const p = sombra(new THREE.Mesh(pedraG(r, k + 40), (AC ? AC.mat.pedra : M)(new THREE.Color(0x8e8a84).offsetHSL(0, 0, (hs(k) - .5) * .1), k)));
  p.position.set(SX[1] + (hs(k + 41) - .5) * 2.3, PALMO - .55 - hs(k + 42) * 2.4, -r * .55); p.rotation.set(hs(k) * 3, hs(k + 1) * 3, 0); add(p); });
[...Array(6)].forEach((_, k) => { const p = sombra(new THREE.Mesh(pedraG(.12 + hs(k + 60) * .12, k + 60), AC ? AC.mat.pedra(0x9a958e, k) : M(0x9a958e))); p.position.set(SX[1] + (hs(k + 61) - .5) * 2.4, .03, -1 - hs(k + 62) * 6); add(p); });
const LINHA_PEDRA = new THREE.Mesh(new THREE.BoxGeometry(LW, .05, .02), M(0x6e6a64)); LINHA_PEDRA.position.set(SX[1], PALMO, .01); add(LINHA_PEDRA);
// 2 · espinheiro: terra comum, com moitas de espinho
bloco(SX[2], 0, -.4, TOPO[2]); sulcos(SX[2], LW, TOPO[2]); bloco(SX[2], -.4, -2, 0x96492f); bloco(SX[2], -2, FUNDO_Y, 0x8a432c);
// 3 · terra boa: funda e fofa, escura, com água lá embaixo
bloco(SX[3], 0, -.4, TOPO[3]); sulcos(SX[3], LW, TOPO[3]); bloco(SX[3], -.4, -2.5, 0x5e321f); const UMIDA = bloco(SX[3], -2.5, FUNDO_Y, AC ? new THREE.MeshPhysicalMaterial({ color: 0x3e6488, emissive: 0x10283c, map: TERRA.map, bumpMap: TERRA.bump, bumpScale: 3, roughness: .35, clearcoat: .8, clearcoatRoughness: .25 }) : M(0x4a6a8c, { emissive: 0x10283c }));
[...Array(26)].forEach((_, k) => { const p = sombra(new THREE.Mesh(pedraG(.06 + hs(k + 80) * .06, k + 80), MT(0x5a3020))); p.position.set(SX[3] + (hs(k + 81) - .5) * 2.6, .04, -.6 - hs(k + 82) * 7); add(p); });
// laterais aradas e encosta
const LAD = MT(0xa85a3c);
[-1, 1].forEach(s => { const m = sombra(new THREE.Mesh(uvCaixa(new THREE.BoxGeometry(30, -FUNDO_Y, 40)), LAD)); m.position.set(s * 20.6, FUNDO_Y / 2, -23); add(m);
  for (let u = -6.75; u < 7; u += .9) { const r = sombra(new THREE.Mesh(AC ? uvCaixa(new THREE.CylinderGeometry(.16, .16, 5, 10, 1).rotateX(Math.PI / 2), 1.2) : new THREE.BoxGeometry(.2, .2, 5), LAD)); r.rotation.z = Math.PI / 4; r.position.set(s * 12.6 + u, 0, ZB + 2.5); add(r); } });
const VALA = new THREE.Mesh(new THREE.PlaneGeometry(120, 90), AC ? MT(0x7aa64a, { bumpScale: 2 }) : M(0x86b452)); if (AC) for (const k of ['map', 'bumpMap', 'roughnessMap']) { VALA.material[k] = VALA.material[k].clone(); VALA.material[k].repeat.set(40, 30); } VALA.rotation.x = -Math.PI / 2; VALA.position.set(0, FUNDO_Y - .02, 5); VALA.receiveShadow = true; add(VALA);
const morro = (w, d, segs, cor, z, alt, k0) => { const g = new THREE.PlaneGeometry(w, d, segs, Math.round(segs * d / w)); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
  for (let k = 0; k < p.count; k++) { const X = p.getX(k), Z = p.getZ(k), f = cl((d / 2 - Z) / d); p.setY(k, f * alt * (1 + .25 * Math.sin(X * .09 + k0)) + (hs(k + k0) - .5) * .7 * f); }
  g.computeVertexNormals(); const m = new THREE.Mesh(g, M(cor, { flatShading: !AC })); m.receiveShadow = true; m.position.set(0, 0, z); add(m); return m; };
morro(120, 50, 40, 0xb0664a, ZB - 25, 13, 1);
morro(260, 60, 30, 0x9e9a68, -95, 26, 4).position.y = 6;
morro(340, 80, 24, 0xc49aa8, -150, 40, 9).position.y = 10;
// fileiras de mato verde na encosta
for (let r = 0; r < 9; r++) for (let q = 0; q < 26; q++) { const z = ZB - 3 - r * 4, y = cl((ZB - z) / 50) * 13;
  const x = -40 + q * 3.2 + (r % 2) * 1.6; const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.35, AC ? 2 : 0), M(0x7d9a4c, { flatShading: !AC })); m.scale.y = .6; m.position.set(x, y * (1 + .25 * Math.sin(x * .09 + 1)) + .1, z); add(m); }
// árvores nas bordas da encosta
[[-15, -13], [-19, -18], [-23, -11], [16, -14], [21, -20], [26, -12], [-30, -26], [31, -28], [-12, -33], [13, -36]].forEach(([x, z], k) => { const y = cl((ZB - z) / 50) * 13 * (1 + .25 * Math.sin(x * .09 + 1));
  const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.18, .26, 1.6, AC ? 12 : 6), AC ? AC.mat.madeira(0x6a4a34) : M(0x6a4a34))); tr.position.set(x, y + .8, z); add(tr);
  const cp = sombra(new THREE.Mesh(k % 3 ? new THREE.IcosahedronGeometry(1.4 + hs(k) * .6, AC ? 3 : 0) : new THREE.ConeGeometry(1.2, 3, AC ? 24 : 7), M(k % 2 ? 0x5f8a44 : 0x6f9a50, { flatShading: !AC }))); cp.position.set(x, y + (k % 3 ? 2.6 : 2.9), z); add(cp); });
// névoa leve em faixas
const NEVOA = [[-13, 1.6, .38], [-22, 3.2, .34], [-36, 6, .3], [-55, 10, .28]].map(([z, y, o]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(160, 5), new THREE.MeshBasicMaterial({ color: 0xfff4f2, transparent: true, opacity: o, depthWrite: false }));
  m.position.set(0, y, z); add(m); m.userData = { o, x: 0 }; return m; });
// ---- semente e grão ----
const SEM_G = new THREE.SphereGeometry(.055, AC ? 16 : 8, AC ? 12 : 6); SEM_G.scale(1, .7, .75);
const SEM_M = M(0xe2bb78, { emissive: 0x000000, flatShading: !AC, roughness: AC ? .55 : .8 });
const sementes = (s, pts) => pts.map(([x, z]) => { const m = sombra(new THREE.Mesh(SEM_G, SEM_M)); m.position.set(x, .04, z); m.visible = false; add(m); m.userData = { x, z, s }; return m; });
const SEM = [
  sementes(0, [[SX[0] - .5, -.35], [SX[0] + .45, -.4], [SX[0] - .05, -.9], [SX[0] + .9, -1.2], [SX[0] - .9, -1.4], [SX[0] + .2, -1.8]]),
  sementes(1, [[SX[1], -.3], [SX[1] - .7, -1.1], [SX[1] + .7, -1.6], [SX[1] - .2, -2.4], [SX[1] + .4, -3.2]]),
  sementes(2, [[SX[2], -.3], [SX[2] + .7, -1.2], [SX[2] - .5, -1.9], [SX[2] + .2, -2.8]]),
  sementes(3, [[SX[3], -.3], [SX[3] - .7, -.3], [SX[3] + .7, -.3], [SX[3] - .3, -1.5], [SX[3] + .5, -2.4]])];
const DEC = [...Array(26)].map((_, k) => { const m = new THREE.Mesh(SEM_G, SEM_M); m.visible = false; add(m); return m; });   // sementes voando pra todo lado (fala 1)
const GRAO_G = new THREE.SphereGeometry(.032, AC ? 12 : 6, AC ? 10 : 5); GRAO_G.scale(1, 1.45, 1);
const GRAO_M = M(0xe8b844, { emissive: 0xffa000, emissiveIntensity: 0, flatShading: !AC, roughness: AC ? .5 : .8 });
// ---- plantas ----
const FOLHA_G = (() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(.1, .22, .02, .52); s.quadraticCurveTo(-.05, .22, 0, 0); return new THREE.ShapeGeometry(s, 3); })();
const VERDE = new THREE.Color(0x5fb03c), SECO = new THREE.Color(0xb59448), PALIDO = new THREE.Color(0xa8b870);
function planta(x, z, alt, nGraos, k0, fs = 1) {
  const G = new THREE.Group(); G.position.set(x, 0, z); add(G);
  const mat = AC ? new THREE.MeshPhysicalMaterial({ color: 0x5fb03c, side: THREE.DoubleSide, roughness: .5, sheen: .6, sheenColor: 0xd8ffb0, sheenRoughness: .5 }) : M(0x5fb03c, { side: THREE.DoubleSide });
  const haste = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.024, .036, 1, AC ? 12 : 6), mat)); haste.geometry.translate(0, .5, 0); G.add(haste);
  const folhas = [...Array(5)].map((_, k) => { const p = new THREE.Group(); p.rotation.y = k * 2.3 + k0; G.add(p); const f = sombra(new THREE.Mesh(FOLHA_G, mat)); f.scale.setScalar((.9 + .3 * hs(k + k0)) * fs); p.add(f); return { p, f, h: .06 + k * .13 }; });
  let esp = null; const graos = [];
  if (nGraos) { esp = new THREE.Group(); G.add(esp); const len = .22 + nGraos * .0045, rad = .05 + nGraos * .00035;
    for (let k = 0; k < nGraos; k++) { const f = k / nGraos, a = k * 2.399, r = rad * (.5 + .5 * Math.sin(Math.PI * (.1 + .85 * f))); const g = sombra(new THREE.Mesh(GRAO_G, GRAO_M));
      g.position.set(Math.cos(a) * r, .04 + f * len, Math.sin(a) * r); g.rotation.set(Math.sin(a) * .5, 0, -Math.cos(a) * .5); esp.add(g); graos.push(g); }
    const ponta = new THREE.Mesh(new THREE.ConeGeometry(.012, .25, AC ? 8 : 4), GRAO_M); ponta.position.y = .04 + len + .1; esp.add(ponta); }
  return { G, mat, haste, folhas, esp, graos, alt };
}
const PL_P = planta(SX[1], -.3, .95, 0, 1, .8);            // pedregal
const PL_E = planta(SX[2], -.1, 1.0, 0, 2, .75);            // espinheiro
const PL_B = [planta(SX[3], -.3, 1.75, 30, 3), planta(SX[3] - .7, -.3, 1.6, 60, 4), planta(SX[3] + .7, -.3, 1.7, 100, 5)];   // terra boa: 30, 60, 100
// ---- raízes (desenhadas na face do corte) ----
const RAIZ_M = M(0xf4e6c4, { emissive: 0x3a2a10, emissiveIntensity: .3, flatShading: !AC, roughness: AC ? .6 : .8 });
function raiz(pts, r) { const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => V(x, y, .07))); const g = new THREE.TubeGeometry(c, 40, r, AC ? 10 : 6, false); const m = new THREE.Mesh(g, RAIZ_M); m.visible = false; add(m); m.userData = { c, n: g.index.count }; return m; }
const cresce = (m, f) => { m.visible = f > .01; m.geometry.setDrawRange(0, Math.floor(40 * cl(f)) * (AC ? 60 : 36)); };
const X1 = SX[1], X2 = SX[2], X3 = SX[3];
const R_P = [raiz([[X1, 0], [X1 + .02, -.2], [X1, PALMO + .03], [X1 + .25, PALMO + .01], [X1 + .7, PALMO - .01], [X1 + 1.15, PALMO + .02]], .03),
  raiz([[X1 - .02, -.1], [X1 - .04, -.3], [X1 - .1, PALMO + .03], [X1 - .45, PALMO], [X1 - .95, PALMO + .03]], .022)];
const R_E = raiz([[X2, 0], [X2 + .04, -.25], [X2 - .03, -.45], [X2 + .02, -.6]], .022);
const R_T = [[-.85, 1], [.8, -1]].flatMap(([dx, s], k) => [raiz([[X2 + dx, 0], [X2 + dx - s * .15, -.5], [X2 + dx - s * .5, -.95], [X2 + dx - s * .35, -1.5]], .055),
  raiz([[X2 + dx, -.1], [X2 + dx + s * .3, -.35], [X2 + dx + s * .6, -.5], [X2 + dx + s * .75, -.7]], .04)]);
const R_B = [[0, 1], [-.7, .92], [.7, .95]].map(([dx, f], k) => { const x = X3 + dx, fundo = -2.75 * f;
  return [raiz([[x, 0], [x + .06, -.6], [x - .08, -1.3], [x + .07, -2.0], [x, fundo]], .035),
    raiz([[x + .02, -.5], [x + .22, -.8], [x + .3, -1.2]], .02), raiz([[x - .02, -.9], [x - .25, -1.25], [x - .3, -1.7]], .02), raiz([[x + .03, -1.6], [x + .25, -2.0], [x + .22, -2.4]], .02)]; });
// ---- moitas de espinho ----
function moita(x, z, k0) { const G = new THREE.Group(); G.position.set(x, 0, z); add(G);
  const mt = AC ? AC.mat.madeira(0x5e5a2c) : M(0x5e5a2c), mf = M(0x3f6b2e, { flatShading: !AC, roughness: AC ? .6 : .8 }), me = M(0x9a7040, { flatShading: !AC });
  for (let q = 0; q < 7; q++) { const a = q / 7 * 6.28 + k0, inc = .2 + hs(q + k0) * .3; const ga = new THREE.Group(); ga.rotation.set(Math.sin(a) * inc, 0, Math.cos(a) * inc); G.add(ga);
    const hh = .75 + hs(q + k0 + 3) * .3; const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.014, .032, hh, AC ? 10 : 5), mt)); c.position.y = hh / 2; ga.add(c);
    for (let e = 0; e < 6; e++) { const sp = new THREE.Mesh(new THREE.ConeGeometry(.02, .12, 4), me); const y = .12 + e * hh / 7, s = e % 2 ? 1 : -1; sp.position.set(s * .05, y, (e % 3 - 1) * .03); sp.rotation.z = -s * 1.25; ga.add(sp); }
    const fo = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.1 + hs(q + k0 + 7) * .07, AC ? 2 : 0), mf)); fo.position.y = hh; ga.add(fo); const f2 = fo.clone(); f2.position.y = hh * .6; f2.scale.setScalar(.75); ga.add(f2); }
  return G; }
const MOITAS = [[X2 - .85, -.65, 1], [X2 + .8, -.7, 2], [X2 - .15, -1.7, 3], [X2 + .5, -2.8, 4], [X2 - .8, -3.6, 5]].map(([x, z, k]) => moita(x, z, k));
// ---- água ----
const AGUA_M = AC ? AC.mat.liquido(0x8fd0ff, { emissive: 0x2a7ac0, emissiveIntensity: .55 }) : new THREE.MeshStandardMaterial({ color: 0x8fd0ff, emissive: 0x2a7ac0, emissiveIntensity: .6, roughness: .2 });
const GOTA_G = new THREE.SphereGeometry(.045, AC ? 14 : 8, AC ? 10 : 6);
const AG_B = [...Array(34)].map((_, k) => { const m = new THREE.Mesh(GOTA_G, AGUA_M); m.position.set(X3 + (hs(k + 300) - .5) * 2.6, -2.6 - hs(k + 301) * .8, .08); add(m); return m; });
const SOBE_B = [...Array(14)].map(() => { const m = new THREE.Mesh(GOTA_G, AGUA_M); m.visible = false; add(m); return m; });
const AG_P = [...Array(9)].map((_, k) => { const m = new THREE.Mesh(GOTA_G, AGUA_M); m.position.set(X1 + (hs(k + 320) - .5) * 2.4, -.12 - hs(k + 321) * .25, .08); add(m); return m; });
const AG_E = [...Array(12)].map((_, k) => { const m = new THREE.Mesh(GOTA_G, AGUA_M); m.userData = { a: V(X2 + (hs(k + 340) - .5) * .5, -.25 - hs(k + 341) * .35, .09), b: [V(X2 - .85 - .35, -1.5, .09), V(X2 + .8 + .75, -.7, .09), V(X2 - .85 + .75, -.7, .09), V(X2 + .8 - .35, -1.5, .09)][k % 4] }; m.position.copy(m.userData.a); add(m); return m; });
// ---- sol forte (fala 6) ----
const SOLZ = new THREE.Group(); add(SOLZ); SOLZ.position.set(X1 + .7, 3.1, -1.2);
{ SOLZ.add(new THREE.Mesh(new THREE.SphereGeometry(.5, AC ? 40 : 20, AC ? 28 : 14), new THREE.MeshBasicMaterial({ color: 0xffd23a })));
  const rm = new THREE.MeshBasicMaterial({ color: 0xffa020 }); for (let k = 0; k < 12; k++) { const r = new THREE.Mesh(new THREE.ConeGeometry(.09, .35, 5), rm); const a = k / 12 * 6.283; r.position.set(Math.cos(a) * .75, Math.sin(a) * .75, 0); r.rotation.z = a - Math.PI / 2; SOLZ.add(r); } }
const CHOQUE = new THREE.Mesh(new THREE.TorusGeometry(.13, .025, 6, 20), new THREE.MeshBasicMaterial({ color: 0xff3020, transparent: true })); CHOQUE.position.set(X1, PALMO + .02, .1); add(CHOQUE);
// ---- pássaros ----
function ave() { const g = new THREE.Group(); add(g); const mc = M(0x5a5664, { flatShading: !AC, roughness: AC ? .7 : .8 }), mb = M(0xece4dc, { flatShading: !AC });
  const corpo = sombra(new THREE.Mesh(new THREE.SphereGeometry(.16, AC ? 24 : 10, AC ? 16 : 8), mc)); corpo.scale.set(1, .85, 1.5); g.add(corpo);
  const peito = new THREE.Mesh(new THREE.SphereGeometry(.13, AC ? 20 : 8, AC ? 14 : 6), mb); peito.position.set(0, -.04, .1); peito.scale.set(.9, .8, 1.1); g.add(peito);
  const cab = new THREE.Group(); cab.position.set(0, .13, .2); g.add(cab); cab.add(sombra(new THREE.Mesh(new THREE.SphereGeometry(.1, AC ? 20 : 10, AC ? 14 : 8), mc)));
  const bico = new THREE.Mesh(new THREE.ConeGeometry(.035, .13, 6), M(0xf0a020)); bico.rotation.x = Math.PI / 2; bico.position.z = .14; cab.add(bico);
  const cauda = new THREE.Mesh(new THREE.BoxGeometry(.15, .03, .22), mc); cauda.position.set(0, .04, -.27); cauda.rotation.x = -.35; g.add(cauda);
  const asa = s => { const p = new THREE.Group(); p.position.set(s * .12, .06, 0); g.add(p); const sh = new THREE.Shape(); sh.moveTo(0, -.15); sh.lineTo(s * .46, -.04); sh.lineTo(s * .36, .12); sh.lineTo(0, .16);
    const m = sombra(new THREE.Mesh(new THREE.ShapeGeometry(sh), M(0x48444f, { side: THREE.DoubleSide, flatShading: !AC }))); m.rotation.x = -Math.PI / 2; p.add(m); return p; };
  g.scale.setScalar(.75); return { g, cab, asas: [asa(-1), asa(1)] }; }
const AVES = [0, 1, 2].map(ave);
// ---- agricultor (boneco simples, sem rosto) ----
const LAV = new THREE.Group(); add(LAV);
const ROUPA = AC ? AC.mat.couro(0xe8d6ac, { bumpScale: .8, roughness: 1 }) : M(0xe4d2a8), PELE = M(0xb57a52, { flatShading: !AC, roughness: AC ? .65 : .8 }), CALCA = AC ? AC.mat.couro(0x7d6c5a, { bumpScale: .8 }) : M(0x7d6c5a);
{ const c = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.27, .55, AC ? 10 : 4, AC ? 28 : 12), ROUPA)); c.position.y = 1.08; LAV.add(c);
  const cab = sombra(new THREE.Mesh(new THREE.SphereGeometry(.2, AC ? 28 : 14, AC ? 20 : 10), PELE)); cab.position.y = 1.7; LAV.add(cab);
  const aba = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.36, .38, .04, AC ? 40 : 16), AC ? AC.mat.madeira(0xe0bc6c, 1, 1, { anel: 60 }) : M(0xd8b264))); aba.position.y = 1.83; LAV.add(aba);
  const copa = sombra(new THREE.Mesh(new THREE.ConeGeometry(.2, .2, AC ? 32 : 12), AC ? AC.mat.madeira(0xe0bc6c, 1, 1, { anel: 60 }) : M(0xd8b264))); copa.position.y = 1.94; LAV.add(copa);
  const bolsa = sombra(new THREE.Mesh(new THREE.BoxGeometry(.3, .32, .2), AC ? AC.mat.couro(0x8a5a30) : M(0x8a5a30))); bolsa.position.set(-.33, .98, .12); LAV.add(bolsa);
  const alca = new THREE.Mesh(new THREE.TorusGeometry(.42, .025, AC ? 8 : 5, AC ? 48 : 20), AC ? AC.mat.couro(0x6a4422) : M(0x6a4422)); alca.position.set(-.05, 1.2, 0); alca.rotation.set(0, Math.PI / 2, .7); LAV.add(alca);
  const boca = new THREE.Mesh(new THREE.SphereGeometry(.12, 8, 6), SEM_M); boca.scale.set(1, .35, .6); boca.position.set(-.33, 1.14, .12); LAV.add(boca); }
const PERNAS = [-1, 1].map(s => { const p = new THREE.Group(); p.position.set(s * .12, .75, 0); LAV.add(p); const m = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.09, .5, AC ? 8 : 4, AC ? 16 : 8), CALCA)); m.position.y = -.36; p.add(m); return p; });
const BRACOS = [-1, 1].map(s => { const p = new THREE.Group(); p.position.set(s * .34, 1.4, 0); LAV.add(p); const m = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.075, .45, AC ? 8 : 4, AC ? 16 : 8), ROUPA)); m.position.y = -.3; p.add(m);
  const mao = new THREE.Mesh(new THREE.SphereGeometry(.07, AC ? 16 : 8, AC ? 12 : 6), PELE); mao.position.y = -.58; p.add(mao); return p; });
const LAV_Z = -3.4;
// ---- poeira dourada (final) ----
const PO = [...Array(60)].map((_, k) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.035 + hs(k + 3) * .035, 0), new THREE.MeshBasicMaterial({ color: 0xffd880, transparent: true, opacity: 0 })); add(m); return m; });
// ---- placa com a referência (fala 11) ----
const PERG = new THREE.Group(); add(PERG);
const PERG_CV = document.createElement('canvas'); PERG_CV.width = 1024; PERG_CV.height = 512;
const pergTex = new THREE.CanvasTexture(PERG_CV); pergTex.colorSpace = THREE.SRGBColorSpace; let pergFeito = false;
const desenhaPerg = () => { if (pergFeito) return; pergFeito = true; const x = PERG_CV.getContext('2d'); x.fillStyle = '#e2bf8a'; x.fillRect(0, 0, 1024, 512);
  for (let k = 0; k < 60; k++) { x.fillStyle = `rgba(150,95,45,${.08 + hs(k) * .12})`; x.fillRect(0, hs(k + 1) * 512, 1024, 2 + hs(k + 2) * 5); }
  x.strokeStyle = '#8a5a2c'; x.lineWidth = 14; x.strokeRect(14, 14, 996, 484);
  x.fillStyle = '#3a2210'; x.textAlign = 'center'; x.font = '900 118px Int'; x.fillText('MATEUS 13:3-23', 512, 215); x.font = 'italic 700 48px Int'; x.fillText('"O semeador saiu para semear."', 512, 335); pergTex.needsUpdate = true; };
const PERG_F = new THREE.Mesh(new THREE.PlaneGeometry(4, 2), new THREE.MeshStandardMaterial({ map: pergTex, roughness: .9, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: pergTex, emissiveIntensity: .25 })); PERG.add(PERG_F);
const ROLOS = [-1, 1].map(s => { const r = sombra(new THREE.Mesh(new THREE.BoxGeometry(.16, 2.25, .16), AC ? AC.mat.madeira(0x7a4e2a) : M(0x7a4e2a))); PERG.add(r); r.userData.s = s; return r; });
// ---- VISUAL_ALTO (08/12): raios de sol baixos atravessando a névoa, pólen no ar, sombra de contato sob o agricultor e as plantas, reflexo do céu na água ----
if (AC) {
  AC.raio(V(-30, 16, -14), V(-2, -.5, -3), 1.5, 7, 0xffe2b8, .16, S); AC.raio(V(-34, 18, -20), V(6, -.5, -8), 1.2, 6, 0xffe6c4, .12, S);
  AC.poeira(260, V(0, 1.6, -1.5), V(16, 4, 7), 0xfff0c8, MUNDO);
  AC.contato(LAV, V(0, .012, 0), .55, .45, .45);
  [PL_P, PL_E, ...PL_B].forEach(p => AC.contato(p.G, V(0, .012, 0), .28, .28, .35));
  AC.ambiente(V(0, 2, 6), [LAV], .6);
}
