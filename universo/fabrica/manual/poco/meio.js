// ---------- POÇO (cena escrita à mão, 29/11) · terreno em bloco cortado na frente (z = 0) para ver o poço por dentro ----------
chao.visible = false;
R.toneMappingExposure = 1.1;
const PROF = 10, RP = 1.25, DW = 5.2;                  // fundo do bloco, raio do poço, fundo do poço
const NA_AGUA = -4.15;                                   // nível normal da água (lençol)
// camadas do solo (de cima para baixo): grama, terra, argila, areia, lençol (areia molhada), rocha
const CAMADAS = [[0, .15, '#4f9a33'], [.15, 1.3, '#7b4f2e'], [1.3, 2.9, '#a8603a'], [2.9, 3.75, '#c9a36a'], [3.75, 5.9, '#8fa7b4'], [5.9, 10, '#6d7176']];
const soloC = document.createElement('canvas'); soloC.width = 512; soloC.height = 1024; { const x = soloC.getContext('2d'), py = y => y / PROF * 1024;
  CAMADAS.forEach(([a, b, c]) => { x.fillStyle = c; x.fillRect(0, py(a), 512, py(b) - py(a)); });
  // transição suave entre camadas
  CAMADAS.forEach(([a], k) => { if (!k) return; const g = x.createLinearGradient(0, py(a) - 14, 0, py(a) + 14); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, 'rgba(0,0,0,.18)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, py(a) - 14, 512, 28); });
  for (let k = 0; k < 2600; k++) { const y = hs(k) * 1024, prof = y / 1024 * PROF; const r = prof > 5.9 ? 3 + hs(k + 7) * 9 : prof > 2.9 ? .8 + hs(k + 7) * 1.6 : 1 + hs(k + 7) * 3.2;
    x.fillStyle = prof > 5.9 ? `rgba(40,40,44,${.15 + hs(k + 1) * .25})` : prof > 3.75 ? `rgba(${hs(k) > .6 ? '220,240,255' : '50,70,85'},${.12 + hs(k + 1) * .2})` : `rgba(${hs(k + 3) > .7 ? '230,200,160' : '30,18,10'},${.08 + hs(k + 1) * .14})`;
    x.beginPath(); x.ellipse(hs(k * 3) * 512, y, r * 1.4, r, hs(k + 9) * 3, 0, 6.3); x.fill(); }
  x.strokeStyle = 'rgba(60,36,20,.5)'; x.lineWidth = 1.5; for (let k = 0; k < 40; k++) { let px = hs(k * 5) * 512, y = py(.18); x.beginPath(); x.moveTo(px, y); for (let q = 0; q < 6; q++) { px += (hs(k * 11 + q) - .5) * 18; y += 6 + hs(k + q) * 10; x.lineTo(px, y); } x.stroke(); }   // raízes
  x.fillStyle = '#5fb03d'; x.fillRect(0, 0, 512, py(.12)); for (let k = 0; k < 300; k++) { x.fillStyle = hs(k) > .5 ? '#3f8a2a' : '#78c24e'; x.fillRect(hs(k * 7) * 512, py(.1) + hs(k) * 6, 2, 5 + hs(k + 1) * 6); } }
const texSolo = (y0, y1, larg) => { const t = new THREE.CanvasTexture(soloC); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.set(larg / 6, (y1 - y0) / PROF); t.offset.set(0, (y0 + PROF) / PROF); return t; };
const MAT_TERRA = M(0x7b4f2e), MAT_GRAMA = new THREE.MeshStandardMaterial({ color: 0x5fae3c, roughness: 1 });
// textura da grama de cima (manchas)
const gramaC = document.createElement('canvas'); gramaC.width = gramaC.height = 256; { const x = gramaC.getContext('2d'); x.fillStyle = '#5fae3c'; x.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 900; k++) { x.fillStyle = ['#4f9c31', '#6cbd45', '#7fc957', '#56a537'][k % 4]; x.globalAlpha = .5; x.beginPath(); x.arc(hs(k) * 256, hs(k + 50) * 256, 2 + hs(k + 9) * 6, 0, 6.3); x.fill(); } }
const texGrama = new THREE.CanvasTexture(gramaC); texGrama.colorSpace = THREE.SRGBColorSpace; texGrama.wrapS = texGrama.wrapT = THREE.RepeatWrapping; texGrama.repeat.set(10, 10);
MAT_GRAMA.map = texGrama;
const blocoSolo = (x0, x1, y0, y1, z0, z1) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0),
  [MAT_TERRA, MAT_TERRA, y1 >= 0 ? MAT_GRAMA : MAT_TERRA, MAT_TERRA, new THREE.MeshStandardMaterial({ map: texSolo(y0, y1, x1 - x0), roughness: 1 }), MAT_TERRA]);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); m.receiveShadow = true; S.add(m); return m; };
