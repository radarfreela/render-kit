// ---------- TELHADO (cena escrita à mão, 30/11) · casinha sem a parede da frente, telhado montado peça por peça ----------
R.toneMappingExposure = 1.06;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const HW = 2.6, WX = 1.9, WZ = 2.4, SPAN = 2.15, RISE = .95, YA = HW + RISE, TH = Math.atan(RISE / SPAN), CT = Math.cos(TH), ST = Math.sin(TH);
const SMAX = 2.68, LZ = 5.4;                       // comprimento da água do telhado (do topo até a beirada) e do telhado em z
const lado = (s, u, dir) => V(dir * (s * CT + u * ST), YA - s * ST + u * CT, 0);   // ponto no plano do telhado (dir 1 = direita)
// ---- casa: piso, paredes (sem a da frente), porta e janela ----
const MAT_REBOCO = M(0xefe6d6, { roughness: .9 }), MAT_CORTE = M(0xb35c3a);
const caixa = (x0, x1, y0, y1, z0, z1, mat, frente) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), frente ? [mat, mat, MAT_CORTE, mat, frente, mat] : mat)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return add(m); };
caixa(-WX - .1, WX + .1, -.06, .06, -WZ - .1, WZ + .2, M(0xb8b4ac));
caixa(-WX, -WX + .15, 0, HW, -WZ, WZ, MAT_REBOCO, MAT_CORTE); caixa(WX - .15, WX, 0, HW, -WZ, WZ, MAT_REBOCO, MAT_CORTE); caixa(-WX, WX, 0, HW, -WZ, -WZ + .15, MAT_REBOCO);
caixa(-.45, .45, .06, 2.05, -WZ + .15, -WZ + .17, M(0x8a5a36));
{ const jan = new THREE.Mesh(new THREE.BoxGeometry(.02, .9, 1.1), new THREE.MeshStandardMaterial({ color: 0xa9dcff, emissive: 0x6fb8ef, emissiveIntensity: .4 })); jan.position.set(-WX + .16, 1.6, -.4); add(jan); }
const PISO_IN = caixa(-WX + .15, WX - .15, .06, .07, -WZ + .15, WZ, M(0xd8cdb8));
// ---- tábuas retas (falas 0 e 1) ----
const MAT_TABUA = M(0xc8955a), TABUAS = [];
for (let k = 0; k < 14; k++) { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(2 * WX + .3, .06, .36), MAT_TABUA)); m.position.set(0, HW + .03, -WZ - .05 + .37 * k + .18); add(m); TABUAS.push(m); }
const MAT_POCA = new THREE.MeshStandardMaterial({ color: 0x4aa3e8, transparent: true, opacity: .8, roughness: .05 });
const POCAS = [[-.8, -1.2], [.6, -.2], [-.3, .9], [1.1, 1.6], [-1.2, 1.9], [.9, -1.7]].map(([x, z], k) => { const m = new THREE.Mesh(new THREE.CircleGeometry(.45 + hs(k) * .25, 24), MAT_POCA); m.rotation.x = -Math.PI / 2; m.position.set(x, HW + .065, z); m.scale.set(1, 1.4, 1); return add(m); });
const POCAS_IN = [[-.6, .6], [.7, 1.4], [.2, -.9]].map(([x, z]) => { const m = new THREE.Mesh(new THREE.CircleGeometry(.3, 20), MAT_POCA); m.rotation.x = -Math.PI / 2; m.position.set(x, .075, z); return add(m); });
const PINGOS = [[-.6, .6], [.7, 1.4], [.2, -.9]];
// ---- painéis inclinados de mentira (falas 2 e 3) ----
const MAT_PAINEL = M(0xd9b07a);
const painel = dir => { const g = new THREE.Group(); const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(SMAX, .05, LZ), MAT_PAINEL)); m.position.set(SMAX / 2, .025, 0); g.add(m); add(g); g.userData.dir = dir; return g; };
const PAINEIS = [painel(1), painel(-1)];
// ---- tesouras: triângulos de madeira ----
const MAT_TES = M(0xc28a4e);
const barra = (g, a, b, w, d, mat) => { const L = Math.hypot(b.x - a.x, b.y - a.y); const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(L, w, d), mat)); m.position.set((a.x + b.x) / 2, (a.y + b.y) / 2, 0); m.rotation.z = Math.atan2(b.y - a.y, b.x - a.x); g.add(m); return m; };
const ZTES = [-2.3, -1.15, 0, 1.15, 2.3];
const TESOURAS = ZTES.map(z => { const g = new THREE.Group(); g.position.z = z;
  barra(g, V(-SPAN, HW + .06), V(SPAN, HW + .06), .12, .08, MAT_TES);
  barra(g, V(-SPAN - .05, HW - .085), V(0, YA - .065), .12, .08, MAT_TES); barra(g, V(SPAN + .05, HW - .085), V(0, YA - .065), .12, .08, MAT_TES);
  barra(g, V(0, HW + .1), V(0, YA - .1), .1, .07, MAT_TES);
  barra(g, V(0, HW + .16), V(1.07, (HW + YA) / 2 - .06), .08, .06, MAT_TES); barra(g, V(0, HW + .16), V(-1.07, (HW + YA) / 2 - .06), .08, .06, MAT_TES);
  add(g); return g; });
