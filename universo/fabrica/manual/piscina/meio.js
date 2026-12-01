// ---------- PISCINA (cena escrita à mão, 30/11) · quintal cortado na frente (z = 0): piscina e casa de máquinas por dentro ----------
chao.visible = false;
R.toneMappingExposure = 1.08;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const P2 = (x, y) => new THREE.Vector2(x, y);
const box = (x0, x1, y0, y1, z0, z1, mat, g = MUNDO) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.add(m); return m; };
const tex = (cv, rx, ry) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
const extr = (poly, z0, z1, mats) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape(poly.map(p => P2(p[0], p[1]))), { depth: z1 - z0, bevelEnabled: false }); const m = sombra(new THREE.Mesh(g, mats)); m.position.z = z0; return m; };
// ---- medidas ----
const PX0 = -2.6, PX1 = 2.6, PZ = -3.2, EP = .2, Y_RASO = -1.1, Y_FUNDO = -1.9, LAJ = .25;
const piso = x => lerp(Y_RASO, Y_FUNDO, (x - PX0) / (PX1 - PX0));
const NV = -.15;                                   // nível da água
const MX0 = 3.9, MX1 = 6.3, MY0 = -2.2, MZ = -1.4;  // casa de máquinas
const ZT = -.25;
const XR = 2.0, YR = piso(2.0), ZR = -.7;          // ralo de fundo
const P_SK = [V(PX1 + .05, -.3, ZT), V(4.3, -.3, ZT), V(4.3, -1.45, ZT)];
const P_RALO = [V(XR, YR - .05, ZR), V(XR, YR - .05, ZT), V(XR, -2.35, ZT), V(4.45, -2.35, ZT), V(4.45, -1.6, ZT)];
const P_BF = [V(4.75, -1.55, ZT), V(4.95, -1.55, ZT), V(4.95, -.4, ZT), V(5.4, -.4, ZT), V(5.4, -.6, ZT)];
const P_RET = [V(5.85, -1.85, ZT - .12), V(6.05, -1.85, ZT - .12), V(6.05, -.75, ZT - .12), V(PX1 - .02, -.75, ZT - .12)];
// ---- corte do terreno com buracos ----
const X0T = -16, X1T = 18, Y0T = -14, PX = 50;
const soloC = document.createElement('canvas'); soloC.width = (X1T - X0T) * PX; soloC.height = -Y0T * PX;
const cx = x => (x - X0T) * PX, cy = y => -y * PX;
{ const x = soloC.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, soloC.height);
  g.addColorStop(0, '#6b4528'); g.addColorStop(.2, '#80532f'); g.addColorStop(.5, '#9a6a3e'); g.addColorStop(1, '#7c6a58'); x.fillStyle = g; x.fillRect(0, 0, soloC.width, soloC.height);
  for (let k = 0; k < 6000; k++) { const r = 1 + hs(k + 7) * 4; x.fillStyle = `rgba(${hs(k + 3) > .7 ? '225,190,140' : '35,20,10'},${.1 + hs(k + 1) * .18})`; x.beginPath(); x.ellipse(hs(k * 3) * soloC.width, hs(k) * soloC.height, r * 1.4, r, hs(k + 9) * 3, 0, 6.3); x.fill(); }
  x.fillStyle = '#4f9a33'; x.fillRect(0, 0, soloC.width, 10); }
