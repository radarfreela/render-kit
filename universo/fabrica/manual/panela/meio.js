// ---------- PANELA DE PRESSÃO (cena escrita à mão, 30/11) · panela cortada ao meio na frente (z = 0) para ver por dentro ----------
chao.visible = false;
// nome de várias palavras: só a última sequência da fala vira rótulo (evita "DE" solto em "anel de borracha")
for (const i of Object.keys(NOMES)) { if (+i >= INI.length) continue; const a = INI[i][0], b = INI[+i + 1] ? INI[+i + 1][0] : PAL.length; const js = [...REV].filter(j => j >= a && j < b).sort((x, y) => x - y);
  let ini = js.length - 1; while (ini > 0 && js[ini - 1] === js[ini] - 1) ini--; js.slice(0, ini).forEach(j => REV.delete(j)); }
R.toneMappingExposure = 1.06; hemi.groundColor.setHex(0xb8ad9c);
const MUNDO = new THREE.Group(); S.add(MUNDO);                 // desliza em x para centralizar a peça da fala
const add = m => { MUNDO.add(m); return m; };
const P2 = (x, y) => new THREE.Vector2(x, y);
const telaTex = (cv, rx, ry) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
// ---- cozinha: parede de azulejo, bancada, fogão ----
const azul = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'); x.fillStyle = '#9fb3ad'; x.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { x.fillStyle = (r + c) % 2 ? '#f3efe6' : '#e9e3d6'; x.fillRect(c * 64 + 2, r * 64 + 2, 60, 60); } return cv; })();
const ZW = -2.4;
{ const p = new THREE.Mesh(new THREE.BoxGeometry(16, 9, .2), new THREE.MeshStandardMaterial({ map: telaTex(azul, 16 / 1.1, 9 / 1.1), roughness: .35 })); p.position.set(0, 2, ZW - .1); p.receiveShadow = true; add(p); }
const ESMALTE = M(0xf4f4f1, { roughness: .35 }), INOX = M(0xc9cdd1, { metalness: .7, roughness: .3 }), PRETO = M(0x26282b, { roughness: .6 });
const FOGAO = sombra(new THREE.Mesh(new THREE.BoxGeometry(4.2, 3, 3.4), [ESMALTE, ESMALTE, ESMALTE, ESMALTE, ESMALTE, ESMALTE])); FOGAO.position.set(0, -1.5, -.6); add(FOGAO);
const VIDRO_FORNO = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.3, .03), M(0x2a2d33, { roughness: .1, metalness: .3 })); VIDRO_FORNO.position.set(0, -1.75, 1.12); add(VIDRO_FORNO);
const PUX = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 2.4, 10), INOX)); PUX.rotation.z = Math.PI / 2; PUX.position.set(0, -.95, 1.25); add(PUX);
const PAINEL = new THREE.Mesh(new THREE.BoxGeometry(4.2, .45, .05), M(0xe6e6e2)); PAINEL.position.set(0, -.3, 1.13); add(PAINEL);
const BOTOES = [-1.5, -.75, .75, 1.5].map(x => { const g = new THREE.Group(); g.position.set(x, -.3, 1.17); const b = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .12, 18), PRETO)); b.rotation.x = Math.PI / 2; g.add(b);
  const r = new THREE.Mesh(new THREE.BoxGeometry(.04, .2, .04), M(0xffffff)); r.position.z = .07; g.add(r); add(g); return g; });
const BOTAO = BOTOES[2];
{ const b = new THREE.Mesh(new THREE.BoxGeometry(5, 3, 3.4), M(0x8a5a36)); b.position.set(4.6, -1.5, -.6); add(b); const tp = new THREE.Mesh(new THREE.BoxGeometry(5, .1, 3.5), M(0x4a4f55, { roughness: .4 })); tp.position.set(4.6, .05, -.6); tp.receiveShadow = true; add(tp);
  const b2 = b.clone(); b2.position.x = -4.6; add(b2); const t2 = tp.clone(); t2.position.x = -4.6; add(t2); }
