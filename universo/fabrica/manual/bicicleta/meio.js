// ---------- BICICLETA (cena escrita à mão, 01/12) · orla de bairro litorâneo ao sol, calçadão de ondas, mar turquesa, bicicleta laranja ----------
chao.visible = false;
R.toneMappingExposure = 1.08; hemi.color.setHex(0xfff4e0); hemi.groundColor.setHex(0xc8a878); hemi.intensity = 1.05; sol.color.setHex(0xfff0d0); sol.intensity = 2.5; sol.position.set(4, 9, 7);
Object.assign(sol.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 30 }); sol.shadow.camera.updateProjectionMatrix();
C.far = 600; C.updateProjectionMatrix();
const P2 = (x, y) => new THREE.Vector2(x, y);
const telaTex = (cv, rx = 1, ry = 1) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
// ---- céu e mar (fixos, não inclinam na subida) ----
const ceuTex = (() => { const cv = document.createElement('canvas'); cv.width = 4; cv.height = 256; const x = cv.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#2f9be0'); g.addColorStop(.4, '#7cc8f0'); g.addColorStop(.5, '#d8f0f6'); g.addColorStop(1, '#f0e6c8'); x.fillStyle = g; x.fillRect(0, 0, 4, 256); return telaTex(cv); })();
S.add(new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), new THREE.MeshBasicMaterial({ map: ceuTex, side: THREE.BackSide, fog: false, depthWrite: false })));
S.background.setHex(0x9fd8f2); S.fog.color.setHex(0xcfeaf2); S.fog.near = 60; S.fog.far = 260;
const MAR = new THREE.Mesh(new THREE.PlaneGeometry(900, 300), new THREE.MeshStandardMaterial({ color: 0x1fb3b8, roughness: .2, metalness: .25 })); MAR.rotation.x = -Math.PI / 2; MAR.position.set(0, -.35, -170); S.add(MAR);
const ILHAS = [[-60, -150, 18], [-25, -175, 10], [70, -160, 24]].map(([x, z, h]) => { const m = new THREE.Mesh(new THREE.ConeGeometry(h * 1.6, h, 7), M(0x3d8a4a)); m.position.set(x, h / 2 - .5, z); S.add(m); return m; });
const NUVENS = [...Array(6)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 4; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(3 + hs(k * 5 + q) * 2.5, 1), M(0xffffff, { roughness: 1 })); b.position.set(q * 4 - 6, hs(k + q) * 2, 0); g.add(b); }
  g.position.set(-25 + k * 8, 40 + hs(k) * 15, -200); S.add(g); return g; });
// ---- RAIZ: chão da orla + bicicleta (inclina na subida) ----
const RAIZ = new THREE.Group(); S.add(RAIZ);
const CEN = new THREE.Group(); RAIZ.add(CEN);                 // cenário que corre para trás (a bicicleta fica na origem)
const PER = 14;                                               // tamanho de um trecho repetido
const ondas = (() => { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128; const x = cv.getContext('2d'); x.fillStyle = '#f4f1ea'; x.fillRect(0, 0, 512, 128); x.fillStyle = '#1d1d1f';
  for (let k = 0; k < 2; k++) { x.beginPath(); x.moveTo(0, 128); for (let p = 0; p <= 512; p += 4) x.lineTo(p, 64 + Math.sin(p / 512 * Math.PI * 4 + k * Math.PI) * 34 + k * 0); x.lineTo(512, 128); x.closePath(); if (k === 0) x.fill(); }
  return cv; })();
