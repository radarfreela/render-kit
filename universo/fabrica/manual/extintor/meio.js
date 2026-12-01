// ---------- EXTINTOR DE INCÊNDIO (cena escrita à mão, 30/11) · medidas em metros; casco cortado ao meio na frente (z = 0) ----------
chao.visible = false;
for (const i of Object.keys(NOMES)) { if (+i >= INI.length) continue; const a = INI[i][0], b = INI[+i + 1] ? INI[+i + 1][0] : PAL.length; const js = [...REV].filter(j => j >= a && j < b).sort((x, y) => x - y);
  let ini = js.length - 1; while (ini > 0 && js[ini - 1] === js[ini] - 1) ini--; js.slice(0, ini).forEach(j => REV.delete(j)); }
// 30/11: garagem de prédio com luz fria (fluorescente), parede de bloco cinza e faixa vermelha
R.toneMappingExposure = .98; hemi.color.setHex(0xd8e6ff); hemi.groundColor.setHex(0x7d8590); sol.color.setHex(0xe6f0ff); S.background = new THREE.Color(0x2a3038);
{ const l = new THREE.Mesh(new THREE.BoxGeometry(1.4, .04, .12), new THREE.MeshBasicMaterial({ color: 0xf4fbff })); l.position.set(0, 2.6, -.4); S.add(l); const l2 = l.clone(); l2.position.x = -1.8; S.add(l2); }
sol.position.set(2, 5, 3); Object.assign(sol.shadow.camera, { left: -3.5, right: 3.5, top: 3, bottom: -2, near: .5, far: 15 }); sol.shadow.camera.updateProjectionMatrix();
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const P2 = (x, y) => new THREE.Vector2(x, y);
const telaTex = (cv, rx, ry) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
// ---- galpão: piso de cimento, parede de bloco pintado ----
const ZW = -.8;
const blocoC = document.createElement('canvas'); blocoC.width = 256; blocoC.height = 256; { const x = blocoC.getContext('2d'); x.fillStyle = '#7d8388'; x.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { x.fillStyle = r % 2 ? '#b4babf' : '#a9afb4'; x.fillRect(c * 128 + (r % 2) * 64 - 64 + 3, r * 64 + 3, 122, 58); x.fillRect(c * 128 + (r % 2) * 64 + 64 + 3, r * 64 + 3, 122, 58); } }
{ const p = new THREE.Mesh(new THREE.BoxGeometry(10, 3, .1), new THREE.MeshStandardMaterial({ map: telaTex(blocoC, 10 / .8, 3 / .8), roughness: .9 })); p.position.set(0, 1.5, ZW - .05); p.receiveShadow = true; add(p);
  const f = new THREE.Mesh(new THREE.BoxGeometry(10, .3, .02), M(0xc0392b)); f.position.set(0, .15, ZW + .01); add(f); }
const pisoC = document.createElement('canvas'); pisoC.width = pisoC.height = 256; { const x = pisoC.getContext('2d'); x.fillStyle = '#8f9396'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#e8c21f'; x.fillRect(0, 120, 256, 10); for (let k = 0; k < 900; k++) { x.fillStyle = `rgba(${hs(k) > .5 ? '255,255,255' : '0,0,0'},${.04 + hs(k + 1) * .06})`; x.fillRect(hs(k * 3) * 256, hs(k + 5) * 256, 2, 2); } }
{ const p = new THREE.Mesh(new THREE.PlaneGeometry(10, 4), new THREE.MeshStandardMaterial({ map: telaTex(pisoC, 6, 3), roughness: .85 })); p.rotation.x = -Math.PI / 2; p.position.set(0, 0, ZW + 2); p.receiveShadow = true; add(p); }
// ---- extintor (meia volta) ----
const MAT_CASCO = new THREE.MeshStandardMaterial({ color: 0xd2231e, roughness: .35, metalness: .2, side: THREE.DoubleSide }), MAT_CORTE = M(0x8a8f95, { metalness: .5 });
const PERFIL = [[0, 0], [.07, 0], [.085, .03], [.085, .5], [.06, .575], [.025, .59], [.025, .62], [.017, .62], [.017, .6], [.055, .57], [.078, .5], [.078, .035], [.065, .008], [0, .008], [0, 0]];
const meiaVolta = (perfil, mat, corte, frente = false) => { const g = new THREE.Group(); g.add(sombra(new THREE.Mesh(new THREE.LatheGeometry(perfil.map(p => P2(p[0], p[1])), 48, frente ? -Math.PI / 2 : Math.PI / 2, Math.PI), mat)));
  if (corte) [1, -1].forEach(s => { const m = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(perfil.map(p => P2(s * p[0], p[1])))), corte); m.position.z = .001; g.add(m); }); return g; };