// grade e queimador
[-1, 1].forEach(s => { const g = sombra(new THREE.Mesh(new THREE.BoxGeometry(3.4, .06, .08), PRETO)); g.position.set(0, .09, s * .9 - .6 + .6); add(g); });
[-1, 1].forEach(s => { const g = sombra(new THREE.Mesh(new THREE.BoxGeometry(.08, .06, 2.6), PRETO)); g.position.set(s * 1.3, .09, -.3); add(g); });
const QUEIM = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.5, .55, .06, 24), M(0x3b3d40))); QUEIM.position.set(0, .03, -.3); add(QUEIM);
const MAT_CHAMA = new THREE.MeshStandardMaterial({ color: 0x3f7bff, emissive: 0x2a5cff, emissiveIntensity: 1.2, transparent: true, opacity: .9 });
const MAT_CHAMA2 = new THREE.MeshStandardMaterial({ color: 0xffa23a, emissive: 0xff7a1a, emissiveIntensity: 1.1, transparent: true, opacity: .85 });
const CHAMAS = [...Array(18)].map((_, k) => { const a = k / 18 * Math.PI * 2, c = new THREE.Mesh(new THREE.ConeGeometry(.06, .22, 6), k % 3 ? MAT_CHAMA : MAT_CHAMA2); c.position.set(Math.cos(a) * .5, .12, -.3 + Math.sin(a) * .5); add(c); return c; });
const LUZ_FOGO = new THREE.PointLight(0xff8a3a, 0, 1.4); LUZ_FOGO.position.set(0, .02, .7); add(LUZ_FOGO);
// ---- panela cortada (torno de meia volta: só a metade de trás) ----
const Y0 = .12, HP = 1.1, YT = Y0 + HP;
const MAT_PAN = new THREE.MeshStandardMaterial({ color: 0xd3d7db, metalness: .75, roughness: .28, side: THREE.DoubleSide }), MAT_PAN_CORTE = M(0x8d9298, { metalness: .4, roughness: .5 });
const meiaVolta = (perfil, mat, corte) => { const g = new THREE.Group(); const pts = perfil.map(p => P2(p[0], p[1]));
  g.add(sombra(new THREE.Mesh(new THREE.LatheGeometry(pts, 48, Math.PI / 2, Math.PI), mat)));
  [1, -1].forEach(s => { const sh = new THREE.Shape(perfil.map(p => P2(s * p[0], p[1]))); const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), corte); m.position.z = .001; g.add(m); });
  return g; };
const PANELA = new THREE.Group(); add(PANELA);
PANELA.add(meiaVolta([[0, Y0], [1, Y0], [1, YT], [.9, YT], [.9, YT - .05], [.95, YT - .05], [.95, Y0 + .06], [0, Y0 + .06], [0, Y0]], MAT_PAN, MAT_PAN_CORTE));
const CABO_P = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.25, .12, .16), PRETO)); CABO_P.position.set(1.6, YT - .12, -.12); PANELA.add(CABO_P);
const ALCA = sombra(new THREE.Mesh(new THREE.TorusGeometry(.13, .035, 6, 14, Math.PI), PRETO)); ALCA.rotation.z = Math.PI / 2; ALCA.position.set(-1.0, YT - .12, -.12); PANELA.add(ALCA);
// água (meio cilindro + face do corte) e feijão
const MAT_AGUA = new THREE.MeshStandardMaterial({ color: 0x4a9fd8, transparent: true, opacity: .62, roughness: .1, metalness: .05, side: THREE.DoubleSide });
const AGUA = new THREE.Group(); PANELA.add(AGUA);
AGUA.add(new THREE.Mesh(new THREE.CylinderGeometry(.945, .945, 1, 40, 1, false, Math.PI / 2, Math.PI), MAT_AGUA));
{ const f = new THREE.Mesh(new THREE.PlaneGeometry(1.89, 1), MAT_AGUA); f.position.z = .002; AGUA.add(f); }
const MAT_FEIJAO = M(0x6a2a1e, { roughness: .85, flatShading: false });
const FEIJOES = [...Array(44)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.042, .05, 4, 8), MAT_FEIJAO)); m.rotation.set(hs(k) * 3, hs(k + 1) * 3, hs(k + 2) * 3);
  const a = Math.PI / 2 + hs(k + 3) * Math.PI, r = Math.sqrt(hs(k + 4)) * .82; m.userData.p = V(Math.sin(a) * r, Y0 + .1 + hs(k + 5) * .22 + (k > 30 ? .1 : 0), Math.min(-.06, Math.cos(a) * r)); PANELA.add(m); return m; });