const asfTex = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x = cv.getContext('2d'); x.fillStyle = '#3a3d42'; x.fillRect(0, 0, 128, 128); for (let k = 0; k < 400; k++) { x.fillStyle = `rgba(${hs(k) > .5 ? '255,255,255' : '0,0,0'},.08)`; x.fillRect(hs(k + 1) * 128, hs(k + 2) * 128, 2, 2); } return cv; })();
const MAT_ASF = new THREE.MeshStandardMaterial({ map: telaTex(asfTex, 6, 2), roughness: .9 }), MAT_ONDA = new THREE.MeshStandardMaterial({ map: telaTex(ondas, 3, 1), roughness: .7 });
const MAT_AREIA = M(0xf2d9a0, { roughness: 1 }), MAT_FAIXA = M(0xf5c518), MAT_MEIO = M(0xd8d3c8);
function trecho() { const g = new THREE.Group();
  const rua = new THREE.Mesh(new THREE.PlaneGeometry(PER, 3), MAT_ASF); rua.rotation.x = -Math.PI / 2; rua.position.set(0, 0, .2); rua.receiveShadow = true; g.add(rua);
  for (let k = 0; k < 3; k++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .1), MAT_FAIXA); f.rotation.x = -Math.PI / 2; f.position.set(-PER / 2 + 2 + k * 4.6, .005, 1.25); g.add(f); }
  const mf = sombra(new THREE.Mesh(new THREE.BoxGeometry(PER, .16, .25), MAT_MEIO)); mf.position.set(0, .08, -1.4); g.add(mf);
  const cal = new THREE.Mesh(new THREE.PlaneGeometry(PER, 2.4), MAT_ONDA); cal.rotation.x = -Math.PI / 2; cal.position.set(0, .16, -2.75); cal.receiveShadow = true; g.add(cal);
  const ar = new THREE.Mesh(new THREE.PlaneGeometry(PER, 60), MAT_AREIA); ar.rotation.x = -Math.PI / 2; ar.position.set(0, -.2, -34); ar.receiveShadow = true; g.add(ar);
  const frente = new THREE.Mesh(new THREE.PlaneGeometry(PER, 30), M(0xe8d6a8)); frente.rotation.x = -Math.PI / 2; frente.position.set(0, -.02, 16.5); g.add(frente);
  // coqueiros no calçadão
  [-4.5, 3.2].forEach((x0, q) => { const c = new THREE.Group(); let p = V(0, .16, 0); for (let s = 0; s < 7; s++) { const n = V(p.x + .07 + q * .03, p.y + .55, p.z); const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.09 - s * .006, .11 - s * .006, .58, 7), M(0x9a7a52)));
      tr.position.copy(p.clone().add(n).multiplyScalar(.5)); tr.lookAt(n); tr.rotateX(Math.PI / 2); c.add(tr); p = n; }
    for (let f = 0; f < 7; f++) { const fo = sombra(new THREE.Mesh(new THREE.ConeGeometry(.22, 1.9, 4), M(f % 2 ? 0x3f9a3a : 0x2f8a34))); fo.scale.z = .25; const a = f / 7 * Math.PI * 2; fo.position.set(p.x + Math.cos(a) * .8, p.y - .15, p.z + Math.sin(a) * .8); fo.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); c.add(fo); }
    c.position.set(x0, 0, -3.2 - q * .4); g.add(c); });
  // guarda-sol e quiosque na areia
  [[-2, -9, 0xe8402f], [4.5, -12, 0xf5c518], [-6, -15, 0x2f7fd6]].forEach(([x, z, c]) => { const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 1.8, 6), M(0xffffff))); p.position.set(x, .7, z); g.add(p);
    const tp = sombra(new THREE.Mesh(new THREE.ConeGeometry(1.1, .5, 10), M(c))); tp.position.set(x, 1.65, z); g.add(tp); });
  { const q = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.1, 1.2), M(0x2fb38a))); q.position.set(1.2, .35, -6); g.add(q); const tq = sombra(new THREE.Mesh(new THREE.BoxGeometry(2, .12, 1.6), M(0xf4f1ea))); tq.position.set(1.2, .97, -6); g.add(tq); }
  // poste
  { const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.04, .05, 3.4, 6), M(0x2a2d33))); p.position.set(6.2, 1.7, -1.7); g.add(p); const l = new THREE.Mesh(new THREE.SphereGeometry(.14, 8, 6), M(0xfff6d8, { emissive: 0xfff0c0, emissiveIntensity: .4 })); l.position.set(6.2, 3.45, -1.7); g.add(l); }
  CEN.add(g); return g; }
