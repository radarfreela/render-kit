// ---------- DIGESTÃO (cena escrita à mão, 01/12) · maquete escolar do corpo em corte, fundo pêssego, órgãos de massinha, um sanduíche viajando ----------
chao.visible = false;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = (m, g = MUNDO) => { g.add(m); return m; };
const ceuDomo = (paradas, nevoa) => { const g = new THREE.SphereGeometry(170, 40, 20), p = g.attributes.position, cs = [], c = new THREE.Color(), a = new THREE.Color();
  for (let k = 0; k < p.count; k++) { const y = p.getY(k) / 170; let j = 0; while (j < paradas.length - 2 && y > paradas[j + 1][0]) j++; const [y0, h0] = paradas[j], [y1, h1] = paradas[j + 1];
    c.setHex(h0).lerp(a.setHex(h1), cl((y - y0) / (y1 - y0))); cs.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3));
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })); m.renderOrder = -10; S.add(m);
  S.fog.color.setHex(nevoa); CEU.setHex(nevoa); S.background.setHex(nevoa); return m; };
// ---- MUNDO DESTE VÍDEO: sala de aula em pêssego, luz quente e macia ----
ceuDomo([[-1, 0xd8743a], [-.25, 0xf0a060], [.1, 0xffc890], [.5, 0xffdcb0], [1, 0xfff0dc]], 0xffc890);
S.fog.near = 60; S.fog.far = 160; sol.color.setHex(0xfff0dc); sol.intensity = 2.0; sol.position.set(6, 14, 12); hemi.color.setHex(0xfff0e0); hemi.groundColor.setHex(0xc86a3a); hemi.intensity = 1.35; R.toneMappingExposure = 1.05;
Object.assign(sol.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16 }); sol.shadow.camera.updateProjectionMatrix();
const NUVENS = [];
const MM = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .65, ...o });   // massinha (liso)
// bolhas de fundo (decoração lenta)
const BOLHAS = [...Array(40)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.2 + hs(k) * .5, 12, 10), new THREE.MeshBasicMaterial({ color: k % 2 ? 0xffffff : 0x6fd6c8, transparent: true, opacity: .25 }));
  m.userData = { x: (hs(k + 1) - .5) * 60, y: (hs(k + 2) - .5) * 50, z: -15 - hs(k + 3) * 25, v: .2 + hs(k + 4) * .4 }; S.add(m); return m; });
// ---- a maquete: pedestal de madeira + corpo transparente verde-água ----
const PED = new THREE.Group(); PED.position.y = -10.2; add(PED);
{ const b = sombra(new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.6, .8, 32), MM(0x9a5a30))); PED.add(b);
  const h = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, 1.6, 12), MM(0x6a6a72, { metalness: .5 }))); h.position.y = 1.2; PED.add(h); }
const MAT_CORPO = new THREE.MeshStandardMaterial({ color: 0x6fd6c8, transparent: true, opacity: .22, roughness: .2, depthWrite: false, side: THREE.DoubleSide });
const CORPO = new THREE.Group(); add(CORPO);
{ const tr = new THREE.Mesh(new THREE.CapsuleGeometry(3.7, 7.2, 10, 32), MAT_CORPO); tr.position.y = -1.6; tr.scale.z = .55; CORPO.add(tr);
  const pe = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.2, 1.4, 20), MAT_CORPO); pe.position.y = 6.4; CORPO.add(pe);
  const ca = new THREE.Mesh(new THREE.SphereGeometry(2.3, 32, 24), MAT_CORPO); ca.position.y = 8.8; CORPO.add(ca);
  const contorno = new THREE.Mesh(new THREE.CapsuleGeometry(3.72, 7.2, 10, 32), new THREE.MeshBasicMaterial({ color: 0x2a9a8a, wireframe: true, transparent: true, opacity: .05 })); contorno.position.y = -1.6; contorno.scale.z = .55; CORPO.add(contorno); }
// boca: lábios e dentes (de frente)
const BOCA = new THREE.Group(); BOCA.position.set(0, 8.0, 1.6); add(BOCA);
const MAT_LABIO = MM(0xe0707a), MAT_DENTE = MM(0xfffaf0, { roughness: .3 });
const LAB_C = sombra(new THREE.Mesh(new THREE.TorusGeometry(.75, .16, 10, 24, Math.PI), MAT_LABIO)); BOCA.add(LAB_C);
const LAB_B = sombra(new THREE.Mesh(new THREE.TorusGeometry(.75, .16, 10, 24, Math.PI), MAT_LABIO)); LAB_B.rotation.z = Math.PI; BOCA.add(LAB_B);
const DENTES_C = new THREE.Group(), DENTES_B = new THREE.Group(); BOCA.add(DENTES_C); BOCA.add(DENTES_B);
for (let k = 0; k < 6; k++) { const x = -.55 + k * .22; const d1 = sombra(new THREE.Mesh(new THREE.BoxGeometry(.18, .26, .2), MAT_DENTE)); d1.position.set(x, .12, 0); DENTES_C.add(d1);
  const d2 = sombra(new THREE.Mesh(new THREE.BoxGeometry(.18, .24, .2), MAT_DENTE)); d2.position.set(x, -.12, 0); DENTES_B.add(d2); }
