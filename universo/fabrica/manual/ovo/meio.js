// ---------- OVO (cena escrita à mão, 01/12) · chocadeira de madeira com luz quente de lâmpada; ovo gigante deitado no ninho de palha, cortado ao meio (z = 0) ----------
chao.visible = false;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const P2 = (x, y) => new THREE.Vector2(x, y);
const tex = (cv, rx, ry) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
// ---- chocadeira: interior quente, creme e pêssego ----
S.fog.color.setHex(0xe9b48e); CEU.setHex(0xe9b48e); S.background.setHex(0xd99a78); S.fog.near = 18; S.fog.far = 60;
sol.color.setHex(0xffd2a0); sol.intensity = 1.6; sol.position.set(-3, 10, 6); hemi.color.setHex(0xffe6cc); hemi.groundColor.setHex(0xa0603a); hemi.intensity = 1.05; R.toneMappingExposure = 1.08;
Object.assign(sol.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); sol.shadow.camera.updateProjectionMatrix();
const LAMPADA_LUZ = new THREE.PointLight(0xffa860, 60, 14, 1.6); LAMPADA_LUZ.position.set(0, 5.2, .6); S.add(LAMPADA_LUZ);
const tabuaCv = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'); for (let k = 0; k < 8; k++) { x.fillStyle = ['#e8b48a', '#deaa80', '#f0c096', '#e2ae86'][k % 4]; x.fillRect(0, k * 32, 256, 31); x.fillStyle = '#b97a52'; x.fillRect(0, k * 32 + 31, 256, 1); }
  for (let k = 0; k < 160; k++) { x.strokeStyle = 'rgba(160,100,60,.25)'; x.beginPath(); const y = hs(k) * 256; x.moveTo(hs(k + 1) * 256, y); x.lineTo(hs(k + 1) * 256 + 40, y + (hs(k + 2) - .5) * 3); x.stroke(); } return cv; })();
const PAREDE = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), new THREE.MeshStandardMaterial({ map: tex(tabuaCv, 6, 4), roughness: .9 })); PAREDE.position.set(0, 6, -6); add(PAREDE);
[-1, 1].forEach(s => { const p = new THREE.Mesh(new THREE.PlaneGeometry(30, 20), new THREE.MeshStandardMaterial({ map: tex(tabuaCv, 5, 4), roughness: .9 })); p.rotation.y = -s * Math.PI / 2; p.position.set(s * 11, 6, 4); add(p); });
const PISO = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), new THREE.MeshStandardMaterial({ map: tex(tabuaCv, 8, 6), roughness: .95, color: 0xd8a07a })); PISO.rotation.x = -Math.PI / 2; PISO.position.set(0, 0, 4); PISO.receiveShadow = true; add(PISO);
// furinhos de ventilação na parede e um termômetro (detalhe da chocadeira)
for (let k = 0; k < 18; k++) { const f = new THREE.Mesh(new THREE.CircleGeometry(.09, 12), M(0x6a3a22)); f.position.set(-5 + (k % 9) * 1.25, 7.2 + Math.floor(k / 9) * .5, -5.98); add(f); }
const NUVENS = [];
// lâmpada de aquecimento com cone de luz
const LAMPADA = new THREE.Group(); LAMPADA.position.set(0, 6.4, .6); add(LAMPADA);
{ const cupula = sombra(new THREE.Mesh(new THREE.ConeGeometry(.9, .8, 24, 1, true), M(0xb0b4b8, { metalness: .6, roughness: .35, side: THREE.DoubleSide }))); LAMPADA.add(cupula);
  const fio = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 4, 6), M(0x2a2a2a)); fio.position.y = 2.3; LAMPADA.add(fio); }