const TRECHOS = [...Array(5)].map(() => trecho());
// ladeira (aparece na subida): faixa da rua continua, mas é a RAIZ que inclina
// ---- bicicleta (anda em +x; lado da transmissão virado para a câmera, z > 0) ----
const BIKE = new THREE.Group(); RAIZ.add(BIKE);
const LAR = M(0xff7a1a, { roughness: .45, metalness: .2 }), PNEU = M(0x1c1c1e, { roughness: .9 }), ACO = M(0xc8ccd2, { metalness: .8, roughness: .25 }), PRETOB = M(0x2a2b2e, { roughness: .6 });
const RW = .34, RA = V(-.55, RW, 0), FA = V(.56, RW, 0), BB = V(0, .3, 0), ST = V(-.16, .88, 0), HT = V(.4, .92, 0), HB = V(.45, .74, 0);
const tubo = (a, b, r, mat, pai = BIKE) => { const m = sombra(new THREE.Mesh(new THREE.CylinderGeometry(r, r, a.distanceTo(b), 10), mat)); m.position.copy(a).add(b).multiplyScalar(.5); m.lookAt(b); m.rotateX(Math.PI / 2); pai.add(m); return m; };
const QUADRO = new THREE.Group(); BIKE.add(QUADRO);
[[ST, BB, .028], [BB, HB, .032], [ST, HT, .026], [HB, HT, .032]].forEach(([a, b, r]) => tubo(a, b, r, LAR, QUADRO));
[1, -1].forEach(s => { tubo(V(RA.x, RA.y, s * .05), V(BB.x, BB.y, s * .03), .016, LAR, QUADRO); tubo(V(RA.x, RA.y, s * .05), V(ST.x + .02, ST.y - .04, s * .02), .014, LAR, QUADRO); });
const CANOTE = tubo(ST, V(ST.x - .03, ST.y + .1, 0), .02, ACO, QUADRO);
const SELIM = sombra(new THREE.Mesh(new THREE.BoxGeometry(.26, .05, .11), PRETOB)); SELIM.position.set(ST.x - .05, ST.y + .12, 0); QUADRO.add(SELIM);
function roda() { const g = new THREE.Group(); const pn = sombra(new THREE.Mesh(new THREE.TorusGeometry(RW - .022, .024, 10, 48), PNEU)); g.add(pn);
  const ar = new THREE.Mesh(new THREE.TorusGeometry(RW - .05, .012, 6, 48), ACO); g.add(ar);
  for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, r = new THREE.Mesh(new THREE.CylinderGeometry(.003, .003, RW - .06, 4), ACO); r.position.set(Math.cos(a) * (RW - .06) / 2, Math.sin(a) * (RW - .06) / 2, (k % 2 ? 1 : -1) * .012); r.rotation.z = a - Math.PI / 2; g.add(r); }
  const cubo = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .1, 10), ACO); cubo.rotation.x = Math.PI / 2; g.add(cubo);
  const marca = new THREE.Mesh(new THREE.BoxGeometry(.06, .025, .06), M(0xffd21f, { emissive: 0xffb000, emissiveIntensity: .5 })); marca.position.set(0, RW - .05, 0); marca.visible = false; g.add(marca); g.marca = marca; return g; }