const LINGUA = new THREE.Mesh(new THREE.SphereGeometry(.45, 16, 12), MM(0xf08a96)); LINGUA.scale.set(1.2, .35, .8); LINGUA.position.set(0, -.25, -.2); BOCA.add(LINGUA);
const OLHOS_C = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(s * .8, 9.5, 1.9); add(g); const e = new THREE.Mesh(new THREE.SphereGeometry(.32, 16, 12), MM(0xffffff)); g.add(e);
  const p = new THREE.Mesh(new THREE.SphereGeometry(.15, 12, 10), MM(0x1a1a2a)); p.position.z = .22; g.add(p); return g; });
// esôfago
const C_ESO = new THREE.CatmullRomCurve3([V(0, 7.5, .6), V(0, 6.2, .4), V(.05, 4.6, .4), V(.25, 3.3, .4), V(.8, 2.6, .4)]);
const MAT_ESO = MM(0xf0a0a0, { transparent: true, opacity: .75, emissive: 0xff5050, emissiveIntensity: 0 });
const ESO = sombra(new THREE.Mesh(new THREE.TubeGeometry(C_ESO, 60, .38, 14, false), MAT_ESO)); add(ESO);
const ANEIS_ESO = [...Array(10)].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(.42, .07, 8, 20), MM(0xe07a80)); add(m); return m; });
// estômago: bolsa transparente, ácido dentro, muco por dentro da parede
const EST = new THREE.Group(); EST.position.set(1.5, 1.2, .3); EST.rotation.z = -.5; add(EST);
const MAT_EST = new THREE.MeshStandardMaterial({ color: 0xf08a8a, transparent: true, opacity: .55, roughness: .5, side: THREE.DoubleSide, depthWrite: false, emissive: 0xff2020, emissiveIntensity: 0 });
const EST_PAR = sombra(new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), MAT_EST)); EST_PAR.scale.set(2.0, 1.45, 1.1); EST.add(EST_PAR);
const MAT_MUCO = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0, roughness: .2, depthWrite: false, side: THREE.DoubleSide });
const MUCO = new THREE.Mesh(new THREE.SphereGeometry(.92, 40, 28), MAT_MUCO); MUCO.scale.set(2.0, 1.45, 1.1); EST.add(MUCO);
const MAT_ACIDO = new THREE.MeshStandardMaterial({ color: 0xb8e83a, transparent: true, opacity: .6, roughness: .2, emissive: 0x6a9a00, emissiveIntensity: .3, depthWrite: false });
const ACIDO = new THREE.Mesh(new THREE.SphereGeometry(.8, 32, 20, 0, Math.PI * 2, Math.PI * .42, Math.PI * .58), MAT_ACIDO); ACIDO.scale.set(2.0, 1.45, 1.1); EST.add(ACIDO);
const BOLHAS_AC = [...Array(18)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.07 + hs(k) * .06, 8, 6), new THREE.MeshBasicMaterial({ color: 0xeaff8a })); EST.add(m); return m; });
const QUEIMA = [...Array(8)].map((_, k) => { const m = new THREE.Mesh(new THREE.CircleGeometry(.18 + hs(k) * .1, 12), new THREE.MeshBasicMaterial({ color: 0x8a1a1a, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })); const a = -2.6 + k * .35;
  m.position.set(Math.cos(a) * 1.85, Math.sin(a) * 1.3, .55); EST.add(m); return m; });
