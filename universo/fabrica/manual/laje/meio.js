// ---------- LAJE (cena escrita à mão, 30/11) · cômodo sem a parede da frente; a laje é vista em corte pela frente ----------
R.toneMappingExposure = 1.06;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const HW = 2.8, WX = 2.2, WZ = 1.8, EL = .26, ZF = 1.95;      // altura da parede, meia largura, meia profundidade, espessura da laje, face da frente da laje
const MAT_REBOCO = M(0xefe6d6, { roughness: .9 }), MAT_CORTE = M(0xb35c3a);
const caixa = (x0, x1, y0, y1, z0, z1, mat, g = MUNDO) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.add(m); return m; };
caixa(-WX - .2, WX + .2, -.06, .06, -WZ - .2, WZ + .4, M(0xb8b4ac));
const PAREDES = [caixa(-WX, -WX + .16, 0, HW, -WZ, WZ, [MAT_REBOCO, MAT_REBOCO, MAT_CORTE, MAT_REBOCO, MAT_CORTE, MAT_REBOCO]), caixa(WX - .16, WX, 0, HW, -WZ, WZ, [MAT_REBOCO, MAT_REBOCO, MAT_CORTE, MAT_REBOCO, MAT_CORTE, MAT_REBOCO])];
caixa(-WX, WX, 0, HW, -WZ, -WZ + .16, MAT_REBOCO); caixa(-.45, .45, .06, 2.1, -WZ + .16, -WZ + .18, M(0x8a5a36));
caixa(-WX + .16, WX - .16, .06, .07, -WZ + .16, WZ, M(0xd8cdb8));
// ---- curvar: peças que embarrigam no meio (fôrma, concreto, ferro, laje pré-moldada) ----
let SAG = 0; const CURVAS = [];
const curva = m => { m.userData.y0 = Float32Array.from(m.geometry.attributes.position.array); CURVAS.push(m); return m; };
const sagAt = x => Math.abs(x) >= WX ? 0 : -Math.cos(Math.PI * x / (2 * WX)) * SAG;
function curvarTudo() { CURVAS.forEach(m => { const p = m.geometry.attributes.position, y0 = m.userData.y0, ox = m.position.x;
  for (let k = 0; k < p.count; k++) p.array[k * 3 + 1] = y0[k * 3 + 1] + sagAt(p.array[k * 3] + ox) / (m.scale.y || 1); p.needsUpdate = true; m.geometry.computeVertexNormals(); }); }