// ---- tampa (meia volta), borracha, travas, válvula com peso, válvula de segurança ----
const TAMPA = new THREE.Group(); PANELA.add(TAMPA);
const MAT_TAMPA = new THREE.MeshStandardMaterial({ color: 0xdfe2e6, metalness: .75, roughness: .25, side: THREE.DoubleSide });
TAMPA.add(meiaVolta([[.04, -.02], [.86, -.02], [.86, -.14], [.88, -.14], [.88, 0], [1.03, 0], [1.03, .05], [.85, .12], [.4, .2], [.04, .22], [.04, -.02]], MAT_TAMPA, MAT_PAN_CORTE));
const CABO_T = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.25, .1, .16), PRETO)); CABO_T.position.set(1.6, .1, -.12); TAMPA.add(CABO_T);
const MAT_BORR = M(0x1c1c1c, { roughness: .9 });
const BORRACHA = new THREE.Mesh(new THREE.TorusGeometry(.895, .032, 8, 48, Math.PI), MAT_BORR); BORRACHA.rotation.x = -Math.PI / 2; BORRACHA.position.y = -.05; TAMPA.add(BORRACHA);
const TRAVAS = [1, -1].map(s => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.1, .04, .14), MAT_TAMPA)); m.position.set(s * .83, -.12, -.08); TAMPA.add(m); return m; });
const PINO = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .16, 12), INOX)); PINO.position.set(0, .3, 0); TAMPA.add(PINO);
const MAT_PESO = M(0x4d5258, { metalness: .6, roughness: .35, flatShading: false });
const PESO = new THREE.Group(); TAMPA.add(PESO);
{ const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.1, .12, .14, 20), MAT_PESO)); PESO.add(c); const t = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.04, .06, .08, 14), MAT_PESO)); t.position.y = .1; PESO.add(t); }
const MAT_SEG = M(0xd8342c, { roughness: .6 });
const SEGUR = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.07, .06, .1, 16), MAT_SEG)); TAMPA.add(SEGUR);
const XS = -.55, ZS = -.32, YS = .19;
const FURO2 = new THREE.Mesh(new THREE.CircleGeometry(.05, 14), new THREE.MeshBasicMaterial({ color: 0x111111 })); FURO2.rotation.x = -Math.PI / 2; FURO2.position.set(XS, YS + .005, ZS); TAMPA.add(FURO2);
// ---- termômetro e relógio na parede ----
const TERMO = new THREE.Group(); TERMO.position.set(-1.75, .6, ZW + .15); add(TERMO);
{ const vidro = new THREE.Mesh(new THREE.CylinderGeometry(.11, .11, 2.4, 16), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .35, roughness: .05 })); vidro.position.y = 1.35; TERMO.add(vidro);
  const base = new THREE.Mesh(new THREE.BoxGeometry(.42, 2.9, .05), M(0xffffff)); base.position.set(0, 1.25, -.12); TERMO.add(base);
  const bulbo = new THREE.Mesh(new THREE.SphereGeometry(.2, 16, 12), M(0xe02a1f, { flatShading: false })); bulbo.position.y = .05; TERMO.add(bulbo);
  [1.65, 2.25].forEach((y, k) => { const r = new THREE.Mesh(new THREE.BoxGeometry(.38, .045, .06), M(k ? 0xffb21f : 0x1d1d1d)); r.position.y = y; TERMO.add(r); }); }
