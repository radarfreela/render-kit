// ---------- PARAQUEDAS (cena escrita à mão, 01/12) · céu altíssimo ao meio-dia, plantações em xadrez lá embaixo; a câmera segue o paraquedista ----------
chao.visible = false;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = (m, g = MUNDO) => { g.add(m); return m; };
const box = (w, h, d, mat, x, y, z, g = MUNDO) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); m.position.set(x, y, z); g.add(m); return m; };
const tex = (cv, rx, ry) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
const UP = V(0, 1, 0);
const ligar = (m, a, b) => { const d = b.clone().sub(a), l = d.length(); m.position.copy(a).add(b).multiplyScalar(.5); m.scale.set(1, Math.max(l, .001), 1); m.quaternion.setFromUnitVectors(UP, d.normalize()); };
// céu turquesa de meio-dia (domo) e névoa clara lá embaixo
{ const paradas = [[-1, 0xcfe8e0], [-.2, 0xd8efe8], [0, 0xbfe6f2], [.25, 0x6cc6ec], [.6, 0x2f8fd8], [1, 0x1a5ab0]];
  const g = new THREE.SphereGeometry(190, 40, 20), p = g.attributes.position, cs = [], c = new THREE.Color(), a = new THREE.Color();
  for (let k = 0; k < p.count; k++) { const y = p.getY(k) / 190; let j = 0; while (j < paradas.length - 2 && y > paradas[j + 1][0]) j++; const [y0, h0] = paradas[j], [y1, h1] = paradas[j + 1];
    c.setHex(h0).lerp(a.setHex(h1), cl((y - y0) / (y1 - y0))); cs.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3));
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })); m.renderOrder = -10; S.add(m); }
S.fog.color.setHex(0xcfe8e0); CEU.setHex(0xcfe8e0); S.background.setHex(0xcfe8e0); S.fog.near = 70; S.fog.far = 230;
sol.color.setHex(0xffffff); sol.intensity = 2.7; sol.position.set(5, 14, 6); hemi.color.setHex(0xe8f6ff); hemi.groundColor.setHex(0x8aa060); hemi.intensity = 1.2; R.toneMappingExposure = 1.02;
Object.assign(sol.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, far: 50 }); sol.shadow.camera.updateProjectionMatrix();
// ---- chão: plantações em xadrez, estradas e um alvo ----
const xadrez = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 512; const x = cv.getContext('2d'); const cores = ['#7cb84a', '#c9b04a', '#5a9a3a', '#a8c85a', '#8a6a3a', '#e0c86a', '#4a8a4a'];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { x.fillStyle = cores[Math.floor(hs(r * 8 + c) * cores.length)]; x.fillRect(c * 64, r * 64, 64, 64);
    x.strokeStyle = 'rgba(0,0,0,.08)'; x.lineWidth = 2; for (let l = 0; l < 6; l++) { x.beginPath(); x.moveTo(c * 64, r * 64 + l * 11); x.lineTo(c * 64 + 64, r * 64 + l * 11); x.stroke(); } }
  x.fillStyle = '#d8cfb8'; x.fillRect(0, 252, 512, 8); x.fillRect(252, 0, 8, 512); return cv; })();
const CHAO = new THREE.Group(); add(CHAO);
{ const p = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshStandardMaterial({ map: tex(xadrez, 6, 6), roughness: 1 })); p.rotation.x = -Math.PI / 2; p.receiveShadow = true; CHAO.add(p);
  for (let k = 0; k < 40; k++) { const tr = new THREE.Group(); tr.position.set((hs(k) - .5) * 120, 0, (hs(k + 1) - .5) * 120); CHAO.add(tr);
    const c = sombra(new THREE.Mesh(new THREE.SphereGeometry(.9 + hs(k + 2) * .8, 10, 8), M(0x3a7a3a))); c.position.y = 1.2; tr.add(c); }
  for (let k = 0; k < 6; k++) { box(2.2, 1.4, 1.6, M([0xd85a3a, 0xf4f4f0, 0xe8c23a][k % 3]), -14 + hs(k) * 30, .7, -14 + hs(k + 3) * 30, CHAO); } }
