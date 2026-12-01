// ---------- PIRÂMIDE (cena escrita à mão, 01/12) · deserto do Egito ao nascer do sol, Nilo ao fundo; pirâmide subindo camada por camada ----------
chao.visible = false;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const tex = (cv, rx, ry) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
const box = (x0, x1, y0, y1, z0, z1, mat, g = MUNDO) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.add(m); return m; };
// ---- céu de madrugada: horizonte laranja-rosa, alto violeta; noite (fala 10) por cima ----
{ const g = new THREE.SphereGeometry(170, 40, 20), p = g.attributes.position, cs = [], c = new THREE.Color(), a = new THREE.Color(); const par = [[-1, 0xf0a060], [0, 0xffa860], [.06, 0xffc890], [.2, 0xf2b0a0], [.45, 0x8a7ab8], [1, 0x34407e]];
  for (let k = 0; k < p.count; k++) { const y = p.getY(k) / 170; let j = 0; while (j < par.length - 2 && y > par[j + 1][0]) j++; c.setHex(par[j][1]).lerp(a.setHex(par[j + 1][1]), cl((y - par[j][0]) / (par[j + 1][0] - par[j][0]))); cs.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })); m.renderOrder = -10; S.add(m); }
const NOITE = new THREE.Mesh(new THREE.SphereGeometry(166, 32, 16), new THREE.MeshBasicMaterial({ color: 0x0b1236, side: THREE.BackSide, fog: false, depthWrite: false, transparent: true, opacity: 0 })); NOITE.renderOrder = -9; S.add(NOITE);
const ESTRELAS = (() => { const n = 700, p = new Float32Array(n * 3); for (let k = 0; k < n; k++) { const a = hs(k) * 6.28, e = .08 + hs(k + 9) * 1.4; p.set([Math.cos(a) * Math.cos(e) * 160, Math.sin(e) * 160, Math.sin(a) * Math.cos(e) * 160], k * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); const m = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false })); m.renderOrder = -8; S.add(m); return m; })();
const POLAR = new THREE.Mesh(new THREE.SphereGeometry(1.4, 12, 8), new THREE.MeshBasicMaterial({ color: 0xfffbe0, transparent: true, opacity: 0, fog: false })); POLAR.position.set(-6, 60, -150); S.add(POLAR);
S.fog.color.setHex(0xf2b88a); CEU.setHex(0xf2b88a); S.background.setHex(0xf2b88a); S.fog.near = 50; S.fog.far = 170;
sol.color.setHex(0xffc890); sol.intensity = 2.9; sol.position.set(18, 9, 10); hemi.color.setHex(0xffe0c8); hemi.groundColor.setHex(0xb07a40); hemi.intensity = 1.0; R.toneMappingExposure = 1.08;
Object.assign(sol.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, far: 80 }); sol.shadow.camera.updateProjectionMatrix();
const SOL_D = new THREE.Mesh(new THREE.SphereGeometry(9, 28, 18), new THREE.MeshBasicMaterial({ color: 0xffd28a, fog: false })); SOL_D.position.set(120, 12, -110); S.add(SOL_D);
const SOL_H = new THREE.Mesh(new THREE.SphereGeometry(22, 28, 18), new THREE.MeshBasicMaterial({ color: 0xffb070, transparent: true, opacity: .22, fog: false, depthWrite: false })); SOL_H.position.copy(SOL_D.position); S.add(SOL_H);
const NUVENS = [];
// ---- areia, dunas, Nilo com palmeiras ----
const areiaCv = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'); x.fillStyle = '#e2b866'; x.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 1500; k++) { x.fillStyle = ['#d8aa58', '#ecc678', '#d2a050', '#f0d08a'][k % 4]; x.globalAlpha = .4; x.fillRect(hs(k) * 256, hs(k + 3) * 256, 2, 2); }
  x.globalAlpha = .18; x.strokeStyle = '#b8883e'; for (let k = 0; k < 14; k++) { x.beginPath(); for (let u = 0; u <= 256; u += 8) x.lineTo(u, k * 19 + Math.sin(u / 30 + k) * 5); x.stroke(); } return cv; })();
