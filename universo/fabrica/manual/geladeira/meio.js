// ---------- GELADEIRA (cena escrita à mão, 30/11) · medidas em metros; geladeira de lado, cortada ao meio (z = 0): porta à esquerda, fundo à direita ----------
chao.visible = false;
for (const i of Object.keys(NOMES)) { if (+i >= INI.length) continue; const a = INI[i][0], b = INI[+i + 1] ? INI[+i + 1][0] : PAL.length; const js = [...REV].filter(j => j >= a && j < b).sort((x, y) => x - y);
  let ini = js.length - 1; while (ini > 0 && js[ini - 1] === js[ini] - 1) ini--; js.slice(0, ini).forEach(j => REV.delete(j)); }
R.toneMappingExposure = 1.05; hemi.groundColor.setHex(0xb8b0a0);
sol.position.set(2, 6, 4); Object.assign(sol.shadow.camera, { left: -3, right: 3, top: 3, bottom: -1, near: .5, far: 15 }); sol.shadow.camera.updateProjectionMatrix();
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = m => { MUNDO.add(m); return m; };
const telaTex = (cv, rx, ry) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
// ---- cozinha ----
const ZW = -.95;
// 30/11: cozinha à NOITE (diferente da panela): parede verde-petróleo pintada, piso de tábua, luz azulada da janela e luz fria de dentro da geladeira
const az = document.createElement('canvas'); az.width = az.height = 256; { const x = az.getContext('2d'); x.fillStyle = '#2f5a5e'; x.fillRect(0, 0, 256, 256); for (let k = 0; k < 500; k++) { x.fillStyle = `rgba(255,255,255,${hs(k) * .04})`; x.fillRect(hs(k * 3) * 256, hs(k + 1) * 256, 3, 3); } }
S.background = new THREE.Color(0x0d1626); S.fog = new THREE.Fog(0x0d1626, 12, 40); R.toneMappingExposure = 1.15;
hemi.color.setHex(0x8fa8d8); hemi.groundColor.setHex(0x3a3024); hemi.intensity = .55; sol.color.setHex(0x9fb8ff); sol.intensity = 1.1;
const LUZ_GEL = new THREE.PointLight(0xeaf6ff, 2.2, 2.4); LUZ_GEL.position.set(-.05, 1.0, -.3);
const LUZ_QUENTE = new THREE.PointLight(0xffb56a, 1.4, 5); LUZ_QUENTE.position.set(-1.6, 2.2, .6);
{ const sw = new THREE.Mesh(new THREE.BoxGeometry(.1, 3, 5), new THREE.MeshStandardMaterial({ map: telaTex(az, 5 / .6, 3 / .6), roughness: .35 })); sw.position.set(-2.6, 1.5, 1.5); add(sw); }
{ const p = new THREE.Mesh(new THREE.BoxGeometry(9, 3, .1), new THREE.MeshStandardMaterial({ map: telaTex(az, 9 / 1.5, 3 / 1.5), roughness: .9 })); p.position.set(0, 1.5, ZW - .05); p.receiveShadow = true; add(p); }
const pisoC = document.createElement('canvas'); pisoC.width = pisoC.height = 256; { const x = pisoC.getContext('2d'); for (let r = 0; r < 4; r++) { x.fillStyle = r % 2 ? '#6b4528' : '#7a5030'; x.fillRect(0, r * 64, 256, 62); x.fillStyle = '#3a2414'; x.fillRect(0, r * 64 + 62, 256, 2); x.fillRect((r * 97) % 256, r * 64, 2, 62); } }
{ const p = new THREE.Mesh(new THREE.PlaneGeometry(9, 4), new THREE.MeshStandardMaterial({ map: telaTex(pisoC, 9 / .8, 4 / .8), roughness: .5 })); p.rotation.x = -Math.PI / 2; p.position.set(0, 0, ZW + 2); p.receiveShadow = true; add(p); }
// ---- geladeira: paredes grossas com espuma amarela no corte ----
const BRANCO = M(0xf5f5f2, { roughness: .35 }), ESPUMA = M(0xf2d27a, { roughness: 1 }), INTERNO = M(0xeef3f5, { roughness: .4 });
const GEL = new THREE.Group(); add(GEL); GEL.add(LUZ_GEL); add(LUZ_QUENTE);
// janela com a noite lá fora e luar
{ const j = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.0), new THREE.MeshBasicMaterial({ color: 0x1c3560 })); j.position.set(-1.9, 1.6, ZW + .01); add(j); [0,1,2,3,4,5].forEach(k => { const e = new THREE.Mesh(new THREE.CircleGeometry(.008, 6), new THREE.MeshBasicMaterial({ color: 0xffffff })); e.position.set(-2.3 + hs(k) * .8, 1.2 + hs(k + 4) * .8, ZW + .02); add(e); });
  const lua = new THREE.Mesh(new THREE.CircleGeometry(.07, 20), new THREE.MeshBasicMaterial({ color: 0xfff6d0 })); lua.position.set(-1.65, 1.9, ZW + .02); add(lua); const mo = new THREE.Mesh(new THREE.BoxGeometry(.96, 1.06, .04), M(0xe8e4da)); mo.position.set(-1.9, 1.6, ZW - .01); add(mo); }
