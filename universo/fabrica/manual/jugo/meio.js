// ---------- JUGO (cena escrita à mão, 07/12) · campo de terra vermelha arada, manhã clara levemente nublada; dois bois no jugo, pescoço em corte ----------
const AC = typeof ACAB !== 'undefined' ? ACAB : null;   // kit de acabamento (só com window.VISUAL_ALTO)
// VISUAL_ALTO: texturas locais desta cena (terra arada, pelo curto de boi, folhagem) + UV em caixa (textura na escala do mundo)
const ACX = AC ? (() => {
  const px = v => { v = cl(v) * 255; return [v, v, v]; };
  const kit = (map, bump, rough) => ({ map: AC.pinta(512, 512, map, true), bump: AC.pinta(512, 512, bump, false), rough: AC.pinta(512, 512, rough, false) });
  const a = AC.ruido(512, 512, 6, 6, 5, 21), b = AC.ruido(512, 512, 40, 40, 3, 22), c = AC.ruido(512, 512, 128, 128, 1, 23);
  const terra = kit(i => px((.86 + .34 * (a[i] - .5) + .22 * (b[i] - .5) - (c[i] > .78 ? .14 : 0)) * 1.08), i => px(.25 + .45 * b[i] + .3 * a[i] + (c[i] > .78 ? .25 : 0)), i => px(.85 + .15 * b[i]));
  const f1 = AC.ruido(512, 512, 4, 4, 4, 31), f2 = AC.ruido(512, 512, 160, 20, 2, 32);
  const pelo = kit(i => px((.9 + .16 * (f1[i] - .5) + .1 * (f2[i] - .5)) * 1.04), i => px(.4 + .5 * f2[i]), i => px(.78 + .2 * f2[i]));
  const g1 = AC.ruido(512, 512, 24, 24, 3, 41), g2 = AC.ruido(512, 512, 90, 90, 1, 42);
  const folha = kit(i => px((.78 + .5 * (g1[i] - .5) + .25 * (g2[i] - .5)) * 1.1), i => px(.2 + .6 * g1[i] + .2 * g2[i]), i => px(.7 + .3 * g2[i]));
  const mat = (cor, tx, o = {}) => new THREE.MeshStandardMaterial({ color: cor, map: tx.map, bumpMap: tx.bump, roughnessMap: tx.rough, roughness: 1, bumpScale: 2, ...o });
  const uvCaixa = (geo, e = .5, du = 0, dv = 0) => { const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv;
    for (let k = 0; k < p.count; k++) { const ax = Math.abs(n.getX(k)), ay = Math.abs(n.getY(k)), az = Math.abs(n.getZ(k)), x = p.getX(k), y = p.getY(k), z = p.getZ(k);
      if (ax >= ay && ax >= az) uv.setXY(k, z * e + du, y * e + dv); else if (ay >= az) uv.setXY(k, x * e + du, z * e + dv); else uv.setXY(k, x * e + du, y * e + dv); }
    uv.needsUpdate = true; return geo; };
  const uvTroca = geo => { const uv = geo.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getY(k), uv.getX(k)); uv.needsUpdate = true; return geo; };   // veio em pé
  return { terra, pelo, folha, mat, uvCaixa, uvTroca };
})() : null;
const RBOX = AC ? (await import('three/addons/geometries/RoundedBoxGeometry.js')).RoundedBoxGeometry : null;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = (m, g = MUNDO) => { g.add(m); return m; };
R.localClippingEnabled = true;
const CORTE = new THREE.Plane(V(-1, 0, 0), 1000);   // mantém x <= constante (corte do pescoço visto de +x)
// ---- MUNDO DESTE VÍDEO: manhã clara, céu levemente nublado, terra vermelha ----
const CEU_M = 0xa9c8e2; S.background.setHex(CEU_M); S.fog.color.setHex(CEU_M); CEU.setHex(CEU_M); S.fog.near = 30; S.fog.far = 95;
sol.color.setHex(0xfff0d8); sol.intensity = 2.5; sol.position.set(8, 11, 7); hemi.color.setHex(0xeef4ff); hemi.groundColor.setHex(0x8a4a30); hemi.intensity = 1.35; R.toneMappingExposure = 1.12;
Object.assign(sol.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, far: 50 }); sol.shadow.camera.updateProjectionMatrix();
let SOL0 = 2.5;
if (AC) {   // VISUAL_ALTO: manhã de sol baixo e quente (sombras longas, contraste), céu em degradê, névoa de poeira no horizonte
  AC.clima('dia'); sol.position.set(11, 7.5, 6.5); sol.color.setHex(0xffe0b4); sol.intensity = SOL0 = 3.3; hemi.color.setHex(0xdce8ff); hemi.groundColor.setHex(0x7a3a24); hemi.intensity = .95;
  sol.shadow.mapSize.set(4096, 4096); sol.shadow.radius = 3; R.toneMappingExposure = 1.08; AC.cfg.dof = .0003; Object.assign(AC.cfg, { contraste: 1.1, quente: .04, vinheta: .8 });
  const cv = document.createElement('canvas'); cv.width = 4; cv.height = 512; const x = cv.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#5f93cf'); g.addColorStop(.55, '#a9c6e2'); g.addColorStop(.8, '#e6dccb'); g.addColorStop(1, '#efd9bd'); x.fillStyle = g; x.fillRect(0, 0, 4, 512);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; S.background = tx; S.fog.color.setHex(0xe2d6c4); S.fog.near = 22; S.fog.far = 88;
}
chao.material.color.setHex(0x7e3a22); if (AC) { chao.material = ACX.mat(0x8a4026, ACX.terra, { bumpScale: 1.5 }); ACX.uvCaixa(chao.geometry, .5); } chao.position.y = -.2; chao.scale.setScalar(2.2); MUNDO.add(chao);
// nuvens (céu levemente nublado)
const NUVENS = [...Array(7)].map((_, k) => { const g = new THREE.Group(); const m = AC ? new THREE.MeshStandardMaterial({ color: 0xfbf6f0, roughness: 1, emissive: 0x8a8070, emissiveIntensity: .35 }) : M(0xf4f6fa, { roughness: 1 });
  for (let q = 0; q < 5; q++) { const b = new THREE.Mesh(AC ? new THREE.SphereGeometry(1.4 + hs(k * 7 + q) * 1.2, 24, 16) : new THREE.IcosahedronGeometry(1.4 + hs(k * 7 + q) * 1.2, 0), m); b.position.set(q * 1.6 - 3.2, hs(k + q) * .8, hs(k * 3 + q) * 1.2); b.scale.y = .6; g.add(b); }
  g.position.set(0, 15 + hs(k) * 6, -38 - hs(k + 9) * 12); g.scale.setScalar(1.2 + hs(k + 4) * .8); S.add(g); return g; });