const BULBO = new THREE.Mesh(new THREE.SphereGeometry(.34, 18, 14), new THREE.MeshBasicMaterial({ color: 0xffb060 })); BULBO.position.y = -.35; LAMPADA.add(BULBO);
const CONE_LUZ = new THREE.Mesh(new THREE.ConeGeometry(2.6, 5.2, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0xffb878, transparent: true, opacity: .1, depthWrite: false, side: THREE.DoubleSide })); CONE_LUZ.position.y = -2.9; LAMPADA.add(CONE_LUZ);
// ---- ninho de palha ----
const PALHA = new THREE.InstancedMesh(new THREE.CylinderGeometry(.025, .025, 1.1, 4), M(0xe6bb62, { roughness: .9 }), 520); PALHA.castShadow = true; PALHA.receiveShadow = true; add(PALHA);
{ const mt = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(); const cs = [0xe6bb62, 0xd6a24a, 0xf0cc7a, 0xc89442]; PALHA.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(520 * 3), 3);
  for (let k = 0; k < 520; k++) { const a = hs(k) * 6.28, r = 1.3 + hs(k + 1) * 1.4, y = .08 + hs(k + 2) * .55 * (1 - Math.abs(r - 2) / 1.4) + (r > 2 ? .2 : 0);
    e.set((hs(k + 3) - .5) * .5, a + 1.57 + (hs(k + 4) - .5) * .9, 1.45 + (hs(k + 5) - .5) * .4); q.setFromEuler(e); mt.compose(V(Math.cos(a) * r * 1.25, y, Math.sin(a) * r), q, V(1, .6 + hs(k + 6) * .8, 1)); PALHA.setMatrixAt(k, mt);
    PALHA.setColorAt(k, new THREE.Color(cs[k % 4])); } }
const BASE_NINHO = sombra(new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.4, .25, 32), M(0xc99a50))); BASE_NINHO.scale.z = .8; BASE_NINHO.position.y = .12; add(BASE_NINHO);
// outros ovos no ninho, ao fundo
const MAT_CASCA = new THREE.MeshStandardMaterial({ color: 0xf6e8d6, roughness: .55, flatShading: false });
[[-2.3, -1.2, .45], [2.4, -1.4, .48], [.9, -2.1, .42]].forEach(([x, z, e]) => { const o = sombra(new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), MAT_CASCA)); o.scale.set(1.45 * e, 1.05 * e, 1.05 * e); o.position.set(x, .45, z); o.rotation.y = hs(x) * 3; add(o); });
// ---- o ovo gigante (deitado: ponta larga à esquerda) ----
const C0 = V(0, 1.3, 0), LO = 1.6, RO = 1.12;
const rx = x => { const u = cl(x / LO, -1, 1); return RO * Math.sqrt(Math.max(0, 1 - u * u)) * (1 - .1 * u); };
const PERF = []; for (let k = 0; k <= 40; k++) { const th = k / 40 * Math.PI, x = -LO * Math.cos(th); PERF.push([rx(x), x]); }
const OVO = new THREE.Group(); OVO.position.copy(C0); add(OVO);                    // casca (girada para deitar)
const CASCA_G = new THREE.Group(); CASCA_G.rotation.z = -Math.PI / 2; OVO.add(CASCA_G);
const cascaCv = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'); x.fillStyle = '#f7ead8'; x.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 500; k++) { x.fillStyle = k % 2 ? 'rgba(200,160,120,.18)' : 'rgba(255,255,255,.25)'; x.beginPath(); x.arc(hs(k) * 256, hs(k + 9) * 256, 1 + hs(k + 3) * 3, 0, 6.3); x.fill(); }
  for (let k = 0; k < 220; k++) { x.fillStyle = 'rgba(120,80,50,.45)'; x.beginPath(); x.arc(hs(k + 700) * 256, hs(k + 800) * 256, .9, 0, 6.3); x.fill(); } return cv; })();
