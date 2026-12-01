// ---------- FOSSA (cena escrita à mão, 30/11) · terreno cortado na frente (z = 0): casa, fossa séptica, filtro e sumidouro por dentro ----------
chao.visible = false;
R.toneMappingExposure = 1.08;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const P2 = (x, y) => new THREE.Vector2(x, y);
const box = (x0, x1, y0, y1, z0, z1, mat) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return add(m); };
const tex = (cv, rx, ry) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
// ---- geometria (x) ----
const XV = -5.2;                                   // vaso / cano que desce da casa
const F0 = -2.2, F1 = 1.0, FY0 = -2.6, EPF = .15, FZ = -1.6;   // fossa séptica
const G0 = 1.8, G1 = 3.6, GY0 = -2.4;               // filtro anaeróbio
const SX = 5.4, SR = .8, SY0 = -3.0;                // sumidouro (centro, raio, fundo)
const Y_ENT = -.8, Y_SAI = -.92, Y_FS = -1.0, Y_GS = -.55;   // entradas e saídas
const NV_F = -.88;                                  // nível do líquido na fossa
// trajetos dos canos (no plano z = -0.22, dentro de valas)
const ZT = -.22;
const P_ENT = [V(XV, .05, ZT), V(XV, -.45, ZT), V(F0 - .4, Y_ENT, ZT), V(F0 + .35, Y_ENT, ZT), V(F0 + .35, -1.25, ZT)];
const P_SAI = [V(F1 - .35, -1.25, ZT), V(F1 - .35, Y_SAI, ZT), V(G0 + .3, Y_FS, ZT), V(G0 + .3, GY0 + .35, ZT)];
const P_GS = [V(G1 - .3, Y_GS + .05, ZT), V(G1 + .2, Y_GS, ZT), V(SX - SR + .25, Y_GS - .15, ZT), V(SX - .1, Y_GS - .15, ZT)];
// ---- corte do terreno: um plano com buracos onde estão as peças ----
const X0T = -16, X1T = 18, Y0T = -14, PX = 50;
const soloC = document.createElement('canvas'); soloC.width = (X1T - X0T) * PX; soloC.height = -Y0T * PX;
const cx = x => (x - X0T) * PX, cy = y => -y * PX;
{ const x = soloC.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, soloC.height);
  g.addColorStop(0, '#6b4528'); g.addColorStop(.35, '#80532f'); g.addColorStop(.7, '#9a6a3e'); g.addColorStop(1, '#7c6a58'); x.fillStyle = g; x.fillRect(0, 0, soloC.width, soloC.height);
  for (let k = 0; k < 6000; k++) { const r = 1 + hs(k + 7) * 4; x.fillStyle = `rgba(${hs(k + 3) > .7 ? '225,190,140' : '35,20,10'},${.1 + hs(k + 1) * .18})`; x.beginPath(); x.ellipse(hs(k * 3) * soloC.width, hs(k) * soloC.height, r * 1.4, r, hs(k + 9) * 3, 0, 6.3); x.fill(); }
  x.fillStyle = '#4f9a33'; x.fillRect(0, 0, soloC.width, 14); }
const soloCheio = document.createElement('canvas'); soloCheio.width = soloC.width; soloCheio.height = soloC.height; soloCheio.getContext('2d').drawImage(soloC, 0, 0);
const BURACOS = [];
const buraco = (poly, fundo) => { BURACOS.push(poly); if (fundo == null) return; const sh = new THREE.Shape(poly.map(p => P2(p[0], p[1])));
  const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), M(0x3a2616, { roughness: 1 })); m.position.z = -fundo; add(m); };
