// ---------- HELICÓPTERO (cena escrita à mão, 01/12) · helicóptero vermelho de resgate no heliponto de um hospital, cidade de praia ao meio-dia ----------
chao.visible = false;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const box = (x0, x1, y0, y1, z0, z1, mat, g = MUNDO) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.add(m); return m; };
const ceuDomo = (paradas, nevoa) => { const g = new THREE.SphereGeometry(170, 40, 20), p = g.attributes.position, cs = [], c = new THREE.Color(), a = new THREE.Color();
  for (let k = 0; k < p.count; k++) { const y = p.getY(k) / 170; let j = 0; while (j < paradas.length - 2 && y > paradas[j + 1][0]) j++; const [y0, h0] = paradas[j], [y1, h1] = paradas[j + 1];
    c.setHex(h0).lerp(a.setHex(h1), cl((y - y0) / (y1 - y0))); cs.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3));
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })); m.renderOrder = -10; S.add(m);
  S.fog.color.setHex(nevoa); CEU.setHex(nevoa); S.background.setHex(nevoa); return m; };
// ---- MUNDO DESTE VÍDEO: meio-dia de praia, céu branco-turquesa com bruma, cidade cor de areia e mar verde-água ----
ceuDomo([[-1, 0xdfeee8], [0, 0xe8f2ea], [.12, 0xbfe6ea], [.4, 0x7fd0de], [1, 0x3aa8c8]], 0xdcebe6);
S.fog.near = 30; S.fog.far = 130; R.toneMappingExposure = 1.08;
sol.color.setHex(0xfff6e4); sol.intensity = 3.0; sol.position.set(4, 16, 7); hemi.color.setHex(0xf2fbff); hemi.groundColor.setHex(0xb8a88c); hemi.intensity = 1.1;
Object.assign(sol.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, far: 60 }); sol.shadow.camera.updateProjectionMatrix();
const CIDADE = new THREE.Group(); add(CIDADE);
const YT = -26;                                                    // nível da rua
const CORES = [0xe9dcc2, 0xd9b48c, 0xf3f0e8, 0xc98a6a, 0xb9c9c4, 0xe6c79a, 0x9fb7c2];
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(500, 500), M(0xc9c2b0, { roughness: 1 })); g.rotation.x = -Math.PI / 2; g.position.y = YT; CIDADE.add(g);
  const mar = new THREE.Mesh(new THREE.PlaneGeometry(400, 260), M(0x3fb8a8, { roughness: .25, metalness: .1 })); mar.rotation.x = -Math.PI / 2; mar.position.set(0, YT + .05, -175); CIDADE.add(mar);
  const areia = new THREE.Mesh(new THREE.PlaneGeometry(400, 10), M(0xf0e0b8)); areia.rotation.x = -Math.PI / 2; areia.position.set(0, YT + .04, -42); CIDADE.add(areia); }
for (let a = -7; a <= 7; a++) for (let b = -3; b <= 4; b++) { if (Math.abs(a) <= 0 && Math.abs(b) <= 0) continue; const h = 8 + hs(a * 31 + b * 7) * 20 - (b < -1 ? 6 : 0), w = 5 + hs(a + b * 3) * 3, d = 5 + hs(a * 3 + b) * 3;
  const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(CORES[(a * 3 + b * 5 + 70) % CORES.length], { roughness: .85 }))); m.position.set(a * 9 + (hs(b) - .5) * 2, YT + h / 2, b * 9 + 2); CIDADE.add(m);
  if (hs(a + b * 11) > .5) { const c = new THREE.Mesh(new THREE.BoxGeometry(w * .3, 1.2, d * .3), M(0x8a9aa0)); c.position.set(m.position.x, YT + h + .6, m.position.z); CIDADE.add(c); } }