const BURACOS = [];
const buraco = (poly, fundo) => { BURACOS.push(poly); if (fundo == null) return; const m = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(poly.map(p => P2(p[0], p[1])))), M(0x3a2616, { roughness: 1 })); m.position.z = -fundo; add(m); };
const vala = (pts, a = .2) => { for (let k = 1; k < pts.length; k++) { const x0 = Math.min(pts[k - 1].x, pts[k].x) - a, x1 = Math.max(pts[k - 1].x, pts[k].x) + a, y0 = Math.min(pts[k - 1].y, pts[k].y) - a, y1 = Math.max(pts[k - 1].y, pts[k].y) + a; buraco([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], .5); } };
const CONTORNO = [[PX0 - EP, 0], [PX0 - EP, Y_RASO - LAJ], [PX1 + EP, Y_FUNDO - LAJ], [PX1 + EP, 0]];
buraco(CONTORNO); buraco([[MX0, MY0], [MX1, MY0], [MX1, 0], [MX0, 0]]);
vala([V(PX1 + .1, -.3), V(4.3, -.3), V(4.3, -1.45)]); vala([V(XR, -2.0), V(XR, -2.35), V(4.45, -2.35), V(4.45, -2.1)]); vala([V(PX1 + .1, -.75), V(MX0 + .05, -.75)]);
{ const x = soloC.getContext('2d'); x.globalCompositeOperation = 'destination-out'; BURACOS.forEach(p => { x.beginPath(); p.forEach(([a, b], k) => k ? x.lineTo(cx(a), cy(b)) : x.moveTo(cx(a), cy(b))); x.closePath(); x.fill(); }); }
const texSolo = new THREE.CanvasTexture(soloC); texSolo.colorSpace = THREE.SRGBColorSpace;
const SOLO = add(new THREE.Mesh(new THREE.PlaneGeometry(X1T - X0T, -Y0T), new THREE.MeshStandardMaterial({ map: texSolo, transparent: true, alphaTest: .5, roughness: 1 })));
SOLO.position.set((X0T + X1T) / 2, Y0T / 2, 0); SOLO.receiveShadow = true;
// ---- grama em volta (com o vão da piscina) ----
const gramaC = document.createElement('canvas'); gramaC.width = gramaC.height = 256; { const x = gramaC.getContext('2d'); x.fillStyle = '#5fae3c'; x.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 900; k++) { x.fillStyle = ['#4f9c31', '#6cbd45', '#7fc957', '#56a537'][k % 4]; x.globalAlpha = .5; x.beginPath(); x.arc(hs(k) * 256, hs(k + 50) * 256, 2 + hs(k + 9) * 6, 0, 6.3); x.fill(); } }
const MAT_GRAMA = new THREE.MeshStandardMaterial({ map: tex(gramaC, 1, 1), roughness: 1 });
const grama = (x0, x1, z0, z1) => { const t = tex(gramaC, (x1 - x0) / 2.5, (z1 - z0) / 2.5); const g = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), new THREE.MeshStandardMaterial({ map: t, roughness: 1 })); g.rotation.x = -Math.PI / 2; g.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); g.receiveShadow = true; add(g); };
grama(X0T, PX0 - EP, -40, 0); grama(PX1 + EP, X1T, -40, 0); grama(PX0 - EP, PX1 + EP, -40, PZ - EP);
{ const f = new THREE.Mesh(new THREE.PlaneGeometry(220, 100), new THREE.MeshStandardMaterial({ color: 0x5fae3c, roughness: 1 })); f.rotation.x = -Math.PI / 2; f.position.set(0, -.01, -60); add(f); }
// ---- terra a cavar e cova de barro (falas 0–1) ----
const MAT_BARRO = M(0x7a4e2c, { roughness: 1 }), MAT_BARRO_C = M(0x5b3a20, { roughness: 1 });
const COVA = new THREE.Group(); add(COVA);
COVA.add(extr([[PX0 - EP, Y_RASO - LAJ], [PX1 + EP, Y_FUNDO - LAJ], [PX1 + EP, Y_FUNDO - LAJ - .05], [PX0 - EP, Y_RASO - LAJ - .05]], PZ - EP, 0, [MAT_BARRO_C, MAT_BARRO]));
COVA.add(box(PX0 - EP, PX1 + EP, Y_FUNDO - LAJ, 0, PZ - EP - .05, PZ - EP, MAT_BARRO_C, COVA)); COVA.add(box(PX0 - EP - .05, PX0 - EP, Y_RASO - LAJ, 0, PZ - EP, 0, MAT_BARRO_C, COVA)); COVA.add(box(PX1 + EP, PX1 + EP + .05, Y_FUNDO - LAJ, 0, PZ - EP, 0, MAT_BARRO_C, COVA));
const TERRA = add(new THREE.Mesh(new THREE.BoxGeometry(PX1 - PX0 + 2 * EP, 1, -PZ + EP), [MAT_BARRO, MAT_BARRO, MAT_GRAMA, MAT_BARRO, new THREE.MeshStandardMaterial({ color: 0x80532f, roughness: 1 }), MAT_BARRO]));
TERRA.position.set(0, 0, (PZ - EP) / 2);
const TORROES = [...Array(14)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.DodecahedronGeometry(.22 + hs(k) * .18, 0), MAT_BARRO)); return add(m); });
const MONTE = sombra(new THREE.Mesh(new THREE.ConeGeometry(1.6, 1.3, 9), M(0x8a5a34))); MONTE.position.set(-5.2, 0, -2.2); add(MONTE);
// ---- estrutura: blocos de concreto com ferro, fundo de concreto inclinado ----
const blocoC = document.createElement('canvas'); blocoC.width = blocoC.height = 256; { const x = blocoC.getContext('2d'); x.fillStyle = '#8f918e'; x.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { x.fillStyle = ['#b4b6b2', '#a9aba7'][(r + c) % 2]; x.fillRect(c * 128 + (r % 2) * 64 - 62, r * 64 + 3, 124, 58); }
  x.fillStyle = '#c9632a'; for (let c = 0; c < 4; c++) x.fillRect(c * 64 + 30, 0, 5, 256); }