const AREIA = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), new THREE.MeshStandardMaterial({ map: tex(areiaCv, 50, 50), roughness: 1 })); AREIA.rotation.x = -Math.PI / 2; AREIA.receiveShadow = true; add(AREIA);
for (let k = 0; k < 9; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(10, 20, 10), M(0xe0ad5c, { flatShading: false, roughness: 1 })); m.scale.set(2.2 + hs(k), .2, 1); m.position.set(-90 + k * 22, -.6, 30 + hs(k + 2) * 15); add(m);
  const n = m.clone(); n.position.set(-100 + k * 25, -.8, -70 - hs(k + 4) * 10); add(n); }
const NILO = new THREE.Mesh(new THREE.PlaneGeometry(260, 9), new THREE.MeshStandardMaterial({ color: 0x3a7aa8, roughness: .15, metalness: .2, emissive: 0x203a5a, emissiveIntensity: .2 })); NILO.rotation.x = -Math.PI / 2; NILO.position.set(0, .03, -40); add(NILO);
const VERDE = new THREE.Mesh(new THREE.PlaneGeometry(260, 6), M(0x6a8a3a)); VERDE.rotation.x = -Math.PI / 2; VERDE.position.set(0, .02, -33); add(VERDE);
const palmeira = (x, z, e) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(e); add(g); const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.12, .18, 3.4, 6), M(0x7a5a34))); tr.position.y = 1.7; tr.rotation.z = (hs(x) - .5) * .2; g.add(tr);
  for (let k = 0; k < 7; k++) { const f = sombra(new THREE.Mesh(new THREE.ConeGeometry(.22, 2.2, 4), M(0x4f7a2a))); f.scale.z = .2; f.position.set(Math.cos(k) * .8, 3.2, Math.sin(k) * .8); f.rotation.set(Math.sin(k) * 1.1, 0, -Math.cos(k) * 1.1); g.add(f); } };
for (let k = 0; k < 26; k++) palmeira(-60 + k * 4.8 + hs(k) * 2, -34 + (hs(k + 1) - .5) * 3, 1 + hs(k + 2) * .4);
// ---- a pirâmide: 12 camadas de blocos + revestimento branco ----
const blocoCv = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x = cv.getContext('2d'); x.fillStyle = '#d6b27a'; x.fillRect(0, 0, 128, 128);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { x.fillStyle = ['#d9b680', '#cfa870', '#e0bf8a', '#c9a068'][(r * 4 + c + r) % 4]; x.fillRect(c * 32 + (r % 2) * 16 + 1, r * 32 + 1, 30, 30); x.fillRect(c * 32 + (r % 2) * 16 - 127, r * 32 + 1, 30, 30); }
  x.strokeStyle = '#8a6a40'; x.lineWidth = 1.5; for (let r = 0; r <= 4; r++) { x.beginPath(); x.moveTo(0, r * 32); x.lineTo(128, r * 32); x.stroke(); } return cv; })();
