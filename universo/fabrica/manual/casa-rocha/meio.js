// ---------- CASA NA ROCHA (cena escrita à mão, 07/12) · vale seco (wadi) ao fim da tarde; duas casinhas de pedra com o terreno em corte ----------
chao.visible = false;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const AC = typeof ACAB !== 'undefined' ? ACAB : null;   // kit de acabamento (só com window.VISUAL_ALTO e se a montagem incluir _acabamento.js)
// ---- VISUAL_ALTO (08/12): texturas locais (calcário em camadas, areia de grão) e UV pelo mundo, pra textura não esticar no bloco cortado nem nas colunas que crescem/encolhem ----
const AX = AC ? (() => {
  const g3 = v => { v = Math.max(0, Math.min(1, v)) * 255; return [v, v, v]; }, w = 512;
  const calc = (() => { const a = AC.ruido(w, w, 3, 3, 5, 21), b = AC.ruido(w, w, 48, 48, 2, 22), c = AC.ruido(w, w, 2, 12, 3, 23), r = AC.ruido(w, w, 5, 5, 4, 24);
    const cam = i => { const y = ((i / w) | 0) / w; const s = Math.sin((y + c[i] * .12) * 7 * 6.283); return .5 + .5 * Math.sign(s) * Math.abs(s) ** .6; };
    const tr = i => (1 - Math.abs(2 * r[i] - 1)) ** 70;
    return { map: AC.pinta(w, w, i => g3((.86 + .14 * (cam(i) - .5) + .1 * (a[i] - .5) + .12 * (b[i] - .5) - .12 * tr(i)) * 1.08), true),
      bump: AC.pinta(w, w, i => g3(.4 + .35 * cam(i) + .25 * b[i] - .3 * tr(i)), false), rough: AC.pinta(w, w, i => g3(.8 + .2 * b[i]), false) }; })();
  const areia = (() => { const a = AC.ruido(w, w, 4, 4, 4, 31), b = AC.ruido(w, w, 128, 128, 1, 32), d = AC.ruido(w, w, 8, 3, 3, 33);
    return { map: AC.pinta(w, w, i => g3((.86 + .16 * (a[i] - .5) + .3 * (b[i] - .5) + .08 * (d[i] - .5) - (b[i] > .85 ? .12 : 0)) * 1.05), true),
      bump: AC.pinta(w, w, i => g3(.3 + .6 * b[i] + .1 * d[i]), false), rough: AC.pinta(w, w, i => g3(.9 + .1 * b[i]), false) }; })();
  // UV pelo mundo: face de cima usa xz, de lado zy, de frente xy (k = repetições por unidade)
  const wuv = (m, k) => { m.onBeforeCompile = sh => { sh.vertexShader = sh.vertexShader.replace('#include <fog_vertex>', `#include <fog_vertex>
    { vec4 wq_ = modelMatrix * vec4(transformed, 1.0); vec3 wn_ = abs(normalize(mat3(modelMatrix) * objectNormal)); vec2 u_ = (wn_.y > .6 ? wq_.xz : wn_.x > .6 ? wq_.zy : wq_.xy) * ${k.toFixed(3)};
    #ifdef USE_MAP
    vMapUv = u_;
    #endif
    #ifdef USE_BUMPMAP
    vBumpMapUv = u_;
    #endif
    #ifdef USE_ROUGHNESSMAP
    vRoughnessMapUv = u_;
    #endif
    }`); }; m.customProgramCacheKey = () => 'wuv' + k; return m; };
  const mk = (tx, cor, k, o = {}) => wuv(new THREE.MeshStandardMaterial({ color: cor, map: tx.map, bumpMap: tx.bump, roughnessMap: tx.rough, roughness: 1, bumpScale: 2.5, ...o }), k);
  const rugoso = (g, a) => { const p = g.attributes.position; for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k);
    const n = 1 + a * (.5 * Math.sin(x * 3.1 + y * 1.7) * Math.sin(z * 2.3 - x * 1.1) + .22 * Math.sin(x * 7 + z * 5 + y * 3) + .1 * Math.sin(x * 15 - y * 11 + z * 9)); p.setXYZ(k, x * n, y * n, z * n); }
    g.computeVertexNormals(); return g; };
  return {
    calcario: (cor, k = .22, o) => mk(calc, cor, k, o), areia: (cor, k = .35, o) => mk(areia, cor, k, o), terra: (cor, k = .12, o) => mk(AC.tex.reboco(), cor, k, o), rugoso,
    pano: cor => new THREE.MeshStandardMaterial({ color: cor, roughness: .92, flatShading: false }),
  };
})() : null;
const add = (m, g = MUNDO) => { g.add(m); return m; };
// ---- MUNDO DESTE VÍDEO: vale de terra ocre e calcário claro, céu laranja-rosado do fim da tarde ----
R.toneMappingExposure = 1.16;
sol.color.setHex(0xffd6a8); sol.intensity = 2.6; sol.position.set(-6, 8, 9);
hemi.color.setHex(0xffe4d0); hemi.groundColor.setHex(0xa87450); hemi.intensity = 1.4;
Object.assign(sol.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11 }); sol.shadow.camera.updateProjectionMatrix();
if (AC) { AC.clima('dia'); Object.assign(AC.cfg, { bloom: [.4, .55, .82], vinheta: .78, contraste: 1.1, quente: .05 }); sol.position.set(-7, 6.5, 8); }   // VISUAL_ALTO: sol baixo e quente de fim de tarde, sombras compridas
const NEBLINA = new THREE.Color(0xf4b890); S.background.copy(NEBLINA); S.fog.color.copy(NEBLINA); CEU.copy(NEBLINA); S.fog.near = 35; S.fog.far = 140;
// céu em degradê (violeta no alto, rosa, laranja no horizonte)
const CEU_G = new THREE.SphereGeometry(150, 32, 20);
{ const p = CEU_G.attributes.position, cor = [], c = new THREE.Color(), A_ = new THREE.Color(0x9a86c8), B_ = new THREE.Color(0xf59c86), C_ = new THREE.Color(0xffcf8e), D_ = new THREE.Color(0xd99a6a);
  for (let k = 0; k < p.count; k++) { const y = p.getY(k) / 150; if (y > .3) c.copy(B_).lerp(A_, cl((y - .3) / .6)); else if (y > 0) c.copy(C_).lerp(B_, y / .3); else c.copy(C_).lerp(D_, cl(-y * 4)); cor.push(c.r, c.g, c.b); }
  CEU_G.setAttribute('color', new THREE.Float32BufferAttribute(cor, 3)); }