const EXT = new THREE.Group(); add(EXT);
const CASCO = meiaVolta(PERFIL, MAT_CASCO, MAT_CORTE); EXT.add(CASCO);
const FRENTE = new THREE.Group(); EXT.add(FRENTE);                            // metade da frente: só no fim (rótulo)
FRENTE.add(meiaVolta(PERFIL, new THREE.MeshStandardMaterial({ color: 0xd2231e, roughness: .35, metalness: .2 }), null, true));
const rotuloC = document.createElement('canvas'); rotuloC.width = 1024; rotuloC.height = 512; { const x = rotuloC.getContext('2d'); x.fillStyle = '#f7f4ec'; x.fillRect(0, 0, 1024, 512);
  x.fillStyle = '#1d1d1d'; x.fillRect(0, 0, 1024, 18); x.fillRect(0, 494, 1024, 18);
  const letra = (L, cx, cy, cor) => { x.fillStyle = '#fff'; x.font = '900 150px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(L, cx, cy + 10); };
  x.fillStyle = '#2e9e3e'; x.beginPath(); x.moveTo(256, 90); x.lineTo(380, 330); x.lineTo(132, 330); x.closePath(); x.fill(); letra('A', 256, 250);
  x.fillStyle = '#c62828'; x.fillRect(420, 110, 190, 190); letra('B', 515, 205);
  x.fillStyle = '#1f5fbf'; x.beginPath(); x.arc(770, 205, 100, 0, 6.3); x.fill(); letra('C', 770, 205);
  x.fillStyle = '#8a5a2c'; x.fillRect(180, 380, 150, 26); x.fillRect(200, 412, 150, 26);                       // madeira
  x.fillStyle = '#e0a21f'; x.beginPath(); x.moveTo(515, 360); x.quadraticCurveTo(565, 430, 515, 460); x.quadraticCurveTo(465, 430, 515, 360); x.fill();   // líquido
  x.fillStyle = '#333'; x.fillRect(735, 380, 70, 50); x.fillRect(748, 430, 10, 30); x.fillRect(782, 430, 10, 30); }   // tomada
const ROTULO = new THREE.Mesh(new THREE.CylinderGeometry(.0865, .0865, .2, 40, 1, true, -Math.PI / 2.4, Math.PI / 1.2), new THREE.MeshStandardMaterial({ map: telaTex(rotuloC, 1, 1), roughness: .6 })); ROTULO.position.y = .3; FRENTE.add(ROTULO);
const LUZ_ABC = [-.6545, 0, .6545].map(th => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.045, .05), new THREE.MeshBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 0, depthWrite: false })); m.position.set(Math.sin(th) * .0895, .322, Math.cos(th) * .0895); m.rotation.y = th; FRENTE.add(m); return m; });
{ const b = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.088, .088, .02, 40), M(0x1d1d1d))); b.position.y = .01; EXT.add(b); }
// água (meia) dentro, pó (mesmo volume, outra cor)
const MAT_AGUA = new THREE.MeshStandardMaterial({ color: 0x3f9be0, transparent: true, opacity: .7, roughness: .1, side: THREE.DoubleSide });
const AGUA = new THREE.Group(); EXT.add(AGUA);
AGUA.add(new THREE.Mesh(new THREE.CylinderGeometry(.077, .077, 1, 32, 1, false, Math.PI / 2, Math.PI), MAT_AGUA)); { const f = new THREE.Mesh(new THREE.PlaneGeometry(.154, 1), MAT_AGUA); f.position.z = .002; AGUA.add(f); }
// cabeça: válvula, alça fixa, gatilho, pino com lacre, manômetro, mangueira, tubo sifão
const LATAO = M(0xc8a24a, { metalness: .7, roughness: .3 }), PRETO = M(0x1d1d1d, { roughness: .5 });
const VALV = new THREE.Group(); EXT.add(VALV);
{ const c = sombra(new THREE.Mesh(new THREE.BoxGeometry(.07, .07, .05), LATAO)); c.position.y = .655; VALV.add(c); const r = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.026, .026, .03, 16), LATAO)); r.position.y = .615; VALV.add(r); }
const ALCA = sombra(new THREE.Mesh(new THREE.BoxGeometry(.15, .012, .03), PRETO)); ALCA.position.set(.08, .672, 0); VALV.add(ALCA);
const MAT_GAT = M(0x2a2a2a, { roughness: .45 });
const GATILHO = new THREE.Group(); GATILHO.position.set(-.02, .7, 0); VALV.add(GATILHO);
{ const g = sombra(new THREE.Mesh(new THREE.BoxGeometry(.17, .012, .03), MAT_GAT)); g.position.x = .09; g.rotation.z = -.12; GATILHO.add(g); }
const MAT_PINO = M(0xd9dde0, { metalness: .8, roughness: .2 }), MAT_LACRE = M(0xffd21f, { roughness: .5 });
const PINO = new THREE.Group(); VALV.add(PINO);
{ const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.004, .004, .07, 8), MAT_PINO)); p.rotation.x = Math.PI / 2; PINO.add(p); const a = sombra(new THREE.Mesh(new THREE.TorusGeometry(.012, .002, 6, 16), MAT_PINO)); a.position.z = .045; PINO.add(a);
  const l = sombra(new THREE.Mesh(new THREE.BoxGeometry(.012, .018, .004), MAT_LACRE)); l.position.set(0, -.016, .05); PINO.add(l); }
