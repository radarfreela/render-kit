// ---------- CHUVEIRO ELÉTRICO (cena escrita à mão, 30/11) · medidas em metros; chuveiro cortado ao meio na frente (z = 0) ----------
chao.visible = false;
// nome de várias palavras: só a última sequência da fala vira rótulo (evita "E" ou "FIO" soltos antes do nome)
for (const i of Object.keys(NOMES)) { if (+i >= INI.length) continue; const a = INI[i][0], b = INI[+i + 1] ? INI[+i + 1][0] : PAL.length; const js = [...REV].filter(j => j >= a && j < b).sort((x, y) => x - y);
  let ini = js.length - 1; while (ini > 0 && js[ini - 1] === js[ini] - 1) ini--; js.slice(0, ini).forEach(j => REV.delete(j)); }
R.toneMappingExposure = 1.05; hemi.groundColor.setHex(0xb9b3a6);
sol.position.set(3, 6, 4); Object.assign(sol.shadow.camera, { left: -3, right: 3, top: 4, bottom: -3, near: .5, far: 20 }); sol.shadow.camera.updateProjectionMatrix();
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const P2 = (x, y) => new THREE.Vector2(x, y);
const telaTex = (cv, rx, ry) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
const azulejo = (c1, c2, junta) => { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'); x.fillStyle = junta; x.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { x.fillStyle = (r + c) % 2 ? c2 : c1; x.fillRect(c * 64 + 2, r * 64 + 2, 60, 60); } return cv; };
// ---- banheiro: parede, piso, terra cortada na frente (z = 1) ----
const ZW = -.3;
{ const p = new THREE.Mesh(new THREE.BoxGeometry(9, 3.2, .1), new THREE.MeshStandardMaterial({ map: telaTex(azulejo('#e3f0f3', '#d4e6eb', '#9fb6bd'), 9 / .6, 3.2 / .6), roughness: .3 })); p.position.set(0, 1.6, ZW - .05); p.receiveShadow = true; add(p); }
{ const p = new THREE.Mesh(new THREE.BoxGeometry(9, .1, 1.3), [M(0xbdb7ad), M(0xbdb7ad), new THREE.MeshStandardMaterial({ map: telaTex(azulejo('#cfc6b8', '#c4bbac', '#8c8478'), 9 / .5, 1.3 / .5), roughness: .4 }), M(0xbdb7ad), M(0x9a948a), M(0xbdb7ad)]);
  p.position.set(0, -.05, ZW + .65); p.receiveShadow = true; add(p); }
const terraC = document.createElement('canvas'); terraC.width = 512; terraC.height = 512; { const x = terraC.getContext('2d'); x.fillStyle = '#8a5e3a'; x.fillRect(0, 0, 512, 512);
  for (let k = 0; k < 1600; k++) { x.fillStyle = `rgba(${hs(k + 3) > .7 ? '215,175,125' : '40,24,12'},${.1 + hs(k + 1) * .18})`; x.beginPath(); x.ellipse(hs(k * 3) * 512, hs(k) * 512, 2 + hs(k + 7) * 4, 2 + hs(k + 5) * 3, hs(k + 9) * 3, 0, 6.3); x.fill(); } }
{ const t = M(0x6f4c30); const f = new THREE.MeshStandardMaterial({ map: telaTex(terraC, 4.5, 1), roughness: 1 }); const b = new THREE.Mesh(new THREE.BoxGeometry(9, 1.9, 1.4), [t, t, t, t, f, t]); b.position.set(0, -1.05, ZW + .7); add(b); }
// ---- quadro de luz na parede ----
const QUADRO = new THREE.Group(); QUADRO.position.set(-1.1, 1.45, ZW + .03); add(QUADRO);
{ const cx = sombra(new THREE.Mesh(new THREE.BoxGeometry(.34, .42, .06), M(0xe8e8e4))); QUADRO.add(cx); const fd = new THREE.Mesh(new THREE.BoxGeometry(.28, .34, .01), M(0x5c6166)); fd.position.z = .031; QUADRO.add(fd); }
const DISJ = [-.09, -.03, .03, .09].map((x, k) => { const g = new THREE.Group(); g.position.set(x, .02, .04); const b = sombra(new THREE.Mesh(new THREE.BoxGeometry(.05, .13, .05), M(0xf4f4f0))); g.add(b);
  const l = new THREE.Mesh(new THREE.BoxGeometry(.02, .04, .03), M(k === 3 ? 0x1d1d1d : 0x1d1d1d)); l.position.set(0, .02, .035); g.add(l); QUADRO.add(g); return g; });
const MAT_DISJ = DISJ[3].children[0].material = M(0xf4f4f0);
// ---- pessoa ----
const PELE = M(0xe0ac80), SHORT = M(0x2f7fd6);
const PESSOA = new THREE.Group(); PESSOA.position.set(0, 0, .02); add(PESSOA);
const CORPO = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.17, .62, 4, 12), PELE)); CORPO.position.y = 1.08; PESSOA.add(CORPO);
{ const s = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, .26, 14), SHORT)); s.position.y = .78; PESSOA.add(s);
  [-1, 1].forEach(q => { const p = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.07, .55, 4, 8), PELE)); p.position.set(q * .08, .38, 0); PESSOA.add(p); });
  [-1, 1].forEach(q => { const b = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.05, .5, 4, 8), PELE)); b.position.set(q * .24, 1.12, 0); b.rotation.z = q * .15; PESSOA.add(b); }); }
