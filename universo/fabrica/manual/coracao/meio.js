// ---------- CORAÇÃO (cena escrita à mão, 30/11) · corte anatômico simplificado (frente aberta), dentro do corpo, fundo escuro ----------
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
// ---- MUNDO DESTE VÍDEO: dentro do corpo, vermelho/rosa sobre fundo escuro ----
ceuDomo([[-1, 0x08020a], [-.3, 0x12040e], [0, 0x2a0a18], [.4, 0x1a0612], [1, 0x070208]], 0x1a0610);
S.fog.near = 30; S.fog.far = 120; sol.color.setHex(0xffd8d8); sol.intensity = 2.2; sol.position.set(4, 8, 10); hemi.color.setHex(0xffb8c8); hemi.groundColor.setHex(0x3a0a1a); hemi.intensity = 1.2; R.toneMappingExposure = 1.15;
const LUZ2 = new THREE.PointLight(0xff6a8a, 30, 30); LUZ2.position.set(-4, 2, 6); S.add(LUZ2);
// células do sangue flutuando no fundo
const HEMACIAS = [...Array(60)].map((_, k) => { const m = new THREE.Mesh(new THREE.TorusGeometry(.35, .2, 8, 16), new THREE.MeshStandardMaterial({ color: 0xb8202e, roughness: .5 })); m.scale.z = .6;
  m.userData = { x: (hs(k) - .5) * 60, y: (hs(k + 1) - .5) * 40, z: -12 - hs(k + 2) * 30, v: .3 + hs(k + 3) * .6 }; S.add(m); return m; });
const NUVENS = [];
// ---- corpo (silhueta translúcida) com vasos ----
const CORPO = new THREE.Group(); add(CORPO);
const MAT_CORPO = new THREE.MeshBasicMaterial({ color: 0xff8aa0, transparent: true, opacity: .1, depthWrite: false, side: THREE.DoubleSide });
{ const c = new THREE.Mesh(new THREE.SphereGeometry(1.7, 24, 18), MAT_CORPO); c.position.set(0, 8.6, -1); CORPO.add(c);
  const tr = new THREE.Mesh(new THREE.CapsuleGeometry(3, 5.5, 8, 24), MAT_CORPO); tr.position.set(0, .4, -1); tr.scale.z = .5; CORPO.add(tr);
  [-1, 1].forEach(s => { const b = new THREE.Mesh(new THREE.CapsuleGeometry(.75, 7, 6, 14), MAT_CORPO); b.position.set(s * 4.4, .6, -1); b.rotation.z = s * .18; CORPO.add(b);
    const p = new THREE.Mesh(new THREE.CapsuleGeometry(1.0, 9, 6, 14), MAT_CORPO); p.position.set(s * 1.6, -10.5, -1); CORPO.add(p); }); }
const MAT_ART = new THREE.MeshStandardMaterial({ color: 0xe8313a, emissive: 0x8a0a14, emissiveIntensity: .5, roughness: .4 }), MAT_VEIA = new THREE.MeshStandardMaterial({ color: 0x5a4ab8, emissive: 0x2a1a6a, emissiveIntensity: .5, roughness: .4 });
const ROTAS = [[V(0, 2.5, -.8), V(0, 6, -.8), V(.3, 8.2, -.8)], [V(.4, 2.3, -.8), V(2.6, 3.2, -.8), V(4.6, 2, -.8), V(5.4, -2.5, -.8)], [V(-.4, 2.3, -.8), V(-2.6, 3.2, -.8), V(-4.6, 2, -.8), V(-5.4, -2.5, -.8)],
  [V(0, -2.5, -1.4), V(.2, -6, -1.2), V(1.6, -9, -1), V(1.7, -14, -1)], [V(0, -2.5, -1.4), V(-.2, -6, -1.2), V(-1.6, -9, -1), V(-1.7, -14, -1)]];
const VASOS_CORPO = ROTAS.map((pts, k) => { const c = new THREE.CatmullRomCurve3(pts); const a = new THREE.Mesh(new THREE.TubeGeometry(c, 40, .12, 8, false), MAT_ART); CORPO.add(a);
  const v = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => p.clone().add(V(.28, 0, -.2)))), 40, .12, 8, false), MAT_VEIA); CORPO.add(v); return c; });