// ---- as duas águas do telhado: cada lado é um grupo inclinado (x = descendo a inclinação, y = para fora do telhado) ----
const MAT_TER = M(0x9c6a38), MAT_CAI = M(0xb07c48), MAT_RIP = M(0xd8a96c);
const telhC = document.createElement('canvas'); telhC.width = 256; telhC.height = 64; { const x = telhC.getContext('2d');
  for (let c = 0; c < 4; c++) { const g = x.createLinearGradient(c * 64, 0, c * 64 + 64, 0); g.addColorStop(0, '#8e341c'); g.addColorStop(.3, '#c9603a'); g.addColorStop(.55, '#d9774c'); g.addColorStop(1, '#93381f'); x.fillStyle = g; x.fillRect(c * 64, 0, 64, 64); }
  x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(0, 58, 256, 6); }
const telhaTex = () => { const t = new THREE.CanvasTexture(telhC); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, LZ / .26); t.rotation = 0; return t; };
const MAT_TEL = new THREE.MeshStandardMaterial({ map: telhaTex(), roughness: .7 }), MAT_TEL_LADO = M(0xb5502e);
const S_TER = [.14, 1.25, 2.3], Z_CAI = [...Array(11)].map((_, k) => -2.6 + k * .52), S_TEL = [...Array(7)].map((_, k) => SMAX - .21 - k * .34), S_RIP = [2.6, ...S_TEL.map(s => s - .15)];
const LADOS = [1, -1].map(dir => { const g = new THREE.Group(); g.position.set(0, YA, 0); g.rotation.set(0, dir > 0 ? 0 : Math.PI, -TH); add(g);
  const ter = S_TER.map(s => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.13, .1, LZ), MAT_TER)); m.position.set(s, .05, 0); g.add(m); return m; });
  const cai = Z_CAI.map(z => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(SMAX, .06, .06), MAT_CAI)); m.position.set(SMAX / 2, .13, z); g.add(m); return m; });
  const rip = S_RIP.map(s => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.045, .025, LZ), MAT_RIP)); m.position.set(s, .1725, 0); g.add(m); return m; });
  const tel = S_TEL.map(s => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.42, .035, LZ), [MAT_TEL_LADO, MAT_TEL_LADO, MAT_TEL, MAT_TEL_LADO, MAT_TEL_LADO, MAT_TEL_LADO])); m.position.set(s, .205, 0); m.rotation.z = -.05; g.add(m); return m; });
  return { g, dir, ter, cai, rip, tel }; });