const CABECA = sombra(new THREE.Mesh(new THREE.SphereGeometry(.12, 16, 12), PELE)); CABECA.position.y = 1.6; PESSOA.add(CABECA);
{ const c = sombra(new THREE.Mesh(new THREE.SphereGeometry(.125, 16, 12, 0, 6.3, 0, 1.3), M(0x2b1d14))); c.position.y = 1.62; PESSOA.add(c); }
// ---- chuveiro (meia volta, metade de trás) ----
const YC = 2.2;                                                  // meio do corpo do chuveiro
const MAT_CH = new THREE.MeshStandardMaterial({ color: 0xf6f6f3, roughness: .3, side: THREE.DoubleSide }), MAT_CH_CORTE = M(0xc9c3b8);
const meiaVolta = (perfil, mat, corte) => { const g = new THREE.Group(); g.add(sombra(new THREE.Mesh(new THREE.LatheGeometry(perfil.map(p => P2(p[0], p[1])), 48, Math.PI / 2, Math.PI), mat)));
  [1, -1].forEach(s => { const m = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(perfil.map(p => P2(s * p[0], p[1])))), corte); m.position.z = .001; g.add(m); }); return g; };
const CHUV = new THREE.Group(); add(CHUV);
CHUV.add(meiaVolta([[.012, YC + .15], [.075, YC + .15], [.088, YC + .12], [.088, YC - .05], [.115, YC - .085], [.115, YC - .095], [.105, YC - .095], [.078, YC - .06], [.08, YC + .11], [.068, YC + .14], [.012, YC + .14], [.012, YC + .15]], MAT_CH, MAT_CH_CORTE));
const CRIVO = new THREE.Mesh(new THREE.CylinderGeometry(.106, .106, .008, 40, 1, false, Math.PI / 2, Math.PI), M(0xd0d4d8, { metalness: .6, roughness: .3 })); CRIVO.position.y = YC - .09; CHUV.add(CRIVO);
const FUROS_CR = []; for (let k = 0; k < 26; k++) { const a = Math.PI / 2 + hs(k) * Math.PI, r = .015 + Math.sqrt(hs(k + 4)) * .08; FUROS_CR.push(V(Math.sin(a) * r, YC - .095, Math.cos(a) * r)); }
// cano que sai da parede e desce no chuveiro (cortado)
const MAT_CANO = M(0xe9e9e4, { roughness: .4 }); const MAT_CANO_IN = new THREE.MeshStandardMaterial({ color: 0xbfc5c9, side: THREE.BackSide });
{ const h = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .3, 14), MAT_CANO)); h.rotation.x = Math.PI / 2; h.position.set(0, YC + .26, ZW + .15); CHUV.add(h);
  const v = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .12, 14, 1, true, Math.PI / 2, Math.PI), MAT_CANO_IN); v.position.set(0, YC + .2, 0); CHUV.add(v);
  const v2 = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.021, .021, .12, 14, 1, true, Math.PI / 2, Math.PI), new THREE.MeshStandardMaterial({ color: 0xe9e9e4, side: THREE.FrontSide }))); v2.position.copy(v.position); CHUV.add(v2);
  const jo = sombra(new THREE.Mesh(new THREE.SphereGeometry(.024, 12, 10), MAT_CANO)); jo.position.set(0, YC + .26, 0); CHUV.add(jo); }