// ---- campo arado: sulcos retos (leiras em diamante), faixa lisa à frente do arado ----
const XP = -3.4;   // x do arado
const terra = k => new THREE.Color(0xa8482a).offsetHSL((hs(k) - .5) * .02, 0, (hs(k + 5) - .5) * .07);
const leira = (x0, x1, z, k) => { const m = new THREE.Mesh(AC ? ACX.uvCaixa(new THREE.BoxGeometry(x1 - x0, .4, .4, 1, 1, 1), .5, hs(k) * 7, hs(k + 1) * 7) : new THREE.BoxGeometry(x1 - x0, .4, .4), AC ? ACX.mat(terra(k), ACX.terra, { bumpScale: 2.5 }) : M(terra(k))); m.rotation.x = Math.PI / 4; m.position.set((x0 + x1) / 2, -.2, z); m.receiveShadow = true; add(m); return m; };
for (let r = -34; r <= 34; r++) { const z = r * .6 + .3; if (Math.abs(z) < 2.6) leira(-60, XP + .15, z, r + 50); else leira(-60, 60, z, r + 50); }
{ const f = new THREE.Mesh(AC ? ACX.uvCaixa(new THREE.BoxGeometry(60, .4, 5.1), .5) : new THREE.BoxGeometry(60, .4, 5.1), AC ? ACX.mat(0xb25a36, ACX.terra, { bumpScale: 2 }) : M(0xb9603a)); f.position.set(XP + 30, -.2, 0); f.receiveShadow = true; add(f); }
// torrões que passam por baixo dos bois (dão a sensação de andar)
const TORROES = [...Array(90)].map((_, k) => { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(.06 + hs(k + 3) * .08, AC ? 1 : 0), AC ? ACX.mat(terra(k + 300).offsetHSL(0, 0, -.05), ACX.terra, { flatShading: true }) : M(terra(k + 300).offsetHSL(0, 0, -.05)));
  m.userData = { x: hs(k + 11) * 22, z: (hs(k + 12) - .5) * 4.8 }; m.castShadow = true; add(m); return m; });
// ---- oliveiras na borda ----
const ARV = [];
function copaLisa(r, k) {   // VISUAL_ALTO: tufo de folhas liso e irregular no lugar do icosaedro facetado
  const g = new THREE.SphereGeometry(r, 40, 28), p = g.attributes.position;
  for (let q = 0; q < p.count; q++) { const x = p.getX(q) / r, y = p.getY(q) / r, z = p.getZ(q) / r; const n = 1 + .1 * Math.sin(x * 4 + k) * Math.sin(y * 5 + k * 2) + .07 * Math.sin(z * 7 - k) * Math.cos(x * 6 + y * 3); p.setXYZ(q, x * r * n, y * r * n, z * r * n); }
  g.computeVertexNormals(); return g; }