const CEU_M = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false });
S.add(new THREE.Mesh(CEU_G, CEU_M));
const SOL_D = new THREE.Mesh(new THREE.CircleGeometry(6, 32), new THREE.MeshBasicMaterial({ color: 0xfff0c8, fog: false })); SOL_D.position.set(-18, 9, -120); S.add(SOL_D);
const SOL_H = new THREE.Mesh(new THREE.CircleGeometry(14, 32), new THREE.MeshBasicMaterial({ color: 0xffd8a0, transparent: true, opacity: .35, fog: false })); SOL_H.position.set(-18, 9, -121); S.add(SOL_H);
SOL_D.lookAt(0, 0, 0); SOL_H.lookAt(0, 0, 0);
// nuvens rosadas
const NUV_M = new THREE.MeshStandardMaterial({ color: 0xffd6c4, flatShading: !AC, roughness: 1, emissive: 0x6a3a40, emissiveIntensity: .25 });
const NUVENS = [...Array(7)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 4; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6 + hs(k * 5 + q) * 1.2, AC ? 3 : 0), NUV_M); b.position.set(q * 1.9 - 3, hs(k + q) * .8, hs(k * 3 + q) * 1.2); b.scale.y = .6; g.add(b); }
  g.position.set(0, 11 + hs(k + 9) * 4, -30 - hs(k + 4) * 12); S.add(g); return g; });
