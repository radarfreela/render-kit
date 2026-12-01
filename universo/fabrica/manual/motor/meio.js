// ---------- MOTOR DO CARRO (cena escrita à mão, 01/12) · oficina escura com lâmpada pendurada; motor em corte de 3/4 (quadrante x>0, z>0 aberto) ----------
chao.visible = false;
// rótulo extra: "pistão" na fala 1 (além de "cilindro", que vem do extra.json)
{ const a = INI[1][0], b = INI[2][0]; for (let j = a; j < b; j++) if (norm(PAL[j][0]) === 'pistao') REV.add(j); }
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const box = (x0, x1, y0, y1, z0, z1, mat, g = MUNDO) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.add(m); return m; };
const tex = (cv, rx, ry) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
// ---- MUNDO DESTE VÍDEO: oficina à noite, parede de madeira perfurada, lâmpada quente ----
const FUNDO = 0x1a140f; S.background = new THREE.Color(FUNDO); S.fog = new THREE.Fog(FUNDO, 14, 40); CEU.setHex(FUNDO);
R.toneMappingExposure = 1.18; hemi.color.setHex(0xffd9b0); hemi.groundColor.setHex(0x2a1e14); hemi.intensity = .55;
sol.color.setHex(0xffcf98); sol.intensity = 2.0; sol.position.set(-2.5, 9, 6.5);
const LAMPADA = new THREE.PointLight(0xffb060, 26, 16, 1.5); LAMPADA.position.set(.6, 4.6, 1.6); S.add(LAMPADA);
const YC = -1.75;                                               // piso da oficina
{ const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'); x.fillStyle = '#4a443d'; x.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 9; k++) { x.fillStyle = `rgba(20,16,12,${.12 + hs(k) * .2})`; x.beginPath(); x.ellipse(hs(k + 3) * 256, hs(k + 7) * 256, 18 + hs(k + 1) * 40, 10 + hs(k + 2) * 25, hs(k) * 3, 0, 7); x.fill(); }
  x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 3; x.strokeRect(0, 0, 256, 256);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), new THREE.MeshStandardMaterial({ map: tex(cv, 12, 8), roughness: .85 })); p.rotation.x = -Math.PI / 2; p.position.y = YC; p.receiveShadow = true; add(p); }
const ZP = -4.2;
{ const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x = cv.getContext('2d'); x.fillStyle = '#7a5634'; x.fillRect(0, 0, 128, 128);
  x.fillStyle = '#3a2614'; for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { x.beginPath(); x.arc(8 + c * 16, 8 + r * 16, 2.6, 0, 7); x.fill(); }
  const p = new THREE.Mesh(new THREE.PlaneGeometry(40, 14), new THREE.MeshStandardMaterial({ map: tex(cv, 40, 14), roughness: .9 })); p.position.set(0, YC + 7, ZP); p.receiveShadow = true; add(p); }
// ferramentas penduradas na parede
const FERRO = M(0x9aa1a8, { metalness: .6, roughness: .35 });
[[-2.6, 2.4, .5], [-1.9, 2.6, -.3], [-1.3, 2.3, .2], [1.4, 2.5, -.4], [2.1, 2.3, .3], [2.8, 2.6, 0]].forEach(([x, y, r], k) => {
  const g = new THREE.Group(); g.position.set(x, y, ZP + .08); g.rotation.z = r; add(g); box(-.06, .06, -.55, .55, 0, .05, FERRO, g);
  const c = new THREE.Mesh(new THREE.TorusGeometry(.14, .045, 6, 12, 4.6), FERRO); c.position.y = .62; g.add(c); });
{ const g = new THREE.Group(); g.position.set(3.4, YC, -3.1); add(g); box(-.8, .8, 0, 2.2, -.5, .5, M(0xc0281e, { roughness: .45 }), g);   // armário vermelho de ferramentas
  for (let k = 0; k < 5; k++) box(-.72, .72, .2 + k * .4, .5 + k * .4, .5, .53, M(0x8e1c15), g); }
for (let k = 0; k < 3; k++) { const p = sombra(new THREE.Mesh(new THREE.TorusGeometry(.5, .24, 10, 24), M(0x1d1d1f, { roughness: .9 }))); p.rotation.x = Math.PI / 2; p.position.set(-3.4, YC + .24 + k * .48, -3.0); add(p); }   // pneus empilhados
{ const fio = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 3, 6), M(0x111111)); fio.position.set(.6, 6.4, 1.6); add(fio);
  const cup = new THREE.Mesh(new THREE.ConeGeometry(.5, .45, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0x2c4a3a, side: THREE.DoubleSide, roughness: .5 })); cup.position.set(.6, 4.95, 1.6); add(cup);
  const bulbo = new THREE.Mesh(new THREE.SphereGeometry(.16, 14, 10), new THREE.MeshBasicMaterial({ color: 0xfff0c0 })); bulbo.position.set(.6, 4.72, 1.6); add(bulbo); }