const parede = (x0, x1, y0, y1, z0, z1, ext = BRANCO) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), [ext, ext, ext, ext, ESPUMA, ext])); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); GEL.add(m); return m; };
const XP = -.36, XF = .34, YB = .08, YT = 1.75, ZF = -.7;
parede(XP, XP + .05, YB, YT, ZF, 0); parede(XF - .05, XF, YB, YT, ZF, 0); parede(XP, XF, YT - .05, YT, ZF, 0); parede(XP, XF, YB, YB + .05, ZF, 0); parede(XP, XF, 1.3, 1.34, ZF, 0);
{ const f = new THREE.Mesh(new THREE.BoxGeometry(XF - XP, YT - YB, .03), INTERNO); f.position.set((XP + XF) / 2, (YB + YT) / 2, ZF - .015); GEL.add(f); }
[-.06, .02].forEach(x => { const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.06, .9, .03), M(0xd5d9dc))); p.position.set(XP - .02, .65 + (x > 0 ? .85 : 0), -.04); GEL.add(p); });   // puxadores
[-.3, .3].forEach(x => { const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.05, .08, .05), M(0x2a2a2a))); p.position.set(x * .9, .04, -.35); GEL.add(p); });
// prateleiras e comida
const VIDRO = new THREE.MeshStandardMaterial({ color: 0xd8f0ff, transparent: true, opacity: .45, roughness: .05 });
[.48, .9].forEach(y => { const s = new THREE.Mesh(new THREE.BoxGeometry(.6, .012, .64), VIDRO); s.position.set(-.01, y, -.35); GEL.add(s); });
const MAT_COMIDA = [M(0xe0402a), M(0x3fae49), M(0xf2c12e), M(0xffffff), M(0x8a5a2c), M(0x2f7fd6)];
const COMIDA = [];
const item = (geo, mi, x, y, z) => { const m = sombra(new THREE.Mesh(geo, MAT_COMIDA[mi])); m.position.set(x, y, z); GEL.add(m); COMIDA.push(m); return m; };
item(new THREE.CylinderGeometry(.04, .04, .26, 14), 5, -.2, .62, -.25); item(new THREE.CylinderGeometry(.035, .035, .22, 14), 1, -.1, .6, -.45); item(new THREE.BoxGeometry(.14, .1, .1), 3, .1, .54, -.3);
item(new THREE.SphereGeometry(.045, 12, 10), 0, .15, .95, -.2); item(new THREE.SphereGeometry(.045, 12, 10), 0, .06, .95, -.42); item(new THREE.BoxGeometry(.16, .12, .16), 2, -.16, .97, -.35);
item(new THREE.BoxGeometry(.2, .08, .14), 4, -.05, .17, -.3); item(new THREE.CylinderGeometry(.06, .06, .1, 16), 3, .16, .18, -.45);
// freezer: gelo
[...Array(5)].forEach((_, k) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.05, .05, .05), new THREE.MeshStandardMaterial({ color: 0xdff3ff, transparent: true, opacity: .8, roughness: .1 }))); m.position.set(-.2 + k * .06, 1.37, -.4); GEL.add(m); });
// ---- circuito do gás ----
const caminho = pts => { const L = [0]; for (let k = 1; k < pts.length; k++) L.push(L[k - 1] + pts[k].distanceTo(pts[k - 1])); return { pts, L, tot: L[L.length - 1] }; };
const no = (c, q) => { const d = cl(q) * c.tot; let k = 1; while (k < c.L.length - 1 && c.L[k] < d) k++; const f = (d - c.L[k - 1]) / ((c.L[k] - c.L[k - 1]) || 1); return new THREE.Vector3().lerpVectors(c.pts[k - 1], c.pts[k], cl(f)); };
const EVAP = []; for (let r = 0; r < 5; r++) { const y = 1.66 - r * .065; EVAP.push(r % 2 ? V(.22, y, -.64) : V(-.26, y, -.64), r % 2 ? V(-.26, y, -.64) : V(.22, y, -.64)); }
const SUC = [V(.22, 1.40, -.64), V(.4, 1.39, -.6), V(.42, .6, -.55), V(.42, .3, -.45), V(.45, .22, -.4)];
const COMP = V(.5, .16, -.35);
const DESC = [V(.5, .2, -.28), V(.5, .3, -.15), V(.44, .4, -.1), V(.44, 1.62, -.1)];
const COND = []; for (let r = 0; r < 12; r++) { const y = 1.62 - r * .1; COND.push(r % 2 ? V(.44, y, -.62) : V(.44, y, -.1), r % 2 ? V(.44, y, -.1) : V(.44, y, -.62)); }
const CAP = []; { const a = V(.44, .52, -.1), b = V(.37, 1.66, -.64); for (let k = 0; k <= 60; k++) { const f = k / 60, p = new THREE.Vector3().lerpVectors(a, b, f); p.x += Math.cos(f * 60) * .012; p.z += Math.sin(f * 60) * .012; CAP.push(p); } CAP.push(V(-.26, 1.66, -.64)); }
const PTS = [...EVAP, ...SUC, COMP, ...DESC, ...COND, ...CAP]; const LOOP = caminho(PTS);
const fimDe = n => LOOP.L[n - 1] / LOOP.tot;
const U_EVAP = fimDe(EVAP.length), U_SUC = fimDe(EVAP.length + SUC.length + 1), U_DESC = fimDe(EVAP.length + SUC.length + 1 + DESC.length), U_COND = fimDe(EVAP.length + SUC.length + 1 + DESC.length + COND.length);
const tubo = (pts, r, mat) => sombra(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', .02), Math.max(60, pts.length * 12), r, 8), mat));
const MAT_EVAP = M(0xb9c7d2, { metalness: .6, roughness: .3 }), MAT_COND = M(0x26282b, { roughness: .5 }), MAT_CAP = M(0xd9853a, { metalness: .7, roughness: .3 }), MAT_LINHA = M(0x9aa6b0, { metalness: .5, roughness: .35 });
const T_EVAP = tubo(EVAP, .008, MAT_EVAP); GEL.add(T_EVAP);
const T_SUC = tubo(SUC, .007, MAT_LINHA); GEL.add(T_SUC);
const T_DESC = tubo(DESC, .007, MAT_LINHA); GEL.add(T_DESC);
const T_COND = tubo(COND, .007, MAT_COND); GEL.add(T_COND);
const GRADE = []; for (let k = 0; k < 9; k++) { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.004, 1.26, .004), MAT_COND)); m.position.set(.445, 1.0, -.1 - k * .065); GEL.add(m); GRADE.push(m); }
const T_CAP = tubo(CAP.slice(0, -1), .0035, MAT_CAP); GEL.add(T_CAP);
const MAT_COMP = M(0x1f2124, { roughness: .45, metalness: .3 });
const COMPR = new THREE.Group(); COMPR.position.copy(COMP); GEL.add(COMPR);
{ const d = sombra(new THREE.Mesh(new THREE.SphereGeometry(.12, 20, 14, 0, 6.3, 0, 1.9), MAT_COMP)); d.scale.set(1, .9, 1); COMPR.add(d); const b = sombra(new THREE.Mesh(new THREE.BoxGeometry(.3, .02, .3), M(0x3a3d41))); b.position.y = -.1; COMPR.add(b); }
// termostato: botão dentro da geladeira, fio até o compressor
const MAT_TERMO = M(0x2f6fd0, { roughness: .4 });
const TERMO = new THREE.Group(); TERMO.position.set(-.05, 1.24, -.6); GEL.add(TERMO);
{ const c = sombra(new THREE.Mesh(new THREE.BoxGeometry(.16, .07, .06), M(0xe4e8ea))); TERMO.add(c); const k = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.026, .026, .03, 18), MAT_TERMO)); k.rotation.x = Math.PI / 2; k.position.z = .04; TERMO.add(k);
  const r = new THREE.Mesh(new THREE.BoxGeometry(.006, .03, .01), M(0xffffff)); r.position.set(0, .008, .057); TERMO.add(r); }