[[-14, -9], [-7, -13], [-2, -17], [11, -18], [16, -7], [-19, -2], [-22, 7], [21, -1], [-12, -18], [12, -19], [24, 9], [-3, -21]].forEach(([x, z], k) => {
  const g = new THREE.Group(); g.position.set(x, 0, z); add(g); const s = .9 + hs(k + 40) * .5; g.scale.setScalar(s);
  const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.18, .32, 1.8, AC ? 20 : 6, AC ? 6 : 1), AC ? AC.mat.madeira(0x5e5246, 1, 1, { anel: 40 }) : M(0x6e6152))); tr.position.y = .9; tr.rotation.z = (hs(k) - .5) * .4; g.add(tr);
  const copa = new THREE.Group(); copa.position.y = 2.1; g.add(copa);
  for (let q = 0; q < 5; q++) { const b = sombra(new THREE.Mesh(AC ? copaLisa(.75 + hs(k * 5 + q) * .35, k * 5 + q) : new THREE.IcosahedronGeometry(.75 + hs(k * 5 + q) * .35, 0), AC ? ACX.mat(q % 2 ? 0x7f9866 : 0x667f50, ACX.folha, { bumpScale: 4 }) : M(q % 2 ? 0x8aa06e : 0x748c5c)));
    b.position.set((hs(k + q) - .5) * 1.6, (hs(k + q + 9) - .3) * .7, (hs(k + q + 17) - .5) * 1.4); b.scale.y = .75; copa.add(b); }
  ARV.push(copa); });
// ---- oficina do carpinteiro na borda do campo ----
const WX = 5, WZ = -13;
const OFI = new THREE.Group(); OFI.position.set(WX, 0, WZ); add(OFI);
const MAD = 0x8a5a34, MAD_C = 0xc49060;
{ const piso = new THREE.Mesh(AC ? ACX.uvCaixa(new THREE.BoxGeometry(5, .12, 3.4), .6) : new THREE.BoxGeometry(5, .12, 3.4), AC ? ACX.mat(0xb09878, ACX.terra) : M(0xa8916c)); piso.position.set(0, .06, -.3); piso.receiveShadow = true; OFI.add(piso);
  [[-2.3, -1.9], [2.3, -1.9], [-2.3, 1.2], [2.3, 1.2]].forEach(([x, z]) => { const p = sombra(new THREE.Mesh(AC ? ACX.uvTroca(new THREE.BoxGeometry(.18, 2.9, .18)) : new THREE.BoxGeometry(.18, 2.9, .18), AC ? AC.mat.madeira(0x6a4428) : M(0x6a4428))); p.position.set(x, 1.45, z); OFI.add(p); });
  const teto = sombra(new THREE.Mesh(new THREE.BoxGeometry(5.4, .16, 3.9), AC ? AC.mat.madeira(0xb8945e, 1, 1, { tabuas: 10 }) : M(0xc8a46a))); teto.position.set(0, 3.0, -.35); teto.rotation.x = -.18; OFI.add(teto);
  for (let k = 0; k < 9; k++) { const tb = sombra(new THREE.Mesh(AC ? ACX.uvTroca(new THREE.BoxGeometry(.5, 2.7, .08)) : new THREE.BoxGeometry(.5, 2.7, .08), AC ? AC.mat.madeira(new THREE.Color(0x9a6a40).offsetHSL(0, 0, (hs(k + 60) - .5) * .1)) : M(new THREE.Color(0x9a6a40).offsetHSL(0, 0, (hs(k + 60) - .5) * .1)))); tb.position.set(-2.1 + k * .52, 1.35, -1.95); OFI.add(tb); }
  // ferramentas penduradas: serrote, martelo, enxó
  const serra = new THREE.Mesh(new THREE.BoxGeometry(.9, .28, .02), AC ? AC.mat.metal(0xd0d0d0, { metalness: .7, roughness: .5 }) : M(0xb8bcc0, { metalness: .4 })); serra.position.set(-1.2, 1.9, -1.88); OFI.add(serra);
  const cabo = new THREE.Mesh(new THREE.BoxGeometry(.22, .2, .05), M(MAD)); cabo.position.set(-.68, 1.92, -1.88); OFI.add(cabo);
  const mc = new THREE.Mesh(new THREE.BoxGeometry(.06, .55, .05), M(MAD)); mc.position.set(-.1, 1.85, -1.88); OFI.add(mc); const mh = new THREE.Mesh(new THREE.BoxGeometry(.24, .1, .1), AC ? AC.mat.metal() : M(0x55585c)); mh.position.set(-.1, 2.12, -1.86); OFI.add(mh);
  const ec = new THREE.Mesh(new THREE.BoxGeometry(.06, .6, .05), M(MAD)); ec.position.set(.5, 1.85, -1.88); ec.rotation.z = .2; OFI.add(ec); const el = new THREE.Mesh(new THREE.BoxGeometry(.3, .08, .06), AC ? AC.mat.metal() : M(0x55585c)); el.position.set(.43, 2.15, -1.86); el.rotation.z = .2; OFI.add(el);
  // pilha de tábuas
  for (let k = 0; k < 5; k++) { const tb = sombra(new THREE.Mesh(new THREE.BoxGeometry(2.0, .12, .4), AC ? AC.mat.madeira(new THREE.Color(MAD_C).offsetHSL(0, 0, (hs(k + 80) - .5) * .12)) : M(new THREE.Color(MAD_C).offsetHSL(0, 0, (hs(k + 80) - .5) * .12)))); tb.position.set(1.6, .07 + k * .13, .6 - (k % 2) * .05); tb.rotation.y = Math.PI / 2 + (hs(k) - .5) * .1; OFI.add(tb); } }