// prédio do hospital com o heliponto no topo (y = 0)
{ const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(12, -YT, 12), M(0xf4f4f0, { roughness: .7 }))); m.position.y = YT / 2 - .3; CIDADE.add(m);
  for (let k = 0; k < 8; k++) { const f = new THREE.Mesh(new THREE.BoxGeometry(12.05, .5, 12.05), M(0x6fa8c8, { roughness: .2, metalness: .3 })); f.position.y = -2.5 - k * 3; CIDADE.add(f); }
  const cruz = new THREE.Group(); cruz.position.set(0, -4, 6.05); CIDADE.add(cruz); box(-.5, .5, -1.5, 1.5, 0, .1, M(0xe23a3a), cruz); box(-1.5, 1.5, -.5, .5, 0, .1, M(0xe23a3a), cruz); }
const PISO = M(0x4a4e52, { roughness: .8 });
{ const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(5.4, 5.4, .3, 40), PISO)); p.position.y = -.15; CIDADE.add(p);
  const r = new THREE.Mesh(new THREE.RingGeometry(3.4, 3.75, 40), M(0xffd21f)); r.rotation.x = -Math.PI / 2; r.position.y = .01; CIDADE.add(r);
  const hM = M(0xf4f4f0); [[-1.1, -.95, -1.4, 1.4], [.95, 1.1, -1.4, 1.4]].forEach(([x0, x1, z0, z1]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 + .2, .02, z1 - z0), hM); b.position.set((x0 + x1) / 2, .02, 0); CIDADE.add(b); });
  const b2 = new THREE.Mesh(new THREE.BoxGeometry(2.2, .02, .3), hM); b2.position.y = .02; CIDADE.add(b2);
  for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, l = new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), new THREE.MeshBasicMaterial({ color: k % 2 ? 0x9ad0ff : 0xffe08a })); l.position.set(Math.cos(a) * 5.2, .08, Math.sin(a) * 5.2); CIDADE.add(l); }
  const birutaP = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 2.2, 8), M(0xcccccc))); birutaP.position.set(4.6, 1.1, -3.2); CIDADE.add(birutaP); }
const BIRUTA = new THREE.Mesh(new THREE.ConeGeometry(.22, 1.1, 10, 1, true), new THREE.MeshStandardMaterial({ color: 0xff6a1a, side: THREE.DoubleSide })); BIRUTA.rotation.z = Math.PI / 2; BIRUTA.position.set(4.05, 2.1, -3.2); CIDADE.add(BIRUTA);
// ---- o helicóptero (nariz para +x) ----
const HELI = new THREE.Group(); add(HELI);
const CORPO = new THREE.Group(); HELI.add(CORPO);                  // tudo menos o rotor principal gira junto (guinada)
const MAT_VERM = new THREE.MeshStandardMaterial({ color: 0xd8262a, roughness: .35, metalness: .2, transparent: true, opacity: 1 }), MAT_BRANCO = M(0xf4f4f0, { roughness: .4 });
const MAT_VIDRO = new THREE.MeshStandardMaterial({ color: 0x23394a, roughness: .05, metalness: .5, transparent: true, opacity: .9 }), MAT_PRETO = M(0x1e2124, { roughness: .6 }), MAT_METAL = M(0xb8bec4, { metalness: .7, roughness: .3 });
const CAB = sombra(new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), MAT_VERM)); CAB.scale.set(1.75, 1.0, .95); CAB.position.set(0, 1.25, 0); CORPO.add(CAB);
const VIDRO = new THREE.Mesh(new THREE.SphereGeometry(1.01, 28, 18, Math.PI - .95, 1.9, .3, 1.3), MAT_VIDRO); VIDRO.scale.set(1.75, 1.0, .95); VIDRO.position.set(0, 1.25, 0); CORPO.add(VIDRO);
const FAIXA = new THREE.Mesh(new THREE.CylinderGeometry(.97, .97, .22, 28, 1, true), MAT_BRANCO); FAIXA.rotation.z = Math.PI / 2; FAIXA.scale.set(1, 1, 1); FAIXA.position.set(-.55, 1.1, 0); CORPO.add(FAIXA);
const MOTOR_H = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.4, .45, .8), MAT_VERM)); MOTOR_H.position.set(-.5, 2.2, 0); CORPO.add(MOTOR_H);
{ const g = new THREE.CylinderGeometry(.32, .16, 3.2, 14); g.rotateZ(Math.PI / 2); const t = sombra(new THREE.Mesh(g, MAT_VERM)); t.position.set(-2.95, 1.55, 0); CORPO.add(t); }
const DERIVA = sombra(new THREE.Mesh(new THREE.BoxGeometry(.6, 1.3, .08), MAT_VERM)); DERIVA.position.set(-4.45, 2.0, 0); DERIVA.rotation.z = -.35; CORPO.add(DERIVA);
const EST = sombra(new THREE.Mesh(new THREE.BoxGeometry(.5, .06, 1.4), MAT_VERM)); EST.position.set(-3.9, 1.6, 0); CORPO.add(EST);
[-1, 1].forEach(s => { const sk = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 3.2, 8), MAT_PRETO)); sk.rotation.z = Math.PI / 2; sk.position.set(-.1, .06, s * .8); CORPO.add(sk);
  [-.8, .7].forEach(x => { const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .5, 6), MAT_PRETO)); p.position.set(x, .3, s * .7); p.rotation.x = s * .3; CORPO.add(p); }); });