const MAT_BLOCO = new THREE.MeshStandardMaterial({ map: tex(blocoC, 1, 4), roughness: .9 }), MAT_CONC = M(0xb9bbb8), MAT_CONC_C = M(0x8e908d);
const MAT_EST_LUZ = new THREE.MeshBasicMaterial({ color: 0xffb21f, transparent: true, opacity: 0, depthWrite: false });
const EST = new THREE.Group(); add(EST);
const PAREDE_F = extr([[PX0, Y_RASO], [PX1, Y_FUNDO], [PX1, Y_FUNDO - LAJ], [PX0, Y_RASO - LAJ]], PZ, 0, [MAT_CONC_C, MAT_CONC]); EST.add(PAREDE_F);
EST.add(box(PX0 - EP, PX1 + EP, Y_FUNDO - LAJ, 0, PZ - EP, PZ, [MAT_CONC, MAT_CONC, MAT_CONC, MAT_CONC, MAT_CONC, MAT_CONC], EST));
EST.add(box(PX0 - EP, PX0, Y_RASO - LAJ, 0, PZ, 0, [MAT_CONC, MAT_CONC, MAT_CONC, MAT_CONC, MAT_BLOCO, MAT_CONC], EST));
EST.add(box(PX1, PX1 + EP, Y_FUNDO - LAJ, 0, PZ, 0, [MAT_CONC, MAT_CONC, MAT_CONC, MAT_CONC, MAT_BLOCO, MAT_CONC], EST));
{ const l = add(new THREE.Mesh(new THREE.BoxGeometry(PX1 - PX0 + .3, 2.3, .02), MAT_EST_LUZ)); l.position.set(0, -.95, PZ + .02); EST.add(l); EST.userData.luz = l; }
// borda (pedra clara)
const BORDA = new THREE.Group(); add(BORDA);
const MAT_BORDA = M(0xe9dfc9, { roughness: .6 });
box(PX0 - EP - .3, PX1 + EP + .3, 0, .06, PZ - EP - .3, PZ, MAT_BORDA, BORDA); box(PX0 - EP - .3, PX0, 0, .06, PZ, 0, MAT_BORDA, BORDA); box(PX1, PX1 + EP + .3, 0, .06, PZ, 0, MAT_BORDA, BORDA);
// ---- vinil: bolsa azul com desenho de pastilha ----
const vinC = document.createElement('canvas'); vinC.width = vinC.height = 256; { const x = vinC.getContext('2d'); x.fillStyle = '#2a8fd0'; x.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { x.fillStyle = ['#3aa2e2', '#2f97d8', '#46b0ec'][(r * 3 + c) % 3]; x.fillRect(c * 32 + 2, r * 32 + 2, 28, 28); } }
const MAT_VINIL = new THREE.MeshStandardMaterial({ map: tex(vinC, 6, 3), roughness: .35, side: THREE.DoubleSide });
const VINIL = new THREE.Group(); add(VINIL);
{ const fundo = extr([[PX0 + .005, Y_RASO + .005], [PX1 - .005, Y_FUNDO + .005], [PX1 - .005, Y_FUNDO], [PX0 + .005, Y_RASO]], PZ + .005, -.005, [MAT_VINIL, MAT_VINIL]); VINIL.add(fundo);
  const tr = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([P2(PX0, Y_RASO), P2(PX1, Y_FUNDO), P2(PX1, 0), P2(PX0, 0)])), MAT_VINIL); tr.position.z = PZ + .006; VINIL.add(tr);
  const e = new THREE.Mesh(new THREE.PlaneGeometry(-PZ, -Y_RASO), MAT_VINIL); e.rotation.y = Math.PI / 2; e.position.set(PX0 + .006, Y_RASO / 2, PZ / 2); VINIL.add(e);
  const d = new THREE.Mesh(new THREE.PlaneGeometry(-PZ, -Y_FUNDO), MAT_VINIL); d.rotation.y = -Math.PI / 2; d.position.set(PX1 - .006, Y_FUNDO / 2, PZ / 2); VINIL.add(d);
  const faixa = new THREE.Mesh(new THREE.PlaneGeometry(PX1 - PX0, .18), M(0x1c5f9a)); faixa.position.set(0, -.12, PZ + .01); VINIL.add(faixa); }
