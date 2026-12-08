// ---------- APRISCO (cena escrita à mão, 07/12) · colina pedregosa à noite, lua cheia, fogueira; cercado de pedra sem telhado ----------
chao.visible = false;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const AC = typeof ACAB !== 'undefined' ? ACAB : null;   // kit de acabamento (só com window.VISUAL_ALTO e se a montagem incluir _acabamento.js)
// ---- VISUAL_ALTO (08/12): texturas locais (relva rala da colina, rocha sem quina, lã, pelo) e formas lisas ----
const AX = AC ? (() => {
  const g3 = v => { v = Math.max(0, Math.min(1, v)) * 255; return [v, v, v]; }, w = 512;
  const rep = (tx, ru, rv) => { const o = {}; for (const k in tx) { o[k] = tx[k].clone(); o[k].repeat.set(ru, rv); } return o; };
  const std = (cor, tx, o = {}) => new THREE.MeshStandardMaterial({ color: cor, map: tx.map, bumpMap: tx.bump, roughnessMap: tx.rough, roughness: 1, bumpScale: 2, ...o });
  const relva = (() => { const a = AC.ruido(w, w, 4, 4, 5, 41), b = AC.ruido(w, w, 128, 128, 1, 42), c = AC.ruido(w, w, 10, 10, 3, 43);
    return { map: AC.pinta(w, w, i => { const terra = c[i] > .6 ? 1 : 0; const v = .82 + .22 * (a[i] - .5) + .3 * (b[i] - .5); return terra ? [v * 190, v * 170, v * 140] : [v * 170, v * 200, v * 170]; }, true),
      bump: AC.pinta(w, w, i => g3(.3 + .6 * b[i] + .1 * a[i]), false), rough: AC.pinta(w, w, i => g3(.85 + .15 * b[i]), false) }; })();
  const la = (() => { const a = AC.ruido(w, w, 6, 6, 3, 51), b = AC.ruido(w, w, 64, 64, 2, 52);
    const cach = i => { const k = 1 - Math.abs(2 * b[i] - 1); return k ** 3; };
    return { map: AC.pinta(w, w, i => g3((.88 + .1 * (a[i] - .5) - .12 * (1 - cach(i))) * 1.08), true), bump: AC.pinta(w, w, i => g3(.2 + .8 * cach(i)), false), rough: AC.pinta(w, w, i => g3(1), false) }; })();
  const pelo = (() => { const a = AC.ruido(w, w, 5, 5, 4, 61), b = AC.ruido(w, w, 40, 64, 2, 62);
    return { map: AC.pinta(w, w, i => g3((.88 + .18 * (a[i] - .5) + .1 * (b[i] - .5)) * 1.05), true), bump: AC.pinta(w, w, i => g3(.3 + .7 * b[i]), false), rough: AC.pinta(w, w, i => g3(.9), false) }; })();
  const rocha = AC.tex.pedra({ sem: 8, quina: .002 });
  const rugoso = (g, a, f = 1) => { const p = g.attributes.position; for (let k = 0; k < p.count; k++) { const x = p.getX(k) * f, y = p.getY(k) * f, z = p.getZ(k) * f;
    const n = 1 + a * (.5 * Math.sin(x * 3.1 + y * 1.7) * Math.sin(z * 2.3 - x * 1.1) + .25 * Math.sin(x * 7 + z * 5 + y * 3) + .12 * Math.sin(x * 15 - y * 11 + z * 9)); p.setXYZ(k, p.getX(k) * n, p.getY(k) * n, p.getZ(k) * n); }
    g.computeVertexNormals(); return g; };
  return { relva: cor => std(cor, rep(relva, 30, 30), { bumpScale: 1.5 }), rocha: cor => std(cor, rocha, { bumpScale: 3 }), la: () => std(0xf3efe4, la, { bumpScale: 4 }),
    pelo: cor => std(cor, pelo, { bumpScale: 2 }), pano: (cor, o = {}) => new THREE.MeshStandardMaterial({ color: cor, roughness: .9, ...o }), rugoso };
})() : null;
const add = (m, g = MUNDO) => { g.add(m); return m; };
// ---- MUNDO DESTE VÍDEO: noite azul-prateada de lua cheia (clara, legível) que vira manhã ----
const NOITE = new THREE.Color(0x30477a), MANHA = new THREE.Color(0x8fbce6);
S.background.copy(NOITE); S.fog.color.copy(NOITE); CEU.copy(NOITE); S.fog.near = 30; S.fog.far = 90;
sol.color.setHex(0xbcd0ff); sol.intensity = 2.3; sol.position.set(-6, 12, 7); hemi.color.setHex(0xb4c8ff); hemi.groundColor.setHex(0x46566e); hemi.intensity = 1.75; R.toneMappingExposure = 1.3;
Object.assign(sol.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 }); sol.shadow.camera.updateProjectionMatrix();
if (AC) { R.shadowMap.type = THREE.PCFSoftShadowMap; sol.shadow.radius = 5; sol.shadow.normalBias = .02; sol.shadow.bias = -.0004; Object.assign(AC.cfg, { bloom: [.3, .45, .95], vinheta: .72, contraste: 1.1 }); }   // VISUAL_ALTO: lua fria e dura + fogueira quente
const NUVENS = [];
// ---- colina: platô no meio, morros baixos em volta ----
const alt = (x, z) => { const r = Math.hypot(x, z); if (r < 10) return 0; const a = Math.atan2(z, x);
  return (r - 10) * .07 * (.7 + .5 * Math.sin(a * 3 + 1)) + Math.sin(x * .3) * Math.cos(z * .27) * .5 * cl((r - 10) / 6); };
{ const g = new THREE.PlaneGeometry(180, 180, 90, 90); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
  for (let k = 0; k < p.count; k++) { const x = p.getX(k), z = p.getZ(k); p.setY(k, alt(x, z) + (hs(k) - .5) * .14 * cl(Math.hypot(x, z) / 4 - 1)); }
  g.computeVertexNormals(); const m = new THREE.Mesh(g, AC ? AX.relva(0x6a8a78) : M(0x58786a)); m.receiveShadow = true; add(m); }