// chão do vale atrás do bloco e paredões de pedra
const VALE = new THREE.Mesh(new THREE.PlaneGeometry(120, 80), AC ? AX.terra(0xd9a468) : M(0xd9a468)); VALE.rotation.x = -Math.PI / 2; VALE.position.set(0, -.02, -46); VALE.receiveShadow = true; add(VALE);
const MROC = [0xe6cba0, 0xd8ad7a, 0xcb9a68, 0xeedcbc].map(c => AC ? AX.calcario(c, .3) : M(c));
const GROC = AC ? AX.rugoso(new THREE.IcosahedronGeometry(1, 4), .16) : new THREE.DodecahedronGeometry(1, 0);
for (let k = 0; k < 34; k++) { const x = -26 + k * 1.6 + (hs(k) - .5) * .8, h = 2.2 + hs(k + 1) * 2.4 + Math.abs(x) * .12; const r = sombra(new THREE.Mesh(GROC, MROC[k % 4]));
  r.scale.set(1.6 + hs(k + 2), h, 1.6); r.position.set(x, h * .4, -15 - hs(k + 3) * 3); r.rotation.y = hs(k + 4) * 3; add(r); }
// faixas de calcário no paredão (camadas)
for (let k = 0; k < 3; k++) { const f = new THREE.Mesh(new THREE.BoxGeometry(60, .5 + k * .2, 2), AC ? AX.calcario([0xe8d2a8, 0xd29a64, 0xf0e0c0][k]) : M([0xe8d2a8, 0xd29a64, 0xf0e0c0][k])); f.position.set(0, .3 + k * 1.1, -19 - k * 1.5); add(f); }
for (let k = 0; k < 9; k++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(4 + hs(k) * 5, 6 + hs(k) * 6, 4 + hs(k + 1) * 6, AC ? 18 : 6, AC ? 4 : 1), AC ? AX.calcario([0xd8a070, 0xe2b888, 0xc98e5e][k % 3], .12) : M([0xd8a070, 0xe2b888, 0xc98e5e][k % 3]));
  m.position.set(-44 + k * 11 + hs(k + 2) * 4, 2, -38 - hs(k + 3) * 18); m.rotation.y = hs(k + 5); add(m); }
// palmeiras e arbustos secos (atrás, fora do caminho da câmera)
const FOLHAS = [];
function palmeira(x, z, h) { const g = new THREE.Group(); g.position.set(x, 0, z); add(g); const mt = AC ? AC.mat.madeira(0x8a6040) : M(0x8a6040), mf = AC ? new THREE.MeshStandardMaterial({ color: 0x5f8a32, roughness: .7, side: THREE.DoubleSide }) : M(0x6f9a3a);
  for (let k = 0; k < 6; k++) { const s = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.12, .15, h / 6 + .02, AC ? 16 : 7), mt)); s.position.set(Math.sin(k * .35) * .25 * k / 6, h / 12 + k * h / 6, 0); g.add(s); }
  const topo = new THREE.Group(); topo.position.set(.2, h, 0); g.add(topo);
  for (let k = 0; k < 8; k++) { const f = sombra(new THREE.Mesh(new THREE.ConeGeometry(.22, 1.9, AC ? 12 : 4, AC ? 6 : 1), mf)); f.scale.z = .25; f.position.y = .95; const piv = new THREE.Group(); piv.rotation.set(1.15, k / 8 * Math.PI * 2, 0, 'YXZ'); piv.add(f); topo.add(piv); FOLHAS.push(piv); }
  return g; }