// ---- o coração (cortado de frente) ----
const CORACAO = new THREE.Group(); add(CORACAO);
const contorno = new THREE.SplineCurve([P2(-.8, 1.7), P2(-1.7, 1.25), P2(-1.95, .4), P2(-1.85, -.6), P2(-1.25, -1.6), P2(-.2, -2.35), P2(.75, -2.7), P2(1.45, -2.05), P2(1.95, -1.0), P2(2.05, .2), P2(1.85, 1.15), P2(1.2, 1.75), P2(.2, 1.85), P2(-.8, 1.7)]).getPoints(60);
const CAMARAS = { RA: [-1.05, .85, .55, .55, 0], LA: [1.05, 1.0, .5, .45, 0], RV: [-.75, -.78, .68, .88, -.25], LV: [.85, -1.0, .48, .92, .2] };
const shCor = new THREE.Shape(contorno);
Object.values(CAMARAS).forEach(([x, y, rx, ry, r]) => { const h = new THREE.Path(); h.absellipse(x, y, rx, ry, 0, Math.PI * 2, true, r); shCor.holes.push(h); });
const MAT_MUSC = new THREE.MeshStandardMaterial({ color: 0xc8404e, roughness: .55 }), MAT_MUSC_C = new THREE.MeshStandardMaterial({ color: 0xe8848a, roughness: .7 });
const PAREDE = sombra(new THREE.Mesh(new THREE.ExtrudeGeometry(shCor, { depth: 1.0, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 2, curveSegments: 24 }), [MAT_MUSC_C, MAT_MUSC])); PAREDE.position.z = -1.0; CORACAO.add(PAREDE);
const DOMO = sombra(new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20, Math.PI, Math.PI, 0, Math.PI), MAT_MUSC)); DOMO.scale.set(2.0, 2.3, 1.1); DOMO.position.set(.05, -.35, -1.0); CORACAO.add(DOMO);
const FUNDO_C = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(contorno)), M(0x7a1a2a)); FUNDO_C.position.z = -.99; CORACAO.add(FUNDO_C);
const SANGUE = {}; Object.entries(CAMARAS).forEach(([k, [x, y, rx, ry, r]]) => { const sh = new THREE.Shape(); sh.absellipse(0, 0, rx - .02, ry - .02, 0, Math.PI * 2, false, 0);
  const m = new THREE.Mesh(new THREE.ShapeGeometry(sh, 24), new THREE.MeshStandardMaterial({ color: k[0] === 'R' ? 0x5a4ab8 : 0xe8313a, emissive: k[0] === 'R' ? 0x2a1a6a : 0x8a0a14, emissiveIntensity: .5, transparent: true, opacity: .95 }));
  m.position.set(x, y, -.95); m.rotation.z = r; CORACAO.add(m); SANGUE[k] = m;
  const luz = new THREE.Mesh(new THREE.ShapeGeometry(sh, 24), new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, opacity: 0, depthWrite: false })); luz.position.set(x, y, -.9); luz.rotation.z = r; luz.scale.setScalar(1.12); CORACAO.add(luz); m.userData.luz = luz; });
// septo (parede do meio) aceso nas falas dos dois lados
const MAT_SEPTO = new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, opacity: 0, depthWrite: false });
const SEPTO = new THREE.Mesh(new THREE.PlaneGeometry(.22, 3.6), MAT_SEPTO); SEPTO.position.set(.1, -.3, .07); SEPTO.rotation.z = -.12; CORACAO.add(SEPTO);
// válvulas (duas abas em cada lado)
const MAT_VALV = new THREE.MeshStandardMaterial({ color: 0xf6e6d0, roughness: .4, emissive: 0, side: THREE.DoubleSide });
const VALVULAS = [[-.95, .22, .38], [1.0, .5, .32]].map(([x, y, w]) => { const g = new THREE.Group(); g.position.set(x, y, -.45); CORACAO.add(g);
  const abas = [-1, 1].map(s => { const p = new THREE.Group(); p.position.x = s * w; g.add(p); const a = sombra(new THREE.Mesh(new THREE.BoxGeometry(w, .09, .9), MAT_VALV)); a.position.x = -s * w / 2; p.add(a); p.userData.s = s; return p; }); g.userData.abas = abas; return g; });