// ---- água (caixa recortada pelo fundo inclinado) ----
const MAT_AGUA = new THREE.MeshStandardMaterial({ color: 0x47b6f0, transparent: true, opacity: .55, roughness: .08, metalness: .1, depthWrite: false });
const AGUA = add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), MAT_AGUA));
const C_AGUA = new THREE.Color(0x47b6f0), C_BARRO = new THREE.Color(0x8a6a3e), C_TURVA = new THREE.Color(0x8aa08a), C_VERDE = new THREE.Color(0x4f9a3a);
// ---- skimmer, ralo de fundo, retornos ----
const MAT_SK = M(0xf4f4f0, { roughness: .4 });
const SKIM = new THREE.Group(); SKIM.position.set(PX1 - .01, -.22, -.6); add(SKIM);
{ const m = new THREE.Mesh(new THREE.BoxGeometry(.04, .3, .45), MAT_SK); SKIM.add(m); const b = new THREE.Mesh(new THREE.BoxGeometry(.05, .2, .34), M(0x1d2a33)); b.position.x = -.005; SKIM.add(b);
  const fl = new THREE.Mesh(new THREE.BoxGeometry(.02, .2, .32), M(0xe4e4e0)); fl.position.set(-.03, .0, 0); SKIM.add(fl); SKIM.userData.fl = fl; }