const vala = (pts, a = .26) => { const up = pts.map(p => [p.x, p.y + a]), dn = pts.map(p => [p.x, p.y - a]).reverse(); buraco([...up, ...dn], .46); };
buraco([[F0, FY0], [F1, FY0], [F1, 0], [F0, 0]]);
buraco([[G0, GY0], [G1, GY0], [G1, 0], [G0, 0]]);
buraco([[SX - SR, SY0], [SX + SR, SY0], [SX + SR, 0], [SX - SR, 0]]);
vala([V(XV, .0), V(XV, -.5), V(F0 - .4, Y_ENT), V(F0 + .05, Y_ENT)]);
vala([V(F1 - .05, Y_SAI), V(G0 + .3, Y_FS)]); vala([V(G1 - .05, Y_GS), V(SX - SR + .05, Y_GS - .15)]);
{ const x = soloC.getContext('2d'); x.globalCompositeOperation = 'destination-out'; BURACOS.forEach(p => { x.beginPath(); p.forEach(([a, b], k) => k ? x.lineTo(cx(a), cy(b)) : x.moveTo(cx(a), cy(b))); x.closePath(); x.fill(); }); }
const texSolo = new THREE.CanvasTexture(soloC); texSolo.colorSpace = THREE.SRGBColorSpace;
const SOLO = add(new THREE.Mesh(new THREE.PlaneGeometry(X1T - X0T, -Y0T), new THREE.MeshStandardMaterial({ map: texSolo, transparent: true, alphaTest: .5, roughness: 1 })));
SOLO.position.set((X0T + X1T) / 2, Y0T / 2, 0); SOLO.receiveShadow = true;
// mancha de sujeira na terra (fala 1)
const manC = document.createElement('canvas'); manC.width = manC.height = 256; { const x = manC.getContext('2d'); const g = x.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, 'rgba(60,45,15,.85)'); g.addColorStop(.6, 'rgba(70,60,20,.55)'); g.addColorStop(1, 'rgba(70,60,20,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }
const MANCHA = add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(manC), transparent: true, depthWrite: false }))); MANCHA.position.z = .01;
const UMIDO = add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(manC), transparent: true, depthWrite: false, opacity: .6 }))); UMIDO.position.set(SX, -2.0, .01);
// grama de cima e paredes da cova (fala 0–1)
const gramaC = document.createElement('canvas'); gramaC.width = gramaC.height = 256; { const x = gramaC.getContext('2d'); x.fillStyle = '#5fae3c'; x.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 900; k++) { x.fillStyle = ['#4f9c31', '#6cbd45', '#7fc957', '#56a537'][k % 4]; x.globalAlpha = .5; x.beginPath(); x.arc(hs(k) * 256, hs(k + 50) * 256, 2 + hs(k + 9) * 6, 0, 6.3); x.fill(); } }
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(X1T - X0T, 45), new THREE.MeshStandardMaterial({ map: tex(gramaC, 14, 20), roughness: 1 })); g.rotation.x = -Math.PI / 2; g.position.set((X0T + X1T) / 2, 0, -22.5); g.receiveShadow = true; add(g);
  const f = new THREE.Mesh(new THREE.PlaneGeometry(200, 90), new THREE.MeshStandardMaterial({ color: 0x5fae3c, roughness: 1 })); f.rotation.x = -Math.PI / 2; f.position.set(0, -.01, -50); add(f); }
const MAT_COVA = M(0x6b4528, { roughness: 1 });
// tampão de terra sobre o buraco do sumidouro até ele ser feito
const tampao = (x0, x1, y0, y1) => { const t = new THREE.CanvasTexture(soloCheio); t.colorSpace = THREE.SRGBColorSpace;
  t.repeat.set((x1 - x0) / (X1T - X0T), (y1 - y0) / -Y0T); t.offset.set((x0 - X0T) / (X1T - X0T), (y0 - Y0T) / -Y0T);
  const m = add(new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), new THREE.MeshStandardMaterial({ map: t, roughness: 1 }))); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, .004); return m; };
