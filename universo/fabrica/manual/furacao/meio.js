// ---------- FURACÃO (cena escrita à mão, 01/12) · oceano turquesa visto de lado e de cima, nuvens em espiral; litoral verde com coqueiros à direita ----------
chao.visible = false;
R.toneMappingExposure = 1.06; hemi.color.setHex(0xe8f6ff); hemi.groundColor.setHex(0x1a6a7a); hemi.intensity = 1.1; sol.color.setHex(0xfff4e0); sol.intensity = 2.3; sol.position.set(10, 30, 14);
Object.assign(sol.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 80 }); sol.shadow.camera.updateProjectionMatrix();
C.far = 900; C.updateProjectionMatrix();
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const tex = (cv, rx = 1, ry = 1) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
const tela = (w, h, f) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; f(cv.getContext('2d'), w, h); return cv; };
// céu: azul claro com faixa lilás no horizonte
S.add(new THREE.Mesh(new THREE.SphereGeometry(500, 32, 16), new THREE.MeshBasicMaterial({ map: tex(tela(4, 256, x => { const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#3a8ad8'); g.addColorStop(.4, '#8ccaf0'); g.addColorStop(.5, '#d8d0f0'); g.addColorStop(1, '#1a8a9a'); x.fillStyle = g; x.fillRect(0, 0, 4, 256); })), side: THREE.BackSide, fog: false, depthWrite: false })));
S.background.setHex(0x8ccaf0); S.fog.color.setHex(0xbfe2f0); S.fog.near = 60; S.fog.far = 320;
// oceano turquesa com ondinhas
const marTex = tex(tela(256, 256, (x, w, h) => { x.fillStyle = '#16b4c4'; x.fillRect(0, 0, w, h); for (let k = 0; k < 140; k++) { x.strokeStyle = `rgba(255,255,255,${.12 + hs(k) * .18})`; x.lineWidth = 2; const a = hs(k + 1) * w, b = hs(k + 2) * h; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + 8, b - 4, a + 16, b); x.stroke(); } }), 40, 40);
const MAR = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshStandardMaterial({ map: marTex, roughness: .25, metalness: .1 })); MAR.rotation.x = -Math.PI / 2; MAR.receiveShadow = true; add(MAR);
// calor do mar embaixo da tempestade
const MAT_CALOR = new THREE.MeshBasicMaterial({ map: tex(tela(256, 256, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,150,60,.85)'); g.addColorStop(.6, 'rgba(255,120,40,.35)'); g.addColorStop(1, 'rgba(255,120,40,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); })), transparent: true, opacity: 0, depthWrite: false });
const CALOR = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), MAT_CALOR); CALOR.rotation.x = -Math.PI / 2; CALOR.position.y = .02; add(CALOR);
// litoral: areia, gramado, casas, coqueiros
const LITORAL = new THREE.Group(); add(LITORAL);
{ const ar = new THREE.Mesh(new THREE.BoxGeometry(4, .3, 60), M(0xf2d9a0)); ar.position.set(9, .1, 0); LITORAL.add(ar); const gr = new THREE.Mesh(new THREE.BoxGeometry(60, .5, 60), M(0x5aa84a)); gr.position.set(41, .2, 0); gr.receiveShadow = true; LITORAL.add(gr); }
const COQUEIROS = [...Array(9)].map((_, k) => { const g = new THREE.Group(); const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.08, .12, 2.2, 6), M(0x9a7a52))); tr.geometry.translate(0, 1.1, 0); g.add(tr);
  const copa = new THREE.Group(); copa.position.y = 2.2; g.add(copa); for (let f = 0; f < 7; f++) { const fo = sombra(new THREE.Mesh(new THREE.ConeGeometry(.2, 1.6, 4), M(f % 2 ? 0x3f9a3a : 0x2f8a34))); fo.scale.z = .3; const a = f / 7 * Math.PI * 2; fo.position.set(Math.cos(a) * .65, -.1, Math.sin(a) * .65); fo.rotation.set(Math.sin(a) * 1.2, 0, -Math.cos(a) * 1.2); copa.add(fo); }
  g.position.set(8.4 + hs(k) * 1.6, .25, -9 + k * 2.2); g.copa = copa; g.tr = tr; LITORAL.add(g); return g; });
const CASAS = [...Array(8)].map((_, k) => { const g = new THREE.Group(); const c = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.1, .8, 1), M([0xf28b82, 0xfbbc04, 0x8ab4f8, 0xffffff, 0xc58af9, 0x81c995][k % 6]))); c.position.y = .4; g.add(c);
  const tel = sombra(new THREE.Mesh(new THREE.ConeGeometry(.85, .5, 4), M(0xc0522f))); tel.rotation.y = Math.PI / 4; tel.position.y = 1.05; g.add(tel); g.tel = tel; g.position.set(12 + (k % 2) * 2.2, .45, -7 + Math.floor(k / 2) * 3.6); LITORAL.add(g); return g; });