blocoSolo(-22, -RP, -PROF, 0, -40, 0); blocoSolo(RP, 22, -PROF, 0, -40, 0);
blocoSolo(-RP, RP, -PROF, -DW, -40, 0); blocoSolo(-RP, RP, -DW, 0, -40, -RP);
// cantos entre o quadrado e o buraco redondo (forma extrudada para baixo)
{ const sh = new THREE.Shape(); sh.moveTo(RP, 0); sh.lineTo(RP, -RP); sh.lineTo(-RP, -RP); sh.lineTo(-RP, 0); for (let q = 0; q <= 40; q++) { const a = Math.PI - q / 40 * Math.PI; sh.lineTo(Math.cos(a) * RP, -Math.sin(a) * RP); }
  const g = new THREE.ExtrudeGeometry(sh, { depth: DW, bevelEnabled: false, curveSegments: 40 }); const m = new THREE.Mesh(g, [MAT_GRAMA, new THREE.MeshStandardMaterial({ color: 0x6e4a2e, roughness: 1 })]);
  m.rotation.x = Math.PI / 2; m.receiveShadow = true; S.add(m); }
// parede do buraco (meia casca, terra escura)
const paredeC = document.createElement('canvas'); paredeC.width = 256; paredeC.height = 512; { const x = paredeC.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#5a3a22'); g.addColorStop(.4, '#7a4a2c'); g.addColorStop(.7, '#9a8460'); g.addColorStop(1, '#6f8592'); x.fillStyle = g; x.fillRect(0, 0, 256, 512);
  for (let k = 0; k < 900; k++) { x.fillStyle = `rgba(0,0,0,${.06 + hs(k) * .12})`; x.beginPath(); x.arc(hs(k * 3) * 256, hs(k + 1) * 512, 1 + hs(k + 5) * 3, 0, 6.3); x.fill(); } }
const texParede = new THREE.CanvasTexture(paredeC); texParede.colorSpace = THREE.SRGBColorSpace;
const PAREDE = new THREE.Mesh(new THREE.CylinderGeometry(RP - .01, RP - .01, DW, 40, 1, true, Math.PI / 2, Math.PI), new THREE.MeshStandardMaterial({ map: texParede, side: THREE.BackSide, roughness: 1 }));
PAREDE.position.y = -DW / 2; PAREDE.receiveShadow = true; S.add(PAREDE);
const FUNDO = new THREE.Mesh(new THREE.CircleGeometry(RP, 32, 0, Math.PI), M(0x6f8592)); FUNDO.rotation.x = -Math.PI / 2; FUNDO.position.y = -DW + .01; S.add(FUNDO);
// terra que ainda não foi cavada (fala 0): preenche o buraco e baixa conforme a pá cava
const TERRA_FILL = new THREE.Mesh(new THREE.BoxGeometry(RP * 2, 1, RP), [MAT_TERRA, MAT_TERRA, MAT_TERRA, MAT_TERRA, new THREE.MeshStandardMaterial({ map: texSolo(-DW, 0, RP * 2), roughness: 1 }), MAT_TERRA]);
S.add(TERRA_FILL);
const MONTE = sombra(new THREE.Mesh(new THREE.ConeGeometry(1.1, 1, 9), M(0x8a5a34))); MONTE.position.set(2.2, 0, -1.4); S.add(MONTE);
// cenário: árvores, cerca, casa com caixa d'água, montanhas, nuvens
const arvore = (x, z, k, e = 1) => { const g = new THREE.Group(); g.position.set(x, 0, z);
  const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.14, .2, 1.3, 7), M(0x7a5532))); tr.position.y = .65; g.add(tr);
  if (k % 4 === 0) { [0, 1, 2].forEach(q => { const c = sombra(new THREE.Mesh(new THREE.ConeGeometry(1.1 - q * .25, 1.4, 8), M(0x2f7a3a))); c.position.y = 1.5 + q * .7; g.add(c); }); }
  else { [0, 1, 2].forEach(q => { const co = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.75 + hs(k + q) * .35, 1), M([0x58a83c, 0x6cbb44, 0x4c9a38][(k + q) % 3]))); co.position.set((q - 1) * .45, 1.9 + (q === 1 ? .45 : 0), hs(k * 3 + q) * .3); g.add(co); }); }
  g.scale.setScalar(e * (.9 + hs(k + 5) * .6)); g.rotation.y = hs(k) * 6; S.add(g); };