// pedras soltas da colina (fora do corredor da câmera)
for (let k = 0; k < 70; k++) { const a = hs(k + 400) * 6.283, r = 4 + hs(k + 401) * 26, x = Math.sin(a) * r, z = Math.cos(a) * r;
  const s = r < 11 ? .12 + hs(k + 402) * .2 : .4 + hs(k + 402) * 1.1;
  if (r >= 11 && z > -2 && Math.abs(x) < 6 + Math.max(0, z) * .45) continue;
  if (r >= 11 && z < 0 && Math.abs(x) < 7) continue;
  const pd = sombra(new THREE.Mesh(AC ? AX.rugoso(new THREE.IcosahedronGeometry(s, 3), .22, 1 / s) : new THREE.DodecahedronGeometry(s, 0), AC ? AX.rocha(new THREE.Color(0x9aa1ab).offsetHSL(0, 0, (hs(k + 403) - .5) * .14)) : M(new THREE.Color(0x9aa1ab).offsetHSL(0, 0, (hs(k + 403) - .5) * .14))));
  pd.position.set(x, alt(x, z) + s * .25, z); pd.scale.y = .6; pd.rotation.set(hs(k) * 3, hs(k + 1) * 3, 0); add(pd); }
// oliveiras baixas ao longe
[[-4, -14], [10, -7], [-13, 6], [13, 4]].forEach(([x, z], k) => { const g = new THREE.Group(); g.position.set(x, alt(x, z), z); add(g);
  const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.18, .3, 1.8, AC ? 14 : 6, AC ? 4 : 1), AC ? AC.mat.madeira(0x6a5240) : M(0x6a5240))); tr.position.y = .9; tr.rotation.z = .15; g.add(tr);
  for (let q = 0; q < 4; q++) { const c = sombra(new THREE.Mesh((AC ? AX.rugoso(new THREE.IcosahedronGeometry(.9 + hs(k * 5 + q) * .4, 3), .14) : new THREE.IcosahedronGeometry(.9 + hs(k * 5 + q) * .4, 0)), AC ? AX.pelo(0x5a7a4c) : M(0x58784e))); c.position.set((hs(q + k) - .5) * 1.4, 2 + hs(q + 9) * .5, (hs(q + k + 3) - .5) * 1.2); g.add(c); } });