palmeira(-5.6, -4.6, 3.6); palmeira(5.4, -5.2, 4.2); palmeira(-7.6, -3.2, 3);
for (let k = 0; k < 9; k++) { const b = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.28 + hs(k) * .2, AC ? 3 : 0), AC ? AX.pano(k % 2 ? 0x8a8a48 : 0x7a6a40) : M(k % 2 ? 0x9a9a52 : 0x8a7a48))); b.position.set(-7 + k * 1.7 + hs(k + 2) * .6, .15, -3 - hs(k + 4) * 2.4); if (Math.abs(b.position.x) < 3.2) b.position.z = -4.6; b.scale.y = .7; add(b); }
// ---- TERRENO EM BLOCO, cortado na frente (z = 0): areia em cima, rocha calcária embaixo ----
const XA = -1.2, XB = 1.2, HL = .95, ZF0 = -1.7, ZF1 = -.05;   // centros das casas, meia largura, faixa das casas em z
const ROCHA_A = -1.5, ROCHA_B = -3.2, FUNDO_Y = -10, ZB = -6, ZM = -1.75, CW = .2;
const rochaTopo = x => { const c = Math.floor(x / CW); if (Math.abs(x - XA) < 1.0) return ROCHA_A; if (x < -.2) return ROCHA_A + (hs(c + 40) - .5) * .18; if (x > .3) return ROCHA_B + (hs(c + 80) - .5) * .24; return lerp(ROCHA_A, ROCHA_B, (x + .2) / .5); };
const COLX = []; for (let x = -10; x < 10 - 1e-6; x += CW) COLX.push(x);
const MROCHA = AC ? AX.calcario(0xc8d2da, .22, { emissive: 0xffa030, emissiveIntensity: 0 }) : M(0xcfd8de, { emissive: 0xffa030, emissiveIntensity: 0 });   // calcário cinza-claro azulado
const MAREIA = AC ? AX.areia(0xf2d98c, .35, { emissive: 0xffb040, emissiveIntensity: 0 }) : M(0xf2d98c, { emissive: 0xffb040, emissiveIntensity: 0 });   // areia amarelo-claro (no corte)
const MTOPO = AC ? AX.terra(0xd99a58, .25) : M(0xd99a58);                                                     // terreno de cima, ocre
const MAREIA_F = AC ? AX.areia(0xf2d98c, .35, { emissive: 0xffb040, emissiveIntensity: 0 }) : M(0xf2d98c, { emissive: 0xffb040, emissiveIntensity: 0 });
const MCOL = [MAREIA_F, MAREIA_F, MTOPO, MAREIA_F, MAREIA_F, MAREIA_F];
{ const s = new THREE.Shape(); s.moveTo(-10, FUNDO_Y); COLX.forEach(x => { const y = rochaTopo(x + CW / 2); s.lineTo(x, y); s.lineTo(x + CW, y); }); s.lineTo(10, FUNDO_Y); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: -ZB, bevelEnabled: false }); const m = new THREE.Mesh(g, MROCHA); m.position.z = ZB; m.receiveShadow = true; add(m);
  const a = new THREE.Shape(); a.moveTo(-10, 0); a.lineTo(10, 0); [...COLX].reverse().forEach(x => { const y = rochaTopo(x + CW / 2); a.lineTo(x + CW, y); a.lineTo(x, y); }); a.closePath();
  const ga = new THREE.ExtrudeGeometry(a, { depth: ZM - ZB, bevelEnabled: false }); const ma = new THREE.Mesh(ga, [MAREIA, MTOPO]); ma.position.z = ZB; ma.receiveShadow = true; add(ma); }
// faixa da frente da areia em colunas (é ela que é cavada na casa A e levada pela água na casa B)
const GCOL = new THREE.BoxGeometry(CW + .004, 1, -ZM); GCOL.translate(0, .5, ZM / 2);
const COLS = COLX.map(x => { const xc = x + CW / 2, b = rochaTopo(xc); const m = new THREE.Mesh(GCOL, MCOL); m.position.set(xc, b, 0); m.scale.y = -b; m.receiveShadow = true; add(m); return { m, xc, b }; });
// parede do fundo do buraco (mais escura, pra ler o buraco cavado / levado)
[[XA, ROCHA_A], [XB, ROCHA_B]].forEach(([x, y0]) => { const w = new THREE.Mesh(new THREE.PlaneGeometry(2 * HL + .8, -y0), AC ? AX.areia(0xb89a50) : M(0xc8ac5c)); w.position.set(x + (x > 0 ? .1 : 0), y0 / 2, ZM + .004); add(w); });
// água que entra no buraco debaixo da casa B (uma coluna por coluna de areia)
const MAGUA_C = AC ? AC.mat.liquido(0x4e5a30, { transparent: true, opacity: .5, envMapIntensity: .5 }) : new THREE.MeshStandardMaterial({ color: 0x5e6a3c, transparent: true, opacity: .4, roughness: .1, metalness: .2 });
COLS.forEach(c => { if (c.xc < .1 || c.xc > 2.5) return; const w = new THREE.Mesh(GCOL, MAGUA_C); w.visible = false; add(w); c.w = w; });
// detalhes do corte: pedrinhas na areia, manchas e trincas no calcário
const PEDRINHAS = [...Array(520)].map((_, k) => { const x = -9.5 + hs(k) * 19, c = Math.floor((x + 10) / CW), b = COLS[c].b, y = b + .1 + hs(k + 1) * (-b - .25);
  const m = new THREE.Mesh(new THREE.CircleGeometry(.012 + hs(k + 2) * .028, 5), new THREE.MeshBasicMaterial({ color: [0xb89a50, 0xd8bc68, 0x8a6a3a, 0xfff2c0][k % 4] })); m.position.set(x, y, .006); m.scale.y = .7; add(m); return { m, c, y }; });