// fígado e pâncreas
const FIGADO = sombra(new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), MM(0x9a3a32, { emissive: 0x30ff60, emissiveIntensity: 0 }))); FIGADO.scale.set(2.1, 1.0, .9); FIGADO.position.set(-1.9, 2.3, .1); FIGADO.rotation.z = -.25; add(FIGADO);
const VESICULA = sombra(new THREE.Mesh(new THREE.SphereGeometry(.32, 14, 10), MM(0x3aa84a))); VESICULA.position.set(-1.2, 1.35, .6); add(VESICULA);
const PANCREAS = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.32, 2.0, 6, 14), MM(0xf2c85a, { emissive: 0xffb000, emissiveIntensity: 0 }))); PANCREAS.rotation.z = Math.PI / 2 - .15; PANCREAS.position.set(1.1, -.55, -.4); add(PANCREAS);
const C_DUTO_F = new THREE.CatmullRomCurve3([V(-1.2, 1.35, .6), V(-.8, .5, .6), V(-.35, -.55, .6)]), C_DUTO_P = new THREE.CatmullRomCurve3([V(.2, -.5, -.1), V(-.1, -.6, .3), V(-.35, -.7, .6)]);
[C_DUTO_F, C_DUTO_P].forEach(c => add(new THREE.Mesh(new THREE.TubeGeometry(c, 20, .06, 6, false), MM(0x5ab86a))));
// intestino delgado (enrolado)
const pontosDelgado = (() => { const p = [V(.0, .25, .5), V(-.4, -.55, .6), V(-.9, -1.1, .6), V(-1.6, -1.7, .7)]; const rows = 6;
  for (let r = 0; r < rows; r++) { const y = -2.0 - r * .65, dir = r % 2 ? -1 : 1; for (let q = 0; q <= 6; q++) { const x = dir * (-1.9 + q * .63); p.push(V(x, y + Math.sin(q * 1.3 + r) * .12, .7 + Math.sin(q + r * 2) * .25)); } }
  return p; })();
const C_DELG = new THREE.CatmullRomCurve3(pontosDelgado);
const MAT_DELG = MM(0xf4a088, { emissive: 0xff6040, emissiveIntensity: 0 });
const DELG = sombra(new THREE.Mesh(new THREE.TubeGeometry(C_DELG, 300, .3, 12, false), MAT_DELG)); add(DELG);
// intestino grosso (moldura em volta)
const C_GROSSO = new THREE.CatmullRomCurve3([V(-1.9, -5.3, .7), V(-2.7, -5.4, .5), V(-3.0, -4.6, .3), V(-3.0, -2.2, .3), V(-2.8, -1.25, .3), V(-1.0, -1.35, .4), V(1.2, -1.35, .4), V(2.8, -1.3, .3),
  V(3.05, -2.4, .3), V(3.05, -5.0, .3), V(2.6, -6.2, .4), V(1.2, -6.7, .5), V(.2, -6.9, .5), V(0, -7.8, .4), V(0, -8.6, .3)]);
const MAT_GROSSO = MM(0xd8a070, { emissive: 0xff9020, emissiveIntensity: 0 });
const GROSSO = sombra(new THREE.Mesh(new THREE.TubeGeometry(C_GROSSO, 240, .5, 14, false), MAT_GROSSO)); add(GROSSO);
const GOMOS = [...Array(26)].map((_, k) => { const m = new THREE.Mesh(new THREE.TorusGeometry(.53, .05, 6, 18), MM(0xb8804a)); const u = .04 + k * .036, p = C_GROSSO.getPointAt(u), tg = C_GROSSO.getTangentAt(u);
  m.position.copy(p); m.lookAt(p.clone().add(tg)); add(m); return m; });
// o intestino delgado esticado (régua de seis marcas)
const C_RETO = new THREE.LineCurve3(V(-3.0, -3.6, 4.5), V(3.0, -3.6, 4.5));
const RETO = new THREE.Mesh(new THREE.TubeGeometry(C_RETO, 60, .26, 10, false), MAT_DELG); add(RETO);
const MARCAS = [...Array(7)].map((_, k) => { const m = new THREE.Mesh(new THREE.BoxGeometry(.08, .9, .08), MM(0x2a6a64)); m.position.set(-3.0 + k * 1.0, -3.6, 4.5); add(m); return m; });
// sanduíche
const SANDUBA = new THREE.Group(); add(SANDUBA);
{ const pao = MM(0xe8b878), casca = MM(0xb8783a);
  const fatia = y => { const g = new THREE.Group(); const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(2.4, .45, 2.4), pao)); g.add(m); const c = sombra(new THREE.Mesh(new THREE.BoxGeometry(2.5, .2, 2.5), casca)); c.position.y = y > 0 ? .25 : -.25; g.add(c); g.position.y = y; return g; };
  SANDUBA.add(fatia(.6)); SANDUBA.add(fatia(-.6));
  const alface = sombra(new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, .12, 10), MM(0x5ac83a))); alface.position.y = .22; SANDUBA.add(alface);
  const queijo = sombra(new THREE.Mesh(new THREE.BoxGeometry(2.3, .1, 2.3), MM(0xffd23a))); queijo.position.y = -.02; queijo.rotation.y = .5; SANDUBA.add(queijo);
  [[-.5, .5], [.55, -.4]].forEach(([x, z]) => { const t = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, .14, 16), MM(0xe8403a))); t.position.set(x, -.22, z); SANDUBA.add(t); }); }