// marcapasso natural e fios elétricos
const MAT_NO = new THREE.MeshStandardMaterial({ color: 0xffe060, emissive: 0xffc020, emissiveIntensity: 1 });
const NO_SA = new THREE.Mesh(new THREE.SphereGeometry(.13, 16, 12), MAT_NO); NO_SA.position.set(-1.45, 1.25, .08); CORACAO.add(NO_SA);
const C_FIO = new THREE.CatmullRomCurve3([V(-1.45, 1.25, .08), V(-.8, .55, .08), V(-.1, .3, .08), V(.1, -.4, .08), V(.15, -1.6, .08), V(.5, -2.3, .08), V(1.3, -2.0, .08), V(1.8, -.8, .08)]);
const C_FIO2 = new THREE.CatmullRomCurve3([V(.1, -.4, .08), V(-.2, -1.6, .08), V(-1.1, -1.5, .08), V(-1.7, -.6, .08)]);
const FIOS = [C_FIO, C_FIO2].map(c => { const m = new THREE.Mesh(new THREE.TubeGeometry(c, 80, .04, 6, false), new THREE.MeshBasicMaterial({ color: 0xfff08a })); CORACAO.add(m); return m; });
// ---- vasos grandes do coração ----
const tubo = (pts, r, mat) => { const c = new THREE.CatmullRomCurve3(pts); const m = sombra(new THREE.Mesh(new THREE.TubeGeometry(c, 60, r, 14, false), mat)); CORACAO.add(m); return c; };
const C_AORTA = tubo([V(.55, -.2, -.5), V(.45, 1.6, -.55), V(.35, 2.8, -.6), V(-.3, 3.35, -.7), V(-.95, 2.9, -.9), V(-.9, 1.8, -1.6), V(-.5, -2.6, -1.8)], .3, MAT_ART);
const MAT_PULM_A = new THREE.MeshStandardMaterial({ color: 0x6a4ab8, emissive: 0x2a1a6a, emissiveIntensity: .5, roughness: .4 });
const C_PULM = tubo([V(-.35, -.1, -.4), V(-.15, 1.7, -.35), V(.1, 2.3, -.3), V(1.6, 2.5, -.4), V(3.2, 2.0, -.6)], .26, MAT_PULM_A);
const C_PULM2 = tubo([V(.1, 2.3, -.3), V(-1.4, 2.6, -.3), V(-3.2, 2.0, -.6)], .24, MAT_PULM_A);
const C_CAVA_S = tubo([V(-1.35, 4.5, -.6), V(-1.35, 2.5, -.6), V(-1.2, 1.15, -.5)], .26, MAT_VEIA);
const C_CAVA_I = tubo([V(-1.2, -4.2, -.9), V(-1.6, -1.6, -.9), V(-1.45, .5, -.5)], .26, MAT_VEIA);
const C_VPULM = tubo([V(3.2, .9, -.6), V(2.3, 1.05, -.5), V(1.45, 1.05, -.45)], .18, MAT_ART);
const C_VPULM2 = tubo([V(-3.2, .9, -.6), V(-1.2, 1.9, -1.2), V(.9, 1.4, -.8)], .16, MAT_ART);
// pulmões
const MAT_PULMAO = new THREE.MeshStandardMaterial({ color: 0xf2a0b0, roughness: .8, transparent: true, opacity: .85 });
const PULMOES = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(s * 4.3, .6, -.8); add(g); for (let k = 0; k < 7; k++) { const b = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.9 + hs(k + (s > 0 ? 9 : 0)) * .4, 1), MAT_PULMAO)); b.position.set((hs(k + 3) - .5) * 1.2, -1.6 + k * .5, (hs(k + 5) - .5) * .6); g.add(b); } return g; });
// mão fechada (comparação de tamanho)
const MAO = new THREE.Group(); MAO.position.set(4.2, -.4, 0); add(MAO);
{ const MP = M(0xe0ac80, { roughness: .6, flatShading: false }); const pal = sombra(new THREE.Mesh(new THREE.SphereGeometry(1.1, 20, 16), MP)); pal.scale.set(1, 1.2, .8); MAO.add(pal);
  for (let k = 0; k < 4; k++) { const d = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.28, .5, 4, 10), MP)); d.rotation.z = Math.PI / 2; d.position.set(.55, .75 - k * .5, .55); MAO.add(d); }
  const po = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.3, .6, 4, 10), MP)); po.position.set(-.5, .2, .6); po.rotation.z = -.6; MAO.add(po);
  const pu = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.8, .7, 1.2, 16), MP)); pu.position.y = -1.6; MAO.add(pu); }
// ---- partículas: sangue correndo, ondas do batimento, faíscas ----
const GLOB = [...Array(110)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), new THREE.MeshStandardMaterial({ color: 0xe8313a, emissive: 0x6a0a10, emissiveIntensity: .6 })); add(m); return m; });
const ANEIS = [...Array(2)].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(1, 1.12, 48), new THREE.MeshBasicMaterial({ color: 0xffd0d8, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })); add(m); return m; });
const FAISCAS = [...Array(20)].map(() => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.07, 0), new THREE.MeshBasicMaterial({ color: 0xfff08a })); add(m); return m; });
const BRILHOS = [...Array(14)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.1, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