// ---- carro (falas 0 e 9) ----
const CARRO = new THREE.Group(); add(CARRO);
const MAT_CARRO = M(0x1f8f86, { roughness: .35, metalness: .25 }), VIDRO = M(0x1c2630, { roughness: .1, metalness: .4 }), PNEU = M(0x161616, { roughness: .9 }), ARO = M(0xc8ccd0, { metalness: .7, roughness: .3 });
box(-1.65, 1.65, .28, .86, -.78, .78, MAT_CARRO, CARRO);
{ const sh = new THREE.Shape([new THREE.Vector2(-1.05, 0), new THREE.Vector2(.75, 0), new THREE.Vector2(.35, .52), new THREE.Vector2(-.8, .52)]); const g = new THREE.ExtrudeGeometry(sh, { depth: 1.4, bevelEnabled: false }); g.translate(0, 0, -.7);
  const c = sombra(new THREE.Mesh(g, MAT_CARRO)); c.position.y = .86; CARRO.add(c); const v = new THREE.Mesh(g, VIDRO); v.scale.set(.94, .86, 1.02); v.position.set(-.04, .88, 0); CARRO.add(v); }
[[1.66, .62, .5], [1.66, .62, -.5]].forEach(([x, y, z]) => { const f = new THREE.Mesh(new THREE.BoxGeometry(.04, .14, .3), new THREE.MeshBasicMaterial({ color: 0xfff3c0 })); f.position.set(x, y, z); CARRO.add(f); });
[[-1.66, .62, .5], [-1.66, .62, -.5]].forEach(([x, y, z]) => { const f = new THREE.Mesh(new THREE.BoxGeometry(.04, .12, .3), new THREE.MeshBasicMaterial({ color: 0xff3020 })); f.position.set(x, y, z); CARRO.add(f); });
const RODAS_C = [[1.05, .78], [1.05, -.78], [-1.05, .78], [-1.05, -.78]].map(([x, z]) => { const g = new THREE.Group(); g.position.set(x, .34, z); CARRO.add(g);
  const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.34, .34, .24, 20), PNEU)); p.rotation.x = Math.PI / 2; g.add(p);
  const a = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .26, 6), ARO); a.rotation.x = Math.PI / 2; g.add(a); return g; });
// ---- motor: corte de 3/4 (falta o quadrante x>0, z>0) ----
const TH0 = Math.PI / 2, THL = Math.PI * 1.5;
const MAT_BLOCO = new THREE.MeshStandardMaterial({ color: 0x6f747a, metalness: .55, roughness: .45, side: THREE.DoubleSide }), MAT_CORTE = M(0xb7aa8f, { roughness: .6 });
const MAT_CAB = new THREE.MeshStandardMaterial({ color: 0x8c949c, metalness: .6, roughness: .35, side: THREE.DoubleSide });
const tubo = (ri, ro, y0, y1, mat, corte, g) => { const h = y1 - y0, ym = (y0 + y1) / 2, o = new THREE.Group();
  const a = new THREE.Mesh(new THREE.CylinderGeometry(ro, ro, h, 40, 1, true, TH0, THL), mat); a.position.y = ym; a.castShadow = a.receiveShadow = true; o.add(a);
  if (ri > 0) { const b = new THREE.Mesh(new THREE.CylinderGeometry(ri, ri, h, 40, 1, true, TH0, THL), mat); b.position.y = ym; b.receiveShadow = true; o.add(b); }
  [y0, y1].forEach(y => { const r = new THREE.Mesh(new THREE.RingGeometry(Math.max(ri, .001), ro, 40, 1, 0, THL), corte); r.rotation.x = -Math.PI / 2; r.position.y = y; o.add(r); });
  const c1 = new THREE.Mesh(new THREE.PlaneGeometry(ro - ri, h), corte); c1.position.set((ri + ro) / 2, ym, 0); o.add(c1);
  const c2 = new THREE.Mesh(new THREE.PlaneGeometry(ro - ri, h), corte); c2.rotation.y = Math.PI / 2; c2.position.set(0, ym, (ri + ro) / 2); o.add(c2);
  g.add(o); return o; };