const TAMPAO = tampao(SX - SR - .05, SX + SR + .05, SY0 - .05, 0), TAMPAO_G = tampao(G0 + .5, G1 + .05, GY0 - .05, 0);
box(F0, F1, FY0, FY0 + .35, FZ, 0, MAT_COVA); box(F0 - .02, F1 + .02, FY0, 0, FZ - .02, FZ, MAT_COVA);
box(F0 - .02, F0, FY0, 0, FZ, 0, MAT_COVA); box(F1, F1 + .02, FY0, 0, FZ, 0, MAT_COVA);
box(SX - SR - .05, SX + SR + .05, SY0 - .05, 0, -SR - .06, -SR - .04, MAT_COVA); box(SX - SR - .05, SX + SR + .05, SY0 - .05, SY0, -SR - .05, 0, MAT_COVA);
box(G0, G1, GY0 - .02, GY0, FZ, 0, MAT_COVA); box(G0, G1, GY0, 0, FZ - .02, FZ, MAT_COVA); box(G0 - .02, G0, GY0, 0, FZ, 0, MAT_COVA); box(G1, G1 + .02, GY0, 0, FZ, 0, MAT_COVA);
// ---- fossa séptica: tanque de concreto cortado ----
const MAT_CONC = M(0xb9bbb8), MAT_CONC_C = M(0x8e908d);
const FOSSA = new THREE.Group(); add(FOSSA);
const pf = (x0, x1, y0, y1, z0, z1) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), [MAT_CONC, MAT_CONC, MAT_CONC, MAT_CONC, MAT_CONC_C, MAT_CONC])); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); FOSSA.add(m); return m; };
const F_PAREDES = [pf(F0, F1, FY0, FY0 + EPF, FZ, 0), pf(F0, F1, FY0, 0, FZ, FZ + EPF), pf(F0, F0 + EPF, FY0, 0, FZ, 0), pf(F1 - EPF, F1, FY0, 0, FZ, 0)];
const F_LAJE = new THREE.Group(); add(F_LAJE);
{ const l = sombra(new THREE.Mesh(new THREE.BoxGeometry(F1 - F0 + .1, .14, -FZ + .05), [MAT_CONC, MAT_CONC, MAT_CONC, MAT_CONC, MAT_CONC_C, MAT_CONC])); l.position.set((F0 + F1) / 2, -.07, FZ / 2); F_LAJE.add(l);
  [-1.5, .35].forEach(x => { const t = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .1, 24), M(0x9a9c99))); t.position.set(x, .05, -.8); F_LAJE.add(t); const a = sombra(new THREE.Mesh(new THREE.TorusGeometry(.1, .02, 6, 12), M(0x6d6f6c))); a.rotation.x = Math.PI / 2; a.position.set(x, .11, -.8); F_LAJE.add(a); }); }
const TAMPA_F = F_LAJE.children[3], ARO_F = F_LAJE.children[4];
// líquido em três camadas (lodo, água do meio, gordura) e esgoto bruto do buraco (fala 0–1)
const IZ0 = FZ + EPF + .01, IZ1 = -.02;
const camada = c => { const m = add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, IZ1 - IZ0), new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: .9, roughness: .5 }))); m.position.z = (IZ0 + IZ1) / 2; return m; };
const LODO = camada(0x4a3218), MEIO = camada(0x8a7a52), GORD = camada(0xd9c27a), BRUTO = camada(0x6e5a30);
MEIO.material.opacity = .72;
// ---- filtro anaeróbio: tanque com pedra britada ----
const FILTRO = new THREE.Group(); add(FILTRO);
const pg = (x0, x1, y0, y1, z0, z1) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), [MAT_CONC, MAT_CONC, MAT_CONC, MAT_CONC, MAT_CONC_C, MAT_CONC])); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); FILTRO.add(m); return m; };
pg(G0, G1, GY0, GY0 + EPF, FZ, 0); pg(G0, G1, GY0, 0, FZ, FZ + EPF); pg(G0, G0 + EPF, GY0, 0, FZ, 0); pg(G1 - EPF, G1, GY0, 0, FZ, 0);
pg(G0, G1, -.12, 0, FZ, 0).position.z = FZ / 2;
const FUNDO_FALSO = pg(G0 + EPF, G1 - EPF, GY0 + .35, GY0 + .4, FZ + EPF, -.02); FUNDO_FALSO.material = M(0x6d6f6c);
const AGUA_G = add(new THREE.Mesh(new THREE.BoxGeometry(G1 - G0 - 2 * EPF, 1, IZ1 - IZ0), new THREE.MeshStandardMaterial({ color: 0x9a8a5a, transparent: true, opacity: .55, roughness: .3 }))); AGUA_G.position.set((G0 + G1) / 2, 0, (IZ0 + IZ1) / 2);
const PEDRAS = []; { const MP = [M(0x8d9094), M(0x7a7d82), M(0xa2a5a8)];
  for (let k = 0; k < 120; k++) { const p = sombra(new THREE.Mesh(new THREE.DodecahedronGeometry(.075 + hs(k) * .05, 0), MP[k % 3]));
    p.userData.alvo = V(G0 + EPF + .08 + hs(k + 1) * (G1 - G0 - 2 * EPF - .16), GY0 + .48 + hs(k + 2) * 1.3, FZ + EPF + .08 + hs(k + 3) * (-FZ - EPF - .14)); p.rotation.set(hs(k) * 6, hs(k + 4) * 6, 0); PEDRAS.push(add(p)); } }