PINO.position.set(.035, .688, 0);
const MANO = new THREE.Group(); MANO.position.set(-.012, .656, .027); VALV.add(MANO);
const manoC = document.createElement('canvas'); manoC.width = manoC.height = 256; { const x = manoC.getContext('2d'); x.fillStyle = '#fbfbf6'; x.beginPath(); x.arc(128, 128, 126, 0, 6.3); x.fill();
  const arco = (a0, a1, c) => { x.strokeStyle = c; x.lineWidth = 34; x.beginPath(); x.arc(128, 128, 92, a0, a1); x.stroke(); };
  arco(Math.PI * .8, Math.PI * 1.25, '#d8342c'); arco(Math.PI * 1.25, Math.PI * 1.75, '#2e9e3e'); arco(Math.PI * 1.75, Math.PI * 2.2, '#d8342c'); }
const MAT_MANO = new THREE.MeshStandardMaterial({ map: telaTex(manoC, 1, 1), roughness: .3 });
{ const a = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.024, .024, .012, 24), LATAO)); a.rotation.x = Math.PI / 2; MANO.add(a); const f = new THREE.Mesh(new THREE.CircleGeometry(.021, 24), MAT_MANO); f.position.z = .0065; MANO.add(f); }
const AGULHA = new THREE.Group(); AGULHA.position.z = .008; MANO.add(AGULHA); { const n = new THREE.Mesh(new THREE.BoxGeometry(.0025, .018, .001), M(0x111111)); n.position.y = .008; AGULHA.add(n); }
const MAT_MANG = M(0x232323, { roughness: .6 });
const C_MANG = new THREE.CatmullRomCurve3([V(-.035, .65, 0), V(-.07, .64, .01), V(-.11, .58, .02), V(-.12, .5, .025), V(-.125, .45, .025)]);
const MANG = sombra(new THREE.Mesh(new THREE.TubeGeometry(C_MANG, 30, .009, 8), MAT_MANG)); VALV.add(MANG);
const BICO = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.012, .007, .05, 10), PRETO)); BICO.position.set(-.13, .44, .025); BICO.rotation.z = -1.2; VALV.add(BICO);
const BOCA = V(-.155, .45, .025);
const MAT_SIF = new THREE.MeshStandardMaterial({ color: 0xdfe4e8, transparent: true, opacity: .9, roughness: .2 });
const SIFAO = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, 1, 10), MAT_SIF)); SIFAO.position.set(0, .3, -.012); EXT.add(SIFAO);
// ---- segundo extintor (gás carbônico, com difusor) ----
const CO2 = new THREE.Group(); CO2.position.set(-.62, 0, -.15); add(CO2);
{ const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .55, 28), M(0xd2231e, { roughness: .35 }))); c.position.y = .285; CO2.add(c);
  const tp = sombra(new THREE.Mesh(new THREE.SphereGeometry(.08, 20, 10, 0, 6.3, 0, 1.4), M(0xd2231e, { roughness: .35 }))); tp.position.y = .56; CO2.add(tp);
  const v = sombra(new THREE.Mesh(new THREE.BoxGeometry(.06, .06, .05), LATAO)); v.position.y = .65; CO2.add(v);
  const tb = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.009, .009, .2, 8), PRETO)); tb.rotation.z = 1.1; tb.position.set(-.09, .62, .02); CO2.add(tb);
  const corneta = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.045, .012, .16, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0x1d1d1d, side: THREE.DoubleSide }))); corneta.rotation.z = 1.25; corneta.position.set(-.24, .57, .02); CO2.add(corneta); }