const MAT_OVO = new THREE.MeshStandardMaterial({ map: tex(cascaCv, 2, 2), roughness: .5, side: THREE.DoubleSide, emissive: 0xff9050, emissiveIntensity: 0 });
const MAT_OVO_F = MAT_OVO.clone(); MAT_OVO_F.transparent = true;
const lp = PERF.map(([r, y]) => P2(Math.max(.001, r), y));
const CASCA_T = sombra(new THREE.Mesh(new THREE.LatheGeometry(lp, 48, Math.PI / 2, Math.PI), MAT_OVO)); CASCA_G.add(CASCA_T);
const CASCA_F = sombra(new THREE.Mesh(new THREE.LatheGeometry(lp, 48, -Math.PI / 2, Math.PI), MAT_OVO_F)); CASCA_G.add(CASCA_F);
// face do corte (no plano z = 0, coordenadas do mundo relativas a C0): anel da casca, clara, câmara de ar
const ESP = .08, rIn = x => Math.max(0, rx(x) - ESP), LI = LO - ESP;
const contorno = (f, L, n = 60) => { const up = [], dn = []; for (let k = 0; k <= n; k++) { const x = -L + 2 * L * k / n; up.push(P2(x, f(x))); dn.push(P2(x, -f(x))); } return [up, dn]; };
const formaCheia = (f, L) => { const [up, dn] = contorno(f, L); const s = new THREE.Shape(); s.moveTo(up[0].x, 0); up.forEach(p => s.lineTo(p.x, p.y)); [...dn].reverse().forEach(p => s.lineTo(p.x, p.y)); s.lineTo(up[0].x, 0); return s; };
const ANEL_SH = formaCheia(rx, LO); { const h = formaCheia(rIn, LI); ANEL_SH.holes.push(new THREE.Path(h.getPoints())); }
const ANEL = new THREE.Mesh(new THREE.ShapeGeometry(ANEL_SH, 6), new THREE.MeshStandardMaterial({ color: 0xfff4e4, roughness: .6, side: THREE.DoubleSide, transparent: true })); ANEL.position.z = .012; OVO.add(ANEL);
const MEMB = new THREE.Mesh(new THREE.ShapeGeometry((() => { const s = formaCheia(rIn, LI); s.holes.push(new THREE.Path(formaCheia(x => Math.max(0, rIn(x) - .03), LI - .03).getPoints())); return s; })(), 6), new THREE.MeshStandardMaterial({ color: 0xf2c4b4, side: THREE.DoubleSide, transparent: true })); MEMB.position.z = .014; OVO.add(MEMB);
const CLARA = new THREE.Mesh(new THREE.ShapeGeometry(formaCheia(x => Math.max(0, rIn(x) - .03), LI - .03), 6), new THREE.MeshStandardMaterial({ color: 0xfff0c4, roughness: .08, transparent: true, opacity: .55, side: THREE.DoubleSide, emissive: 0xfff0d0, emissiveIntensity: .12 })); CLARA.position.z = .005; OVO.add(CLARA);
const XC = -1.12; // borda da câmara de ar (ponta larga)
const CAMARA_SH = (() => { const s = new THREE.Shape(); const n = 24; s.moveTo(XC, rIn(XC) - .02); for (let k = 0; k <= n; k++) { const x = XC - (XC + LI - .02) * (k / n); s.lineTo(x, Math.max(.0, rIn(x) - .03)); }
  for (let k = n; k >= 0; k--) { const x = XC - (XC + LI - .02) * (k / n); s.lineTo(x, -Math.max(.0, rIn(x) - .03)); } s.quadraticCurveTo(XC + .16, 0, XC, rIn(XC) - .02); return s; })();
const CAMARA = new THREE.Mesh(new THREE.ShapeGeometry(CAMARA_SH, 8), new THREE.MeshStandardMaterial({ color: 0xcfe8f6, roughness: .2, transparent: true, opacity: .9, side: THREE.DoubleSide, emissive: 0x6ab8e8, emissiveIntensity: 0 })); CAMARA.position.z = .02; OVO.add(CAMARA);
// gema (meia esfera para fora do corte) e calazas
const GEMA = sombra(new THREE.Mesh(new THREE.SphereGeometry(.6, 32, 24), new THREE.MeshStandardMaterial({ color: 0xffb21e, roughness: .25, emissive: 0xff8a00, emissiveIntensity: .12 }))); GEMA.position.set(.08, 0, 0); OVO.add(GEMA);
const DISCO = new THREE.Mesh(new THREE.CircleGeometry(.12, 20), M(0xfff2c8)); OVO.add(DISCO);
const MAT_CAL = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .3, transparent: true, opacity: .9, emissive: 0xffffff, emissiveIntensity: .1 });
const cordao = s => { const pts = []; for (let k = 0; k <= 40; k++) { const u = k / 40, x = s * (.6 + u * .62); pts.push(V(x + .08, Math.sin(u * 18) * .05 * (1 - u * .3), .1 + Math.cos(u * 18) * .05)); } return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, .035, 6), MAT_CAL); };
const CALAZAS = [cordao(-1), cordao(1)]; CALAZAS.forEach(c => OVO.add(c));
// poros: canais finos atravessando a casca (vistos no corte) e o ar passando
const POROS = new THREE.InstancedMesh(new THREE.BoxGeometry(.012, ESP * 1.3, .02), new THREE.MeshBasicMaterial({ color: 0x9a6a46 }), 70); OVO.add(POROS);
{ const mt = new THREE.Matrix4(), q = new THREE.Quaternion(); for (let k = 0; k < 70; k++) { const lado = k % 2 ? 1 : -1, x = -LO + .15 + (k >> 1) / 35 * (2 * LO - .3), y = lado * (rx(x) - ESP / 2), dx = .002, n = V(-(rx(x + dx) - rx(x - dx)) / (2 * dx) * lado, lado, 0).normalize();
  q.setFromUnitVectors(V(0, 1, 0), n); mt.compose(V(x, y, .03), q, V(1, 1, 1)); POROS.setMatrixAt(k, mt); } }