// ---- tábuas (falas 0 e 1), cupins, tijolos ----
const MAT_TABUA = M(0xc8955a), TABUAS = [];
for (let k = 0; k < 11; k++) { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(2 * WX + .3, .06, .36), MAT_TABUA)); m.position.set(0, HW + .03, -WZ + .18 + .37 * k); add(m); TABUAS.push(m); }
const CUPINS = [...Array(26)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.035, 6, 4), M(0x2a1a10))));
const TIJOLOS = [...Array(9)].map((_, k) => caixa(-.25, .25, 0, .12, -.12, .12, M(0xb5532e)));
// ---- fôrma: fundo de madeira + laterais ----
const MAT_FORMA = M(0xd6a66a);
const FORMA = new THREE.Group(); add(FORMA);
const FUNDO = curva(sombra(new THREE.Mesh(new THREE.BoxGeometry(2 * WX + .1, .04, 2 * WZ + .2, 40, 1, 1), MAT_FORMA))); FUNDO.position.y = HW + .02; FORMA.add(FUNDO);
[[-WX - .05, -WX - .01], [WX + .01, WX + .05]].forEach(([a, b]) => caixa(a, b, HW, HW + EL + .06, -WZ - .1, ZF, MAT_FORMA, FORMA)); caixa(-WX - .05, WX + .05, HW, HW + EL + .06, -WZ - .14, -WZ - .1, MAT_FORMA, FORMA);
// ---- concreto (maciço) cortado na frente ----
const MAT_CONC = new THREE.MeshStandardMaterial({ color: 0xa9aaa6, roughness: .95, transparent: true, flatShading: true });
const CONC = curva(sombra(new THREE.Mesh(new THREE.BoxGeometry(2 * WX, EL, 2 * WZ + .15, 40, 1, 1), MAT_CONC))); add(CONC);
// rachadura de baixo (falas 5 e 12) e das paredes (8): ziguezague escuro
const MAT_RACHA = new THREE.MeshBasicMaterial({ color: 0x1b1b1b });
const ziguezague = (n, passo, larg) => { const g = new THREE.Group(); for (let k = 0; k < n; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(larg, passo * 1.15, .01), MAT_RACHA); m.position.set((k % 2 ? 1 : -1) * passo * .25, passo * (k + .5), 0); m.rotation.z = (k % 2 ? 1 : -1) * .45; g.add(m); } add(g); return g; };
const RACHA = ziguezague(6, .033, .03); RACHA.position.set(0, 0, ZF - .07);
const RACHA_P = [-1, 1].map(s => { const g = ziguezague(9, .15, .05); g.position.set(s * (WX - .08), .4, WZ + .01); return g; });
const RACHAS_TOPO = [...Array(9)].map((_, k) => { const m = new THREE.Mesh(new THREE.BoxGeometry(.9 + hs(k) * .9, .012, .03), MAT_RACHA); m.rotation.y = hs(k + 3) * 3; m.position.set((hs(k + 1) - .5) * 3.6, 0, (hs(k + 2) - .5) * 3); return add(m); });
// ---- armadura: barras de ferro embaixo, no sentido do vão, e barras de distribuição ----
const MAT_FERRO = M(0x8c4a2a, { metalness: .5, roughness: .5 });
const ARMADURA = new THREE.Group(); add(ARMADURA);
const BARRAS = [...Array(7)].map((_, k) => { const m = curva(sombra(new THREE.Mesh(new THREE.BoxGeometry(2 * WX - .1, .05, .05, 30, 1, 1), MAT_FERRO))); m.position.set(0, HW + .1, -1.55 + k * .52); ARMADURA.add(m); return m; });
const BARRAS_T = [...Array(9)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.035, .035, 2 * WZ), MAT_FERRO)); m.position.set(-1.9 + k * .475, HW + .145, 0); ARMADURA.add(m); return m; });
// ---- escoras (pontaletes) ----
const MAT_ESC = M(0xb98450);
const ESCORAS = []; [-1.2, 0, 1.2].forEach(x => [-.9, .9].forEach(z => { const g = new THREE.Group(); g.position.set(x, .07, z);
  const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.09, 1, .09), MAT_ESC)); p.position.y = .5; g.add(p); const c = sombra(new THREE.Mesh(new THREE.BoxGeometry(.5, .06, .1), MAT_ESC)); c.position.y = 1.03; g.add(c);
  g.userData.h = HW - .07 - .06; add(g); ESCORAS.push(g); }));
// ---- laje pré-moldada: vigotas com ferro, blocos de isopor/cerâmica, capa de concreto ----
const PRE = new THREE.Group(); add(PRE);
const MAT_VIG = M(0x9fa09b), MAT_EPS = M(0xf4f4f0, { roughness: 1 }), MAT_CER = M(0xc0623a);
const ZV = [...Array(7)].map((_, k) => -1.62 + k * .54);
const VIGOTAS = ZV.map(z => { const g = new THREE.Group(); g.position.z = z;
  const b = curva(sombra(new THREE.Mesh(new THREE.BoxGeometry(2 * WX, .05, .13, 30, 1, 1), MAT_VIG))); b.position.y = HW + .025; g.add(b);
  const w = curva(sombra(new THREE.Mesh(new THREE.BoxGeometry(2 * WX, .09, .06, 30, 1, 1), MAT_VIG))); w.position.y = HW + .095; g.add(w);
  const f = curva(sombra(new THREE.Mesh(new THREE.BoxGeometry(2 * WX - .1, .025, .025, 30, 1, 1), MAT_FERRO))); f.position.set(0, HW + .03, .068); g.add(f); PRE.add(g); return g; });