const ALVO = new THREE.Group(); ALVO.position.set(3.5, .05, -2); CHAO.add(ALVO);
[[2.2, 0xffffff], [1.7, 0xe8342a], [1.1, 0xffffff], [.55, 0xe8342a]].forEach(([r, c], k) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 32), new THREE.MeshStandardMaterial({ color: c, roughness: .9 })); m.rotation.x = -Math.PI / 2; m.position.y = .01 + k * .01; ALVO.add(m); });
// nuvenzinhas abaixo (passam subindo durante a queda)
const NUV = [...Array(14)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 4; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(.8 + hs(k * 3 + q) * .7, 2), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, transparent: true, opacity: .92 })); b.position.set(q * 1 - 1.5, hs(k + q) * .3, hs(q + k) * .6); b.scale.y = .55; g.add(b); }
  g.userData.p = V((hs(k + 5) - .5) * 26, 0, -6 - hs(k + 6) * 18); g.userData.f = hs(k + 9); add(g); return g; });
// avião que solta o paraquedista (fala 0)
const AVIAO = new THREE.Group(); add(AVIAO);
box(3.2, .6, .6, M(0xf4f4f0), 0, 0, 0, AVIAO); box(.8, .06, 5, M(0xf4f4f0), .2, .2, 0, AVIAO); box(.6, .8, .06, M(0xe8342a), -1.5, .4, 0, AVIAO); box(.7, .06, 1.6, M(0xf4f4f0), -1.5, .1, 0, AVIAO);
// ---- o paraquedista ----
const PES = new THREE.Group(); add(PES);                         // pivô nos ombros
const CORPO = new THREE.Group(); PES.add(CORPO);
const MAT_MAC = M(0xff6a1a, { roughness: .6 }), MAT_PELE = M(0xc98e64);
const TRONCO = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.24, .55, 4, 12), MAT_MAC)); TRONCO.position.y = -.42; CORPO.add(TRONCO);
const CAB = sombra(new THREE.Mesh(new THREE.SphereGeometry(.2, 16, 12), M(0x2a2d33))); CAB.position.y = .1; CORPO.add(CAB);
const VISOR = sombra(new THREE.Mesh(new THREE.SphereGeometry(.15, 14, 10, -1, 2, 1, .9), new THREE.MeshStandardMaterial({ color: 0x3ad0ff, roughness: .1, metalness: .4 }))); VISOR.position.set(0, .1, .06); CORPO.add(VISOR);
const BRACOS = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(s * .26, -.18, 0); CORPO.add(g); const b = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.08, .48, 4, 8), MAT_MAC)); b.position.y = -.3; g.add(b);
  const m = sombra(new THREE.Mesh(new THREE.SphereGeometry(.08, 10, 8), M(0x2a2d33))); m.position.y = -.6; g.add(m); return g; });
const PERNAS = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(s * .12, -.8, 0); CORPO.add(g); const b = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.1, .55, 4, 8), M(0x2a3a5a))); b.position.y = -.32; g.add(b);
  const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.14, .1, .26), M(0x1a1a1a))); p.position.set(0, -.68, .06); g.add(p); return g; });
// mochila (contêiner) nas costas, aparelho automático
const MOCHILA = box(.46, .62, .2, M(0x2a3a5a), 0, -.42, -.28, CORPO);
const MAT_AAD = new THREE.MeshStandardMaterial({ color: 0x2a2d33, emissive: 0xffc21a, emissiveIntensity: 0 });
const AAD = box(.14, .08, .05, MAT_AAD, .12, -.18, -.39, CORPO);
// arnês: tiras no peito e nas pernas
const MAT_ARNES = M(0x1a1a1a, { roughness: .5 });
const ARNES = new THREE.Group(); CORPO.add(ARNES);
[-1, 1].forEach(s => { const t = box(.06, .7, .06, MAT_ARNES, s * .17, -.45, .2, ARNES); t.rotation.z = s * .15; const p = new THREE.Mesh(new THREE.TorusGeometry(.13, .035, 6, 14), MAT_ARNES); p.position.set(s * .12, -.85, 0); p.rotation.x = Math.PI / 2; ARNES.add(p); });
box(.5, .06, .08, MAT_ARNES, 0, -.3, .22, ARNES); box(.12, .1, .06, M(0xd8dce0, { metalness: .7 }), 0, -.3, .27, ARNES);
// ---- velames ----
const LISTRAS = [0xe8342a, 0xffc21a, 0x2f6fd0, 0x3ab06a, 0xff6a1a, 0x9a4ad0];
const domo = (r, cores) => { const g = new THREE.SphereGeometry(r, 24, 8, 0, Math.PI * 2, 0, Math.PI / 2.6); const cs = [], c = new THREE.Color(), p = g.attributes.position;
  for (let k = 0; k < p.count; k++) { const a = (Math.atan2(p.getZ(k), p.getX(k)) + Math.PI) / (Math.PI * 2); c.setHex(cores[Math.floor(a * 12) % cores.length]); cs.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .7, emissive: 0xffa21f, emissiveIntensity: 0 })); };