// bancada
const BANC_Y = .95;
const LUZ_O = new THREE.PointLight(0xffe2b8, 10, 9, 1.4); LUZ_O.position.set(0, 2.4, 1.2); OFI.add(LUZ_O);
{ const tp = sombra(new THREE.Mesh(new THREE.BoxGeometry(3.0, .14, .8), AC ? AC.mat.madeira(0x7a5030, 1, 1, { tabuas: 3 }) : M(0x7a5030))); tp.position.set(0, BANC_Y - .07, 0); OFI.add(tp);
  [[-1.3, -.3], [1.3, -.3], [-1.3, .3], [1.3, .3]].forEach(([x, z]) => { const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.12, BANC_Y - .14, .12), AC ? AC.mat.madeira(0x6a4428) : M(0x6a4428))); p.position.set(x, (BANC_Y - .14) / 2, z); OFI.add(p); }); }
// ---- jugo: viga de madeira com duas curvas que encaixam nos pescoços ----
const XN = 1.15, NECK_Y = 1.72, NECK_R = .37, ZB = .8, RN = .39;
const SH_BOM = (() => { const s = new THREE.Shape(), a = Math.asin(.12 / RN), dz = RN * Math.cos(a);
  s.moveTo(-1.5, .12); s.lineTo(-ZB - dz, .12); s.absarc(-ZB, 0, RN, Math.PI - a, a, true); s.lineTo(ZB - dz, .12); s.absarc(ZB, 0, RN, Math.PI - a, a, true);
  s.lineTo(1.5, .12); s.lineTo(1.55, .5); s.lineTo(1.42, .64); s.lineTo(.8, .56); s.lineTo(0, .54); s.lineTo(-.8, .56); s.lineTo(-1.42, .64); s.lineTo(-1.55, .5); s.closePath(); return s; })();