const RODA_T = roda(); RODA_T.position.copy(RA); BIKE.add(RODA_T);
// frente: garfo + roda + guidão giram em torno do eixo de direção (HB→HT)
const EIXO = HT.clone().sub(HB).normalize();
const FRENTE = new THREE.Group(); FRENTE.position.copy(HB); BIKE.add(FRENTE);
const rel = v => v.clone().sub(HB);
const GARFO = new THREE.Group(); FRENTE.add(GARFO); const MAT_GARFO = M(0xff7a1a, { roughness: .45, metalness: .2 });
[1, -1].forEach(s => tubo(rel(V(HB.x, HB.y, s * .045)), rel(V(FA.x, FA.y, s * .045)), .016, MAT_GARFO, GARFO));
tubo(rel(V(HB.x - .005, HB.y + .02, 0)), rel(HB), .03, MAT_GARFO, GARFO);
const RODA_F = roda(); RODA_F.position.copy(rel(FA)); FRENTE.add(RODA_F);
const MESA = tubo(rel(HT), rel(V(HT.x - .06, HT.y + .12, 0)), .02, ACO, FRENTE);
const GUIDAO = new THREE.Group(); GUIDAO.position.copy(rel(V(HT.x - .06, HT.y + .12, 0))); FRENTE.add(GUIDAO);
{ const b = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.016, .016, .56, 8), PRETOB)); b.rotation.x = Math.PI / 2; GUIDAO.add(b); [1, -1].forEach(s => { const m = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, .12, 8), PRETOB)); m.rotation.x = Math.PI / 2; m.position.z = s * .24; GUIDAO.add(m); }); }
const MANETE = new THREE.Group(); MANETE.position.set(.03, 0, .18); GUIDAO.add(MANETE);
{ const l = sombra(new THREE.Mesh(new THREE.BoxGeometry(.13, .018, .02), ACO)); l.position.set(.07, -.01, 0); MANETE.add(l); }
// freio: sapatas dos dois lados do aro da frente + cabo
const SAPATAS = [1, -1].map(s => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.07, .025, .02), M(0x2a2b2e))); m.position.copy(rel(V(FA.x - .07, FA.y + RW - .06, s * .06))); FRENTE.add(m); return m; });
const CABO = tubo(rel(V(HT.x, HT.y + .05, .16)), rel(V(FA.x - .07, FA.y + RW - .02, .06)), .006, M(0x1c1c1e), FRENTE);
// transmissão: coroa no movimento central, cassete na roda de trás
function engrenagem(r, dentes, cor) { const sh = new THREE.Shape(); const n = dentes * 2; for (let k = 0; k <= n; k++) { const a = k / n * Math.PI * 2, rr = k % 2 ? r : r - .012; k ? sh.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : sh.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  if (r > .07) { const h = new THREE.Path(); h.absarc(0, 0, r * .55, 0, Math.PI * 2, true); sh.holes.push(h); }
  const m = sombra(new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .008, bevelEnabled: false }), M(cor, { metalness: .8, roughness: .3 }))); return m; }
const ZT = .085;                                              // plano da corrente
const RF = .105;
const COROA = new THREE.Group(); COROA.position.set(BB.x, BB.y, ZT); BIKE.add(COROA);
const COROA_M = engrenagem(RF, 21, 0xcfd3d8); COROA_M.position.z = -.004; COROA.add(COROA_M);
const PEDIV = new THREE.Group(); PEDIV.position.copy(BB); BIKE.add(PEDIV);     // pedivela (gira junto com a coroa)
const PEDAIS = [1, -1].map(s => { const braco = sombra(new THREE.Mesh(new THREE.BoxGeometry(.035, .17, .02), PRETOB)); braco.geometry.translate(0, -.085, 0); braco.position.z = s * (ZT + .02); braco.rotation.z = s > 0 ? 0 : Math.PI; PEDIV.add(braco);
  const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.1, .025, .08), PRETOB)); p.position.set(0, -.17 * s, s * (ZT + .07)); PEDIV.add(p); return { braco, p, s }; });
{ const e = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, ZT * 2 + .04, 8), ACO); e.rotation.x = Math.PI / 2; PEDIV.add(e); }
const RCAT = [.04, .05, .06, .072, .085];                     // catracas do cassete (a primeira é a única antes do câmbio)
const CASSETE = new THREE.Group(); CASSETE.position.set(RA.x, RA.y, 0); BIKE.add(CASSETE);
const CATRACAS = RCAT.map((r, k) => { const m = engrenagem(r, Math.round(r * 200), k ? 0xb8bcc2 : 0xdfe3e8); m.position.z = ZT - .004 - k * .011; CASSETE.add(m); return m; });
// câmbio traseiro: paralelogramo com duas roldanas abaixo do cassete
const CAMBIO = new THREE.Group(); CAMBIO.position.set(RA.x + .02, RA.y - .1, ZT + .01); BIKE.add(CAMBIO);
const MAT_CAMBIO = M(0x3a3d42, { metalness: .5, roughness: .4 });
{ const c = sombra(new THREE.Mesh(new THREE.BoxGeometry(.05, .12, .025), MAT_CAMBIO)); c.position.y = -.02; CAMBIO.add(c);
  [0, -.09].forEach(y => { const r = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, .012, 12), M(0x1c1c1e)); r.rotation.x = Math.PI / 2; r.position.set(.0, y + .02, .015); CAMBIO.add(r); }); }