const FIO_T = tubo([V(.03, 1.24, -.6), V(.3, 1.24, -.6), V(.38, 1.2, -.66), V(.38, .3, -.66), V(.45, .2, -.45)], .004, M(0x1d1d1d)); GEL.add(FIO_T);
// ---- caixa de isopor com gelo (falas 0–1) e spray (fala 2) ----
const ISOPOR = new THREE.Group(); ISOPOR.position.set(-1.25, 0, -.3); add(ISOPOR);
const ISO = M(0xf4f6f8, { roughness: .9 });
{ const pr = (x0, x1, y0, y1, z0, z1) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), [ISO, ISO, ISO, ISO, M(0xdde3e8), ISO])); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); ISOPOR.add(m); };
  pr(-.3, -.26, 0, .4, -.5, 0); pr(.26, .3, 0, .4, -.5, 0); pr(-.3, .3, 0, .04, -.5, 0); pr(-.3, .3, 0, .4, -.54, -.5); }
const MAT_GELO = new THREE.MeshStandardMaterial({ color: 0xdff3ff, transparent: true, opacity: .8, roughness: .05, metalness: .1 });
const GELOS = [...Array(16)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(.06, .06, .06), MAT_GELO)); m.position.set(-.2 + (k % 4) * .12 + hs(k) * .03, .08 + Math.floor(k / 8) * .065, -.1 - (Math.floor(k / 4) % 2) * .2); m.rotation.y = hs(k + 3); ISOPOR.add(m); return m; });
{ const g = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .24, 14), MAT_COMIDA[5])); g.position.set(.12, .16, -.3); ISOPOR.add(g); const b = sombra(new THREE.Mesh(new THREE.BoxGeometry(.12, .08, .1), MAT_COMIDA[3])); b.position.set(-.1, .1, -.35); ISOPOR.add(b); }
const AGUA_ISO = new THREE.Mesh(new THREE.BoxGeometry(.52, 1, .5), new THREE.MeshStandardMaterial({ color: 0x4aa3e0, transparent: true, opacity: .55, roughness: .1 })); AGUA_ISO.position.set(0, .04, -.25); ISOPOR.add(AGUA_ISO);
const SACO = sombra(new THREE.Mesh(new THREE.BoxGeometry(.24, .12, .18), new THREE.MeshStandardMaterial({ color: 0xcfe8ff, transparent: true, opacity: .75, roughness: .2 }))); ISOPOR.add(SACO);
const SPRAY = new THREE.Group(); SPRAY.position.set(-1.25, .95, -.2); add(SPRAY);
{ const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .2, 16), M(0x2f6fd0, { metalness: .4, roughness: .3 }))); SPRAY.add(c); const t = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.025, .035, .04, 14), M(0xdddddd))); t.position.y = .12; SPRAY.add(t);
  const b = sombra(new THREE.Mesh(new THREE.BoxGeometry(.03, .02, .03), M(0xffffff))); b.position.set(.015, .15, 0); SPRAY.add(b); }