for (let k = 0; k < 26; k++) { const x = (hs(k) - .5) * 30, z = -7 - hs(k + 9) * 16; if (x > 2 && x < 7.5 && z > -9) continue; arvore(x, z, k); }
for (let k = 0; k < 6; k++) arvore(-10 - hs(k) * 6, -1.5 - hs(k + 3) * 3, k + 30, .9);
for (let k = 0; k < 14; k++) { const a = Math.PI + (k / 13 - .5) * 2.6, r = 62 + hs(k + 2) * 10; const m = new THREE.Mesh(new THREE.ConeGeometry(9 + hs(k) * 7, 10 + hs(k + 1) * 9, 6), M(k % 2 ? 0x9fb8c9 : 0x8faabd)); m.position.set(Math.sin(a) * r, 4, Math.cos(a) * r); S.add(m); }
const NUVENS = [...Array(7)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 5; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1 + hs(k * 7 + q) * .8, 1), M(0xffffff, { roughness: 1 })); b.position.set(q * 1.3 - 2.6, hs(k + q) * .6, hs(q * 3 + k) * .8); g.add(b); }
  g.position.set(-25 + k * 8, 15 + hs(k) * 4, -24 - hs(k + 4) * 8); S.add(g); return g; });
// cerca de madeira atrás
for (let k = 0; k < 22; k++) { const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.1, .8, .1), M(0xb08a5c))); p.position.set(-11 + k, .4, -5.5); S.add(p); }
[.35, .65].forEach(y => { const t = sombra(new THREE.Mesh(new THREE.BoxGeometry(22, .07, .05), M(0xc29a68))); t.position.set(-.5, y, -5.5); S.add(t); });
// casa (tijolo com textura) e caixa d'água no telhado
const tijC = document.createElement('canvas'); tijC.width = 256; tijC.height = 256; { const x = tijC.getContext('2d'); x.fillStyle = '#d9cbb4'; x.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 16; r++) for (let c = 0; c < 9; c++) { x.fillStyle = ['#b9653f', '#c4704a', '#a95a38', '#bd6a45'][(r * 3 + c) % 4]; x.fillRect(c * 32 - (r % 2) * 16 + 1, r * 16 + 1, 30, 14); } }
const texTij = new THREE.CanvasTexture(tijC); texTij.colorSpace = THREE.SRGBColorSpace; texTij.wrapS = texTij.wrapT = THREE.RepeatWrapping; texTij.repeat.set(2, 1.4);
const CASA = new THREE.Group(); CASA.position.set(4.3, 0, -4.4); CASA.rotation.y = -.5; S.add(CASA);
const corpo = sombra(new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.2, 2.6), new THREE.MeshStandardMaterial({ map: texTij, roughness: .9 }))); corpo.position.y = 1.1; CASA.add(corpo);
const telhado = sombra(new THREE.Mesh(new THREE.ConeGeometry(2.55, 1.1, 4), M(0xb8492b))); telhado.rotation.y = Math.PI / 4; telhado.scale.set(1.05, 1, .85); telhado.position.y = 2.75; CASA.add(telhado);
const porta = new THREE.Mesh(new THREE.BoxGeometry(.6, 1.2, .05), M(0x7a4a2a)); porta.position.set(-.6, .6, 1.31); CASA.add(porta);
const janela = new THREE.Mesh(new THREE.BoxGeometry(.7, .55, .05), M(0x3d6f9a, { roughness: .2, metalness: .3 })); janela.position.set(.7, 1.3, 1.31); CASA.add(janela);
const CAIXA = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.5, .55, .75, 24), new THREE.MeshStandardMaterial({ color: 0x2a6fb5, roughness: .45 }))); CAIXA.position.set(.5, 3.55, 0); CASA.add(CAIXA);
const CAIXA_TAMPA = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.53, .53, .08, 24), M(0x245f9c))); CAIXA_TAMPA.position.set(.5, 3.96, 0); CASA.add(CAIXA_TAMPA);
// concreto (textura com poros)
const concC = document.createElement('canvas'); concC.width = concC.height = 256; { const x = concC.getContext('2d'); x.fillStyle = '#b9bcbd'; x.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 1500; k++) { x.fillStyle = hs(k) > .5 ? 'rgba(255,255,255,.18)' : 'rgba(0,0,0,.14)'; x.fillRect(hs(k * 3) * 256, hs(k + 1) * 256, 1 + hs(k + 2) * 2.5, 1 + hs(k + 4) * 2.5); } }
const texConc = new THREE.CanvasTexture(concC); texConc.colorSpace = THREE.SRGBColorSpace; texConc.wrapS = texConc.wrapT = THREE.RepeatWrapping; texConc.repeat.set(3, 1);
const CONC = new THREE.MeshStandardMaterial({ map: texConc, roughness: .9, side: THREE.DoubleSide });
const CONC_CORTE = M(0x9fa3a5);
// anel de concreto em meia volta (corte), com as duas faces cortadas
const RI = RP - .2, HAN = DW / 5;
const anel = (ri, ro, h) => { const g = new THREE.Group();
  const lat = sombra(new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(ri, 0), new THREE.Vector2(ro, 0), new THREE.Vector2(ro, h), new THREE.Vector2(ri, h), new THREE.Vector2(ri, 0)], 36, Math.PI / 2, Math.PI), CONC)); g.add(lat);
  [-1, 1].forEach(s => { const c = new THREE.Mesh(new THREE.BoxGeometry(ro - ri, h, .02), CONC_CORTE); c.position.set(s * (ri + ro) / 2, h / 2, .01); g.add(c); });
  S.add(g); return g; };