const VEL_RED = new THREE.Group(); add(VEL_RED);                 // velame redondo (falas 2–9)
const DOMO = domo(2.2, LISTRAS); VEL_RED.add(DOMO); DOMO.castShadow = true;
const BORDA = [...Array(12)].map((_, k) => { const a = k / 12 * Math.PI * 2; return V(Math.cos(a) * 2.2 * Math.sin(Math.PI / 2.6), 2.2 * Math.cos(Math.PI / 2.6), Math.sin(a) * 2.2 * Math.sin(Math.PI / 2.6)); });
const VEL_ASA = new THREE.Group(); add(VEL_ASA);                 // velame-asa (falas 10–13): células com bolsões de ar
const MAT_CEL = [0xe8342a, 0xffc21a, 0x2f6fd0].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: .7, flatShading: true, emissive: 0xffa21f, emissiveIntensity: 0 }));
const CELS = [...Array(9)].map((_, k) => { const a = (k - 4) * .12, g = new THREE.Group(); g.position.set(Math.sin(a) * 4, Math.cos(a) * 4 - 4, 0); g.rotation.z = -a; VEL_ASA.add(g);
  const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.46, .28, 1.5), MAT_CEL[k % 3])); g.add(m); const boca = new THREE.Mesh(new THREE.PlaneGeometry(.4, .2), new THREE.MeshBasicMaterial({ color: 0x1a1a1a })); boca.position.z = .76; g.add(boca); return g; });
const PONTAS_ASA = CELS.map(g => g.position.clone().add(V(0, -.14, 0)));
// reserva (fala 12): redondo branco e azul
const VEL_RES = new THREE.Group(); add(VEL_RES); const DOMO_R = domo(1.9, [0xf4f4f0, 0x2f6fd0]); VEL_RES.add(DOMO_R);
// extrator (paraquedinha) e saco do velame
const EXTR = new THREE.Group(); add(EXTR); const DOMO_E = domo(.42, [0xffc21a, 0x1a1a1a]); EXTR.add(DOMO_E);
const SACO = box(.3, .4, .2, M(0x2a3a5a), 0, 0, 0);
const CORDA_E = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, 1, 4), M(0x2a2d33))); add(CORDA_E);
// linhas (cilindros esticados a cada quadro)
const MAT_LINHA = new THREE.MeshStandardMaterial({ color: 0xf4f4f0, roughness: .6, emissive: 0xffa21f, emissiveIntensity: 0 });
const LINHAS = [...Array(12)].map(() => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 1, 4), MAT_LINHA); add(m); return m; });
const LINHAS_R = [...Array(12)].map(() => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 1, 4), MAT_LINHA); add(m); return m; });
// ar e velocidade
const RISCOS = [...Array(40)].map(() => add(new THREE.Mesh(new THREE.BoxGeometry(.025, 1.6, .025), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7 }))));
const AR = [...Array(30)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .8 }))));
const MAT_DOR = new THREE.MeshBasicMaterial({ color: 0xff2a1a, transparent: true, opacity: 0, depthWrite: false });
const DOR = new THREE.Mesh(new THREE.SphereGeometry(.75, 16, 12), MAT_DOR); add(DOR);
const BRILHOS = [...Array(16)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.1, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
const NUVENS = [];