const BOCA_CO2 = V(-.95, .55, -.13);
// ---- fogueira de madeira (falas 0 e 1), mesa com frigideira, tomada e monitor ----
const fogo = (n, r, h) => { const g = new THREE.Group(); [...Array(n)].forEach((_, k) => { const c = new THREE.Mesh(new THREE.ConeGeometry(r * (.5 + hs(k) * .5), h * (.6 + hs(k + 1) * .6), 7),
  new THREE.MeshStandardMaterial({ color: k % 3 ? 0xff8a1a : 0xffd23a, emissive: k % 3 ? 0xff5a00 : 0xffb000, emissiveIntensity: 1.3, transparent: true, opacity: .92 }));
  const a = k * 2.4, rr = hs(k + 3) * r * 1.3; c.position.set(Math.cos(a) * rr, h * .3, Math.sin(a) * rr); c.userData.f = hs(k + 7) * 6; g.add(c); }); add(g); return g; };
const MADEIRA = new THREE.Group(); MADEIRA.position.set(1.2, 0, -.25); add(MADEIRA);
[0, 1, 2, 3].forEach(k => { const m = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .4, 8), M(0x7a4a24))); m.rotation.set(Math.PI / 2, 0, k * .8); m.position.y = .04 + (k > 1 ? .05 : 0); MADEIRA.add(m); });
const FOGO_MAD = fogo(14, .12, .38); FOGO_MAD.position.set(1.2, .04, -.25);
const FOGO_LONGE = fogo(10, .1, .3); FOGO_LONGE.position.set(.62, 0, -.6);
{ const lx = sombra(new THREE.Mesh(new THREE.BoxGeometry(.3, .02, .02), M(0x3a2a1a))); lx.position.set(.62, .01, -.6); add(lx); }
const MESA = new THREE.Group(); MESA.position.set(-1.25, 0, -.4); add(MESA);
{ const t = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.1, .04, .6), M(0x9a6a3c))); t.position.y = .74; MESA.add(t); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.04, .74, .04), M(0x7a5230))); p.position.set(a * .5, .37, b * .26); MESA.add(p); });
  const fg = sombra(new THREE.Mesh(new THREE.BoxGeometry(.4, .06, .3), M(0x2b2d30))); fg.position.set(.2, .79, 0); MESA.add(fg);
  const pan = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.13, .11, .05, 24), M(0x3a3c40, { metalness: .5 }))); pan.position.set(.2, .845, 0); MESA.add(pan);
  const cabo = sombra(new THREE.Mesh(new THREE.BoxGeometry(.18, .02, .03), M(0x1d1d1d))); cabo.position.set(.42, .85, 0); MESA.add(cabo);
  const mon = sombra(new THREE.Mesh(new THREE.BoxGeometry(.36, .24, .03), M(0x1d1d1d))); mon.position.set(-.27, .96, -.12); MESA.add(mon);
  const tela = new THREE.Mesh(new THREE.PlaneGeometry(.33, .21), M(0x2a4a7a, { emissive: 0x2a4a7a, emissiveIntensity: .5 })); tela.position.set(-.27, .96, -.104); MESA.add(tela);
  const pe = sombra(new THREE.Mesh(new THREE.BoxGeometry(.04, .1, .04), M(0x1d1d1d))); pe.position.set(-.27, .81, -.12); MESA.add(pe); }
