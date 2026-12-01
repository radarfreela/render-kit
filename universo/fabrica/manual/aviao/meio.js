// ---------- AVIÃO (cena escrita à mão, 30/11) · avião branco cortado ao meio (lado +z aberto), entardecer sobre as nuvens ----------
chao.visible = false;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const P2 = (x, y) => new THREE.Vector2(x, y);
const box = (x0, x1, y0, y1, z0, z1, mat, g = MUNDO) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.add(m); return m; };
const tex = (cv, rx, ry) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
const trecho = pts => { const c = new THREE.CurvePath(); for (let k = 1; k < pts.length; k++) c.add(new THREE.LineCurve3(pts[k - 1], pts[k])); return c; };
// céu em degradê (domo) — cada vídeo com o seu
const ceuDomo = (paradas, nevoa) => { const g = new THREE.SphereGeometry(170, 40, 20), p = g.attributes.position, cs = [], c = new THREE.Color(), a = new THREE.Color();
  for (let k = 0; k < p.count; k++) { const y = p.getY(k) / 170; let j = 0; while (j < paradas.length - 2 && y > paradas[j + 1][0]) j++; const [y0, h0] = paradas[j], [y1, h1] = paradas[j + 1];
    c.setHex(h0).lerp(a.setHex(h1), cl((y - y0) / (y1 - y0))); cs.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3));
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })); m.renderOrder = -10; S.add(m);
  S.fog.color.setHex(nevoa); CEU.setHex(nevoa); S.background.setHex(nevoa); return m; };
// ---- MUNDO DESTE VÍDEO: céu de entardecer, mar de nuvens rosadas lá embaixo ----
ceuDomo([[-1, 0xf0b090], [-.05, 0xf0b090], [.04, 0xffb36a], [.15, 0xff8a6a], [.35, 0xc86a9a], [.65, 0x5a4a9a], [1, 0x23285a]], 0xf2a882);
sol.color.setHex(0xffb878); sol.intensity = 2.6; sol.position.set(14, 6, 9); hemi.color.setHex(0xffd6c0); hemi.groundColor.setHex(0x8a6a8a); hemi.intensity = 1.0;
R.toneMappingExposure = 1.06; S.fog.near = 40; S.fog.far = 150;
Object.assign(sol.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 }); sol.shadow.camera.updateProjectionMatrix();
{ const g = new THREE.Mesh(new THREE.CircleGeometry(7, 32), new THREE.MeshBasicMaterial({ color: 0xffe0a0, fog: false, transparent: true, opacity: .9 })); g.position.set(120, 14, -90); g.lookAt(0, 0, 0); S.add(g); }
// ---- chão (decolagem e pouso): pista, grama ao entardecer, luzes ----
const CHAO = new THREE.Group(); add(CHAO);
const YP = -1.62;                                         // topo da pista quando no chão
{ const gr = new THREE.Mesh(new THREE.PlaneGeometry(400, 200), M(0x6f7a46, { roughness: 1 })); gr.rotation.x = -Math.PI / 2; gr.position.y = YP - .02; gr.receiveShadow = true; CHAO.add(gr);
  const p = new THREE.Mesh(new THREE.BoxGeometry(400, .04, 8), M(0x3d3f45, { roughness: .9 })); p.position.y = YP - .02; p.receiveShadow = true; CHAO.add(p); }
const FAIXAS = [...Array(30)].map((_, k) => { const m = new THREE.Mesh(new THREE.BoxGeometry(3, .05, .3), M(0xf4f1e6)); m.position.set(-60 + k * 4, YP, 0); CHAO.add(m); return m; });
const LUZES = [...Array(40)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.12, 8, 6), new THREE.MeshBasicMaterial({ color: k % 2 ? 0xffe08a : 0x9ad0ff })); m.position.set(-80 + (k >> 1) * 8, YP + .1, k % 2 ? 4.4 : -4.4); CHAO.add(m); return m; });
{ const tw = new THREE.Group(); tw.position.set(-18, YP, -22); CHAO.add(tw); const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.6, .9, 8, 10), M(0xd8d2c6))); c.position.y = 4; tw.add(c);
  const t = sombra(new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.3, 1.4, 10), new THREE.MeshStandardMaterial({ color: 0x2a3a4a, emissive: 0x6a5a3a, emissiveIntensity: .4 }))); t.position.y = 8.6; tw.add(t);
  for (let k = 0; k < 4; k++) { const h = sombra(new THREE.Mesh(new THREE.BoxGeometry(9, 4, 7), M(0xb9bcc0))); h.position.set(-40 + k * 11, YP + 2, -26); CHAO.add(h); } }