const ANEIS = [...Array(5)].map((_, k) => { const g = anel(RI, RP, HAN - .03); g.y0 = -DW + k * HAN; return g; });
// furinhos nos dois anéis de baixo (pontos escuros na face interna)
const FUROS = []; [0, 1].forEach(k => { for (let q = 0; q < 7; q++) { const a = Math.PI / 2 + .25 + q * (Math.PI - .5) / 6, y = .25 + (q % 2) * .4;
  const f = new THREE.Mesh(new THREE.CircleGeometry(.055, 10), new THREE.MeshBasicMaterial({ color: 0x1b1d20 })); f.position.set(Math.sin(a) * (RI - .005), y, Math.cos(a) * (RI - .005)); f.lookAt(0, y, 0); ANEIS[k].add(f); FUROS.push({ f, a, y: ANEIS[k].y0 + y }); } });
// água do poço: meio cilindro + face da frente
const MAT_AGUA = new THREE.MeshStandardMaterial({ color: 0x3a9be0, transparent: true, opacity: .78, roughness: .15, metalness: .1, side: THREE.DoubleSide });
const AGUA = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 32, 1, false, Math.PI / 2, Math.PI), MAT_AGUA); S.add(AGUA);
const AGUA_F = new THREE.Mesh(new THREE.PlaneGeometry(2, 1), MAT_AGUA); S.add(AGUA_F);
const AGUA_TOPO = new THREE.Mesh(new THREE.CircleGeometry(1, 32, 0, Math.PI), new THREE.MeshStandardMaterial({ color: 0x8fd0ff, transparent: true, opacity: .55, roughness: .05 })); AGUA_TOPO.rotation.x = -Math.PI / 2; S.add(AGUA_TOPO);
// pedaços de terra que desabam (fala 2) e monte no fundo
const TORROES = [...Array(16)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.DodecahedronGeometry(.13 + hs(k) * .14, 0), M(k % 3 ? 0x7b4f2e : 0x9a6a40))); S.add(m);
  const a = Math.PI / 2 + .3 + hs(k + 4) * (Math.PI - .6); m.a = a; m.y0 = -.3 - hs(k + 8) * (DW - 1.6); return m; });