for (let k = 0; k < 80; k++) { const x = -9.5 + hs(k + 300) * 19, b = rochaTopo(x), y = b - .3 - hs(k + 301) * 6;
  const m = new THREE.Mesh(new THREE.CircleGeometry(.15 + hs(k + 302) * .3, 3 + (k % 3)), new THREE.MeshBasicMaterial({ color: [0xb4c0c8, 0xe6eef2, 0x9eaab4][k % 3] })); m.position.set(x, y, .005); m.scale.y = .6; m.rotation.z = hs(k) * 3; add(m); }
for (let k = 0; k < 34; k++) { const pts = []; let x = -9.5 + hs(k + 500) * 19, y = rochaTopo(x) - .4 - hs(k + 501) * 6; for (let q = 0; q < 6; q++) { pts.push(V(x, y, .008)); x += .25 + hs(k * 7 + q) * .3; y += (hs(k * 3 + q) - .5) * .3; }
  add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, .022, 4, false), new THREE.MeshBasicMaterial({ color: 0x5e6a74 }))); }
// tampa de chão na frente (fala 5: "por fora" ninguém vê o que tem embaixo)
const TAMPA = new THREE.Mesh(new THREE.BoxGeometry(20, 10, 1), AC ? AX.terra(0xdca462, .25) : M(0xdca462)); TAMPA.geometry.translate(0, -5, .5); TAMPA.receiveShadow = true; add(TAMPA); TAMPA.visible = false;
// ---- casas de pedra ----
function criarCasa(cx, cor, sapata) {
  const G = new THREE.Group(); G.position.set(cx, 0, 0); add(G); const blocos = [];
  const mats = [0, 1, 2, 3].map(k => AC ? AC.mat.pedra(new THREE.Color(cor).offsetHSL((hs(k + cx * 9) - .5) * .02, 0, (hs(k + 4) - .5) * .1), k) : M(new THREE.Color(cor).offsetHSL(0, 0, (k - 1) * .045)));
  const LIN = 5, HB = .28, ESP = .3, LB = .42;
  const bloco = (x, y, z, w, h, d) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(w - .025, h - .025, d - .025), mats[AC ? (blocos.length * 7 + (blocos.length >> 2)) % 4 : blocos.length % 3])); m.position.set(x, y, z); G.add(m); blocos.push({ m, p0: m.position.clone(), r0: m.rotation.clone() }); return m; };
  if (sapata) for (let k = 0; k < 4; k++) bloco(-HL + .2375 + k * .475, -.125, (ZF0 + ZF1) / 2, .475, .25, ZF1 - ZF0 + .05);
  const nSap = blocos.length;
  for (let r = 0; r < LIN; r++) { const y = r * HB + HB / 2;
    for (const z of [ZF1 - ESP / 2, ZF0 + ESP / 2]) { let x = -HL - (r % 2 ? LB / 2 : 0); const furo = z > -1 ? (r < 3 ? [-.27, .27] : r === 3 ? [.36, .7] : null) : null;
      while (x < HL - .01) { const x0 = Math.max(x, -HL), x1 = Math.min(x + LB, HL); const partes = furo && x1 > furo[0] && x0 < furo[1] ? [[x0, Math.min(x1, furo[0])], [Math.max(x0, furo[1]), x1]] : [[x0, x1]];
        partes.forEach(([a, b]) => { if (b - a > .05) bloco((a + b) / 2, y, z, b - a, HB, ESP); }); x += LB; } }
    for (const xs of [-HL + ESP / 2, HL - ESP / 2]) { let z = ZF0 + ESP - (r % 2 ? LB / 2 : 0); while (z < ZF1 - ESP - .01) { const z0 = Math.max(z, ZF0 + ESP), z1 = Math.min(z + LB, ZF1 - ESP); if (z1 - z0 > .05) bloco(xs, y, (z0 + z1) / 2, ESP, HB, z1 - z0); z += LB; } } }
  const nParede = blocos.length;
  // telhado plano de barro sobre vigas, vigas aparentes na frente
  const teto = sombra(new THREE.Mesh(new THREE.BoxGeometry(2 * HL + .14, .16, ZF1 - ZF0 + .14), AC ? AC.mat.reboco(0xb88a5c) : M(0xb88a5c))); teto.position.set(0, LIN * HB + .08, (ZF0 + ZF1) / 2); G.add(teto); blocos.push({ m: teto, p0: teto.position.clone(), r0: teto.rotation.clone(), teto: true });
  for (let k = 0; k < 5; k++) { const v = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, ZF1 - ZF0 + .4, AC ? 12 : 6), AC ? AC.mat.madeira(0x7a5232) : M(0x7a5232))); v.rotation.x = Math.PI / 2; v.position.set(-HL + .2 + k * .375, LIN * HB - .03, (ZF0 + ZF1) / 2 + .1); G.add(v); blocos.push({ m: v, p0: v.position.clone(), r0: v.rotation.clone(), teto: true }); }
  const porta = sombra(new THREE.Mesh(new THREE.BoxGeometry(.54, .84, .06), AC ? AC.mat.madeira(0x7a4e2e, 1, 1, { tabuas: 4, anel: 10 }) : M(0x6a4228))); porta.position.set(0, .42, ZF1 - .12); G.add(porta); blocos.push({ m: porta, p0: porta.position.clone(), r0: porta.rotation.clone() });
  const jan = new THREE.Mesh(new THREE.BoxGeometry(.34, .26, .05), M(0x3a2418)); jan.position.set(.53, 3.5 * HB, ZF1 - .14); G.add(jan); blocos.push({ m: jan, p0: jan.position.clone(), r0: jan.rotation.clone() });
  return { G, blocos, nSap, nParede, mats, TOPO: LIN * HB + .16 };
}
const CASA_A = criarCasa(XA, 0xcdb594, false), CASA_B = criarCasa(XB, 0xcdb594, true);
// pedra que o dono assenta no fim (fala 0)
const ULTIMA = sombra(new THREE.Mesh(new THREE.BoxGeometry(.4, .2, .3), AC ? AC.mat.pedra(0xc4a986, 2) : M(0xc4a986))); CASA_A.G.add(ULTIMA);
// alicerce da casa A: pedras grandes do chão até a rocha
const MALIC = [0, 1, 2].map(k => { const c = new THREE.Color(0xa8927a).offsetHSL(0, 0, (k - 1) * .05); if (!AC) return M(c, { emissive: 0xffa030, emissiveIntensity: 0 }); const m = AC.mat.pedra(c, k + 1); m.emissive.setHex(0xffa030); m.emissiveIntensity = 0; return m; });
const ALIC = []; { const nl = 3, hl = -ROCHA_A / nl; for (let r = 0; r < nl; r++) { const off = r % 2 ? .24 : 0; let x = -HL - off; while (x < HL - .01) { const x0 = Math.max(x, -HL), x1 = Math.min(x + .48, HL);
  if (x1 - x0 > .08) { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 - .035, hl - .035, ZF1 - ZF0 + .04), MALIC[ALIC.length % 3])); m.position.set(XA + (x0 + x1) / 2, ROCHA_A + hl * (r + .5), (ZF0 + ZF1) / 2 + .02); add(m); ALIC.push({ m, p0: m.position.clone(), r }); } x += .48; } } }