// água dentro (câmara de cima e câmara da resistência)
const MAT_AGUA = new THREE.MeshStandardMaterial({ color: 0x4aa3e0, transparent: true, opacity: .55, roughness: .1, side: THREE.DoubleSide });
const AGUA_CH = new THREE.Group(); CHUV.add(AGUA_CH);
AGUA_CH.add(new THREE.Mesh(new THREE.CylinderGeometry(.077, .077, 1, 32, 1, false, Math.PI / 2, Math.PI), MAT_AGUA)); { const f = new THREE.Mesh(new THREE.PlaneGeometry(.154, 1), MAT_AGUA); f.position.z = .002; AGUA_CH.add(f); }
// diafragma (borracha preta que estufa) e contatos de cobre
const MAT_DIAF = M(0x1e1e1e, { roughness: .9, flatShading: false });
const DIAF = new THREE.Mesh(new THREE.SphereGeometry(.07, 32, 8, 0, Math.PI * 2, 0, .5), MAT_DIAF); DIAF.scale.set(1, .25, 1); DIAF.position.y = YC + .075; CHUV.add(DIAF);
const DIAF_BASE = new THREE.Mesh(new THREE.CylinderGeometry(.074, .074, .006, 32), MAT_DIAF); DIAF_BASE.position.y = YC + .075; CHUV.add(DIAF_BASE);
const HASTE_D = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .03, 8), M(0xdddddd))); CHUV.add(HASTE_D);
const COBRE = M(0xd9853a, { metalness: .7, roughness: .3 });
const CONTATOS = [-1, 1].map(s => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.045, .004, .012), COBRE)); m.position.set(s * .024, YC + .118, 0); CHUV.add(m); return m; });
const PONTE = sombra(new THREE.Mesh(new THREE.BoxGeometry(.06, .004, .014), COBRE)); CHUV.add(PONTE);
// resistência: mola enrolada num anel (com uma derivação no meio para a chave)
const RR = .048, YR = YC - .02, VOLTAS = 34;
class Mola extends THREE.Curve { constructor(a0, a1) { super(); this.a0 = a0; this.a1 = a1; } getPoint(u, o = new THREE.Vector3()) { const a = lerp(this.a0, this.a1, u), b = u * VOLTAS * (this.a1 - this.a0) / (Math.PI * 2) * 2 * Math.PI * 1.0;
  const r = RR + Math.cos(b) * .011; return o.set(Math.cos(a) * r, YR + Math.sin(b) * .011, Math.sin(a) * r); } }