const MAT_COL = M(0xe02a1f, { flatShading: false });
const COLUNA = new THREE.Mesh(new THREE.CylinderGeometry(.055, .055, 1, 12), MAT_COL); TERMO.add(COLUNA);
const RELOGIO = new THREE.Group(); RELOGIO.position.set(1.75, 2.75, ZW + .08); add(RELOGIO);
{ const a = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .08, 32), M(0x2b2b2b)); a.rotation.x = Math.PI / 2; RELOGIO.add(a); const f = new THREE.Mesh(new THREE.CircleGeometry(.49, 32), M(0xfbfbf6)); f.position.z = .045; RELOGIO.add(f);
  for (let k = 0; k < 12; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.03, .08, .01), M(0x2b2b2b)); const a2 = k / 12 * Math.PI * 2; m.position.set(Math.sin(a2) * .41, Math.cos(a2) * .41, .05); m.rotation.z = -a2; RELOGIO.add(m); } }
const ponteiro = (L, w) => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(w, L, .015), M(0x1d1d1d)); m.position.y = L / 2 - .04; g.add(m); g.position.z = .06; RELOGIO.add(g); return g; };
const P_HORA = ponteiro(.28, .05), P_MIN = ponteiro(.4, .03);
// ---- jarra (enche a panela) e pessoa (mão e cabeça) ----
const JARRA = new THREE.Group(); add(JARRA);
{ const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.32, .28, .7, 18, 1, true), new THREE.MeshStandardMaterial({ color: 0xd8f0ff, transparent: true, opacity: .45, roughness: .05, side: THREE.DoubleSide }))); JARRA.add(c);
  const a = new THREE.Mesh(new THREE.CylinderGeometry(.27, .26, .4, 18), MAT_AGUA); a.position.y = -.12; JARRA.add(a); }
const PELE = M(0xe0ac80), CAMISA = M(0x2f7fd6);
const PESSOA = new THREE.Group(); add(PESSOA);
const CABECA = sombra(new THREE.Mesh(new THREE.SphereGeometry(.42, 18, 14), M(0xe0ac80))); CABECA.position.set(0, 1.2, 0); PESSOA.add(CABECA);
{ const cab = sombra(new THREE.Mesh(new THREE.SphereGeometry(.44, 18, 14, 0, 6.3, 0, 1.3), M(0x2b1d14))); cab.position.set(0, 1.24, 0); PESSOA.add(cab);
  const corpo = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.5, 1.2, 4, 12), CAMISA)); corpo.position.set(.25, -.1, 0); corpo.rotation.z = .25; PESSOA.add(corpo); }
const BRACO = new THREE.Group(); PESSOA.add(BRACO); BRACO.position.set(-.2, .3, .1);
{ const b = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.12, 1.1, 4, 10), CAMISA)); b.rotation.z = Math.PI / 2; b.position.x = -.6; BRACO.add(b); const m = sombra(new THREE.Mesh(new THREE.SphereGeometry(.14, 12, 10), PELE)); m.position.x = -1.25; BRACO.add(m); }
// ---- partículas: água, vapor, bolhas, brilhos ----
const MAT_GOTA = new THREE.MeshStandardMaterial({ color: 0x3aa4ff, emissive: 0x2a7fd0, emissiveIntensity: .3, roughness: .2 });
const GOTAS = [...Array(26)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.045, 8, 6), MAT_GOTA)));
const vapor = (n, o) => [...Array(n)].map((_, k) => add(new THREE.Mesh(new THREE.SphereGeometry(.045 + hs(k + o) * .045, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7, depthWrite: false }))));
const VAP_IN = vapor(34, 3), VAP_OUT = vapor(60, 101);
const BOLHAS = [...Array(30)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.035, 8, 6), new THREE.MeshBasicMaterial({ color: 0xe8f6ff, transparent: true, opacity: .85 }))));
const BRILHOS = [...Array(10)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.08, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
const NUVENS = [];