const MAT_RALO = M(0xeeeeea, { roughness: .4 });
const RALO = new THREE.Group(); RALO.position.set(XR, YR + .02, ZR); RALO.rotation.z = Math.atan2(Y_FUNDO - Y_RASO, PX1 - PX0); add(RALO);
{ const d = new THREE.Mesh(new THREE.CylinderGeometry(.24, .24, .03, 24), MAT_RALO); RALO.add(d); for (let k = -2; k <= 2; k++) { const f = new THREE.Mesh(new THREE.BoxGeometry(.03, .035, .36), M(0x2a3238)); f.position.x = k * .08; RALO.add(f); } }
const MAT_RET = M(0xf4f4f0, { roughness: .4 });
const RETS = [-.6, -1.9].map(z => { const g = new THREE.Group(); g.position.set(PX1 - .02, -.75, z); const a = new THREE.Mesh(new THREE.CylinderGeometry(.08, .1, .08, 16), MAT_RET); a.rotation.z = Math.PI / 2; g.add(a); const b = new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 8), M(0x2a3238)); b.position.x = -.05; g.add(b); add(g); return g; });
// ---- casa de máquinas (cortada): bomba e filtro de areia ----
const CM = new THREE.Group(); add(CM);
const pc = (x0, x1, y0, y1, z0, z1) => box(x0, x1, y0, y1, z0, z1, [MAT_CONC, MAT_CONC, MAT_CONC, MAT_CONC, MAT_CONC_C, MAT_CONC], CM);
pc(MX0, MX1, MY0, MY0 + .15, MZ, 0); pc(MX0, MX1, MY0, 0, MZ, MZ + .15); pc(MX0, MX0 + .15, MY0, 0, MZ, 0); pc(MX1 - .15, MX1, MY0, 0, MZ, 0);
box(MX0 - .05, MX1 + .05, -.1, .04, MZ - .05, 0, [MAT_CONC, MAT_CONC, M(0x9a9c99), MAT_CONC, MAT_CONC_C, MAT_CONC], CM);
const MAT_MOTOR = M(0x2f6fb8, { roughness: .4 }), MAT_FILTRO = new THREE.MeshStandardMaterial({ color: 0x2a5f9e, roughness: .4, side: THREE.DoubleSide });
const BOMBA = new THREE.Group(); BOMBA.position.set(4.55, -1.55, -.6); add(BOMBA);
{ const b = box(-.45, .45, -.5, -.42, -.25, .25, M(0x3a3d42), BOMBA); const mo = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .5, 20), MAT_MOTOR)); mo.rotation.z = Math.PI / 2; mo.position.x = .15; BOMBA.add(mo);
  for (let k = 0; k < 8; k++) { const al = new THREE.Mesh(new THREE.BoxGeometry(.48, .025, .02), M(0x24538c)); al.position.set(.15, Math.cos(k / 8 * 6.28) * .22, Math.sin(k / 8 * 6.28) * .22); al.rotation.x = k / 8 * 6.28; BOMBA.add(al); }
  const cx2 = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .28, 20), M(0x2b2d30))); cx2.rotation.z = Math.PI / 2; cx2.position.x = -.24; BOMBA.add(cx2);
  const pf = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.17, .17, .3, 16), new THREE.MeshStandardMaterial({ color: 0xdfe9ef, transparent: true, opacity: .7 }))); pf.position.set(-.24, .25, 0); BOMBA.add(pf);
  const ven = new THREE.Group(); ven.position.x = .42; BOMBA.add(ven); for (let k = 0; k < 4; k++) { const p = new THREE.Mesh(new THREE.BoxGeometry(.02, .3, .07), M(0xdddddd)); p.rotation.x = k * Math.PI / 4; ven.add(p); } BOMBA.userData.ven = ven; }