const SH_RUIM = (() => { const s = new THREE.Shape(); s.moveTo(-1.6, NECK_R + .005); s.lineTo(1.6, NECK_R + .005); s.lineTo(1.62, .8); s.lineTo(-1.62, .8); s.closePath(); return s; })();
// VISUAL_ALTO: madeira com veio e relevo que ainda acende (emissive) e respeita o corte
function madeiraViva(cor, cp = []) { const m = AC.mat.madeira(cor, .3, 1, { anel: 12 }); m.bumpScale = 1.2; m.clippingPlanes = cp; m.side = THREE.DoubleSide; m.emissive.setHex(0xffa020); m.emissiveIntensity = 0; return m; }
function criarJugo(sh, cor) {
  const G = new THREE.Group(); add(G);
  const mat = AC ? madeiraViva(cor, [CORTE]) : new THREE.MeshStandardMaterial({ color: cor, flatShading: true, roughness: .7, clippingPlanes: [CORTE], side: THREE.DoubleSide, emissive: 0xffa020, emissiveIntensity: 0 });
  const viga = sombra(new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .34, bevelEnabled: false, curveSegments: AC ? 40 : 18 }), mat)); viga.rotation.y = Math.PI / 2; viga.position.x = -.17; G.add(viga);
  const tampa = new THREE.Mesh(new THREE.ShapeGeometry(sh, 18), new THREE.MeshStandardMaterial({ color: 0xe6b46a, roughness: .8, emissive: 0x3a2410 })); tampa.rotation.y = Math.PI / 2; tampa.position.x = .004; G.add(tampa);
  // veios da madeira na face cortada
  const veios = [...Array(4)].map((_, k) => { const v = new THREE.Mesh(new THREE.PlaneGeometry(3.0, .012), new THREE.MeshBasicMaterial({ color: 0x9a6a38 })); v.rotation.y = Math.PI / 2; v.position.set(.006, .44 + k * .03 + (sh === SH_RUIM ? .1 : 0), 0); G.add(v); return v; });
  // canzis (as varas em U que passam por baixo do pescoço)
  const matC = AC ? madeiraViva(0x6a4428, [CORTE]) : new THREE.MeshStandardMaterial({ color: 0x6a4428, flatShading: true, clippingPlanes: [CORTE], side: THREE.DoubleSide });
  const canzis = [-ZB, ZB].map(z => { const g = new THREE.Group(); g.position.set(0, 0, z); g.rotation.y = Math.PI / 2; G.add(g);
    const u = sombra(new THREE.Mesh(new THREE.TorusGeometry(NECK_R + .09, .045, AC ? 12 : 6, AC ? 40 : 18, Math.PI), matC)); u.rotation.z = Math.PI; g.add(u);
    [-1, 1].forEach(s => { const h = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .75, AC ? 12 : 6), matC); h.position.set(s * (NECK_R + .09), .35, 0); g.add(h); }); return g; });
  return { G, mat, tampa, veios, canzis };
}
const JB = criarJugo(SH_BOM, 0xb07a44), JR = criarJugo(SH_RUIM, 0x9a7050);
// ---- bois low-poly ----
const BOIS = [];
// VISUAL_ALTO: cabeça de boi de verdade (testa larga e reta, focinho largo e escuro com narinas, chifres que saem para os lados e sobem, orelhas na horizontal, olhos dos lados)
function cabecaBoi(CAB, mat, cp) {
  const F = new THREE.Group(); F.rotation.z = .83; F.position.set(.02, .02, 0); CAB.add(F);   // eixo local -y = testa -> focinho (para frente e para baixo)
  const mF = new THREE.MeshStandardMaterial({ color: 0x4a3a36, roughness: .45, clippingPlanes: cp });
  const mN = new THREE.MeshStandardMaterial({ color: 0x1a1414, roughness: .3, clippingPlanes: cp });
  const mH = new THREE.MeshStandardMaterial({ color: 0xe4d8be, roughness: .45, clippingPlanes: cp }), mHp = new THREE.MeshStandardMaterial({ color: 0x3a3028, roughness: .4, clippingPlanes: cp });
  const p = (g, m, x, y, z, sx = 1, sy = 1, sz = 1) => { const o = sombra(new THREE.Mesh(g, m)); o.position.set(x, y, z); o.scale.set(sx, sy, sz); F.add(o); return o; };
  p(new RBOX(.34, .46, .46, 4, .12), mat, -.02, -.1, 0);            // testa (larga)
  p(new RBOX(.3, .44, .34, 4, .11), mat, .02, -.42, 0);             // cara (comprida)
  p(new RBOX(.3, .2, .38, 4, .09), mF, .05, -.66, 0);               // focinho largo e escuro
  [-1, 1].forEach(s => { p(new THREE.SphereGeometry(.035, 12, 8), mN, .2, -.68, s * .085, 1, 1.3, 1);   // narinas
    p(new THREE.SphereGeometry(.042, 16, 12), mN, .08, -.2, s * .225);   // olho (lado da cabeça)
    const or = p(new THREE.SphereGeometry(.12, 20, 14), mat, -.06, -.03, s * .36, .35, .55, 1.25); or.rotation.x = s * -.25;   // orelha na horizontal
    // chifre: tubo que afina, sai para o lado e sobe (zebu)
    const cv = new THREE.CatmullRomCurve3([V(-.04, .08, s * .18), V(-.02, .1, s * .38), V(.06, .2, s * .52), V(.2, .34, s * .56)]);
    const g = new THREE.TubeGeometry(cv, 20, .055, 12, false), pp = g.attributes.position;
    for (let j = 0; j <= 20; j++) { const c = cv.getPointAt(j / 20), f = 1 - .8 * j / 20; for (let r = 0; r <= 12; r++) { const k = j * 13 + r; pp.setXYZ(k, c.x + (pp.getX(k) - c.x) * f, c.y + (pp.getY(k) - c.y) * f, c.z + (pp.getZ(k) - c.z) * f); } }
    g.computeVertexNormals(); p(g, mH, 0, 0, 0); p(new THREE.SphereGeometry(.012, 8, 6), mHp, .2, .34, s * .56); });
  p(new THREE.CapsuleGeometry(.075, .34, 6, 16), mat, -.05, .08, 0).rotation.x = Math.PI / 2;   // nuca (de onde saem os chifres)
}
function criarBoi(cor, z) {
  const G = new THREE.Group(); G.position.z = z; add(G); const cp = [CORTE];
  const mat = AC ? ACX.mat(cor, ACX.pelo, { roughness: .9, bumpScale: 1, clippingPlanes: cp, emissive: 0xff8a20, emissiveIntensity: 0 }) : new THREE.MeshStandardMaterial({ color: cor, flatShading: true, roughness: .85, clippingPlanes: cp, emissive: 0xff8a20, emissiveIntensity: 0 });
  const matE = new THREE.MeshStandardMaterial({ color: 0x3a2a22, flatShading: !AC, roughness: AC ? .55 : .8, clippingPlanes: cp });
  const matH = new THREE.MeshStandardMaterial({ color: 0xe8dcc0, flatShading: !AC, roughness: .6, clippingPlanes: cp });
  const corpo = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.52, 1.15, AC ? 12 : 4, AC ? 32 : 10), mat)); corpo.rotation.z = Math.PI / 2; corpo.position.set(-.1, 1.45, 0); corpo.scale.set(1, 1, .9); G.add(corpo);
  const cupim = sombra(new THREE.Mesh(new THREE.SphereGeometry(.32, AC ? 32 : 8, AC ? 20 : 6), mat)); cupim.position.set(.55, 1.9, 0); cupim.scale.set(1.1, .7, .85); G.add(cupim);
  const pesc = sombra(new THREE.Mesh(new THREE.CylinderGeometry(NECK_R, NECK_R, .8, AC ? 40 : 12), mat)); pesc.rotation.z = Math.PI / 2; pesc.position.set(1.12, NECK_Y, 0); G.add(pesc);
  const barbela = sombra(new THREE.Mesh(AC ? new THREE.SphereGeometry(.3, 32, 20) : new THREE.BoxGeometry(.6, .3, .14), mat)); barbela.position.set(1.0, NECK_Y - .4, 0); barbela.rotation.z = .3; if (AC) { barbela.scale.set(1.15, .75, .33); barbela.position.set(1.02, NECK_Y - .3, 0); } G.add(barbela);
  const CAB = new THREE.Group(); CAB.position.set(1.5, NECK_Y + .05, 0); G.add(CAB);
  { const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.19, .29, .72, 7), mat)); c.rotation.z = -2.29; c.position.set(.24, -.2, 0); CAB.add(c);
    const fo = sombra(new THREE.Mesh(new THREE.SphereGeometry(.2, 8, 6), matE)); fo.position.set(.5, -.45, 0); fo.scale.set(1, .8, 1.05); CAB.add(fo);
    [-1, 1].forEach(s => { const ch = sombra(new THREE.Mesh(new THREE.ConeGeometry(.07, .42, 6), matH)); ch.position.set(-.02, .24, s * .24); ch.rotation.x = s * .85; CAB.add(ch);
      const or = sombra(new THREE.Mesh(new THREE.BoxGeometry(.12, .07, .24), mat)); or.position.set(-.06, .06, s * .3); or.rotation.x = s * .3; CAB.add(or); });
    if (AC) { CAB.children.forEach(c => c.visible = false); cabecaBoi(CAB, mat, cp); } }
  const pernas = [[.72, .27], [.72, -.27], [-.78, .27], [-.78, -.27]].map(([x, zz]) => { const g = new THREE.Group(); g.position.set(x, 1.05, zz); G.add(g);
    const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.13, .1, 1.0, AC ? 20 : 6, AC ? 4 : 1), mat)); p.position.y = -.5; g.add(p); const c = new THREE.Mesh(new THREE.CylinderGeometry(.11, .13, .12, AC ? 20 : 6), matE); c.position.y = -.99; g.add(c); return g; });
  const RABO = new THREE.Group(); RABO.position.set(-1.18, 1.72, 0); G.add(RABO);
  { const r = new THREE.Mesh(new THREE.CylinderGeometry(.04, .03, .9, 5), mat); r.position.y = -.45; RABO.add(r); const tf = new THREE.Mesh(new THREE.SphereGeometry(.09, 6, 5), matE); tf.position.y = -.92; tf.scale.y = 1.6; RABO.add(tf); }
  // face cortada do pescoço (couro, gordura, músculo, osso), no plano x = XN
  const CAPA = new THREE.Group(); CAPA.position.set(XN + .003, NECK_Y, 0); CAPA.rotation.y = Math.PI / 2; G.add(CAPA);
  const mB = c => new THREE.MeshStandardMaterial({ color: c, roughness: .6, side: THREE.DoubleSide });
  const musc = new THREE.Mesh(new THREE.CircleGeometry(NECK_R, 40), mB(0xc8544a)); CAPA.add(musc);
  const gord = new THREE.Mesh(new THREE.RingGeometry(NECK_R - .08, NECK_R - .045, 40), mB(0xf0d0a8)); gord.position.z = .001; CAPA.add(gord);
  const couro = new THREE.Mesh(new THREE.RingGeometry(NECK_R - .045, NECK_R, 40), mB(new THREE.Color(cor).offsetHSL(0, 0, -.18).getHex())); couro.position.z = .002; CAPA.add(couro);
  const osso = new THREE.Mesh(new THREE.CircleGeometry(.08, 16), mB(0xf6f0e2)); osso.position.set(0, .05, .002); CAPA.add(osso);
  [-1, 1].forEach(s => { const f = new THREE.Mesh(new THREE.CircleGeometry(.09, 12), mB(0xa83e38)); f.position.set(s * .15, -.1, .0015); f.scale.set(1, 1.5, 1); CAPA.add(f); });
  // ferida (jugo mal feito) e faixa verde (jugo bem feito)
  const ferida = new THREE.Mesh(new THREE.RingGeometry(NECK_R - .07, NECK_R + .015, 16, 1, Math.PI / 2 - .32, .64), new THREE.MeshBasicMaterial({ color: 0xff1a10, transparent: true, side: THREE.DoubleSide })); ferida.position.z = .004; CAPA.add(ferida);
  const ponto = new THREE.Mesh(new THREE.CircleGeometry(.085, 16), new THREE.MeshBasicMaterial({ color: 0xff2010, transparent: true })); ponto.position.set(0, NECK_R, .006); CAPA.add(ponto);
  const verde = new THREE.Mesh(new THREE.RingGeometry(NECK_R - .005, RN + .045, 30, 1, .28, Math.PI - .56), new THREE.MeshBasicMaterial({ color: 0x38e070, transparent: true, side: THREE.DoubleSide })); verde.position.z = .008; CAPA.add(verde);
  const lascas = [...Array(14)].map((_, k) => { const m = new THREE.Mesh(new THREE.BoxGeometry(.05, .03, .01), new THREE.MeshBasicMaterial({ color: k % 2 ? 0xff6a50 : 0xd08070 })); m.position.z = .01; CAPA.add(m); return m; });
  const B = { G, mat, pernas, CAB, RABO, CAPA, ferida, ponto, verde, lascas, cor: new THREE.Color(cor) }; BOIS.push(B); return B;
}
const BA = criarBoi(AC ? 0xd8cfbf : 0xdacdb2, ZB), BB = criarBoi(0x9a6440, -ZB);   // A = perto da câmera (claro), B = do outro lado (castanho)
// ---- arado: cabo (timão) preso no meio do jugo + lâmina que abre o sulco ----
const ARADO = new THREE.Group(); ARADO.position.set(XP, 0, 0); add(ARADO);
const matAr = AC ? madeiraViva(0x7a5232) : new THREE.MeshStandardMaterial({ color: 0x7a5232, flatShading: true, roughness: .8, emissive: 0xffa020, emissiveIntensity: 0 });
const matFe = AC ? AC.mat.metal(0xc0c0c0, { metalness: .7, roughness: .45, emissive: 0xffa020, emissiveIntensity: 0 }) : new THREE.MeshStandardMaterial({ color: 0x8a9096, flatShading: true, roughness: .35, metalness: .5, emissive: 0xffa020, emissiveIntensity: 0 });
{ const lam = sombra(new THREE.Mesh(new THREE.ConeGeometry(.15, .75, 4), matFe)); lam.rotation.z = -1.92; lam.position.set(.32, -.12, 0); ARADO.add(lam);
  const sola = sombra(new THREE.Mesh(new THREE.BoxGeometry(.95, .14, .16), matAr)); sola.position.set(-.12, -.04, 0); sola.rotation.z = .22; ARADO.add(sola);
  const rab = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.06, .07, 1.55, 6), matAr)); rab.position.set(-.72, .62, 0); rab.rotation.z = .62; ARADO.add(rab);
  const pun = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .55, 6), matAr)); pun.rotation.x = Math.PI / 2; pun.position.set(-1.16, 1.25, 0); ARADO.add(pun); }