MAT_CORTE.side = THREE.DoubleSide;
const RB = .38, LB = 1.15, YCAB = 2.0;                          // raio do virabrequim, biela, fundo do cabeçote
const yPino = th => RB * Math.cos(th) + Math.sqrt(LB * LB - (RB * Math.sin(th)) ** 2);
const MAT_PIST = M(0xd6d9dc, { metalness: .7, roughness: .25, flatShading: false }), MAT_BIELA = M(0x9aa3ab, { metalness: .7, roughness: .3 });
const MAT_VALV_A = M(0x5aa8ff, { metalness: .5, roughness: .3 }), MAT_VALV_E = M(0xff8a4a, { metalness: .5, roughness: .3 });
const MAT_VIRA = M(0xb08a3a, { metalness: .7, roughness: .3 });
const MAT_AGUA_C = new THREE.MeshStandardMaterial({ color: 0x3a9cff, transparent: true, opacity: .26, roughness: .1, side: THREE.DoubleSide, emissive: 0x1a5aaa, emissiveIntensity: .35, depthWrite: false });
const unidade = () => { const g = new THREE.Group(); const U = { g };
  U.cil = tubo(.45, .6, .45, YCAB, MAT_BLOCO, MAT_CORTE, g);
  U.cab = tubo(0, .64, YCAB, YCAB + .38, MAT_CAB, MAT_CORTE, g);
  U.jaq = tubo(.62, .74, .55, YCAB - .05, MAT_AGUA_C, MAT_AGUA_C, g); U.jaq.visible = false;
  U.pist = new THREE.Group(); g.add(U.pist);
  { const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.43, .43, .5, 32), MAT_PIST)); U.pist.add(p);
    [.17, .09].forEach(y => { const r = new THREE.Mesh(new THREE.TorusGeometry(.432, .014, 6, 32), M(0x2a2c30)); r.rotation.x = Math.PI / 2; r.position.y = y; U.pist.add(r); }); }
  U.biela = sombra(new THREE.Mesh(new THREE.BoxGeometry(.12, LB, .14), MAT_BIELA)); g.add(U.biela);
  U.vira = new THREE.Group(); g.add(U.vira);
  { [-.2, .2].forEach(x => { const w = sombra(new THREE.Mesh(new THREE.BoxGeometry(.08, RB + .5, .42), MAT_VIRA)); w.position.set(x, (RB - .5) / 2 + .02, 0); U.vira.add(w); });
    const pn = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, .48, 14), MAT_VIRA)); pn.rotation.z = Math.PI / 2; pn.position.y = RB; U.vira.add(pn); }
  // válvulas: admissão (azul, z<0) e escape (laranja, z>0)
  U.va = new THREE.Group(); U.ve = new THREE.Group(); [[U.va, -.24, MAT_VALV_A], [U.ve, .24, MAT_VALV_E]].forEach(([v, z, m]) => { v.position.set(0, YCAB, z); g.add(v);
    const h = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .62, 8), m)); h.position.y = .3; v.add(h); const d = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.13, .07, .05, 18), m)); d.position.y = .02; v.add(d); });
  // dutos de admissão e escape
  U.dutoA = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, YCAB + .2, -.24), V(0, YCAB + .5, -.5), V(0, YCAB + .7, -1.1)]), 16, .12, 10), M(0x3d6fa8, { roughness: .4 })); g.add(U.dutoA);
  U.dutoE = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, YCAB + .2, .24), V(0, YCAB + .5, .5), V(0, YCAB + .7, 1.1)]), 16, .12, 10), M(0x8a4a2a, { roughness: .4 })); g.add(U.dutoE);
  // vela
  U.vela = new THREE.Group(); U.vela.position.set(-.22, YCAB, 0); g.add(U.vela);
  { const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .5, 12), M(0xf2efe6, { roughness: .3 }))); c.position.y = .62; U.vela.add(c);
    const hx = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.11, .11, .14, 6), FERRO)); hx.position.y = .38; U.vela.add(hx);
    const e = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, .14, 6), FERRO); e.position.y = -.04; U.vela.add(e); }
  U.faisca = new THREE.Mesh(new THREE.OctahedronGeometry(.09, 0), new THREE.MeshBasicMaterial({ color: 0xbfe4ff })); U.faisca.position.set(-.22, YCAB - .12, 0); g.add(U.faisca);
  U.fogo = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, 1, 28), new THREE.MeshBasicMaterial({ color: 0xff8a1a, transparent: true, opacity: .8, depthWrite: false })); g.add(U.fogo);
  U.luz = new THREE.PointLight(0xff8a2a, 0, 4, 1.6); U.luz.position.set(.2, YCAB - .2, .3); g.add(U.luz);
  return U; };