// bonecos (cápsula + esfera, sem rosto)
function boneco(cor) { const g = new THREE.Group(); const corpo = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.15, .42, AC ? 8 : 4, AC ? 24 : 10), AC ? AX.pano(cor) : M(cor))); corpo.position.y = .37; g.add(corpo);
  const cab = sombra(new THREE.Mesh(new THREE.SphereGeometry(.13, AC ? 32 : 12, AC ? 24 : 10), AC ? new THREE.MeshStandardMaterial({ color: 0xb07a52, roughness: .6 }) : M(0xc68a5e))); cab.position.y = .82; g.add(cab);
  const pano = new THREE.Mesh(new THREE.SphereGeometry(.14, AC ? 32 : 12, AC ? 16 : 8, 0, Math.PI * 2, 0, Math.PI / 2.2), AC ? AX.pano(0xe8dcc0) : M(0xf0e4c8)); pano.position.y = .84; g.add(pano);
  const braco = new THREE.Group(); braco.position.set(.15, .6, 0); g.add(braco); const b = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.05, .3, AC ? 6 : 3, AC ? 12 : 6), AC ? AX.pano(cor) : M(cor))); b.position.y = -.17; braco.add(b);
  add(g); g.userData.braco = braco; return g; }
const HOMEM_A = boneco(0x3f6fb0), HOMEM_B = boneco(0xb0463f);
const PA_C = new THREE.Group(); HOMEM_A.userData.braco.add(PA_C); PA_C.position.y = -.32;
{ const cabo = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .8, AC ? 10 : 5), AC ? AC.mat.madeira(0x8a6040) : M(0x8a6040)); cabo.position.y = -.1; PA_C.add(cabo); const lam = new THREE.Mesh(new THREE.BoxGeometry(.2, .24, .03), AC ? AC.mat.metal(0xb0aaa4) : M(0x8a8a90, { metalness: .4 })); lam.position.y = -.58; PA_C.add(lam); }
// terra tirada do buraco (fala 2)
const MONTE = sombra(new THREE.Mesh(new THREE.ConeGeometry(.8, 1, AC ? 32 : 9, AC ? 4 : 1), MAREIA)); MONTE.position.set(-3.3, 0, -1.3); add(MONTE); MONTE.visible = false;
const TORROES = [...Array(10)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.DodecahedronGeometry(.08 + hs(k) * .05, 0), M(0xc8904c))); m.visible = false; add(m); return m; });
// ---- enxurrada: água marrom ocupando o vale, com espuma ----
const MAGUA = AC ? AC.mat.liquido(0x5a5a2e, { transparent: true, opacity: .9, roughness: .12, metalness: .15, emissive: 0x1a2010, emissiveIntensity: .2, envMapIntensity: .55 }) : new THREE.MeshStandardMaterial({ color: 0x8a8450, transparent: true, opacity: .86, roughness: .08, metalness: .25, flatShading: true, emissive: 0x1a2010, emissiveIntensity: .2 });
const GAG = new THREE.BoxGeometry(1, 1, -ZB, AC ? 80 : 24, 1, AC ? 12 : 1); GAG.translate(.5, .5, ZB / 2);
const AGUA = new THREE.Mesh(GAG, MAGUA); AGUA.position.set(-10, 0, .004); AGUA.visible = false; add(AGUA);
const ESPUMA = [...Array(150)].map((_, k) => { const m = new THREE.Mesh(new THREE.BoxGeometry(.35 + hs(k) * .4, .02, .08 + hs(k + 1) * .1), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .5, emissive: 0x606060 })); m.visible = false; add(m); return m; });
const RESPINGOS = [...Array(40)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.04 + hs(k) * .04, 6, 5), new THREE.MeshStandardMaterial({ color: 0xf6ecd8 })); m.visible = false; add(m); return m; });
// grãos de areia levados (falas 9-10)
const GRAOS = [...Array(160)].map((_, k) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.05 + hs(k + 11) * .045, 0), new THREE.MeshStandardMaterial({ color: k % 4 ? 0xffe066 : 0xf2c840, emissive: 0x806010, emissiveIntensity: .45 })); m.visible = false; add(m); return m; });
// rachaduras na parede da frente da casa B
const RACHAS = [...Array(4)].map((_, k) => { const pts = []; let x = -.6 + k * .4 + hs(k) * .1, y = .05 + hs(k + 3) * .2; for (let q = 0; q < 6; q++) { pts.push(V(x, y, ZF1 + .012)); x += (hs(k * 9 + q) - .5) * .25; y += .2 + hs(k * 5 + q) * .08; }
  const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, .022, 4, false), new THREE.MeshBasicMaterial({ color: 0x3a1e10, transparent: true, opacity: 0 })); m.visible = false; CASA_B.G.add(m); return m; });