const TIMAO = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.065, .065, 1, AC ? 16 : 7), matAr)); add(TIMAO);
const P_ARADO = V(XP - .05, .3, 0);   // onde o timão entra no arado
// terra levantada pela lâmina
const POEIRA = [...Array(46)].map((_, k) => { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(.05 + hs(k + 200) * .06, 0), M(terra(k + 500).offsetHSL(0, 0, .04))); add(m); return m; });
// ---- carpinteiro (boneco sem rosto) aplainando um jugo na bancada ----
const CARP = new THREE.Group(); CARP.position.set(0, 0, -.75); OFI.add(CARP);
const matCarp = AC ? ACX.mat(0x8a7a62, ACX.pelo, { bumpScale: .8 }) : M(0x8a7a62), matPele = AC ? M(0xc08a62, { flatShading: false, roughness: .6 }) : M(0xc08a62);
{ const corpo = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.3, .75, 4, 10), matCarp)); corpo.position.y = 1.05; CARP.add(corpo);
  const cab = sombra(new THREE.Mesh(new THREE.SphereGeometry(.22, 14, 10), matPele)); cab.position.y = 1.85; CARP.add(cab);
  const pano = new THREE.Mesh(new THREE.SphereGeometry(.235, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2.2), M(0xe8e0cc)); pano.position.y = 1.87; CARP.add(pano);
  [-1, 1].forEach(s => { const p = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.1, .5, 3, 6), matCarp)); p.position.set(s * .13, .35, 0); CARP.add(p); }); }