// migalhas / pedacinhos / bolo alimentar / pasta
const CORES_MIG = [0xe8b878, 0x5ac83a, 0xffd23a, 0xe8403a, 0xb8783a];
const MIGALHAS = [...Array(60)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.3, .3, .3), MM(CORES_MIG[k % 5]))); m.userData.d = V(hs(k) - .5, hs(k + 7) - .5, hs(k + 13) - .5).normalize().multiplyScalar(2 + hs(k + 3) * 3); add(m); return m; });
const BOLO = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.42, 2), MM(0xd8a05a))); add(BOLO);
const SALIVA = [...Array(12)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), MM(0x8adcff, { transparent: true, opacity: .8 })); add(m); return m; });
const PASTA = [...Array(40)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.16 + hs(k) * .08, 10, 8), MM(k % 3 ? 0xc8884a : 0xe0a050)); add(m); return m; });
const SUCOS = [...Array(24)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.1, 8, 6), new THREE.MeshBasicMaterial({ color: k % 2 ? 0x5ad86a : 0xffd04a })); add(m); return m; });
const AGUA = [...Array(24)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.12, 8, 6), MM(0x5ac8ff, { transparent: true, opacity: .85 })); add(m); return m; });
// ---- zoom da parede do intestino (vilosidades) — fica ao lado, a câmera vai até lá ----
const ZOOM = new THREE.Group(); ZOOM.position.set(16, 0, 0); add(ZOOM);
const ZOOM_X = 16;
{ const parede = sombra(new THREE.Mesh(new THREE.BoxGeometry(9, 1.2, 3), MM(0xf4a088))); parede.position.y = -2.2; ZOOM.add(parede);
  const vaso = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, 10, 16), MM(0xd83a3a, { emissive: 0x801010, emissiveIntensity: .3 }))); vaso.rotation.z = Math.PI / 2; vaso.position.set(0, -3.3, .6); ZOOM.add(vaso);
  const lumen = new THREE.Mesh(new THREE.PlaneGeometry(10, 6), MM(0xffe0c8, { transparent: true, opacity: .5 })); lumen.position.set(0, 1, -1.6); ZOOM.add(lumen); }
const MAT_VILO = MM(0xf8907a, { emissive: 0xff5030, emissiveIntensity: 0 });
const VILOS = [...Array(9)].map((_, k) => { const g = new THREE.Group(); g.position.set(-3.6 + k * .9, -1.6, 0); ZOOM.add(g); const m = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.3, 1.6, 6, 12), MAT_VILO)); m.position.y = 1.1; g.add(m);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1.8, 6), MM(0xd83a3a)); cap.position.set(0, .9, .3); g.add(cap); return g; });
const NUTRI = [...Array(30)].map((_, k) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.13, 0), MM([0xffd23a, 0x5ac83a, 0x3a8aff, 0xff6aa0][k % 4], { emissive: [0xffd23a, 0x5ac83a, 0x3a8aff, 0xff6aa0][k % 4], emissiveIntensity: .3 })); ZOOM.add(m); return m; });
const LUPA = new THREE.Mesh(new THREE.RingGeometry(.55, .7, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); add(LUPA);
// ---- saída: vasinho ao lado da maquete ----
const VASO = new THREE.Group(); VASO.position.set(5.8, -9.9, 1.2); add(VASO);
{ const b = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.9, .6, 1.2, 20), MM(0xfafafa, { roughness: .3 }))); VASO.add(b);
  const a = new THREE.Mesh(new THREE.TorusGeometry(.8, .12, 8, 24), MM(0xfafafa)); a.rotation.x = Math.PI / 2; a.position.y = .6; VASO.add(a);
  const ag = new THREE.Mesh(new THREE.CircleGeometry(.72, 20), MM(0x7ad0ff)); ag.rotation.x = -Math.PI / 2; ag.position.y = .45; VASO.add(ag);
  const cx = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, .5), MM(0xfafafa))); cx.position.set(0, 1.0, -.75); VASO.add(cx); }
const RESTO = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.3, .5, 6, 10), MM(0x8a5a2a))); add(RESTO);
const SPLASH = [...Array(10)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.08, 8, 6), MM(0x7ad0ff)); add(m); return m; });
const BRILHOS = [...Array(14)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.12, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