// placa com a referência (fala 12)
const PLACA = new THREE.Group(); S.add(PLACA);
const PLACA_CV = document.createElement('canvas'); PLACA_CV.width = 1024; PLACA_CV.height = 512;
const placaTex = new THREE.CanvasTexture(PLACA_CV); placaTex.colorSpace = THREE.SRGBColorSpace; let placaFeita = false;
const desenhaPlaca = () => { if (placaFeita) return; placaFeita = true; const x = PLACA_CV.getContext('2d'); x.fillStyle = '#ecdcb4'; x.fillRect(0, 0, 1024, 512);
  for (let k = 0; k < 400; k++) { x.fillStyle = `rgba(140,100,50,${hs(k) * .12})`; x.fillRect(hs(k + 1) * 1024, hs(k + 2) * 512, 3 + hs(k + 3) * 20, 2 + hs(k + 4) * 8); }
  x.fillStyle = '#3a2210'; x.textAlign = 'center'; x.font = '900 120px Int'; x.fillText('MATEUS 7:24-27', 512, 210); x.font = 'italic 700 46px Int'; x.fillText('"A casa construída sobre a rocha."', 512, 330); placaTex.needsUpdate = true; };
const PLACA_F = new THREE.Mesh(new THREE.PlaneGeometry(4, 2), new THREE.MeshStandardMaterial({ map: placaTex, roughness: .9, side: THREE.DoubleSide })); PLACA.add(PLACA_F);
const ROLOS = [-1, 1].map(s => { const r = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, 2.3, 12), M(0x8a5a34))); PLACA.add(r); r.userData.s = s; return r; });
PLACA.visible = false;
// poeira dourada do final
const PO = [...Array(60)].map((_, k) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.04 + hs(k + 3) * .04, 0), new THREE.MeshBasicMaterial({ color: 0xffe09a, transparent: true, opacity: 0 })); m.visible = false; add(m); return m; });