const FOGO_PAN = fogo(12, .09, .26); FOGO_PAN.position.set(-1.05, .87, -.4);
const FOGO_MON = fogo(9, .06, .2); FOGO_MON.position.set(-1.52, 1.08, -.52);
const TOMADA = sombra(new THREE.Mesh(new THREE.BoxGeometry(.08, .12, .02), M(0xf4f4f0))); TOMADA.position.set(-.72, .95, ZW + .01); add(TOMADA);
// ---- pessoa com balde ----
const PELE = M(0xe0ac80);
const PESSOA = new THREE.Group(); PESSOA.position.set(2.05, 0, -.1); add(PESSOA);
{ const c = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.17, .62, 4, 12), M(0x2f7fd6))); c.position.y = 1.08; PESSOA.add(c); const s = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, .26, 14), M(0x3a3f4a))); s.position.y = .78; PESSOA.add(s);
  [-1, 1].forEach(q => { const p = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.07, .55, 4, 8), M(0x3a3f4a))); p.position.set(q * .08, .38, 0); PESSOA.add(p); });
  const h = sombra(new THREE.Mesh(new THREE.SphereGeometry(.12, 16, 12), PELE)); h.position.y = 1.6; PESSOA.add(h); const cb = sombra(new THREE.Mesh(new THREE.SphereGeometry(.125, 16, 12, 0, 6.3, 0, 1.3), M(0x2b1d14))); cb.position.y = 1.62; PESSOA.add(cb); }
const BRACOS = new THREE.Group(); BRACOS.position.set(0, 1.3, 0); PESSOA.add(BRACOS);
[-1, 1].forEach(q => { const b = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.05, .45, 4, 8), M(0x2f7fd6))); b.rotation.z = Math.PI / 2; b.position.set(-.25, 0, q * .12); BRACOS.add(b); });
const BALDE = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.14, .11, .24, 16), M(0x9aa0a6, { metalness: .5, roughness: .35 }))); BALDE.position.set(-.5, 0, 0); BRACOS.add(BALDE);
// ---- partículas ----
const MAT_GOTA = new THREE.MeshStandardMaterial({ color: 0x4aa8f0, emissive: 0x2a7fd0, emissiveIntensity: .3, roughness: .2 });
const GOTAS = [...Array(90)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.012, 6, 4), MAT_GOTA)));
const POCA = new THREE.Mesh(new THREE.CircleGeometry(1, 32), new THREE.MeshStandardMaterial({ color: 0x5fb4f0, transparent: true, opacity: .65, roughness: .05 })); POCA.rotation.x = -Math.PI / 2; add(POCA);
const MAT_GAS = new THREE.MeshBasicMaterial({ color: 0xcfe9ff, transparent: true, opacity: .85 });
const GAS = [...Array(40)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.006, 6, 4), MAT_GAS)));
const SOBE = [...Array(16)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.006, 6, 4), MAT_GOTA)));
const NUVEM = [...Array(60)].map((_, k) => add(new THREE.Mesh(new THREE.SphereGeometry(.02 + hs(k) * .02, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7, depthWrite: false }))));
const FAI = [...Array(24)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.008, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffe14a }))));
const RAIOS = [...Array(3)].map(() => add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([...Array(10)].map(() => V(0, 0, 0))), new THREE.LineBasicMaterial({ color: 0xfff27a }))));
const BRILHOS = [...Array(10)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.02, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
const NUVENS = [];