const MAO = new THREE.Group(); MAO.position.set(-.95, .95, -.2); add(MAO);
const MAT_MAO = M(0xe0ac80);
{ const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.09, .1, .03), MAT_MAO)); MAO.add(p); [0, 1, 2, 3].forEach(k => { const d = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.009, .05, 3, 6), MAT_MAO)); d.position.set(-.03 + k * .02, .08, 0); MAO.add(d); });
  const b = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.04, .4, 4, 8), M(0x2f7fd6))); b.rotation.z = Math.PI / 2; b.position.x = .27; MAO.add(b); }
// conta de luz (papel com barra vermelha que cresce)
const contaC = document.createElement('canvas'); contaC.width = 256; contaC.height = 360; { const x = contaC.getContext('2d'); x.fillStyle = '#fbfaf5'; x.fillRect(0, 0, 256, 360); x.fillStyle = '#ffcf33'; x.fillRect(0, 0, 256, 50);
  x.fillStyle = '#9a9a9a'; for (let k = 0; k < 7; k++) x.fillRect(24, 80 + k * 26, 140 + (k % 3) * 30, 9); }
const CONTA = new THREE.Group(); CONTA.position.set(-.75, 1.0, .1); add(CONTA);
{ const p = new THREE.Mesh(new THREE.PlaneGeometry(.26, .36), new THREE.MeshStandardMaterial({ map: telaTex(contaC, 1, 1), roughness: .8, side: THREE.DoubleSide })); CONTA.add(p); }
const BARRA = new THREE.Mesh(new THREE.PlaneGeometry(.18, 1), M(0xe0302a, { emissive: 0xe0302a, emissiveIntensity: .4 })); BARRA.position.z = .002; CONTA.add(BARRA);
// ---- partículas ----
const GAS = [...Array(90)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.017, 8, 6), new THREE.MeshBasicMaterial({ color: 0x5ab4ff }))));
const CALOR = [...Array(40)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.012, 6, 4), new THREE.MeshBasicMaterial({ color: 0xff6a2a, transparent: true, opacity: .8 }))));
const NUVEM = [...Array(40)].map((_, k) => add(new THREE.Mesh(new THREE.SphereGeometry(.015 + hs(k) * .015, 8, 6), new THREE.MeshBasicMaterial({ color: 0xbfe6ff, transparent: true, opacity: .7, depthWrite: false }))));
const GOTAS = [...Array(20)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.008, 6, 4), new THREE.MeshStandardMaterial({ color: 0x5ab4ff, emissive: 0x2a7fd0, emissiveIntensity: .3 }))));
const BRILHOS = [...Array(10)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.025, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
const NUVENS = [];