const FILTRO = new THREE.Group(); FILTRO.position.set(5.4, -2.05, -.6); add(FILTRO);
const FR = .42, FH = 1.45;
{ const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(FR, FR, FH, 32, 1, true, Math.PI / 2, Math.PI), MAT_FILTRO)); c.position.y = FH / 2; FILTRO.add(c);
  const tp = sombra(new THREE.Mesh(new THREE.SphereGeometry(FR, 32, 12, Math.PI / 2, Math.PI, 0, Math.PI / 2), MAT_FILTRO)); tp.position.y = FH; FILTRO.add(tp);
  const pe = box(-.3, .3, -.08, 0, -.3, .3, M(0x3a3d42), FILTRO);
  const brita = new THREE.Mesh(new THREE.CylinderGeometry(FR - .03, FR - .03, .25, 32, 1, false, Math.PI / 2, Math.PI), M(0x8d9094)); brita.position.y = .14; FILTRO.add(brita);
  const areia = new THREE.Mesh(new THREE.CylinderGeometry(FR - .03, FR - .03, .7, 32, 1, false, Math.PI / 2, Math.PI), M(0xe0c98e)); areia.position.y = .62; FILTRO.add(areia); FILTRO.userData.areia = areia;
  const sj = new THREE.Mesh(new THREE.CylinderGeometry(FR - .03, FR - .03, .06, 32, 1, false, Math.PI / 2, Math.PI), M(0x6b5226)); sj.position.y = 1.0; FILTRO.add(sj); FILTRO.userData.suj = sj;
  const ag = new THREE.Mesh(new THREE.CylinderGeometry(FR - .03, FR - .03, .4, 32, 1, false, Math.PI / 2, Math.PI), new THREE.MeshStandardMaterial({ color: 0x8aa08a, transparent: true, opacity: .55 })); ag.position.y = 1.23; FILTRO.add(ag);
  const man = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .04, 14), M(0xdddddd))); man.position.set(.3, FH + .25, .1); FILTRO.add(man); }
// ---- canos ----
const MAT_CANO = new THREE.MeshStandardMaterial({ color: 0xf2f2ee, transparent: true, opacity: .45, roughness: .3, depthWrite: false });
const trecho = pts => { const c = new THREE.CurvePath(); for (let k = 1; k < pts.length; k++) c.add(new THREE.LineCurve3(pts[k - 1], pts[k])); return c; };
const NTUB = 100, RAD = 10;
const cano = (pts, r) => add(new THREE.Mesh(new THREE.TubeGeometry(trecho(pts), NTUB, r, RAD, false), MAT_CANO));
const cresce = (m, f) => { m.visible = f > .005; m.geometry.setDrawRange(0, Math.floor(cl(f) * NTUB) * RAD * 6); };
const CANO_SK = cano(P_SK, .06), CANO_RALO = cano(P_RALO, .06), CANO_BF = cano(P_BF, .06), CANO_RET = cano(P_RET, .06);
// ---- partículas, folhas, cloro, boneco ----
const pt = (c, r, o = 1) => add(new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .3, roughness: .4, transparent: o < 1, opacity: o })));
const SUJ = [...Array(40)].map((_, k) => pt(k % 2 ? 0x6b5226 : 0x8a6a3e, .04));
const AGP = [...Array(50)].map(() => pt(0x6fd0ff, .035));
const ALGA = [...Array(40)].map(() => pt(0x5fbf2a, .045, .85));
const CLORO = [...Array(30)].map(() => add(new THREE.Mesh(new THREE.BoxGeometry(.05, .05, .05), M(0xffffff, { emissive: 0xffffff, emissiveIntensity: .3 }))));
const FOLHAS = [...Array(10)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.22, .015, .12), M([0x6aa83a, 0xb58a2a, 0x8fbf3c, 0xc96a2a][k % 4]))); return add(m); });
const BRILHOS = [...Array(12)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.08, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
const boneco = cor => { const g = new THREE.Group(); const c = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.14, .3, 4, 10), M(cor))); c.position.y = .3; g.add(c);
  const h = sombra(new THREE.Mesh(new THREE.SphereGeometry(.13, 14, 10), M(0xe0ac80))); h.position.y = .66; g.add(h);
  const cab = sombra(new THREE.Mesh(new THREE.SphereGeometry(.135, 14, 10, 0, 6.3, 0, 1.4), M(0x2b1d14))); cab.position.y = .68; g.add(cab); add(g); return g; };