// ---- sumidouro: meio cilindro de tijolo vazado, fundo de pedra ----
const SUMID = new THREE.Group(); SUMID.position.set(SX, 0, -.0); add(SUMID);
const vazC = document.createElement('canvas'); vazC.width = 256; vazC.height = 512; { const x = vazC.getContext('2d'); x.fillStyle = '#3a2616'; x.fillRect(0, 0, 256, 512);
  for (let r = 0; r < 16; r++) for (let c = 0; c < 4; c++) { if ((r + c) % 3 === 0) continue; x.fillStyle = ['#b5532f', '#c2603a', '#a94a2a'][(r + c) % 3]; x.fillRect(c * 64 + (r % 2) * 32 - 30, r * 32 + 3, 58, 26); } }
{ const tv = tex(vazC, 3, 3); const p = new THREE.Mesh(new THREE.CylinderGeometry(SR - .02, SR - .02, -SY0 - .3, 32, 1, true, Math.PI / 2, Math.PI), new THREE.MeshStandardMaterial({ map: tv, side: THREE.DoubleSide, roughness: 1 }));
  p.position.y = (SY0 + .3) / 2 - .15; SUMID.add(p);
  const ped = []; for (let k = 0; k < 40; k++) { const s = sombra(new THREE.Mesh(new THREE.DodecahedronGeometry(.09 + hs(k + 60) * .05, 0), M([0x8d9094, 0x7a7d82][k % 2]))); const a = Math.PI * (.55 + hs(k + 61) * .9);
    s.position.set(Math.sin(a) * hs(k + 62) * (SR - .12), SY0 + .1 + hs(k + 63) * .25, Math.cos(a) * hs(k + 62) * (SR - .12)); SUMID.add(s); }
  const tp = sombra(new THREE.Mesh(new THREE.CylinderGeometry(SR + .05, SR + .05, .14, 32, 1, false, Math.PI / 2, Math.PI), MAT_CONC)); tp.position.y = -.07; SUMID.add(tp);
  const ar = new THREE.Mesh(new THREE.CircleGeometry(SR - .03, 32, 0, Math.PI), M(0x3a2616)); ar.rotation.x = -Math.PI / 2; ar.rotation.z = Math.PI; ar.position.y = SY0 + .02; SUMID.add(ar); }
const AGUA_S = add(new THREE.Mesh(new THREE.CylinderGeometry(SR - .08, SR - .08, 1, 32, 1, false, Math.PI / 2, Math.PI), new THREE.MeshStandardMaterial({ color: 0x7fa0a8, transparent: true, opacity: .6, roughness: .2 }))); AGUA_S.position.x = SX;
// ---- canos (PVC translúcido) e respiro ----
const MAT_CANO = new THREE.MeshStandardMaterial({ color: 0xf2f2ee, transparent: true, opacity: .45, roughness: .3, depthWrite: false });
const trecho = pts => { const c = new THREE.CurvePath(); for (let k = 1; k < pts.length; k++) c.add(new THREE.LineCurve3(pts[k - 1], pts[k])); return c; };
const NTUB = 120, RAD = 10;
const cano = (pts, r, mat) => add(new THREE.Mesh(new THREE.TubeGeometry(trecho(pts), NTUB, r, RAD, false), mat));
const cresce = (m, f) => { m.visible = f > .005; m.geometry.setDrawRange(0, Math.floor(cl(f) * NTUB) * RAD * 6); };
const CANO_ENT = cano(P_ENT, .07, MAT_CANO), CANO_ENT0 = cano(P_ENT.slice(0, 3).concat([V(F0 + .1, Y_ENT - .05, ZT)]), .07, MAT_CANO);
const CANO_SAI = cano(P_SAI, .07, MAT_CANO), CANO_GS = cano(P_GS, .07, MAT_CANO);
const MAT_RESP = M(0xf0f0ec, { roughness: .45, flatShading: false });
const XRP = -1.55, TOPO_R = 4.3;
const RESP = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 1, 14), MAT_RESP)); add(RESP);
const CHAPEU = sombra(new THREE.Mesh(new THREE.ConeGeometry(.2, .18, 14), M(0x9aa0a6))); add(CHAPEU);
// ---- casa cortada com banheiro ----
const MAT_PINT = M(0xf1e7d2, { roughness: .9 });
const azC = document.createElement('canvas'); azC.width = azC.height = 256; { const x = azC.getContext('2d'); x.fillStyle = '#9fb6bf'; x.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { x.fillStyle = (r + c) % 2 ? '#e4f1f5' : '#f2f9fb'; x.fillRect(c * 64 + 2, r * 64 + 2, 60, 60); } }
const MAT_AZ = new THREE.MeshStandardMaterial({ map: tex(azC, 3, 2), roughness: .35 }), MAT_CORTE = M(0xb35c3a);
const HX0 = -7.6, HX1 = -4.3, HZ = -2.6, HH = 2.5;
box(HX0, HX1, 0, .08, HZ, 0, M(0xd8c7ad, { roughness: .5 }));
box(HX0, HX1, .08, HH, HZ, HZ + .15, [MAT_PINT, MAT_PINT, MAT_PINT, MAT_PINT, MAT_AZ, MAT_PINT]);
box(HX0, HX0 + .15, .08, HH, HZ, 0, [MAT_PINT, MAT_AZ, MAT_PINT, MAT_PINT, MAT_CORTE, MAT_PINT]);
box(HX1 - .15, HX1, .08, HH, HZ, 0, [MAT_AZ, MAT_PINT, MAT_PINT, MAT_PINT, MAT_CORTE, MAT_PINT]);
box(HX0 - .1, HX1 + .1, HH, HH + .2, HZ - .05, .05, [M(0xc9c9c4), M(0xc9c9c4), M(0xa9aaa6), M(0xc9c9c4), M(0x9c9e9c), M(0xc9c9c4)]);
const telhC = document.createElement('canvas'); telhC.width = 256; telhC.height = 256; { const x = telhC.getContext('2d'); for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const g = x.createLinearGradient(c * 32, 0, c * 32 + 32, 0); g.addColorStop(0, '#9e3d22'); g.addColorStop(.5, '#cf6a3e'); g.addColorStop(1, '#a8452a'); x.fillStyle = g; x.fillRect(c * 32, r * 32, 32, 30); } }
{ const sh = new THREE.Shape([P2(HX0 - .35, 0), P2(HX1 + .35, 0), P2((HX0 + HX1) / 2, 1.15)]); const g = new THREE.ExtrudeGeometry(sh, { depth: -HZ + .1, bevelEnabled: false });
  const tl = new THREE.Mesh(g, [M(0x8a5a3a), new THREE.MeshStandardMaterial({ map: tex(telhC, 2, 1), roughness: .8 })]); tl.position.set(0, HH + .2, HZ - .05); add(tl); }