// ---- APRISCO: muro circular de pedra empilhada, sem telhado, uma abertura voltada pra +z ----
const R_AP = 2.2, ABR = .4, NR = 6, HP = .27, TOPO = NR * HP;
const MAT_P = [0xb3b8bf, 0xa2a7ae, 0xc2bdb2].map((c, k) => AC ? AC.mat.pedra(c, k) : M(c));
const PISO_AP = new THREE.Mesh(new THREE.CircleGeometry(R_AP - .2, 40), AC ? AC.mat.reboco(0x7d7058, 2, 2) : M(0x7d7058)); PISO_AP.rotation.x = -Math.PI / 2; PISO_AP.position.y = .012; PISO_AP.receiveShadow = true; add(PISO_AP);
const PEDRAS = [];
{ let k = 0; for (let r = 0; r < NR; r++) { let a = ABR + (r % 2 ? .1 : 0); const fim = Math.PI * 2 - ABR;
  while (a < fim - .05) { const w = Math.min(.48 + hs(k) * .3, (fim - a) * R_AP); const th = a + w / R_AP / 2;
    const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(w - .05, HP - .035, .48 + hs(k + 1) * .08), MAT_P[k % 3]));
    m.position.set(Math.sin(th) * R_AP, HP * (r + .5), Math.cos(th) * R_AP); m.rotation.set((hs(k + 2) - .5) * .06, th, (hs(k + 3) - .5) * .08); add(m);
    PEDRAS.push({ m, r, y0: m.position.y, th }); a += w / R_AP; k++; }
  if (r % 2 === 1) { /* primeira pedra das fileiras ímpares começa deslocada: tapa o vão junto à abertura */
    const w = .1 * R_AP + .02, th = ABR + .05; const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(w, HP - .035, .5), MAT_P[1])); m.position.set(Math.sin(th) * R_AP, HP * (r + .5), Math.cos(th) * R_AP); m.rotation.y = th; add(m); PEDRAS.push({ m, r, y0: m.position.y, th }); } } }
// batentes: pedras altas dos dois lados da abertura
const BATENTES = [-1, 1].map(s => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.34, TOPO + .12, .62), MAT_P[2])); const th = s * (ABR + .02);
  m.position.set(Math.sin(th) * R_AP, (TOPO + .12) / 2, Math.cos(th) * R_AP); m.rotation.y = th; add(m); return m; });