const PX = 0, PZ = -6, NIV = 12, HN = .55, B0 = 10.4;
const larg = k => B0 * (1 - k / (NIV + .4));
const PIR = new THREE.Group(); PIR.position.set(PX, 0, PZ); add(PIR);
const NIVEIS = [...Array(NIV)].map((_, k) => { const w = larg(k), t = tex(blocoCv, w / 1.1, 1); const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(w, HN, w), new THREE.MeshStandardMaterial({ map: t, roughness: .95, emissive: 0xff2a1a, emissiveIntensity: 0 }))); m.position.y = k * HN + HN / 2; PIR.add(m); return m; });
const MAT_REV = new THREE.MeshStandardMaterial({ color: 0xf8f2e4, roughness: .18, metalness: .1, emissive: 0xfff0d0, emissiveIntensity: 0, flatShading: true });
const hw = y => B0 / 2 * (1 - (y / HN - 1) / (NIV + .4));
const REVEST = [...Array(NIV)].map((_, k) => { const a0 = hw(k * HN) + .04, a1 = k === NIV - 1 ? .01 : hw((k + 1) * HN) + .04; const m = sombra(new THREE.Mesh(new THREE.CylinderGeometry(a1 * Math.SQRT2, a0 * Math.SQRT2, HN, 4, 1), MAT_REV)); m.rotation.y = Math.PI / 4; m.position.y = k * HN + HN / 2; PIR.add(m); return m; });
const FANTASMA = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.CylinderGeometry(0, B0 / 2 * Math.SQRT2, NIV * HN + .3, 4, 1)), new THREE.LineBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0 })); FANTASMA.rotation.y = Math.PI / 4; FANTASMA.position.set(PX, (NIV * HN + .3) / 2, PZ); add(FANTASMA);
// ---- gente ----
const MAT_PELE = M(0x8a5434), MAT_SAIA = M(0xf2ead6), MAT_CAB = M(0x1a1410);
const pessoa = (roupa = MAT_SAIA) => { const g = new THREE.Group(); add(g);
  const pernas = [-1, 1].map(s => { const p = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.08, .5, 4, 8), MAT_PELE)); p.position.set(0, .35, s * .1); g.add(p); return p; });
  const saia = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.2, .28, .35, 10), roupa)); saia.position.y = .72; g.add(saia);
  const tronco = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.17, .38, 4, 10), MAT_PELE)); tronco.position.y = 1.08; g.add(tronco);
  const cab = sombra(new THREE.Mesh(new THREE.SphereGeometry(.14, 12, 10), MAT_PELE)); cab.position.y = 1.5; g.add(cab); const cb = new THREE.Mesh(new THREE.SphereGeometry(.145, 12, 10, 0, 6.3, 0, 1.4), MAT_CAB); cb.position.y = 1.52; g.add(cb);
  const bracos = [-1, 1].map(s => { const b = new THREE.Group(); b.position.set(0, 1.25, s * .22); g.add(b); const m = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.06, .45, 4, 8), MAT_PELE)); m.position.y = -.25; b.add(m); return b; });
  g.userData = { pernas, bracos, tronco, cab }; return g; };
const anda = (g, t, v = 1, inc = 0) => { const u = g.userData; u.pernas.forEach((p, k) => p.rotation.z = Math.sin(t * 6 * v + k * Math.PI) * .45 * v); g.rotation.z = -inc; };
// faraó
const FARAO = pessoa(M(0xffffff)); { const nem = sombra(new THREE.Mesh(new THREE.ConeGeometry(.3, .5, 4), M(0xe8c040, { metalness: .4, roughness: .4 }))); nem.position.y = 1.62; nem.rotation.y = Math.PI / 4; FARAO.add(nem);
  for (let k = 0; k < 3; k++) { const f = new THREE.Mesh(new THREE.TorusGeometry(.2 - k * .04, .02, 4, 12), M(0x2a4aa8)); f.rotation.x = Math.PI / 2; f.position.y = 1.5 + k * .1; FARAO.add(f); }
  const colar = new THREE.Mesh(new THREE.TorusGeometry(.2, .05, 6, 16), M(0x2a8aa8, { metalness: .3 })); colar.rotation.x = Math.PI / 2; colar.position.y = 1.32; FARAO.add(colar);
  const cetro = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 1.6, 6), M(0xe8c040, { metalness: .5 })); cetro.position.set(.3, 1, 0); FARAO.add(cetro); }
const PALCO = box(-1, 1, 0, .4, -1, 1, M(0xcfae78)); MUNDO.remove(PALCO); FARAO.add(PALCO); PALCO.position.y = -.2; FARAO.position.set(4.5, .4, 3.5);
// equipe: bloco, trenó, cordas e puxadores
const MAT_PEDRA = new THREE.MeshStandardMaterial({ color: 0xd8b680, roughness: .9, flatShading: true, emissive: 0xff2a1a, emissiveIntensity: 0 });
const EQUIPE = new THREE.Group(); add(EQUIPE);
const BLOCO = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.4, .9, .9), MAT_PEDRA)); EQUIPE.add(BLOCO);
const TRENO = new THREE.Group(); EQUIPE.add(TRENO); { const md = M(0x8a5a2e);
  [-1, 1].forEach(s => { const r = sombra(new THREE.Mesh(new THREE.BoxGeometry(2.0, .14, .12), md)); r.position.set(0, .07, s * .38); TRENO.add(r); const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .3, 8), md)); p.rotation.z = Math.PI / 2; p.position.set(.98, .14, s * .38); TRENO.add(p); });
  for (let k = 0; k < 5; k++) { const c = sombra(new THREE.Mesh(new THREE.BoxGeometry(.1, .06, .9), md)); c.position.set(-.8 + k * .4, .17, 0); TRENO.add(c); } }