const CER = new THREE.MeshStandardMaterial({ color: 0xf7f7f4, roughness: .2 });
{ const b = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.24, .17, .42, 20), CER)); b.position.set(XV, .29, -.55); add(b);
  const s = sombra(new THREE.Mesh(new THREE.TorusGeometry(.2, .04, 8, 20), CER)); s.rotation.x = Math.PI / 2; s.position.set(XV, .52, -.55); add(s);
  const c = sombra(new THREE.Mesh(new THREE.BoxGeometry(.45, .55, .2), CER)); c.position.set(XV, .75, -.85); add(c); }
const RALO = add(new THREE.Mesh(new THREE.CircleGeometry(.12, 16), M(0x55595d))); RALO.rotation.x = -Math.PI / 2; RALO.position.set(-6.6, .085, -.8);
box(-6.9, -6.3, .08, .1, -1.1, -.5, M(0x8fc6dd, { roughness: .3 }));
// ---- caminhão limpa-fossa ----
const CAMINHAO = new THREE.Group(); add(CAMINHAO);
{ const cab = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.2, 1.5), M(0xe8eef2))); cab.position.set(-1.6, 1.0, 0); CAMINHAO.add(cab);
  const vid = new THREE.Mesh(new THREE.BoxGeometry(.05, .5, 1.3), M(0x2a4a6a, { emissive: 0x18324a, emissiveIntensity: .4 })); vid.position.set(-2.16, 1.25, 0); CAMINHAO.add(vid);
  const ch = sombra(new THREE.Mesh(new THREE.BoxGeometry(4.2, .25, 1.4), M(0x3a3d42))); ch.position.set(0, .45, 0); CAMINHAO.add(ch);
  const tq = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.72, .72, 2.9, 24), M(0xf0a21f, { roughness: .4 }))); tq.rotation.z = Math.PI / 2; tq.position.set(.6, 1.3, 0); CAMINHAO.add(tq);
  const fx2 = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.74, .74, .1, 24), M(0x3a3d42))); fx2.rotation.z = Math.PI / 2; fx2.position.set(1.05, 1.3, 0); CAMINHAO.add(fx2);
  [-1.5, .2, 1.4].forEach(x => [-.72, .72].forEach(z => { const r = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.33, .33, .22, 16), M(0x1e1f22))); r.rotation.x = Math.PI / 2; r.position.set(x, .33, z); CAMINHAO.add(r); }));
  const bob = sombra(new THREE.Mesh(new THREE.TorusGeometry(.25, .08, 8, 16), M(0x2b2d30))); bob.position.set(2.15, 1.1, .3); bob.rotation.y = Math.PI / 2; CAMINHAO.add(bob); }