const BLOCOS = []; for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) { const z = (ZV[r] + ZV[r + 1]) / 2, x = -WX + .27 + c * .52;
  const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.5, .14, .4), r % 2 ? MAT_CER : MAT_EPS)); m.position.set(x, HW + .07, z); m.userData.x = x; PRE.add(m); BLOCOS.push(m); }
const MAT_CAPA = new THREE.MeshStandardMaterial({ color: 0xa9aaa6, roughness: .95, flatShading: true });
const CAPA = curva(sombra(new THREE.Mesh(new THREE.BoxGeometry(2 * WX, .07, 2 * WZ + .15, 40, 1, 1), MAT_CAPA))); CAPA.position.y = HW + .175; PRE.add(CAPA);
RACHAS_TOPO.forEach(m => { MUNDO.remove(m); PRE.add(m); m.position.y = HW + .214; });
// ---- lá fora ----
const arvore = (x, z, k, e = 1) => { const g = new THREE.Group(); g.position.set(x, 0, z);
  const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.14, .2, 1.3, 7), M(0x7a5532))); tr.position.y = .65; g.add(tr);
  if (k % 4 === 0) { [0, 1, 2].forEach(q => { const c = sombra(new THREE.Mesh(new THREE.ConeGeometry(1.1 - q * .25, 1.4, 8), M(0x2f7a3a))); c.position.y = 1.5 + q * .7; g.add(c); }); }
  else { [0, 1, 2].forEach(q => { const co = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.75 + hs(k + q) * .35, 1), M([0x58a83c, 0x6cbb44, 0x4c9a38][(k + q) % 3]))); co.position.set((q - 1) * .45, 1.9 + (q === 1 ? .45 : 0), hs(k * 3 + q) * .3); g.add(co); }); }
  g.scale.setScalar(e * (1.3 + hs(k + 5) * .8)); g.rotation.y = hs(k) * 6; add(g); };
for (let k = 0; k < 24; k++) arvore((hs(k) - .5) * 44, -9 - hs(k + 9) * 18, k);
for (let k = 0; k < 4; k++) arvore(-8 - hs(k) * 6, -3 - hs(k + 3) * 4, k + 30, .9);
for (let k = 0; k < 4; k++) arvore(8 + hs(k + 11) * 6, -3 - hs(k + 13) * 4, k + 40, .9);
for (let k = 0; k < 14; k++) { const a = Math.PI + (k / 13 - .5) * 2.6, r = 62 + hs(k + 2) * 10; const m = new THREE.Mesh(new THREE.ConeGeometry(9 + hs(k) * 7, 10 + hs(k + 1) * 9, 6), M(k % 2 ? 0x9fb8c9 : 0x8faabd)); m.position.set(Math.sin(a) * r, 4, Math.cos(a) * r); add(m); }
const NUVENS = [...Array(7)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 5; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1 + hs(k * 7 + q) * .8, 1), M(0xffffff, { roughness: 1 })); b.position.set(q * 1.3 - 2.6, hs(k + q) * .6, hs(q * 3 + k) * .8); g.add(b); }
  g.position.set(-25 + k * 8, 15 + hs(k) * 4, -24 - hs(k + 4) * 8); S.add(g); return g; });
// ---- sol grande (falas 10, 11, 13) e gotas ----
const SOL = new THREE.Mesh(new THREE.SphereGeometry(1.2, 20, 14), new THREE.MeshBasicMaterial({ color: 0xffd23a })); S.add(SOL);
const LUA = new THREE.Mesh(new THREE.SphereGeometry(.8, 20, 14), new THREE.MeshBasicMaterial({ color: 0xf2f4ff })); S.add(LUA);
const GOTAS = [...Array(70)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.04, 8, 6), new THREE.MeshStandardMaterial({ color: 0x3aa4ff, emissive: 0x3aa4ff, emissiveIntensity: .35, roughness: .2 }))));
const BRILHOS = [...Array(10)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.1, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