// água: espuma branca na frente da onda, reflexos correndo no corte, gotas
const FRENTE = [...Array(30)].map((_, k) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.1 + hs(k + 600) * .12, 0), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .4, emissive: 0x707070 })); m.visible = false; add(m); return m; });
const BRILHOS = [...Array(26)].map((_, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.5 + hs(k + 650) * .7, .025), new THREE.MeshBasicMaterial({ color: 0xe8f0d8, transparent: true, opacity: .55 })); m.visible = false; add(m); return m; });
const BORDA = [...Array(60)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.035 + hs(k + 700) * .04, 6, 4), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x606060 })); m.visible = false; add(m); return m; });

// ---- VISUAL_ALTO (08/12): sombra de contato sob as casas, poeira quente no ar, reflexo do céu na água ----
if (AC) {
  [CASA_A, CASA_B].forEach(c => AC.contato(c.G, V(0, .006, (ZF0 + ZF1) / 2), HL * 1.35, (ZF1 - ZF0) * .75, .45));
  AC.suavizar(HOMEM_A); AC.suavizar(HOMEM_B); AC.suavizar(PA_C);
  AC.poeira(260, V(0, 2, -2), V(12, 5, 6), 0xffe2b8, MUNDO);
  AC.ambiente(V(0, 2.5, 4), [], .35);
}