const MANG = add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, 0, 0), V(1, 1, 0)]), 30, .06, 8, false), M(0x2b2d30)));
// ---- partículas ----
const gota = (c, r) => add(new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .3, roughness: .4 })));
const SUJ = [...Array(40)].map((_, k) => gota(k % 3 ? 0x6b5226 : 0x8a6a2e, .045));     // esgoto bruto
const LIMPA = [...Array(30)].map(() => gota(0x8fb0b8, .04));                            // água mais limpa
const GAS = [...Array(40)].map((_, k) => add(new THREE.Mesh(new THREE.SphereGeometry(.07 + hs(k) * .07, 8, 6), new THREE.MeshBasicMaterial({ color: k % 2 ? 0x9cc23a : 0x7fa12c, transparent: true, opacity: .55, depthWrite: false }))));
const BACT = [...Array(26)].map((_, k) => { const m = add(new THREE.Mesh(new THREE.CapsuleGeometry(.03, .08, 3, 6), new THREE.MeshStandardMaterial({ color: k % 2 ? 0x7be04a : 0xc05ae0, emissive: k % 2 ? 0x3a9a1a : 0x7a2aa0, emissiveIntensity: .7 }))); return m; });
const BOLHAS = [...Array(16)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.04, 8, 6), new THREE.MeshStandardMaterial({ color: 0xe6f2d0, transparent: true, opacity: .8 }))));
const BRILHOS = [...Array(12)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.08, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
const POCA = add(new THREE.Mesh(new THREE.CircleGeometry(1, 32), new THREE.MeshStandardMaterial({ color: 0x6e5a30, transparent: true, opacity: .85, roughness: .1 }))); POCA.rotation.x = -Math.PI / 2; POCA.position.set(-.6, .012, -.9);
// ---- cenário ----
const arvore = (x, z, k, e = 1) => { const g = new THREE.Group(); g.position.set(x, 0, z);
  const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.14, .2, 1.3, 7), M(0x7a5532))); tr.position.y = .65; g.add(tr);
  if (k % 4 === 0) { [0, 1, 2].forEach(q => { const c = sombra(new THREE.Mesh(new THREE.ConeGeometry(1.1 - q * .25, 1.4, 8), M(0x2f7a3a))); c.position.y = 1.5 + q * .7; g.add(c); }); }
  else { [0, 1, 2].forEach(q => { const co = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.75 + hs(k + q) * .35, 1), M([0x58a83c, 0x6cbb44, 0x4c9a38][(k + q) % 3]))); co.position.set((q - 1) * .45, 1.9 + (q === 1 ? .45 : 0), hs(k * 3 + q) * .3); g.add(co); }); }
  g.scale.setScalar(e * (1.1 + hs(k + 5) * .7)); g.rotation.y = hs(k) * 6; add(g); };
for (let k = 0; k < 28; k++) arvore((hs(k) - .5) * 40, -7 - hs(k + 9) * 18, k);
for (let k = 0; k < 14; k++) { const a = Math.PI + (k / 13 - .5) * 2.6, r = 62 + hs(k + 2) * 10; const m = new THREE.Mesh(new THREE.ConeGeometry(9 + hs(k) * 7, 10 + hs(k + 1) * 9, 6), M(k % 2 ? 0x9fb8c9 : 0x8faabd)); m.position.set(Math.sin(a) * r, 4, Math.cos(a) * r); add(m); }
for (let k = 0; k < 24; k++) { const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.1, .8, .1), M(0xb08a5c))); p.position.set(-9 + k, .4, -5.5); add(p); }
[.35, .65].forEach(y => { const t = sombra(new THREE.Mesh(new THREE.BoxGeometry(24, .07, .05), M(0xc29a68))); t.position.set(2.5, y, -5.5); add(t); });
const NUVENS = [...Array(7)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 5; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1 + hs(k * 7 + q) * .8, 1), M(0xffffff, { roughness: 1 })); b.position.set(q * 1.3 - 2.6, hs(k + q) * .6, hs(q * 3 + k) * .8); g.add(b); }
  g.position.set(-25 + k * 8, 15 + hs(k) * 4, -24 - hs(k + 4) * 8); add(g); return g; });