const BRACOS = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(s * .3, 1.45, 0); CARP.add(g); const b = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.075, .55, 3, 6), matCarp)); b.position.y = -.33; g.add(b);
  const m = new THREE.Mesh(new THREE.SphereGeometry(.08, 8, 6), matPele); m.position.y = -.68; g.add(m); return g; });
const JUGO_BANC = new THREE.Mesh(new THREE.ExtrudeGeometry(SH_BOM, { depth: .3, bevelEnabled: false, curveSegments: AC ? 30 : 14 }), AC ? madeiraViva(0xd8aa70) : new THREE.MeshStandardMaterial({ color: 0xd0a068, flatShading: true, roughness: .7, emissive: 0xffa020, emissiveIntensity: 0 }));
JUGO_BANC.scale.setScalar(.78); JUGO_BANC.position.set(0, BANC_Y - .09, -.12); sombra(JUGO_BANC); OFI.add(JUGO_BANC);
const PLAINA = new THREE.Group(); OFI.add(PLAINA);
{ const pb = sombra(new THREE.Mesh(new THREE.BoxGeometry(.5, .14, .16), AC ? AC.mat.madeira(0x6a4428) : M(0x6a4428))); PLAINA.add(pb); const pg = new THREE.Mesh(new THREE.BoxGeometry(.12, .14, .08), M(0x5a3a20)); pg.position.set(-.12, .13, 0); PLAINA.add(pg);
  const pf = new THREE.Mesh(new THREE.BoxGeometry(.06, .05, .12), M(0xa0a6ac, { metalness: .5 })); pf.position.set(.05, .1, 0); PLAINA.add(pf); }