// ---- mar de nuvens ----
const NUV_MAT = [new THREE.MeshStandardMaterial({ color: 0xffe6e0, roughness: 1, flatShading: false }), new THREE.MeshStandardMaterial({ color: 0xffc8b8, roughness: 1, flatShading: false }), new THREE.MeshStandardMaterial({ color: 0xf6b0b8, roughness: 1, flatShading: false })];
const MAR = new THREE.Group(); add(MAR);
const PUFS = [...Array(90)].map((_, k) => { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(3 + hs(k) * 3.5, 2), NUV_MAT[k % 3]); b.scale.y = .45; b.userData.x0 = (hs(k + 1) - .5) * 140; b.position.set(0, (hs(k + 2) - .5) * 1.2, -60 + hs(k + 3) * 75); MAR.add(b); return b; });
const PERTO = [...Array(8)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 4; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(.9 + hs(k * 5 + q) * .7, 2), NUV_MAT[(k + q) % 3]); b.position.set(q * 1.1 - 1.6, hs(k + q) * .3, hs(q + k) * .5); b.scale.y = .6; g.add(b); } g.userData.x0 = k * 15; g.userData.y = (hs(k + 9) - .5) * 8; g.userData.z = -6 - hs(k + 4) * 14; add(g); return g; });
const NUVENS = [];
// ---- o avião (branco, cortado ao meio para ver a cabine) ----
const AVIAO = new THREE.Group(); add(AVIAO);
const MAT_BRANCO = M(0xf7f7f4, { roughness: .35, flatShading: false }), MAT_BRANCO_DS = new THREE.MeshStandardMaterial({ color: 0xf2f2ee, roughness: .4, side: THREE.DoubleSide }), MAT_CORTE = M(0xb8bcc4);
const MAT_INTERIOR = new THREE.MeshStandardMaterial({ color: 0xe8e2d6, roughness: .8, side: THREE.BackSide });
const RF = .95, XF0 = -3.6, XF1 = 3.4;
const CORPO = new THREE.Group(); AVIAO.add(CORPO);
{ const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(RF, RF, XF1 - XF0, 40, 1, true, Math.PI / 2, Math.PI), MAT_BRANCO_DS)); c.rotation.z = Math.PI / 2; c.position.x = (XF0 + XF1) / 2; CORPO.add(c);
  const ci = new THREE.Mesh(new THREE.CylinderGeometry(RF - .06, RF - .06, XF1 - XF0, 40, 1, true, Math.PI / 2, Math.PI), MAT_INTERIOR); ci.rotation.z = Math.PI / 2; ci.position.x = (XF0 + XF1) / 2; CORPO.add(ci);
  const piso = sombra(new THREE.Mesh(new THREE.BoxGeometry(XF1 - XF0, .06, RF * 1.5), M(0x5a6a8a))); piso.position.set((XF0 + XF1) / 2, -.45, -RF * .75 + .02); CORPO.add(piso);
  [-1, 1].forEach(s => { const b = new THREE.Mesh(new THREE.BoxGeometry(XF1 - XF0, .04, .05), MAT_CORTE); b.position.set((XF0 + XF1) / 2, s * (RF - .02), 0); CORPO.add(b); });
  const nariz = sombra(new THREE.Mesh(new THREE.SphereGeometry(RF, 40, 20, Math.PI, Math.PI / 2, 0, Math.PI), MAT_BRANCO_DS)); nariz.scale.set(1.6, 1, 1); nariz.position.x = XF1; CORPO.add(nariz);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(.5, .22, .02), new THREE.MeshStandardMaterial({ color: 0x1d2a3a, roughness: .2 })); cab.position.set(XF1 + .7, .45, -.62); cab.rotation.y = .5; CORPO.add(cab);
  const cauda = sombra(new THREE.Mesh(new THREE.CylinderGeometry(RF, .25, 2.2, 40, 1, true, Math.PI / 2, Math.PI), MAT_BRANCO_DS)); cauda.rotation.z = -Math.PI / 2; cauda.position.set(XF0 - 1.1, .25, 0); cauda.scale.set(1, 1, 1); CORPO.add(cauda);
  const faixa = new THREE.Mesh(new THREE.CylinderGeometry(RF + .005, RF + .005, XF1 - XF0, 40, 1, true, Math.PI * .95, Math.PI * .1), M(0x2f6fd0)); faixa.rotation.z = Math.PI / 2; faixa.position.x = (XF0 + XF1) / 2; CORPO.add(faixa);
  for (let k = 0; k < 9; k++) { const j = new THREE.Mesh(new THREE.BoxGeometry(.22, .3, .02), new THREE.MeshStandardMaterial({ color: 0x1d2a3a, roughness: .2 })); j.position.set(XF0 + .4 + k * .72, .25, -RF + .01); j.rotation.y = 0; CORPO.add(j); }
  for (let k = 0; k < 8; k++) for (let c = 0; c < 2; c++) { const s = new THREE.Group(); s.position.set(XF0 + .5 + k * .78, -.42, -.25 - c * .5); CORPO.add(s);
    const a = sombra(new THREE.Mesh(new THREE.BoxGeometry(.4, .14, .42), M(0x2f5fa8))); a.position.y = .12; s.add(a); const e = sombra(new THREE.Mesh(new THREE.BoxGeometry(.1, .55, .42), M(0x2f5fa8))); e.position.set(-.2, .38, 0); s.add(e);
    if ((k + c) % 3 === 0) { const p = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.1, .2, 3, 8), M([0xe24a3a, 0x3a9a5a, 0xf2a23a][k % 3]))); p.position.set(-.05, .4, 0); s.add(p); const h = sombra(new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), M(0xe0ac80))); h.position.set(-.05, .62, 0); s.add(h); } } }