// rotor de cauda (gira no plano xy, de lado)
const ROTOR_C = new THREE.Group(); ROTOR_C.position.set(-4.6, 2.15, .14); CORPO.add(ROTOR_C);
const MAT_RC = M(0x2a2d31, { roughness: .5 });
[0, 1].forEach(k => { const b = sombra(new THREE.Mesh(new THREE.BoxGeometry(.12, 1.2, .03), MAT_RC)); b.rotation.z = k * Math.PI / 2; ROTOR_C.add(b); });
const DISCO_C = new THREE.Mesh(new THREE.CircleGeometry(.62, 24), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .18, side: THREE.DoubleSide, depthWrite: false })); DISCO_C.position.set(-4.6, 2.15, .16); CORPO.add(DISCO_C);
// cabine por dentro: piloto, banco e a alavanca do coletivo
const PILOTO = new THREE.Group(); PILOTO.position.set(.45, .8, .3); CORPO.add(PILOTO);
{ box(-.35, .05, 0, .12, -.25, .25, MAT_PRETO, PILOTO); box(-.42, -.3, 0, .8, -.25, .25, MAT_PRETO, PILOTO);
  const c = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.2, .35, 4, 10), M(0x2f5f9a))); c.position.set(-.1, .48, 0); PILOTO.add(c);
  const h = sombra(new THREE.Mesh(new THREE.SphereGeometry(.17, 14, 10), M(0xf4f4f0))); h.position.set(-.08, .95, 0); PILOTO.add(h);
  const v = new THREE.Mesh(new THREE.SphereGeometry(.172, 14, 10, Math.PI - .8, 1.6, .9, .8), M(0x1a1a1a, { roughness: .1 })); v.position.set(-.08, .95, 0); PILOTO.add(v); }
const COLETIVO = new THREE.Group(); COLETIVO.position.set(.05, .85, -.05); CORPO.add(COLETIVO);
const MAT_COL = M(0x3a3d42, { metalness: .5 });
{ const b = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .8, 8), MAT_COL)); b.rotation.z = -Math.PI / 2; b.position.x = .4; COLETIVO.add(b);
  const m = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .18, 10), M(0x111111))); m.rotation.z = -Math.PI / 2; m.position.x = .82; COLETIVO.add(m); }