// vasos (rede de veias na casca por dentro, metade de trás)
const MAT_VASO = new THREE.MeshStandardMaterial({ color: 0xd8283a, roughness: .4, emissive: 0x8a0010, emissiveIntensity: .2 });
const VASOS = []; { const sup = (x, a, d = .93) => { const r = rIn(x) * d; return V(x, Math.cos(a) * r, -Math.sin(a) * r); };
  for (let b = 0; b < 14; b++) { let x = .1 + (hs(b) - .5) * .4, a = 1.57 + (hs(b + 1) - .5) * .6; const dx = (hs(b + 2) - .5) * .12, da = (hs(b + 3) - .5) * .16 + (b % 2 ? .05 : -.05); const pts = [];
    for (let k = 0; k < 16; k++) { pts.push(sup(cl(x, -1.3, 1.4), cl(a, .25, 2.9))); x += dx + Math.sin(k + b) * .05; a += da + Math.cos(k * 1.3 + b) * .06; }
    const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, b < 6 ? .028 : .018, 5); const m = new THREE.Mesh(g, MAT_VASO); OVO.add(m); VASOS.push(m); } }
// pintinho (embrião → pintinho)
const PINTO = new THREE.Group(); OVO.add(PINTO);
const MAT_PENA = new THREE.MeshStandardMaterial({ color: 0xffd640, roughness: .9, flatShading: true }), MAT_BICO = M(0xff8a1e);
const CORPO_P = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.55, 2), MAT_PENA)); CORPO_P.scale.set(1.05, .95, .95); PINTO.add(CORPO_P);
const CAB_P = new THREE.Group(); CAB_P.position.set(-.55, .3, 0); PINTO.add(CAB_P);
{ const c = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.33, 2), MAT_PENA)); CAB_P.add(c); [-1, 1].forEach(s => { const o = new THREE.Mesh(new THREE.SphereGeometry(.055, 10, 8), M(0x161010)); o.position.set(-.18, .08, s * .22); CAB_P.add(o); }); }
const BICO = sombra(new THREE.Mesh(new THREE.ConeGeometry(.1, .26, 10), MAT_BICO)); BICO.rotation.z = Math.PI / 2; BICO.position.set(-.4, -.02, 0); CAB_P.add(BICO);
const DENTE = new THREE.Mesh(new THREE.ConeGeometry(.035, .07, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: .2 })); DENTE.position.set(-.5, .045, 0); DENTE.rotation.z = .6; CAB_P.add(DENTE);
[-1, 1].forEach(s => { const a = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.22, 1), MAT_PENA)); a.scale.set(1.3, .6, .4); a.position.set(.05, .05, s * .48); PINTO.add(a); });
const PERNAS = [-1, 1].map(s => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .4, 6), MAT_BICO); p.position.set(.05, -.6, s * .18); PINTO.add(p); return p; });
const CORACAO = new THREE.Mesh(new THREE.SphereGeometry(.06, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff2030 })); CORACAO.position.set(-.1, -.05, .5); PINTO.add(CORACAO);
// pedaços da casca (eclosão) e casca aberta no fim
const CACOS = [...Array(10)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.CircleGeometry(.05 + hs(k) * .04, 5), new THREE.MeshStandardMaterial({ color: 0xf6e8d6, side: THREE.DoubleSide }))); add(m); return m; });
const METADES = [-1, 1].map(s => { const g = new THREE.Group(); const m = sombra(new THREE.Mesh(new THREE.SphereGeometry(1, 24, 14, 0, 6.3, 0, 1.6), MAT_CASCA.clone())); m.material.side = THREE.DoubleSide; g.add(m); g.scale.setScalar(.75); add(g); return g; });
// partículas de ar
const pt = (c, r, o = 1) => add(new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .5, transparent: true, opacity: o, roughness: .3 })));
const O2 = [...Array(26)].map(() => pt(0x40b0ff, .05)), GAS = [...Array(26)].map(() => pt(0x8c8c8c, .05, .9));
const BRILHOS = [...Array(16)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.07, 0), new THREE.MeshBasicMaterial({ color: 0xfff6c0 }))));
const ONDAS = [...Array(3)].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(.9, 1, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .6, side: THREE.DoubleSide, depthWrite: false })); add(m); return m; });