// corrente: elos ao longo do laço coroa ↔ catraca
const ELOS = [...Array(84)].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(.018, .009, .012), M(0x5a5d62, { metalness: .7, roughness: .35 })); BIKE.add(m); return m; });
function laco(rr, zr = ZT) { const pts = [], f = V(BB.x, BB.y, ZT), r = V(RA.x, RA.y, zr);
  for (let k = 0; k <= 20; k++) { const a = Math.PI / 2 - k / 20 * Math.PI; pts.push(V(f.x + Math.cos(a) * RF, f.y + Math.sin(a) * RF, ZT)); }
  for (let k = 0; k <= 20; k++) { const a = -Math.PI / 2 - k / 20 * Math.PI; pts.push(V(r.x + Math.cos(a) * rr, r.y + Math.sin(a) * rr, zr)); }
  pts.push(pts[0].clone()); const L = [0]; for (let k = 1; k < pts.length; k++) L.push(L[k - 1] + pts[k].distanceTo(pts[k - 1])); return { pts, L, tot: L[L.length - 1] }; }
const noLaco = (c, d) => { d = ((d % c.tot) + c.tot) % c.tot; let k = 1; while (k < c.L.length - 1 && c.L[k] < d) k++; const f = (d - c.L[k - 1]) / ((c.L[k] - c.L[k - 1]) || 1); return [new THREE.Vector3().lerpVectors(c.pts[k - 1], c.pts[k], f), c.pts[k].clone().sub(c.pts[k - 1])]; };
// ---- ciclista ----
const PELE = M(0x8a5a3c), CAMISA = M(0x2f7fd6), SHORT = M(0x23262b), CAPACETE = M(0xf4f1ea);
const PESSOA = new THREE.Group(); BIKE.add(PESSOA);
const QUADRIL = V(-.18, 1.0, 0), OMBRO = V(.16, 1.48, 0);
tubo(QUADRIL, OMBRO, .13, CAMISA, PESSOA);
const CABECA = sombra(new THREE.Mesh(new THREE.SphereGeometry(.12, 14, 10), PELE)); CABECA.position.set(.24, 1.66, 0); PESSOA.add(CABECA);
{ const c = sombra(new THREE.Mesh(new THREE.SphereGeometry(.135, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), CAPACETE)); c.position.set(.22, 1.69, 0); c.rotation.z = .25; PESSOA.add(c);
  const o = new THREE.Mesh(new THREE.BoxGeometry(.03, .03, .2), M(0x1c1c1e)); o.position.set(.35, 1.67, 0); PESSOA.add(o); }
const BRACOS = [1, -1].map(s => tubo(V(OMBRO.x, OMBRO.y - .04, s * .16), V(HT.x - .02, HT.y + .14, s * .23), .04, PELE, PESSOA));
const GOTAS = [...Array(6)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.025, 8, 6), M(0x7fd4ff, { emissive: 0x3fa4ff, emissiveIntensity: .4 })); m.visible = false; PESSOA.add(m); return m; });
// pernas com duas partes (coxa e canela) que seguem o pé
const PERNAS = [1, -1].map(s => { const coxa = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.06, .055, 1, 8), SHORT)), canela = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.045, .04, 1, 8), PELE));
  const pe = sombra(new THREE.Mesh(new THREE.BoxGeometry(.16, .05, .07), M(0xf4f1ea))); PESSOA.add(coxa, canela, pe); return { coxa, canela, pe, s }; });