// tempestade: nuvens em espiral (centro móvel), parede do olho, torre inicial
const TEMP = new THREE.Group(); add(TEMP);
const MAT_NUVEM = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true });
const MAT_NUVEM_E = new THREE.MeshStandardMaterial({ color: 0xdfe6ee, roughness: 1, flatShading: true });
const NB = 230, BRACOS = 4;
const PUFS = [...Array(NB)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), k % 3 ? MAT_NUVEM : MAT_NUVEM_E)); m.arm = k % BRACOS; m.s = hs(k + 11); m.r0 = .5 + hs(k + 3) * .5; m.v = hs(k + 5); TEMP.add(m); return m; });
const PAREDE = [...Array(36)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), MAT_NUVEM)); m.a = k / 36 * Math.PI * 2; m.v = hs(k + 50); TEMP.add(m); return m; });
const MAT_PAR_LUZ = new THREE.MeshBasicMaterial({ color: 0xffd21f, transparent: true, opacity: 0, depthTest: false });
const PAR_LUZ = new THREE.Mesh(new THREE.TorusGeometry(1.5, .1, 8, 64), MAT_PAR_LUZ); PAR_LUZ.rotation.x = -Math.PI / 2; PAR_LUZ.position.y = 5.6; PAR_LUZ.renderOrder = 6; TEMP.add(PAR_LUZ);
const MAT_OLHO = new THREE.MeshBasicMaterial({ color: 0xffd21f, transparent: true, opacity: 0, depthTest: false });
const OLHO_LUZ = new THREE.Mesh(new THREE.RingGeometry(.85, 1, 48), MAT_OLHO); OLHO_LUZ.rotation.x = -Math.PI / 2; OLHO_LUZ.position.y = .12; OLHO_LUZ.renderOrder = 6; TEMP.add(OLHO_LUZ);
// vapor subindo, calor solto na nuvem
const VAPOR = [...Array(60)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.14, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7, depthWrite: false })); TEMP.add(m); return m; });
const CALORES = [...Array(24)].map(() => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.16, 0), new THREE.MeshBasicMaterial({ color: 0xff8a2a, transparent: true, opacity: .9 })); TEMP.add(m); return m; });
// chuva da tempestade
const GOTAS = [...Array(160)].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(.03, .5, .03), new THREE.MeshBasicMaterial({ color: 0xcfe6ff, transparent: true, opacity: .6 })); TEMP.add(m); return m; });
// vento (riscos) e telhados voando
const VENTO = [...Array(40)].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(1.6, .04, .04), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 })); add(m); return m; });
// termômetro do mar (26 graus)
const TERMO = new THREE.Group(); add(TERMO);
{ const vidro = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, 3, 16), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .45, roughness: .1 })); vidro.position.y = 1.5; TERMO.add(vidro);
  const bulbo = new THREE.Mesh(new THREE.SphereGeometry(.38, 16, 12), new THREE.MeshStandardMaterial({ color: 0xe8402f, emissive: 0xe8402f, emissiveIntensity: .3 })); TERMO.add(bulbo);
  const col = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, 1, 12), new THREE.MeshStandardMaterial({ color: 0xe8402f, emissive: 0xe8402f, emissiveIntensity: .3 })); col.geometry.translate(0, .5, 0); col.position.y = .2; TERMO.add(col); TERMO.col = col;
  for (let k = 0; k < 9; k++) { const r = new THREE.Mesh(new THREE.BoxGeometry(k % 2 ? .18 : .3, .03, .03), M(0x1c1c1e)); r.position.set(.3, .5 + k * .3, .2); TERMO.add(r); }
  const marca = new THREE.Mesh(new THREE.BoxGeometry(.55, .07, .05), new THREE.MeshBasicMaterial({ color: 0xffd21f })); marca.position.set(.32, 2.0, .22); TERMO.add(marca); }
// velocímetro do vento (ponteiro passa da faixa vermelha)
const VELO = new THREE.Group(); add(VELO);
{ [[0, .6, 0x5ac85a], [.6, .3, 0xf5c518], [.9, .1 + 1e-3, 0xe8402f]].forEach(([a, l, c]) => { const m = new THREE.Mesh(new THREE.RingGeometry(.9, 1.2, 40, 1, Math.PI - a * Math.PI - l * Math.PI, l * Math.PI), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); VELO.add(m); });
  const fundo = new THREE.Mesh(new THREE.CircleGeometry(1.35, 40, 0, Math.PI), new THREE.MeshBasicMaterial({ color: 0x1c2430, side: THREE.DoubleSide })); fundo.position.z = -.01; VELO.add(fundo);
  const pont = new THREE.Mesh(new THREE.BoxGeometry(1.05, .07, .03), new THREE.MeshBasicMaterial({ color: 0xffffff })); pont.geometry.translate(.52, 0, .02); VELO.add(pont); VELO.pont = pont;
  const eixo = new THREE.Mesh(new THREE.CircleGeometry(.1, 16), new THREE.MeshBasicMaterial({ color: 0xffffff })); eixo.position.z = .03; VELO.add(eixo); }
const TELHAS = CASAS.slice(0, 4).map(c => c.tel);
const NUVENS = [];
const BRILHOS = [...Array(14)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.15, 0), new THREE.MeshBasicMaterial({ color: 0xfff2b0 }))));