const MONTE_FUNDO = new THREE.Mesh(new THREE.CylinderGeometry(.2, RP - .05, 1, 24, 1, false, Math.PI / 2, Math.PI), M(0x7a5434)); S.add(MONTE_FUNDO);
// filtro de fundo: pedras + areia grossa
const PEDRAS = [...Array(22)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.1 + hs(k) * .07, 0), M([0x8d9196, 0xa3a7ab, 0x777b80][k % 3]))); S.add(m);
  const a = Math.PI / 2 + .15 + hs(k + 2) * (Math.PI - .3), r = .15 + hs(k + 5) * (RI - .25); m.alvo = V(Math.sin(a) * r, -DW + .12 + (k % 3) * .1, Math.cos(a) * r); return m; });
const AREIA = new THREE.Mesh(new THREE.CylinderGeometry(RI - .01, RI - .01, .22, 32, 1, false, Math.PI / 2, Math.PI), M(0xd9c08a)); S.add(AREIA);
const SUJEIRA = [...Array(30)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.03 + hs(k) * .03, 6, 4), M(0x6b4a2a)); S.add(m); return m; });
// boneco (cápsula + cabeça) com pá e balde
const boneco = (cor) => { const g = new THREE.Group(); const c = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.14, .3, 4, 10), M(cor))); c.position.y = .3; g.add(c);
  const h = sombra(new THREE.Mesh(new THREE.SphereGeometry(.13, 14, 10), M(0xe0ac80))); h.position.y = .66; g.add(h);
  const chapeu = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .03, 16), M(0xe8c35a))); chapeu.position.y = .76; g.add(chapeu);
  const copa = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.1, .12, .1, 14), M(0xe8c35a))); copa.position.y = .81; g.add(copa); S.add(g); return g; };
const BONECO = boneco(0xff6a1f); BONECO.scale.setScalar(1.6);
const PA = new THREE.Group(); { const cabo = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 1.1, 6), M(0x9a6a3a))); cabo.position.y = .55; PA.add(cabo);
  const lam = sombra(new THREE.Mesh(new THREE.BoxGeometry(.22, .26, .03), M(0x9aa0a6, { metalness: .6, roughness: .35 }))); lam.position.y = -.05; PA.add(lam); } S.add(PA);
const BALDE = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.16, .12, .26, 14), M(0x9aa0a6, { metalness: .5, roughness: .35 }))); S.add(BALDE);
const CORDA = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(0, 0, 0), V(0, 1, 0)]), new THREE.LineBasicMaterial({ color: 0x8a6a3a })); S.add(CORDA);
const SUOR = [...Array(5)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.035, 6, 4), new THREE.MeshBasicMaterial({ color: 0x8fd0ff })); S.add(m); return m; });
// proteção: mureta (meia), piso inclinado (meio cone), tampa (meio disco)
const MURETA = anel(RP - .04, RP + .16, .7);
const PISO = sombra(new THREE.Mesh(new THREE.CylinderGeometry(RP + .18, 2.3, .16, 36, 1, false, Math.PI / 2, Math.PI), new THREE.MeshStandardMaterial({ map: texConc, roughness: .9 }))); S.add(PISO);
const TAMPA = sombra(new THREE.Mesh(new THREE.CylinderGeometry(RP + .22, RP + .22, .09, 36, 1, false, Math.PI / 2, Math.PI), M(0x6d757c, { metalness: .4, roughness: .5 }))); S.add(TAMPA);
// fossa (caixa enterrada à esquerda, cortada na frente) e mancha de esgoto
const FOSSA = new THREE.Group(); S.add(FOSSA);
{ const cx = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.2, 1.6), M(0x8e9295)); cx.position.set(0, -1.1, -.8); FOSSA.add(cx);
  const dentro = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.7), M(0x4b3a1e, { roughness: .4 })); dentro.position.set(0, -1.25, .015); FOSSA.add(dentro);
  const borda = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.2), new THREE.MeshBasicMaterial({ color: 0x5b5f62 })); borda.position.set(0, -1.1, .01); FOSSA.add(borda);
  const tampa = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.7, .12, 1.7), M(0x7c8084))); tampa.position.set(0, .04, -.8); FOSSA.add(tampa); }