const MAT_TRENO = TRENO.children[0].material;
const PUXA = [...Array(8)].map(() => { const p = pessoa(); MUNDO.remove(p); EQUIPE.add(p); return p; });
const CORDAS = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 1, 5), M(0xb0905a)); EQUIPE.add(m); return m; });
const MONTE = sombra(new THREE.Mesh(new THREE.SphereGeometry(.5, 14, 8, 0, 6.3, 0, 1.57), M(0xd8aa58))); MONTE.scale.set(.4, .5, 1.2); EQUIPE.add(MONTE);
// aguadeiro e areia molhada
const AGUADEIRO = pessoa(); const JARRO = sombra(new THREE.Mesh(new THREE.SphereGeometry(.18, 12, 10), M(0xb0603a))); JARRO.scale.y = 1.3; AGUADEIRO.add(JARRO); JARRO.position.set(.35, 1.35, 0);
const MOLHADO = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshStandardMaterial({ color: 0x9a7438, roughness: .3, transparent: true, opacity: .85 })); MOLHADO.rotation.x = -Math.PI / 2; MOLHADO.position.y = .02; add(MOLHADO);
const AGUA = [...Array(24)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.035, 6, 5), new THREE.MeshStandardMaterial({ color: 0x5ab8ff, emissive: 0x2a88dd, emissiveIntensity: .5 }))));
// bloco sozinho e carro (comparação de peso)
const BLOCO_S = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.4, .9, .9), MAT_PEDRA)); add(BLOCO_S);
const CARRO = new THREE.Group(); add(CARRO); { const lat = M(0xc8302a, { roughness: .4, metalness: .3 }); box(-.95, .95, .2, .62, -.42, .42, lat, CARRO); box(-.5, .45, .62, .95, -.38, .38, lat, CARRO); box(-.45, .4, .65, .92, -.385, .385, M(0x2a3a4a, { roughness: .1 }), CARRO);
  [[-.6, -.42], [.6, -.42], [-.6, .42], [.6, .42]].forEach(([x, z]) => { const r = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .14, 14), M(0x1a1a1a))); r.rotation.x = Math.PI / 2; r.position.set(x, .2, z); CARRO.add(r); }); }
// pedreira
const PEDREIRA = new THREE.Group(); PEDREIRA.position.set(-13, 0, 0); add(PEDREIRA);
{ const rocha = new THREE.MeshStandardMaterial({ color: 0xe0c48e, roughness: .95, flatShading: true });
  box(-4, 2.5, 0, 3.2, -3, -.4, rocha, PEDREIRA); box(-4, -1.2, 0, 3.2, -.4, 2.2, rocha, PEDREIRA); box(2.5, 4, 0, 2.2, -3, .6, rocha, PEDREIRA); box(-1.2, 2.5, 0, .9, -.4, .4, rocha, PEDREIRA);
  for (let k = 0; k < 6; k++) box(-3 + k * .9, -2.4 + k * .9, 3.2, 3.2 + .2 + hs(k) * .4, -2.8, -1.4, rocha, PEDREIRA); }
const BLOCO_Q = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.4, .9, .9), MAT_PEDRA)); PEDREIRA.add(BLOCO_Q); BLOCO_Q.position.set(.5, .45, -.0);
const RACHA = new THREE.Mesh(new THREE.BoxGeometry(1.5, .03, .03), new THREE.MeshBasicMaterial({ color: 0x3a2a1a })); PEDREIRA.add(RACHA);
const CUNHAS = [...Array(4)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.08, .22, .06), M(0x8a5a2e))); m.position.set(-.1 + k * .35, .95, .47); PEDREIRA.add(m); return m; });
const CORTADORES = [...Array(3)].map((_, k) => { const p = pessoa(); MUNDO.remove(p); PEDREIRA.add(p); p.position.set(-.5 + k * 1.1, .9, 1.3); p.rotation.y = Math.PI / 2;
  const malho = sombra(new THREE.Mesh(new THREE.BoxGeometry(.14, .26, .14), M(0x8a5a2e))); malho.position.y = -.55; p.userData.bracos[1].add(malho); return p; });