// piloto e manche
{ const pl = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.14, .25, 4, 8), M(0x1d2a4a))); pl.position.set(XF1 + .35, -.15, -.45); CORPO.add(pl); const h = sombra(new THREE.Mesh(new THREE.SphereGeometry(.13, 12, 10), M(0xc98e64))); h.position.set(XF1 + .35, .16, -.45); CORPO.add(h);
  const qp = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .06, 12, 1, false, 0, Math.PI), M(0x1d2a4a))); qp.position.set(XF1 + .35, .24, -.45); CORPO.add(qp);
  const pa = sombra(new THREE.Mesh(new THREE.BoxGeometry(.5, .35, .7), M(0x3a3d42))); pa.position.set(XF1 + .95, -.1, -.45); CORPO.add(pa); const mn = sombra(new THREE.Mesh(new THREE.TorusGeometry(.1, .02, 6, 14, Math.PI), M(0x2b2d30))); mn.position.set(XF1 + .6, .05, -.45); mn.rotation.y = Math.PI / 2; CORPO.add(mn); }
// rodas
const RODAS = new THREE.Group(); AVIAO.add(RODAS);
[[2.4, 0], [-.6, .55], [-.6, -.55]].forEach(([x, z]) => { const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .6, 8), M(0x9aa0a6))); p.position.set(x, -RF - .2, z); RODAS.add(p);
  const r = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.24, .24, .18, 16), M(0x1e1f22))); r.rotation.x = Math.PI / 2; r.position.set(x, -RF - .45, z); RODAS.add(r); r.userData.roda = 1; });
// hélice do nariz (o primeiro motor)
const HELICE = new THREE.Group(); HELICE.position.set(XF1 + 1.55, 0, 0); AVIAO.add(HELICE);
{ const c = sombra(new THREE.Mesh(new THREE.ConeGeometry(.25, .4, 12), M(0x3a3d42))); c.rotation.z = -Math.PI / 2; HELICE.add(c); for (let k = 0; k < 3; k++) { const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.05, 1.3, .14), M(0x2b2d30))); p.position.y = 0; p.rotation.x = k * 2.09; p.geometry.translate(0, .6, 0); HELICE.add(p); } }
// ---- asas (perfil curvo por cima, ponta pra cima) ----
const perfil = c => { const pts = []; for (let k = 0; k <= 24; k++) { const u = k / 24; pts.push(P2(-u * c, .26 * Math.sin(Math.PI * Math.pow(u, .7)) * (1 - u * .3))); } for (let k = 23; k >= 1; k--) { const u = k / 24; pts.push(P2(-u * c, -.04 * Math.sin(Math.PI * u))); } return new THREE.Shape(pts); };
const MAT_ASA = M(0xf2f2ee, { roughness: .4, flatShading: false });
const ASAS = []; const AILERONS = []; const FLAPS = [];
[1, -1].forEach(s => { const g = new THREE.Group(); g.position.set(1.0, -.55, s * .85); g.rotation.x = s * -.05; AVIAO.add(g); ASAS.push(g);
  const geo = new THREE.ExtrudeGeometry(perfil(2.6), { depth: 4.6, bevelEnabled: false, curveSegments: 4 }); const w = sombra(new THREE.Mesh(geo, MAT_ASA)); if (s < 0) { w.scale.z = -1; } w.rotation.z = .05; g.add(w);
  const geo2 = new THREE.ExtrudeGeometry(perfil(2.0), { depth: 1.5, bevelEnabled: false, curveSegments: 4 }); const w2 = sombra(new THREE.Mesh(geo2, MAT_ASA)); w2.position.set(-.3, 0, s * 4.6); if (s < 0) w2.scale.z = -1; w2.rotation.z = .05; g.add(w2);
  const wl = sombra(new THREE.Mesh(new THREE.BoxGeometry(.5, .7, .04), MAT_ASA)); wl.position.set(-1.2, .35, s * 6.1); g.add(wl);
  const ai = new THREE.Group(); ai.position.set(-2.25, .03, s * 5.25); g.add(ai); { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.55, .06, 1.4), M(0x2f6fd0))); m.position.x = -.27; ai.add(m); } AILERONS.push(ai);
  const fl = new THREE.Group(); fl.position.set(-2.55, -.02, s * 2.4); g.add(fl); { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.7, .07, 3.4), M(0xe24a3a))); m.position.x = -.35; fl.add(m); } FLAPS.push(fl); });