const UN = [unidade(), unidade(), unidade(), unidade()]; UN.forEach(u => add(u.g));
const X4 = [-1.875, -.625, .625, 1.875], CIC = [0, 3 * Math.PI, Math.PI, 2 * Math.PI];   // ordem de ignição 1-3-4-2
// cárter aberto na frente + eixo + suporte
const CARTER = new THREE.Group(); add(CARTER);
box(-1, 1, -.85, -.79, -.62, .62, MAT_BLOCO, CARTER); box(-1, 1, -.85, .45, -.68, -.62, MAT_BLOCO, CARTER);
const EIXO = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.11, .11, 1, 16), MAT_VIRA)); EIXO.rotation.z = Math.PI / 2; add(EIXO);
const SUPORTE = new THREE.Group(); add(SUPORTE);
{ const am = M(0xe0b020, { roughness: .4, metalness: .3 }); box(-.12, .12, YC, -.85, -.12, .12, am, SUPORTE); box(-1.4, 1.4, YC, YC + .1, -.5, .5, am, SUPORTE); }
// roda do carro presa na ponta do eixo
const RODA = new THREE.Group(); add(RODA);
{ const p = sombra(new THREE.Mesh(new THREE.TorusGeometry(.6, .24, 12, 28), PNEU)); p.rotation.y = Math.PI / 2; RODA.add(p);
  const a = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .16, 6), ARO)); a.rotation.z = Math.PI / 2; RODA.add(a);
  for (let k = 0; k < 5; k++) { const r = new THREE.Mesh(new THREE.BoxGeometry(.18, .7, .12), M(0x6a7076, { metalness: .6 })); r.rotation.x = k / 5 * Math.PI * 2; RODA.add(r); }
  const m = new THREE.Mesh(new THREE.BoxGeometry(.2, .42, .1), new THREE.MeshBasicMaterial({ color: 0xffd21f })); m.position.set(-.05, .45, 0); RODA.add(m); }
// radiador + mangueiras + ventoinha
const RAD = new THREE.Group(); RAD.position.set(-3.5, 0, 0); add(RAD);
{ box(-.12, .12, -.4, 2.6, -1.1, 1.1, M(0x2a2d31, { metalness: .5 }), RAD);
  for (let k = 0; k < 16; k++) box(-.16, -.12, -.3, 2.5, -1.0 + k * .133, -.98 + k * .133, M(0xb5bcc3, { metalness: .7, roughness: .3 }), RAD);
  box(-.14, .14, 2.5, 2.75, -1.15, 1.15, M(0x3a3d42), RAD); box(-.14, .14, -.55, -.3, -1.15, 1.15, M(0x3a3d42), RAD); }
const VENT = new THREE.Group(); VENT.position.set(-3.05, 1.1, 0); add(VENT);
for (let k = 0; k < 5; k++) { const p = new THREE.Mesh(new THREE.BoxGeometry(.04, .75, .2), M(0x222428)); p.position.y = .38; const h = new THREE.Group(); h.rotation.x = k / 5 * Math.PI * 2; h.add(p); VENT.add(h); }
const MANG = M(0x2b2b2e, { roughness: .8 });
const MANG_SUP = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-2.45, 1.75, -.72), V(-3.0, 2.3, -.72), V(-3.4, 2.4, -.72)]), 16, .1, 8), MANG); add(MANG_SUP);
const MANG_INF = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-3.4, -.2, -.72), V(-3.0, -.1, -.72), V(-2.45, .75, -.72)]), 16, .1, 8), MANG); add(MANG_INF);
// ---- partículas ----
const bola = (n, r, mat, o = 0) => [...Array(n)].map((_, k) => add(new THREE.Mesh(new THREE.SphereGeometry(r * (.7 + hs(k + o) * .6), 8, 6), mat)));
const MAT_AR = new THREE.MeshBasicMaterial({ color: 0x8fd0ff }), MAT_GAS = new THREE.MeshBasicMaterial({ color: 0xffd23a });
const MAT_FUMACA = new THREE.MeshStandardMaterial({ color: 0xa4a8ad, transparent: true, opacity: .6, roughness: 1, depthWrite: false });
const MAT_CALOR = new THREE.MeshBasicMaterial({ color: 0xff6a1a, transparent: true, opacity: .8 });
const MAT_QUENTE = new THREE.MeshBasicMaterial({ color: 0xff5a2a }), MAT_FRIA = new THREE.MeshBasicMaterial({ color: 0x4ab0ff });
const AR = bola(34, .05, MAT_AR, 1), GAS = bola(16, .04, MAT_GAS, 50), FUM = bola(40, .06, MAT_FUMACA, 90), CALOR = bola(40, .07, MAT_CALOR, 140);
const AGUA_P = [...Array(60)].map((_, k) => add(new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), MAT_FRIA)));
const POEIRA = bola(24, .09, new THREE.MeshStandardMaterial({ color: 0x8a7a66, transparent: true, opacity: .6 }), 200);
const LINHAS = [...Array(10)].map(() => add(new THREE.Mesh(new THREE.BoxGeometry(.9, .03, .03), new THREE.MeshBasicMaterial({ color: 0xfff2d0, transparent: true, opacity: .7 }))));
const BRILHOS = [...Array(12)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.08, 0), new THREE.MeshBasicMaterial({ color: 0xfff6c0 }))));
const NUVENS = [];