const A0 = -Math.PI * .95, A1 = Math.PI * .95, AM = -Math.PI * .95 + Math.PI * 1.9 * .38;     // começo, fim, derivação (pedaço curto = A0..AM)
const MAT_RES_C = M(0xb87333, { metalness: .6, roughness: .35 }), MAT_RES_L = M(0xb87333, { metalness: .6, roughness: .35 });
const RES_CURTA = sombra(new THREE.Mesh(new THREE.TubeGeometry(new Mola(A0, AM), 240, .0022, 6), MAT_RES_C)); CHUV.add(RES_CURTA);
const RES_LONGA = sombra(new THREE.Mesh(new THREE.TubeGeometry(new Mola(AM, A1), 400, .0022, 6), MAT_RES_L)); CHUV.add(RES_LONGA);
const RES_PEDACO = sombra(new THREE.Mesh(new THREE.TubeGeometry(new Mola(AM + .4, AM + .9), 60, .0022, 6), M(0x2a2a2a))); CHUV.add(RES_PEDACO); RES_PEDACO.visible = false;   // pedaço queimado
const ponto = a => V(Math.cos(a) * RR, YR, Math.sin(a) * RR);
const TERM = [A0, AM, A1].map(a => { const p = ponto(a), m = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.003, .003, YC + .118 - YR, 6), COBRE)); m.position.set(p.x, (YR + YC + .118) / 2, p.z); CHUV.add(m); return m; });
// chave verão/inverno: alavanca na lateral do chuveiro
const MAT_CHAVE = M(0x2f6fd0, { roughness: .4 });
const CHAVE = new THREE.Group(); CHAVE.position.set(.09, YC + .05, -.02); CHUV.add(CHAVE);
{ const b = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .02, 12), MAT_CHAVE)); b.rotation.z = Math.PI / 2; CHAVE.add(b); const a = sombra(new THREE.Mesh(new THREE.BoxGeometry(.012, .06, .014), MAT_CHAVE)); a.position.set(.012, .025, 0); CHAVE.add(a); }
// fios: força (preto, do teto do chuveiro até o quadro) fino e grosso; terra (verde) até a haste enterrada
const tubo = (pts, r, mat) => sombra(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', .05), Math.max(40, pts.length * 30), r, 8), mat));
const PTS_FORCA = (dx) => [V(dx, YC + .15, -.01), V(dx, YC + .3, -.01), V(dx, YC + .34, ZW + .1), V(dx, YC + .35, ZW + .02), V(-.4, YC + .35, ZW + .02), V(-1.1 + dx, YC + .35, ZW + .02), V(-1.1 + dx, 1.9, ZW + .02), V(-1.1 + dx, 1.67, ZW + .03)];
const MAT_FINO = M(0x1d1d1d, { roughness: .5 }), MAT_GROSSO = M(0x26292c, { roughness: .5 });
const FIO_FINO = [-.012, .012].map(dx => add(tubo(PTS_FORCA(dx), .0045, MAT_FINO)));
const FIO_GROSSO = [-.014, .014].map(dx => add(tubo(PTS_FORCA(dx), .011, MAT_GROSSO)));
const PTS_TERRA = [V(.085, YC + .02, -.03), V(.15, YC + .02, -.1), V(.25, YC, ZW + .02), V(.7, 2.0, ZW + .02), V(.7, 1.0, ZW + .02), V(.7, .03, ZW + .03), V(.7, .015, .2), V(.7, .015, ZW + 1.28), V(.7, -.03, ZW + 1.41), V(.7, -.2, ZW + 1.41)];
const MAT_TERRA = M(0x2fae3a, { roughness: .5 });
const FIO_TERRA = add(tubo(PTS_TERRA, .009, MAT_TERRA));
const C_TERRA = new THREE.CatmullRomCurve3(PTS_TERRA, false, 'catmullrom', .05);
const MAT_HASTE = M(0xc87a3a, { metalness: .7, roughness: .3 });
const HASTE = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, 1.4, 12), MAT_HASTE)); HASTE.position.set(.7, -.9, ZW + 1.41); add(HASTE);
const ANEIS = [...Array(4)].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(.1, .012, 6, 30), new THREE.MeshBasicMaterial({ color: 0xffd21f, transparent: true, opacity: .8 })); m.position.set(.7, -.9, ZW + 1.42); add(m); return m; });
// ---- partículas: gotas, vapor, faíscas, neve, fogo, fumaça, brilhos ----
const MAT_GOTA = new THREE.MeshStandardMaterial({ color: 0x5ab4ff, emissive: 0x2a7fd0, emissiveIntensity: .3, roughness: .2 });
const GOTAS = [...Array(110)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.007, 6, 4), MAT_GOTA)));
const GOTAS_IN = [...Array(30)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.006, 6, 4), MAT_GOTA)));
const vapor = (n, o, r) => [...Array(n)].map((_, k) => add(new THREE.Mesh(new THREE.SphereGeometry(r * (1 + hs(k + o)), 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .6, depthWrite: false }))));
const VAPOR = vapor(40, 7, .04), FUMACA = vapor(24, 51, .012);
FUMACA.forEach(m => m.material.color.setHex(0x55585c));
const MAT_FAI = new THREE.MeshBasicMaterial({ color: 0xffe14a });
const FAISCAS = [...Array(40)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.0045, 6, 4), MAT_FAI)));
const FAISCAS_G = [...Array(30)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.018, 6, 4), MAT_FAI)));
const RAIOS = [...Array(3)].map(() => add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([...Array(9)].map(() => V(0, 0, 0))), new THREE.LineBasicMaterial({ color: 0xfff27a }))));
const NEVE = [...Array(40)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.012, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
const MAT_FOGO = new THREE.MeshStandardMaterial({ color: 0xff9a2a, emissive: 0xff5a00, emissiveIntensity: 1.2, transparent: true, opacity: .9 });
const FOGOS = [...Array(10)].map(() => add(new THREE.Mesh(new THREE.ConeGeometry(.018, .06, 6), MAT_FOGO)));
const BRILHOS = [...Array(10)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.03, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
const NUVENS = [];