const PLUMA = [...Array(46)].map((_, k) => { const m = new THREE.Mesh(new THREE.CircleGeometry(.07 + hs(k) * .09, 10), new THREE.MeshBasicMaterial({ color: k % 2 ? 0x5d6b2a : 0x6e5a24, transparent: true, opacity: .85 })); m.position.z = .03; S.add(m); return m; });
const REGUA = new THREE.Group(); { const l = new THREE.Mesh(new THREE.BoxGeometry(1, .07, .07), new THREE.MeshBasicMaterial({ color: 0xffd21f })); REGUA.add(l); REGUA.l = l;
  [-1, 1].forEach(s => { const p = new THREE.Mesh(new THREE.ConeGeometry(.16, .34, 10), new THREE.MeshBasicMaterial({ color: 0xffd21f })); p.rotation.z = s * -Math.PI / 2; REGUA.add(p); REGUA['p' + (s > 0 ? 'd' : 'e')] = p; }); } S.add(REGUA);
// bomba submersa, cano, boia
const BOMBA = new THREE.Group(); { const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, .8, 20), M(0x2f6fd6, { metalness: .5, roughness: .3 }))); BOMBA.add(c);
  const f = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.17, .17, .1, 20), M(0x23262a))); f.position.y = -.1; BOMBA.add(f);
  const luz = new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 8), new THREE.MeshBasicMaterial({ color: 0x39ff6a })); luz.position.set(0, .25, .16); BOMBA.add(luz); BOMBA.luz = luz; } S.add(BOMBA);
const CANO_M = M(0xe9e9e4, { roughness: .5 });
const CANO_V = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, 1, 10), CANO_M)); S.add(CANO_V);
const CANO_H = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, 1, 10), CANO_M)); CANO_H.rotation.z = Math.PI / 2; S.add(CANO_H);
const CANO_C = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, 1, 10), CANO_M)); S.add(CANO_C);
const GOTAS_CANO = [...Array(36)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), new THREE.MeshStandardMaterial({ color: 0x2f9bff, emissive: 0x1a6ad0, emissiveIntensity: .8 })); S.add(m); return m; });
const BOIA = sombra(new THREE.Mesh(new THREE.SphereGeometry(.11, 14, 10), M(0xff7a1a, { roughness: .4 }))); S.add(BOIA);
const FIO_BOIA = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(0, 0, 0), V(0, 1, 0)]), new THREE.LineBasicMaterial({ color: 0x222222 })); S.add(FIO_BOIA);
// chuva entrando na terra (fala 1) e água correndo no lençol
const INFILTRA = [...Array(40)].map((_, k) => { const m = new THREE.Mesh(new THREE.CircleGeometry(.06, 8), new THREE.MeshBasicMaterial({ color: 0x4fb4ff })); m.position.z = .03; S.add(m); return m; });
const BRILHO_LENCOL = new THREE.Mesh(new THREE.PlaneGeometry(44, 2.15), new THREE.MeshBasicMaterial({ color: 0x4fb4ff, transparent: true, opacity: 0, depthWrite: false })); BRILHO_LENCOL.position.set(0, -4.82, .02); S.add(BRILHO_LENCOL);
// enxurrada na superfície (falas 7 e 8)
const ENXURRADA = [...Array(40)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.05, 6, 4), M(0x7a5a36)); S.add(m); return m; });
const SOL = new THREE.Mesh(new THREE.IcosahedronGeometry(.9, 2), new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, fog: false })); SOL.position.set(-3, 12, -6); S.add(SOL);