// pintura egípcia (painel)
const PAINEL = new THREE.Group(); PAINEL.position.set(40, 0, 25); add(PAINEL);
{ box(-3.4, 3.4, 0, 3.2, -.3, 0, M(0xe6cd96, { roughness: 1 }), PAINEL); box(-3.6, 3.6, 3.2, 3.5, -.4, .1, M(0xc8a46a), PAINEL);
  const f = (x0, x1, y0, y1, c) => box(x0, x1, y0, y1, 0, .03, M(c, { roughness: 1 }), PAINEL);
  for (let k = 0; k < 4; k++) { f(-3.1, 3.1, .35 + k * .7, .37 + k * .7, 0x9a6a3a); }
  f(-2.6, -1.0, 1.1, 2.6, 0xb84a2a); f(-2.4, -1.2, 2.6, 2.95, 0xb84a2a); f(-2.7, -.9, .95, 1.1, 0x5a3a1a);              // estátua no trenó
  for (let k = 0; k < 6; k++) { const x = -.4 + k * .6; f(x, x + .16, 1.2, 1.85, 0x9a4a2a); f(x - .04, x + .2, 1.85, 2.05, 0x2a1a10); f(x + .16, x + .5, 1.55, 1.6, 0x9a4a2a); }   // puxadores
  f(-.85, -.65, 1.0, 1.7, 0x9a4a2a); f(-.9, -.6, 1.7, 1.9, 0x2a1a10); f(-.95, -.75, 1.75, 1.95, 0x3a7ab0); f(-1.05, -.95, 1.0, 1.6, 0x4a9ad8);   // homem com jarro e a água
  f(-3.1, 3.1, 2.95, 3.05, 0x2a6a9a); }
// rampa e trenós subindo
const MAT_RAMPA = new THREE.MeshStandardMaterial({ color: 0xa8784a, roughness: 1, flatShading: true });
const RAMPA = sombra(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 2.4), MAT_RAMPA)); add(RAMPA);
const SUBINDO = [...Array(3)].map(() => { const g = new THREE.Group(); add(g); const b = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.0, .6, .6), MAT_PEDRA)); b.position.y = .4; g.add(b); const s = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.3, .1, .7), M(0x8a5a2e))); s.position.y = .05; g.add(s);
  const ps = [0, 1, 2].map(k => { const p = pessoa(); MUNDO.remove(p); g.add(p); p.scale.setScalar(.75); p.position.set(1.0 + k * .5, 0, (k % 2 ? .25 : -.25)); return p; }); g.userData.ps = ps; return g; });
// linha da estrela ao norte e seta norte
const MIRA = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 1, 6), new THREE.MeshBasicMaterial({ color: 0xfff6c0, transparent: true, opacity: .8 })); add(MIRA);
const SACERDOTE = pessoa(M(0xf8f8f0)); SACERDOTE.position.set(3, 0, 8);
// vila dos trabalhadores
const VILA = new THREE.Group(); VILA.position.set(13, 0, -2); add(VILA);
const FORNOS = []; { const adobe = M(0xb88a58, { roughness: 1 }), adobe2 = M(0xa87a4a, { roughness: 1 });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x = -4 + c * 2.4, z = -3 + r * 2.4; const h = box(x - .9, x + .9, 0, 1.4, z - .8, z + .8, (r + c) % 2 ? adobe : adobe2, VILA); box(x - .25, x + .25, 0, .9, z + .8, z + .83, M(0x3a2414), VILA); box(x - 1, x + 1, 1.4, 1.5, z - .9, z + .9, M(0x9a7040), VILA); }
  for (let k = 0; k < 3; k++) { const f = sombra(new THREE.Mesh(new THREE.SphereGeometry(.5, 14, 8, 0, 6.3, 0, 1.57), M(0x9a6a3a))); f.position.set(-3.5 + k * 3.2, 0, 4.2); VILA.add(f); FORNOS.push(f); } }
const FUMACA = [...Array(18)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.18, 8, 6), new THREE.MeshStandardMaterial({ color: 0xe8e0d8, transparent: true, opacity: .5 }))));
const MORADORES = [...Array(6)].map(() => pessoa());
const PAES = MORADORES.map(p => { const b = sombra(new THREE.Mesh(new THREE.SphereGeometry(.12, 10, 8), M(0xd89a4a))); b.scale.y = .5; p.add(b); b.position.set(.25, 1.1, .15); return b; });
const BRILHOS = [...Array(18)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.14, 0), new THREE.MeshBasicMaterial({ color: 0xfff6c0 }))));