// telha solta que cai no vão entre as terças (fala 6)
const TELHA_SOLTA = sombra(new THREE.Mesh(new THREE.BoxGeometry(.55, .05, .42), [MAT_TEL_LADO, MAT_TEL_LADO, MAT_TEL, MAT_TEL_LADO, MAT_TEL_LADO, MAT_TEL_LADO])); add(TELHA_SOLTA);
const CACOS = [...Array(6)].map(() => add(sombra(new THREE.Mesh(new THREE.BoxGeometry(.1, .03, .08), MAT_TEL_LADO))));
// ---- cumeeira: telhas curvas sobre a emenda, com massa ----
const MAT_CUM = M(0xc65a34, { flatShading: false }), MAT_MASSA = M(0x9b9a94);
const MASSA = sombra(new THREE.Mesh(new THREE.BoxGeometry(.5, .08, LZ), MAT_MASSA)); MASSA.position.set(0, YA + .22, 0); add(MASSA);
const CUMS = [...Array(12)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.24, .26, .5, 16, 1, true, Math.PI / 2, Math.PI), MAT_CUM)); m.material.side = THREE.DoubleSide; m.rotation.x = Math.PI / 2; m.position.set(0, YA + .2, -2.48 + k * .45); return add(m); });
// ---- calha e condutor ----
const MAT_CAL = M(0xb9c0c6, { metalness: .6, roughness: .35, side: THREE.DoubleSide });
const XC = 2.62, YC = 2.52;
const CALHAS = [1, -1].map(dir => { const m = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.17, .17, LZ + .1, 16, 1, true, Math.PI / 2, Math.PI), MAT_CAL)); m.rotation.x = Math.PI / 2; m.position.set(dir * XC, YC, 0); return add(m); });
const CONDUTORES = [1, -1].map(dir => { const m = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.085, .085, YC, 12), MAT_CAL)); m.position.set(dir * XC, YC / 2, LZ / 2 + .02); return add(m); });
// ---- buracos no chão sob a beirada (fala 12) ----
const MAT_BURACO = new THREE.MeshStandardMaterial({ color: 0x4a3220, roughness: 1, transparent: true });
const BURACOS = [...Array(10)].map((_, k) => { const m = new THREE.Mesh(new THREE.CircleGeometry(.16 + hs(k) * .08, 14), MAT_BURACO); m.rotation.x = -Math.PI / 2; m.position.set((k % 2 ? 1 : -1) * (XC + .02), .012, -2.4 + Math.floor(k / 2) * 1.2 + hs(k + 3) * .3); return add(m); });
// ---- boneco que passa debaixo da beirada ----
const BONECO = new THREE.Group(); { const c = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.14, .3, 4, 10), M(0xd8432f))); c.position.y = .3; BONECO.add(c);
  const h = sombra(new THREE.Mesh(new THREE.SphereGeometry(.13, 14, 10), M(0xe0ac80))); h.position.y = .66; BONECO.add(h);
  const cab = sombra(new THREE.Mesh(new THREE.SphereGeometry(.135, 14, 10, 0, 6.3, 0, 1.4), M(0x2b1d14))); cab.position.y = .68; BONECO.add(cab); BONECO.scale.setScalar(1.9); add(BONECO); }
// ---- lá fora: árvores, montanhas, nuvens ----
const arvore = (x, z, k, e = 1) => { const g = new THREE.Group(); g.position.set(x, 0, z);
  const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.14, .2, 1.3, 7), M(0x7a5532))); tr.position.y = .65; g.add(tr);
  if (k % 4 === 0) { [0, 1, 2].forEach(q => { const c = sombra(new THREE.Mesh(new THREE.ConeGeometry(1.1 - q * .25, 1.4, 8), M(0x2f7a3a))); c.position.y = 1.5 + q * .7; g.add(c); }); }
  else { [0, 1, 2].forEach(q => { const co = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.75 + hs(k + q) * .35, 1), M([0x58a83c, 0x6cbb44, 0x4c9a38][(k + q) % 3]))); co.position.set((q - 1) * .45, 1.9 + (q === 1 ? .45 : 0), hs(k * 3 + q) * .3); g.add(co); }); }
  g.scale.setScalar(e * (1.3 + hs(k + 5) * .8)); g.rotation.y = hs(k) * 6; add(g); };
for (let k = 0; k < 26; k++) arvore((hs(k) - .5) * 44, -8 - hs(k + 9) * 18, k);
for (let k = 0; k < 5; k++) arvore(-7 - hs(k) * 6, -3 - hs(k + 3) * 4, k + 30, .9);
for (let k = 0; k < 5; k++) arvore(7 + hs(k + 11) * 6, -3 - hs(k + 13) * 4, k + 40, .9);
for (let k = 0; k < 14; k++) { const a = Math.PI + (k / 13 - .5) * 2.6, r = 62 + hs(k + 2) * 10; const m = new THREE.Mesh(new THREE.ConeGeometry(9 + hs(k) * 7, 10 + hs(k + 1) * 9, 6), M(k % 2 ? 0x9fb8c9 : 0x8faabd)); m.position.set(Math.sin(a) * r, 4, Math.cos(a) * r); add(m); }
const NUVENS = [...Array(7)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 5; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1 + hs(k * 7 + q) * .8, 1), M(0xffffff, { roughness: 1 })); b.position.set(q * 1.3 - 2.6, hs(k + q) * .6, hs(q * 3 + k) * .8); g.add(b); }
  g.position.set(-25 + k * 8, 15 + hs(k) * 4, -24 - hs(k + 4) * 8); S.add(g); return g; });
// ---- gotas ----
const GOTAS = [...Array(90)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.045, 8, 6), new THREE.MeshStandardMaterial({ color: 0x3aa4ff, emissive: 0x3aa4ff, emissiveIntensity: .35, roughness: .2 }))));
const BRILHOS = [...Array(10)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.1, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