const MAT_ASA_LUZ = new THREE.MeshBasicMaterial({ color: 0xffb21f, transparent: true, opacity: 0, depthWrite: false });
// ---- turbinas ----
const MAT_TURB = M(0xdfe3e8, { roughness: .35, flatShading: false });
const TURBINAS = [1, -1].map(s => { const g = new THREE.Group(); g.position.set(.6, -1.25, s * 2.8); AVIAO.add(g);
  const n = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.5, .42, 2.0, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xdfe3e8, roughness: .35, side: THREE.DoubleSide }))); n.rotation.z = Math.PI / 2; g.add(n); g.userData.n = n;
  const fan = new THREE.Group(); fan.position.x = .85; g.add(fan); for (let k = 0; k < 14; k++) { const p = new THREE.Mesh(new THREE.BoxGeometry(.03, .44, .09), M(0x6a7078)); p.geometry.translate(0, .22, 0); p.rotation.x = k / 14 * 6.28; p.rotation.y = .4; fan.add(p); }
  const cone = new THREE.Mesh(new THREE.ConeGeometry(.15, .3, 12), M(0x2b2d30)); cone.rotation.z = -Math.PI / 2; cone.position.x = .95; g.add(cone); g.userData.fan = fan;
  const py = sombra(new THREE.Mesh(new THREE.BoxGeometry(.9, .55, .08), MAT_TURB)); py.position.set(.1, .5, 0); g.add(py); return g; });
// ---- cauda: estabilizador deitado (com profundor) e leme em pé ----
const CAUDA = new THREE.Group(); CAUDA.position.set(XF0 - 1.6, .45, 0); AVIAO.add(CAUDA);
const MAT_CAUDA = M(0xf2f2ee, { roughness: .4, flatShading: false });
{ const sh = new THREE.Shape([P2(.6, 0), P2(-.6, 0), P2(-.9, 2.2), P2(-.3, 2.2)]); const g = new THREE.ExtrudeGeometry(sh, { depth: .1, bevelEnabled: false }); const v = sombra(new THREE.Mesh(g, MAT_CAUDA)); v.position.z = -.05; CAUDA.add(v);
  const logo = new THREE.Mesh(new THREE.BoxGeometry(.6, .8, .11), M(0x2f6fd0)); logo.position.set(-.45, 1.4, 0); logo.rotation.z = .2; CAUDA.add(logo); }
const PROFUNDORES = [1, -1].map(s => { const sh = new THREE.Shape([P2(.5, 0), P2(-.5, 0), P2(-.8, 2.1 * s), P2(-.3, 2.1 * s)]); const g = new THREE.ExtrudeGeometry(sh, { depth: .07, bevelEnabled: false });
  const e = sombra(new THREE.Mesh(g, MAT_CAUDA)); e.rotation.x = Math.PI / 2; e.position.y = .1; CAUDA.add(e);
  const p = new THREE.Group(); p.position.set(-.55, .06, s * 1.1); CAUDA.add(p); const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.4, .06, 1.8), M(0xf2a23a))); m.position.x = -.2; p.add(m); return p; });
// ---- partículas: ar (fios), jato, brilhos ----
const AR = [...Array(60)].map(() => add(new THREE.Mesh(new THREE.BoxGeometry(.5, .025, .025), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .8 }))));
const JATO = [...Array(40)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff0d0, transparent: true, opacity: .7, depthWrite: false }))));
const VEL = [...Array(30)].map(() => add(new THREE.Mesh(new THREE.BoxGeometry(2.2, .02, .02), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .5 }))));
const POEIRA = [...Array(20)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.15, 6, 5), new THREE.MeshBasicMaterial({ color: 0xc9b89a, transparent: true, opacity: .5, depthWrite: false }))));
const BRILHOS = [...Array(14)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.1, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