const BONECO = boneco(0xe24a3a); BONECO.scale.setScalar(2);
const BALDE = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.2, .15, .3, 16), M(0xf4f4f0))); add(BALDE);
const BOIA = sombra(new THREE.Mesh(new THREE.TorusGeometry(.35, .12, 10, 24), M(0xff8a1f))); BOIA.rotation.x = Math.PI / 2; add(BOIA);
// ---- cenário: casa ao fundo, guarda-sol, árvores ----
{ const c = box(-7, -2, 0, 3, -10, -7, M(0xf1e7d2)); const jan = box(-5.5, -3.5, 1.2, 2.3, -6.98, -6.96, new THREE.MeshStandardMaterial({ color: 0xa9dcff, emissive: 0x6fb8ef, emissiveIntensity: .4 }));
  const sh = new THREE.Shape([P2(-7.4, 0), P2(-1.6, 0), P2(-4.5, 1.4)]); const tl = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 3.4, bevelEnabled: false }), M(0xc4572f)); tl.position.set(0, 3, -10.2); add(tl);
  const gs = new THREE.Group(); gs.position.set(4.6, 0, -4.4); add(gs); const h = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 2.4, 8), M(0xdddddd))); h.position.y = 1.2; gs.add(h);
  const t = sombra(new THREE.Mesh(new THREE.ConeGeometry(1.5, .6, 12), M(0xf2c12e))); t.position.y = 2.4; gs.add(t);
  const es = box(3.2, 4.0, 0, .35, -4.6, -3.0, M(0xffffff)); }
const arvore = (x, z, k, e = 1) => { const g = new THREE.Group(); g.position.set(x, 0, z);
  const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.14, .2, 1.3, 7), M(0x7a5532))); tr.position.y = .65; g.add(tr);
  if (k % 4 === 0) { [0, 1, 2].forEach(q => { const c = sombra(new THREE.Mesh(new THREE.ConeGeometry(1.1 - q * .25, 1.4, 8), M(0x2f7a3a))); c.position.y = 1.5 + q * .7; g.add(c); }); }
  else { [0, 1, 2].forEach(q => { const co = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.75 + hs(k + q) * .35, 1), M([0x58a83c, 0x6cbb44, 0x4c9a38][(k + q) % 3]))); co.position.set((q - 1) * .45, 1.9 + (q === 1 ? .45 : 0), hs(k * 3 + q) * .3); g.add(co); }); }
  g.scale.setScalar(e * (1.1 + hs(k + 5) * .7)); g.rotation.y = hs(k) * 6; add(g); return g; };
const ARV_FOLHA = arvore(-1.2, -5.2, 1, 1.1);
for (let k = 0; k < 26; k++) { const x = (hs(k) - .5) * 40, z = -12 - hs(k + 9) * 16; arvore(x, z, k + 3); }
for (let k = 0; k < 14; k++) { const a = Math.PI + (k / 13 - .5) * 2.6, r = 62 + hs(k + 2) * 10; const m = new THREE.Mesh(new THREE.ConeGeometry(9 + hs(k) * 7, 10 + hs(k + 1) * 9, 6), M(k % 2 ? 0x9fb8c9 : 0x8faabd)); m.position.set(Math.sin(a) * r, 4, Math.cos(a) * r); add(m); }
for (let k = 0; k < 26; k++) { const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.1, .8, .1), M(0xb08a5c))); p.position.set(-12 + k, .4, -11.5); add(p); }
const NUVENS = [...Array(7)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 5; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1 + hs(k * 7 + q) * .8, 1), M(0xffffff, { roughness: 1 })); b.position.set(q * 1.3 - 2.6, hs(k + q) * .6, hs(q * 3 + k) * .8); g.add(b); }
  g.position.set(-25 + k * 8, 15 + hs(k) * 4, -26 - hs(k + 4) * 8); add(g); return g; });