// ---- fogueira do pastor (luz quente) ----
const FOGO_P = V(2.1, 0, R_AP + 2.0);
const FOGO = new THREE.Group(); FOGO.position.copy(FOGO_P); add(FOGO);
for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283, p = sombra(new THREE.Mesh(AC ? AX.rugoso(new THREE.IcosahedronGeometry(.11, 2), .2, 9) : new THREE.DodecahedronGeometry(.11, 0), MAT_P[k % 3])); p.position.set(Math.cos(a) * .38, .06, Math.sin(a) * .38); FOGO.add(p); }
for (let k = 0; k < 3; k++) { const l = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .6, AC ? 12 : 6), AC ? AC.mat.madeira(0x4a3020) : M(0x5a3a22))); l.rotation.set(Math.PI / 2 - .35, k * 2.1, 0); l.position.y = .12; FOGO.add(l); }
const CHAMAS = [[0xff8a20, .16, .5], [0xffc040, .11, .38], [0xfff0a0, .06, .24]].map(([c, r, h]) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, AC ? 20 : 7), new THREE.MeshBasicMaterial({ color: c })); m.position.y = .15 + h / 2; FOGO.add(m); m.userData.h = h; return m; });
const LUZ_F = new THREE.PointLight(0xff9a40, 16, 11, 1.4); LUZ_F.position.set(0, .8, 0); FOGO.add(LUZ_F);
const FAISCAS = [...Array(14)].map((_, k) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.025, 0), new THREE.MeshBasicMaterial({ color: 0xffc060 })); FOGO.add(m); return m; });
// ---- ovelhas low-poly: lã de esferas, cabeça escura simples ----
const LA = AC ? AX.la() : M(0xf3efe4, { roughness: 1 }), CARA = AC ? AX.pano(0x2e2a26, { roughness: .7 }) : M(0x34302c), PATA = AC ? AX.pano(0x34302c) : M(0x3a3430);
const DET = AC ? 3 : 1, DET0 = AC ? 2 : 0;
function criaOvelha(k) { const g = new THREE.Group(); add(g); const corpo = new THREE.Group(); g.add(corpo); corpo.position.y = .42;
  [[0, 0, 0, .25], [0, .04, .17, .21], [0, .03, -.17, .22], [.12, .06, 0, .18], [-.12, .06, 0, .18], [0, .14, .05, .18], [0, .1, -.12, .17]]
    .forEach(([x, y, z, r]) => { const s = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(r, DET), LA)); s.position.set(x, y, z); corpo.add(s); });
  const cab = new THREE.Group(); cab.position.set(0, .08, .3); corpo.add(cab);
  const cb = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.11, DET), CARA)); cb.scale.set(.85, .95, 1.4); cb.position.z = .07; cab.add(cb);
  const top = new THREE.Mesh(new THREE.IcosahedronGeometry(.085, DET0), LA); top.position.set(0, .09, 0); cab.add(top);
  [-1, 1].forEach(s => { const o = new THREE.Mesh(new THREE.BoxGeometry(.13, .035, .06), CARA); o.position.set(s * .12, .04, -.01); o.rotation.z = s * -.4; cab.add(o); });
  const rabo = new THREE.Mesh(new THREE.IcosahedronGeometry(.07, DET0), LA); rabo.position.set(0, .06, -.36); corpo.add(rabo);
  const pernas = [[-.1, .15], [.1, .15], [-.1, -.15], [.1, -.15]].map(([x, z]) => { const p = new THREE.Group(); p.position.set(x, .3, z); g.add(p);
    const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.036, .03, .3, AC ? 12 : 6), PATA)); c.position.y = -.15; p.add(c); return p; });
  return { g, corpo, cab, pernas, k };
}
const OVELHAS = [...Array(9)].map((_, k) => criaOvelha(k));
// ---- lobo low-poly cinza, olhos que brilham ----
const LOBO = (() => { const g = new THREE.Group(); g.scale.setScalar(1.15); add(g); const cor = AC ? AX.pelo(0x6a707a) : M(0x707884), esc = AC ? AX.pelo(0x454b55) : M(0x4c535e), claro = AC ? AX.pelo(0x9aa2ad) : M(0x9aa2ad);
  const corpo = new THREE.Group(); corpo.position.y = .5; g.add(corpo);
  const tr = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.25, DET), cor)); tr.scale.set(.9, .95, 1.9); corpo.add(tr);
  const peito = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.2, DET), claro)); peito.position.set(0, -.02, .3); corpo.add(peito);
  const cab = new THREE.Group(); cab.position.set(0, .16, .52); corpo.add(cab);
  const cc = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.16, DET), cor)); cab.add(cc);
  const foc = sombra(new THREE.Mesh(new THREE.ConeGeometry(.09, .28, AC ? 16 : 6), esc)); foc.rotation.x = Math.PI / 2; foc.position.set(0, -.04, .2); cab.add(foc);
  [-1, 1].forEach(s => { const o = sombra(new THREE.Mesh(new THREE.ConeGeometry(.06, .16, 4), esc)); o.position.set(s * .09, .15, -.02); cab.add(o); });
  const olhos = [-1, 1].map(s => { const o = new THREE.Mesh(new THREE.SphereGeometry(.045, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff060 })); o.position.set(s * .075, .04, .12); cab.add(o); return o; });
  const brilho = new THREE.PointLight(0xffe24a, 0, 2.2, 2); brilho.position.set(0, .04, .3); cab.add(brilho);
  const rabo = sombra(new THREE.Mesh(new THREE.ConeGeometry(.08, .45, AC ? 16 : 6), cor)); rabo.position.set(0, .02, -.6); rabo.rotation.x = -2.2; corpo.add(rabo);
  const pernas = [[-.12, .3], [.12, .3], [-.12, -.3], [.12, -.3]].map(([x, z]) => { const p = new THREE.Group(); p.position.set(x, .36, z); g.add(p);
    const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.045, .035, .38, AC ? 12 : 6), esc)); c.position.y = -.18; p.add(c); return p; });
  return { g, corpo, cab, olhos, brilho, pernas, rabo };
})();
// ---- bonecos simples, sem rosto: pastor, ladrão, estranho ----
function criaBoneco(cor, corCab, corPano) { const g = new THREE.Group(); add(g); const b = new THREE.Group(); g.add(b); const mats = [];
  const mm = c => { const m = AC ? AX.pano(c) : M(c); mats.push(m); return m; };
  const manto = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.2, .32, 1.25, AC ? 28 : 10, AC ? 4 : 1), mm(cor))); manto.position.y = -.22; b.add(manto);
  const ombro = sombra(new THREE.Mesh(new THREE.SphereGeometry(.21, AC ? 28 : 10, AC ? 18 : 8), mm(cor))); ombro.position.y = .38; ombro.scale.y = .7; b.add(ombro);
  const cab = sombra(new THREE.Mesh(new THREE.SphereGeometry(.15, AC ? 32 : 14, AC ? 24 : 10), mm(corCab))); cab.position.y = .62; b.add(cab);
  const pano = sombra(new THREE.Mesh(new THREE.SphereGeometry(.175, AC ? 32 : 12, AC ? 16 : 8, 0, Math.PI * 2, 0, Math.PI * .52), mm(corPano))); pano.position.y = .63; b.add(pano);
  const capa = sombra(new THREE.Mesh(new THREE.BoxGeometry(.3, .34, .05), mm(corPano))); capa.position.set(0, .5, -.13); b.add(capa);
  const faixa = new THREE.Mesh(new THREE.TorusGeometry(.215, .035, AC ? 10 : 6, AC ? 40 : 16), mm(corPano)); faixa.rotation.x = Math.PI / 2; faixa.position.y = .1; b.add(faixa);
  const bracos = [-1, 1].map(s => { const p = new THREE.Group(); p.position.set(s * .25, .38, 0); b.add(p);
    const c = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.065, .45, AC ? 8 : 4, AC ? 16 : 8), mm(cor))); c.position.y = -.27; p.add(c); return p; });
  return { g, b, bracos, mats };
}
const PASTOR = criaBoneco(0x9c6a40, 0xc8966c, 0xeadfc6);
const LADRAO = criaBoneco(0x2a2a36, 0x3a3038, 0x1c1c26);
const ESTRANHO = criaBoneco(0x6d7d8e, 0xb08a6a, 0x8c8f96);
// cajado: vara com gancho, na mão direita do pastor
const CAJ = new THREE.Group(); PASTOR.bracos[1].add(CAJ); CAJ.position.set(.02, -.5, .06);
const MAT_CAJ = AC ? AC.mat.madeira(0x8a5a2e) : M(0x8a5a2e);
{ const v = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.028, .032, 1.9, AC ? 12 : 6), MAT_CAJ)); v.position.y = .1; CAJ.add(v);
  const gancho = sombra(new THREE.Mesh(new THREE.TorusGeometry(.12, .028, AC ? 10 : 6, AC ? 32 : 14, Math.PI * 1.2), MAT_CAJ)); gancho.position.set(.12, 1.05, 0); gancho.rotation.z = -Math.PI * .2; CAJ.add(gancho); }