const CAVACOS = [...Array(40)].map((_, k) => { const m = new THREE.Mesh(new THREE.TorusGeometry(.06 + hs(k + 600) * .04, .014, 4, 10, Math.PI * 1.4), M(k % 3 ? 0xf0c890 : 0xe0b070, { side: THREE.DoubleSide })); OFI.add(m); return m; });
// ---- placa (pergaminho) com a referência ----
const PERG = new THREE.Group(); add(PERG);
const PERG_CV = document.createElement('canvas'); PERG_CV.width = 1024; PERG_CV.height = 512;
const pergTex = new THREE.CanvasTexture(PERG_CV); pergTex.colorSpace = THREE.SRGBColorSpace; let pergFeito = false;
const desenhaPerg = () => { if (pergFeito) return; pergFeito = true; const x = PERG_CV.getContext('2d'); x.fillStyle = '#ecdcb4'; x.fillRect(0, 0, 1024, 512);
  for (let k = 0; k < 400; k++) { x.fillStyle = `rgba(140,100,50,${hs(k) * .12})`; x.fillRect(hs(k + 1) * 1024, hs(k + 2) * 512, 3 + hs(k + 3) * 20, 2 + hs(k + 4) * 8); }
  x.fillStyle = '#3a2210'; x.textAlign = 'center'; x.font = '900 112px Int'; x.fillText('MATEUS 11:28-30', 512, 200); x.font = 'italic 700 44px Int'; x.fillText('"Tomem o meu jugo e aprendam de mim."', 512, 325);
  x.font = 'italic 700 44px Int'; x.fillText('"O meu jugo é suave."', 512, 400); pergTex.needsUpdate = true; };
const PERG_F = new THREE.Mesh(new THREE.PlaneGeometry(4, 2), new THREE.MeshStandardMaterial({ map: pergTex, roughness: .9, side: THREE.DoubleSide })); PERG.add(PERG_F);
const ROLOS = [-1, 1].map(s => { const r = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, 2.3, AC ? 24 : 12), AC ? AC.mat.madeira(0x8a5a34) : M(0x8a5a34))); PERG.add(r); r.userData.s = s; return r; });
// brilho dourado do final
const BRILHO = [...Array(60)].map((_, k) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.04 + hs(k + 3) * .04, 0), new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0 })); add(m); return m; });

// ---- VISUAL_ALTO (08/12): sombra de contato sob os bois, poeira no sol perto do arado, oficina com luz quente, tudo liso ----
if (AC) {
  BOIS.forEach(B => AC.contato(B.G, V(-.05, .015, 0), 1.6, .62, .55));
  AC.contato(OFI, V(0, .125, 0), 1.9, .7, .4);
  AC.poeira(260, V(XP + 1, 1.2, 0), V(7, 2.6, 4), 0xfff0d8, MUNDO);
  LUZ_O.color.setHex(0xffc890); LUZ_O.intensity = 14;
  AC.suavizar(CARP); AC.suavizar(OFI); AC.suavizar(ARADO); BRACOS.forEach(b => AC.suavizar(b));
}