const MAO = sombra(new THREE.Mesh(new THREE.SphereGeometry(.08, 10, 8), M(0xe0ac80))); CORPO.add(MAO);
const LUZ_ALERTA = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff2020 })); LUZ_ALERTA.position.set(1.3, 1.65, .25); CORPO.add(LUZ_ALERTA);
// mastro, prato oscilante e rotor principal (NÃO gira com a guinada do corpo)
const MASTRO = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, .9, 12), MAT_METAL)); MASTRO.position.set(0, 2.75, 0); HELI.add(MASTRO);
const PRATO = new THREE.Group(); PRATO.position.set(0, 2.62, 0); HELI.add(PRATO);
const MAT_PRATO_B = M(0x6a7076, { metalness: .6, roughness: .35 }), MAT_PRATO_C = M(0xd8dde2, { metalness: .8, roughness: .2 });
const PRATO_B = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .07, 28), MAT_PRATO_B)); PRATO.add(PRATO_B);
const PRATO_C = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.36, .36, .07, 28), MAT_PRATO_C)); PRATO_C.position.y = .1; PRATO.add(PRATO_C);
const ROTOR = new THREE.Group(); ROTOR.position.set(0, 3.25, 0); HELI.add(ROTOR);
const CUBO = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.25, .2, .22, 16), MAT_METAL)); ROTOR.add(CUBO);
const MAT_PA = M(0x2a2d31, { roughness: .45 }), MAT_PONTA = M(0xffd21f);
const PAS = [0, 1, 2, 3].map(k => { const eixo = new THREE.Group(); eixo.rotation.y = k * Math.PI / 2; ROTOR.add(eixo); const pa = new THREE.Group(); pa.position.x = .25; eixo.add(pa);
  const b = sombra(new THREE.Mesh(new THREE.BoxGeometry(4.2, .05, .3), MAT_PA)); b.position.x = 2.1; pa.add(b); const p = new THREE.Mesh(new THREE.BoxGeometry(.3, .055, .31), MAT_PONTA); p.position.x = 4.1; pa.add(p); return pa; });
const BIELAS = [0, 1, 2, 3].map(k => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .5, 6), MAT_METAL); HELI.add(m); return m; });
const DISCO = new THREE.Mesh(new THREE.CircleGeometry(4.45, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .14, side: THREE.DoubleSide, depthWrite: false })); DISCO.rotation.x = -Math.PI / 2; ROTOR.add(DISCO);
// asa e turbina "fantasmas" (fala 6)
const MAT_FANT = new THREE.MeshStandardMaterial({ color: 0xff3a3a, transparent: true, opacity: .4, emissive: 0xff2a2a, emissiveIntensity: .4, depthWrite: false });
const FANTASMA = new THREE.Group(); CORPO.add(FANTASMA);
{ const a = new THREE.Mesh(new THREE.BoxGeometry(1.2, .08, 7), MAT_FANT); a.position.set(-.2, 1.1, 0); FANTASMA.add(a);
  [-1, 1].forEach(s => { const g = new THREE.CylinderGeometry(.3, .26, 1.2, 16); g.rotateZ(Math.PI / 2); const t = new THREE.Mesh(g, MAT_FANT); t.position.set(-.1, .8, s * 2.2); FANTASMA.add(t); }); }
// ---- partículas: vento das pás, poeira, fumaça do motor, brilhos ----
const MAT_VENTO = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .6, depthWrite: false });
const VENTO = [...Array(60)].map(() => add(new THREE.Mesh(new THREE.BoxGeometry(.04, .55, .04), MAT_VENTO.clone())));
const POEIRA = [...Array(30)].map((_, k) => add(new THREE.Mesh(new THREE.SphereGeometry(.12 + hs(k) * .1, 8, 6), new THREE.MeshStandardMaterial({ color: 0xd8cbb0, transparent: true, opacity: .6, depthWrite: false }))));
const FUMACA = [...Array(24)].map((_, k) => add(new THREE.Mesh(new THREE.SphereGeometry(.18 + hs(k) * .1, 8, 6), new THREE.MeshStandardMaterial({ color: 0x3a3c40, transparent: true, opacity: .7, depthWrite: false }))));
const BRILHOS = [...Array(12)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.12, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
const NUVENS = [];