const PONTA_CAJ = new THREE.Object3D(); PONTA_CAJ.position.set(.12, 1.2, 0); CAJ.add(PONTA_CAJ);
// ---- portão imaginário (fala 4): madeira + tranca que somem; X vermelho ----
const PORTAO = new THREE.Group(); PORTAO.position.set(0, 0, R_AP + .05); add(PORTAO);
const MAT_PORT = AC ? Object.assign(AC.mat.madeira(0xa8743e), { transparent: true, opacity: 0 }) : new THREE.MeshStandardMaterial({ color: 0xa8743e, flatShading: true, roughness: .8, transparent: true, opacity: 0 });
for (let k = 0; k < 5; k++) { const t = new THREE.Mesh(new THREE.BoxGeometry(.2, 1.35, .06), MAT_PORT); t.position.set(-.48 + k * .24, .72, 0); PORTAO.add(t); }
[.35, 1.1].forEach(y => { const t = new THREE.Mesh(new THREE.BoxGeometry(1.2, .12, .07), MAT_PORT); t.position.set(0, y, .05); PORTAO.add(t); });
const TRANCA = new THREE.Mesh(new THREE.BoxGeometry(.5, .08, .08), new THREE.MeshStandardMaterial({ color: 0x3a3a3a, transparent: true, opacity: 0 })); TRANCA.position.set(.45, .72, .1); PORTAO.add(TRANCA);
const MAT_X = new THREE.MeshBasicMaterial({ color: 0xff3a24, transparent: true, opacity: 0 });
const XIS = new THREE.Group(); XIS.position.set(0, .75, .25); PORTAO.add(XIS);
[-1, 1].forEach(s => { const b = new THREE.Mesh(new THREE.BoxGeometry(1.5, .13, .05), MAT_X); b.rotation.z = s * Math.PI / 4; XIS.add(b); });
// ---- ondas da voz (chamado do pastor = amarelas; do estranho = cinzas) ----
const criaOndas = cor => [...Array(5)].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(.35, .035, 6, 28), new THREE.MeshBasicMaterial({ color: cor, transparent: true, opacity: 0 })); add(m); m.visible = false; return m; });
const ONDAS_P = criaOndas(0xffd84a), ONDAS_E = criaOndas(0xc4ccd8);
// ---- céu: estrelas, lua cheia grande e clarão do amanhecer (pano de fundo, sempre atrás de tudo) ----
const CEU_G = new THREE.Group(); S.add(CEU_G);
const ESTRELAS = (() => { const n = 260, p = new Float32Array(n * 3); for (let k = 0; k < n; k++) { const a = hs(k + 700) * 6.283, e = .06 + hs(k + 701) * 1.3;
    p.set([Math.cos(e) * Math.sin(a) * 28, Math.sin(e) * 28, Math.cos(e) * Math.cos(a) * 28], k * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const m = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 3, sizeAttenuation: false, depthTest: false, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
  m.renderOrder = -12; CEU_G.add(m); return m; })();
const texRadial = (c0, c1) => { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'); const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, c0); g.addColorStop(.35, c1); g.addColorStop(1, 'rgba(0,0,0,1)'); x.fillStyle = '#000'; x.fillRect(0, 0, 256, 256); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; };
const fundo = (geo, mat, ord) => { Object.assign(mat, { depthTest: false, depthWrite: false, fog: false }); const m = new THREE.Mesh(geo, mat); m.renderOrder = ord; CEU_G.add(m); return m; };
const HALO = fundo(new THREE.PlaneGeometry(9, 9), new THREE.MeshBasicMaterial({ map: texRadial('rgb(150,175,235)', 'rgb(55,75,125)'), blending: THREE.AdditiveBlending, color: 0xffffff }), -11);
const LUA_TEX = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'); x.fillStyle = '#f4f1e2'; x.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 14; k++) { x.fillStyle = `rgba(170,175,190,${.25 + hs(k + 800) * .3})`; x.beginPath(); x.arc(40 + hs(k + 801) * 176, 40 + hs(k + 802) * 176, 8 + hs(k + 803) * 26, 0, 6.3); x.fill(); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const LUA = fundo(new THREE.CircleGeometry(1.35, 40), new THREE.MeshBasicMaterial({ map: LUA_TEX, color: 0xffffff }), -10);
const AURORA = fundo(new THREE.PlaneGeometry(26, 14), new THREE.MeshBasicMaterial({ map: texRadial('rgb(255,190,120)', 'rgb(140,90,60)'), blending: THREE.AdditiveBlending, color: 0x000000 }), -11);
// ---- pergaminho com a referência (fala 11) ----
const PERG = new THREE.Group(); add(PERG);
const PERG_CV = document.createElement('canvas'); PERG_CV.width = 1024; PERG_CV.height = 512;
const pergTex = new THREE.CanvasTexture(PERG_CV); pergTex.colorSpace = THREE.SRGBColorSpace; let pergFeito = false;
const desenhaPerg = () => { if (pergFeito) return; pergFeito = true; const x = PERG_CV.getContext('2d'); x.fillStyle = '#ecdcb4'; x.fillRect(0, 0, 1024, 512);
  for (let k = 0; k < 400; k++) { x.fillStyle = `rgba(140,100,50,${hs(k) * .12})`; x.fillRect(hs(k + 1) * 1024, hs(k + 2) * 512, 3 + hs(k + 3) * 20, 2 + hs(k + 4) * 8); }
  x.fillStyle = '#3a2210'; x.textAlign = 'center'; x.font = '900 120px Int'; x.fillText('JOÃO 10:1-11', 512, 210); x.font = 'italic 700 50px Int'; x.fillText('"Eu sou a porta das ovelhas."', 512, 330); pergTex.needsUpdate = true; };
const PERG_F = new THREE.Mesh(new THREE.PlaneGeometry(4, 2), new THREE.MeshStandardMaterial({ map: pergTex, roughness: .9, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: pergTex, emissiveIntensity: AC ? .1 : .35 })); PERG.add(PERG_F);
const ROLOS = [-1, 1].map(s => { const r = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, 2.3, AC ? 24 : 12), AC ? AC.mat.madeira(0x8a5a34) : M(0x8a5a34))); PERG.add(r); r.userData.s = s; return r; });

// ---- VISUAL_ALTO (08/12): fogueira com luz prática (sombra na entrada), brasas no ar, sombra de contato sob ovelhas e lobo ----
let PRAT = null;
if (AC) {
  FOGO.remove(LUZ_F); PRAT = AC.pratica(FOGO, V(0, .4, 0), 0xff9440, 1.1, V(-FOGO_P.x, .6, -FOGO_P.z + R_AP));
  AC.poeira(120, V(FOGO_P.x, 1.6, FOGO_P.z), V(2.5, 3, 2.5), 0xffb060, MUNDO);
  OVELHAS.forEach(o => AC.contato(o.g, V(0, .01, 0), .32, .45, .5)); AC.contato(LOBO.g, V(0, .01, 0), .35, .7, .5);
  [PASTOR, LADRAO, ESTRANHO].forEach(b => AC.suavizar(b.g)); AC.suavizar(LOBO.g); OVELHAS.forEach(o => AC.suavizar(o.g));
}