const LC = .47, LK = .46;
function perna(P, alvo) { const z = P.s * .1, h = V(QUADRIL.x, QUADRIL.y, z), a = V(alvo.x, alvo.y, z); let d = h.distanceTo(a); d = Math.min(d, LC + LK - .001);
  const dir = a.clone().sub(h).normalize(), x = (LC * LC - LK * LK + d * d) / (2 * d), y = Math.sqrt(Math.max(0, LC * LC - x * x)), n = V(dir.y, -dir.x, 0); if (n.x < 0) n.negate();
  const joelho = h.clone().add(dir.clone().multiplyScalar(x)).add(n.multiplyScalar(y)), pe = h.clone().add(dir.multiplyScalar(d));
  const pos = (m, p, q, L) => { m.position.copy(p).add(q).multiplyScalar(.5); m.scale.set(1, p.distanceTo(q) / L * L, 1); m.lookAt(q); m.rotateX(Math.PI / 2); m.scale.y = p.distanceTo(q); };
  pos(P.coxa, h, joelho, LC); pos(P.canela, joelho, pe, LK); P.pe.position.set(pe.x + .03, pe.y - .02, z); }
// ---- bola de praia (obstáculo do freio) e cone ----
const BOLA = new THREE.Group(); RAIZ.add(BOLA);
{ const cores = [0xe8402f, 0xffffff, 0x2f7fd6, 0xf5c518, 0xffffff, 0x2fb38a]; cores.forEach((c, k) => { const m = sombra(new THREE.Mesh(new THREE.SphereGeometry(.22, 16, 12, k / 6 * Math.PI * 2, Math.PI / 3), M(c, { roughness: .5 }))); BOLA.add(m); }); BOLA.visible = false; }
const LINHA_PARE = new THREE.Mesh(new THREE.PlaneGeometry(.18, 3), M(0xffffff)); LINHA_PARE.rotation.x = -Math.PI / 2; LINHA_PARE.visible = false; RAIZ.add(LINHA_PARE);
// eixo de direção tracejado + ponto de contato (fala do garfo)
const MAT_EIXO = new THREE.MeshBasicMaterial({ color: 0xffd21f, transparent: true, opacity: 0, depthTest: false });
const TRACOS = [...Array(9)].map((_, k) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .09, 6), MAT_EIXO); m.renderOrder = 5; BIKE.add(m); return m; });
const PONTO_EIXO = new THREE.Mesh(new THREE.CircleGeometry(.04, 20), MAT_EIXO); PONTO_EIXO.rotation.x = -Math.PI / 2; PONTO_EIXO.renderOrder = 5; BIKE.add(PONTO_EIXO);
const PONTO_RODA = new THREE.Mesh(new THREE.CircleGeometry(.04, 20), new THREE.MeshBasicMaterial({ color: 0x2fe0ff, transparent: true, opacity: 0, depthTest: false })); PONTO_RODA.rotation.x = -Math.PI / 2; PONTO_RODA.renderOrder = 5; BIKE.add(PONTO_RODA);
// brilho amarelo em volta da peça apresentada
const MAT_HALO = new THREE.MeshBasicMaterial({ color: 0xffd21f, transparent: true, opacity: 0, depthTest: false });
const HALO = new THREE.Mesh(new THREE.TorusGeometry(1, .08, 8, 48), MAT_HALO); HALO.renderOrder = 6; BIKE.add(HALO);
const LINHAS_VEL = [...Array(10)].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(.6, .012, .012), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 })); RAIZ.add(m); return m; });
const BRILHOS = [...Array(12)].map(() => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.05, 0), new THREE.MeshBasicMaterial({ color: 0xfff2b0 })); m.visible = false; RAIZ.add(m); return m; });
