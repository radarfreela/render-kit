// ---------- CANDEIA (cena escrita à mão, 07/12) · casa de pedra de um cômodo à noite, azul profundo + luz quente; lamparina de barro em corte ----------
chao.visible = false;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = (m, g = MUNDO) => { g.add(m); return m; };
R.localClippingEnabled = true;
const CORTE = new THREE.Plane(V(0, 0, -1), 1000);   // constante 0 = some a metade da frente (z>0)
const NIVEL = new THREE.Plane(V(0, -1, 0), 1000);   // nível do azeite (em coordenadas do mundo)
const AC = typeof ACAB !== 'undefined' ? ACAB : null;   // kit de acabamento (só com window.VISUAL_ALTO)
const MAD = (c, ru = 1, rv = 1, o) => AC ? AC.mat.madeira(c, ru, rv, o) : M(c);   // madeira com veio no visual alto
// ---- MUNDO DESTE VÍDEO: noite azul profunda lá fora, casa de pedra clara por dentro, luz quente da chama ----
const FUNDO = 0x24427a; S.background.setHex(FUNDO); S.fog.color.setHex(FUNDO); CEU.setHex(FUNDO); S.fog.near = 34; S.fog.far = 120;
sol.color.setHex(0xb4c8ff); sol.intensity = 1.5; sol.position.set(-6, 11, 9); hemi.color.setHex(0xaec4ff); hemi.groundColor.setHex(0x4a3c4a); hemi.intensity = 1.0; R.toneMappingExposure = 1.3;
Object.assign(sol.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 }); sol.shadow.camera.updateProjectionMatrix();
const NUVENS = [];
const PISO_Y = -2.4, STX = -3.4, TOPO_Y = 1.4;
const WX0 = -.4, WX1 = 3.6, WY0 = .5, WY1 = 3.9;   // janela na parede do fundo
// chão de terra batida com lajes
{ const p = new THREE.Mesh(new THREE.BoxGeometry(19.6, .3, 12), AC ? AC.mat.reboco(0x6e5a48, 6, 4) : M(0x7a6452)); p.position.set(0, PISO_Y - .15, -.6); p.receiveShadow = true; add(p);
  for (let k = 0; k < 70; k++) { const c = new THREE.Color(0x8c7866).offsetHSL(0, 0, (hs(k + 5) - .5) * .1); const l = new THREE.Mesh(new THREE.CylinderGeometry(.5 + hs(k) * .5, .5 + hs(k) * .5, AC ? .05 : .04, AC ? 7 : 6), AC ? AC.mat.lajota(c, k) : M(c));
    l.position.set((hs(k + 1) - .5) * 18, PISO_Y + .01, -6 + hs(k + 2) * 11); l.rotation.y = hs(k + 3) * 3; l.receiveShadow = true; add(l); }
  const fora = new THREE.Mesh(new THREE.BoxGeometry(80, .3, 40), M(0x2e4a46)); fora.position.set(0, PISO_Y - .45, 24); add(fora); }
// paredes de pedra (fundo com janela, esquerda, direita) e teto de vigas
const pedra = (x, y, z, w, h, d, k) => { const c = new THREE.Color(0xb7b4b0).offsetHSL((hs(k) - .5) * .03, 0, (hs(k + 3) - .5) * .12); const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), AC ? AC.mat.pedra(c, k) : M(c))); p.position.set(x, y, z); add(p); return p; };
{ let k = 0; for (let r = 0; r < 9; r++) { const y = PISO_Y + .5 + r * 1.02; let x = -10 + (r % 2) * .8; while (x < 10) { const w = 1.3 + hs(k) * 1.1;
      const z0 = -6.6 + hs(k + 1) * .1; if (!(x + w > WX0 && x < WX1 && y + .47 > WY0 && y - .47 < WY1)) pedra(x + w / 2, y, z0, w - .08, .94, .8, k);
      else { if (x < WX0 - .3) pedra((x + WX0) / 2, y, z0, WX0 - x - .08, .94, .8, k); if (x + w > WX1 + .3) pedra((WX1 + x + w) / 2, y, z0, x + w - WX1 - .08, .94, .8, k); } x += w; k++; } }
  for (const sx of [-1, 1]) for (let r = 0; r < 9; r++) { const y = PISO_Y + .5 + r * 1.02; let z = -6.2 + (r % 2) * .7; while (z < 5) { const w = 1.3 + hs(k) * 1.1; pedra(sx * (9.6 + hs(k + 2) * .1), y, z + w / 2, .8, .94, w - .08, k); z += w; k++; } }
  const tet = new THREE.Mesh(new THREE.BoxGeometry(20.4, .3, 12.4), MAD(0x4e3a2c, 1, 1, { tabuas: 10 })); tet.position.set(0, PISO_Y + 9.35, -.8); add(tet);
  for (let q = 0; q < 6; q++) { const v = sombra(new THREE.Mesh(new THREE.BoxGeometry(20, .35, .4), MAD(0x6a4a30, 1, 1, { anel: 8 }))); v.position.set(0, PISO_Y + 9, -5.5 + q * 2.1); add(v); } }
// moldura da janela
{ const mm = MAD(0x6a4a30); [[WX0 - .15, (WY0 + WY1) / 2, .3, WY1 - WY0 + .3], [WX1 + .15, (WY0 + WY1) / 2, .3, WY1 - WY0 + .3], [(WX0 + WX1) / 2, WY1 + .15, WX1 - WX0 + .6, .3], [(WX0 + WX1) / 2, WY0 - .15, WX1 - WX0 + .9, .3]]
  .forEach(([x, y, w, h]) => { const b = sombra(new THREE.Mesh(new THREE.BoxGeometry(w, h, 1), mm)); b.position.set(x, y, -6.5); add(b); }); }
// lá fora: estrelas, lua, monte com a cidade iluminada
{ const n = 260, p = new Float32Array(n * 3); for (let k = 0; k < n; k++) p.set([(hs(k) - .5) * 70, -2 + hs(k + 1) * 36, -75], k * 3);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: .35, fog: false }))); }
{ const lua = new THREE.Mesh(new THREE.SphereGeometry(2.4, AC ? 40 : 20, AC ? 28 : 14), new THREE.MeshBasicMaterial({ color: 0xf6f0d6, fog: false })); lua.position.set(-6, 15, -74); add(lua); }
const CID = new THREE.Group(); add(CID);
const CID_X = 2.2, CID_Z = -40, CID_CY = -5, CID_R = 15, CID_SY = .46;
{ const monte = new THREE.Mesh(new THREE.SphereGeometry(CID_R, AC ? 56 : 20, AC ? 28 : 12), AC ? AC.mat.reboco(0x355a58, 8, 4) : M(0x355a58)); monte.scale.set(1, CID_SY, .7); monte.position.set(CID_X, CID_CY, CID_Z); CID.add(monte);
  const mJ = new THREE.MeshBasicMaterial({ color: 0xffc860, fog: false });
  for (let k = 0; k < 46; k++) { const a = hs(k + 400) * Math.PI * 2, rr = Math.sqrt(hs(k + 401)) * 7.5; const dx = Math.cos(a) * rr, dz = Math.sin(a) * rr * .7;
    const y = CID_CY + CID_R * CID_SY * Math.sqrt(Math.max(0, 1 - (dx * dx + (dz / .7) ** 2) / (CID_R * CID_R)));
    const w = .9 + hs(k + 402) * .9, h = .8 + hs(k + 403) * 1.1; const cc = new THREE.Color(0xe8dcc4).offsetHSL(0, 0, (hs(k + 404) - .5) * .1); const c = sombra(new THREE.Mesh(new THREE.BoxGeometry(w, h, w), AC ? Object.assign(AC.mat.reboco(cc), { emissive: new THREE.Color(0x5a4020), emissiveIntensity: .5 }) : M(cc, { emissive: 0x5a4020, emissiveIntensity: .5 })));
    c.position.set(CID_X + dx, y + h / 2 - .2, CID_Z + dz); CID.add(c);
    if (hs(k + 405) > .25) { const j = new THREE.Mesh(new THREE.PlaneGeometry(.28, .34), mJ); j.position.set(CID_X + dx + (hs(k + 406) - .5) * w * .5, y + h * .55, CID_Z + dz + w / 2 + .01); CID.add(j); } }
  const torre = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.2, 3.4, 1.2), M(0xe8dcc4, { emissive: 0x5a4020, emissiveIntensity: .5 }))); torre.position.set(CID_X + .5, CID_CY + CID_R * CID_SY + 1.4, CID_Z - 1); CID.add(torre);
  const jt = new THREE.Mesh(new THREE.PlaneGeometry(.4, .6), mJ); jt.position.set(CID_X + .5, CID_CY + CID_R * CID_SY + 2.4, CID_Z - .39); CID.add(jt); }
// halo de luz (textura desenhada no canvas)
const HALO_TEX = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x = cv.getContext('2d'); const g = x.createRadialGradient(64, 64, 2, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,230,160,1)'); g.addColorStop(.35, 'rgba(255,170,70,.45)'); g.addColorStop(1, 'rgba(255,140,40,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const halo = c => new THREE.Sprite(new THREE.SpriteMaterial({ map: HALO_TEX, color: c, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
const HALO_CID = halo(0xffd890); HALO_CID.position.set(CID_X, CID_CY + CID_R * CID_SY + 1, CID_Z + 2); HALO_CID.scale.setScalar(16); HALO_CID.material.fog = false; CID.add(HALO_CID);
// ---- móveis da casa ----
// mesa baixa
{ const tampo = sombra(new THREE.Mesh(new THREE.BoxGeometry(4.6, .22, 2.6), MAD(0x7a5232, 1, 1, { tabuas: 4, anel: 14 }))); tampo.position.set(0, -.11, 0); add(tampo);
  [[-2.05, -1.1], [2.05, -1.1], [-2.05, 1.1], [2.05, 1.1]].forEach(([x, z]) => { const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.26, 2.2, .26), MAD(0x6a4428))); p.position.set(x, PISO_Y + 1.1, z); add(p); });
  const pao = sombra(new THREE.Mesh(new THREE.SphereGeometry(.42, AC ? 32 : 10, AC ? 20 : 7), AC ? AC.mat.barro(0xc8904a, { bumpScale: 3 }) : M(0xc8904a))); pao.scale.set(1, .45, 1); pao.position.set(-1.5, .12, .65); add(pao);
  const cop = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.22, .16, .4, AC ? 32 : 10), AC ? AC.mat.barro(0xa65a34) : M(0xa65a34))); cop.position.set(-1.1, .2, -.75); add(cop); }
// ânforas no canto, esteira, banco e prateleira com tigelas
{ const anf = new THREE.LatheGeometry([[0, 0], [.25, .05], [.55, .6], [.6, 1.1], [.42, 1.6], [.2, 1.85], [.18, 2.2], [.26, 2.26]].map(([x, y]) => new THREE.Vector2(x, y)), AC ? 40 : 14);
  [[-7.6, -5.2], [-6.3, -5.4], [-8.2, -3.9]].forEach(([x, z], k) => { const a = sombra(new THREE.Mesh(anf, AC ? AC.mat.barro(k % 2 ? 0xb86a3e : 0xa45c34) : M(k % 2 ? 0xb86a3e : 0xa45c34))); a.position.set(x, PISO_Y, z); a.scale.setScalar(1 + hs(k + 60) * .2); add(a); });
  const est = new THREE.Mesh(new THREE.BoxGeometry(4.2, .06, 2.6), MAD(0xb0904a, 8, 1, { anel: 90 })); est.position.set(5.6, PISO_Y + .03, -2.2); est.receiveShadow = true; add(est);
  for (let k = 0; k < 6; k++) { const f = new THREE.Mesh(new THREE.BoxGeometry(4.2, .07, .12), AC ? AC.mat.couro(0x8a3a30, { roughness: .95 }) : M(0x8a3a30)); f.position.set(5.6, PISO_Y + .04, -3.2 + k * .4); add(f); }
  const banco = sombra(new THREE.Mesh(new THREE.BoxGeometry(3, .2, .9), MAD(0x6a4428))); banco.position.set(6.6, PISO_Y + 1.1, -5.4); add(banco);
  [-1.3, 1.3].forEach(x => { const p = sombra(new THREE.Mesh(new THREE.BoxGeometry(.2, 1, .8), MAD(0x5a3a22))); p.position.set(6.6 + x, PISO_Y + .5, -5.4); add(p); });
  const pr = sombra(new THREE.Mesh(new THREE.BoxGeometry(3.4, .14, .8), MAD(0x6a4428))); pr.position.set(6.4, 2.4, -5.9); add(pr);
  for (let k = 0; k < 4; k++) { const tg = sombra(new THREE.Mesh(new THREE.SphereGeometry(.34, AC ? 32 : 10, AC ? 12 : 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), AC ? AC.mat.barro(k % 2 ? 0xb86a3e : 0xc8a070, { side: THREE.DoubleSide }) : M(k % 2 ? 0xb86a3e : 0xc8a070, { side: THREE.DoubleSide })));
    tg.position.set(5.2 + k * .8, 2.8, -5.9); add(tg); } }
// ---- candelabro: suporte alto de madeira com bandeja ----
const MAT_S = AC ? Object.assign(AC.mat.madeira(0x8a5a30, 1, 2, { anel: 10 }), { emissive: new THREE.Color(0xffa030), emissiveIntensity: 0, roughness: .8 }) : new THREE.MeshStandardMaterial({ color: 0x9a6a3a, roughness: .55, metalness: .15, flatShading: true, emissive: 0xffa030, emissiveIntensity: 0 });
const NS = n => AC ? n * 3 : n;   // mais lados nas peças redondas do visual alto
const SUP = new THREE.Group(); SUP.position.set(STX, 0, 0); add(SUP);
{ const b = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.7, .95, .3, NS(10)), MAT_S)); b.position.y = PISO_Y + .15; SUP.add(b);
  const h = TOPO_Y - .1 - (PISO_Y + .3); const col = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.13, .17, h, NS(10)), MAT_S)); col.position.y = PISO_Y + .3 + h / 2; SUP.add(col);
  [PISO_Y + .6, -.6, .4].forEach(y => { const a = new THREE.Mesh(new THREE.TorusGeometry(.2, .07, NS(6), NS(14)), MAT_S); a.rotation.x = Math.PI / 2; a.position.y = y; SUP.add(a); });
  const cone = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.9, .18, .5, NS(14)), MAT_S)); cone.position.y = TOPO_Y - .35; SUP.add(cone);
  const band = sombra(new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.55, .12, NS(24)), MAT_S)); band.position.y = TOPO_Y - .06; SUP.add(band); }
// ---- lamparina de barro (grande), em corte ----
const LAMP = new THREE.Group(); add(LAMP); const SY = 1.3; LAMP.scale.y = SY;   // lamparina um pouco mais alta (lê melhor no quadro vertical)
const PERFIL = [[.001, 0], [.36, 0], [.4, .04], [.66, .1], [.8, .22], [.82, .32], [.74, .44], [.52, .53], [.24, .56], [.18, .52], [.2, .47], [.46, .47], [.66, .4], [.74, .3], [.72, .2], [.6, .12], [.34, .07], [.001, .07]];
const MAT_L = AC ? AC.mat.barro(0xc0703f, { roughness: .8, side: THREE.DoubleSide, clippingPlanes: [CORTE], emissive: 0xff8a40, emissiveIntensity: 0, bumpScale: 1.2 }) : new THREE.MeshStandardMaterial({ color: 0xc8764a, roughness: .8, flatShading: false, side: THREE.DoubleSide, clippingPlanes: [CORTE], emissive: 0xff8a40, emissiveIntensity: 0 });
const secao = (lista, cor, esp = true) => { const sh = []; for (const pts of lista) for (const s of (esp ? [1, -1] : [1])) { const f = new THREE.Shape(); pts.forEach(([x, y], k) => k ? f.lineTo(x * s, y) : f.moveTo(x * s, y)); f.closePath(); sh.push(f); }
  const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), AC ? AC.mat.barro(cor, { roughness: .95, side: THREE.DoubleSide, emissive: 0xff8a40, emissiveIntensity: 0, bumpScale: 2 }) : new THREE.MeshStandardMaterial({ color: cor, roughness: .9, side: THREE.DoubleSide, emissive: 0xff8a40, emissiveIntensity: 0 })); m.position.z = .002; return m; };
const CORPO = sombra(new THREE.Mesh(new THREE.LatheGeometry(PERFIL.map(([x, y]) => new THREE.Vector2(x, y)), NS(28)), MAT_L)); LAMP.add(CORPO);
const SEC_L = secao([PERFIL], 0x8e4a2a); LAMP.add(SEC_L);
// bico (canal do pavio)
const BA = V(.7, .29), BB = V(1.42, .42), dB = BB.clone().sub(BA), uB = dB.clone().normalize(), nB = V(-uB.y, uB.x);
{ const bico = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.12, .19, dB.length(), NS(16), 1, true), MAT_L)); bico.position.copy(BA).add(BB).multiplyScalar(.5); bico.quaternion.setFromUnitVectors(V(0, 1, 0), uB); LAMP.add(bico);
  const borda = new THREE.Mesh(new THREE.TorusGeometry(.12, .035, NS(6), NS(16)), MAT_L); borda.position.copy(BB); borda.quaternion.setFromUnitVectors(V(0, 0, 1), uB); LAMP.add(borda);
  const al = sombra(new THREE.Mesh(new THREE.TorusGeometry(.18, .055, NS(6), NS(12), Math.PI * 1.2), MAT_L)); al.position.set(-.86, .3, 0); al.rotation.z = Math.PI * .4; LAMP.add(al);
  const anel = new THREE.Mesh(new THREE.TorusGeometry(.4, .025, NS(5), NS(28)), MAT_L); anel.rotation.x = Math.PI / 2; anel.position.y = .535; LAMP.add(anel); }
const P2 = (p, n, r) => [p.x + n.x * r, p.y + n.y * r];
const SEC_B = secao([[P2(BA, nB, .19), P2(BB, nB, .12), P2(BB, nB, .08), P2(BA, nB, .145)], [P2(BA, nB, -.19), P2(BB, nB, -.12), P2(BB, nB, -.08), P2(BA, nB, -.145)]], 0x8e4a2a, false); LAMP.add(SEC_B);
// azeite (elipsoide cortado pelo nível + tampa do corte + superfície)
const OL_RX = .72, OL_RY = .2, OL_CY = .27;
const MAT_O = AC ? AC.mat.liquido(0xd89a10, { clearcoat: .2, roughness: .3, emissive: 0xa06000, emissiveIntensity: .25, side: THREE.DoubleSide, clippingPlanes: [CORTE, NIVEL] }) : new THREE.MeshStandardMaterial({ color: 0xe8b020, roughness: .25, emissive: 0xa06000, emissiveIntensity: .25, side: THREE.DoubleSide, clippingPlanes: [CORTE, NIVEL] });
const OLEO = new THREE.Mesh(new THREE.SphereGeometry(1, NS(36) / (AC ? 1.5 : 1), NS(20) / (AC ? 1.5 : 1)), MAT_O); OLEO.scale.set(OL_RX, OL_RY, OL_RX); OLEO.position.y = OL_CY; LAMP.add(OLEO);
const OLEO_SUP = new THREE.Mesh(new THREE.CircleGeometry(1, NS(36)), AC ? new THREE.MeshStandardMaterial({ color: 0xd89a18, roughness: .55, emissive: 0xb07000, emissiveIntensity: .3, side: THREE.DoubleSide, clippingPlanes: [CORTE] }) : new THREE.MeshStandardMaterial({ color: 0xf5c43a, roughness: .15, emissive: 0xb07000, emissiveIntensity: .3, side: THREE.DoubleSide, clippingPlanes: [CORTE] })); OLEO_SUP.rotation.x = -Math.PI / 2; LAMP.add(OLEO_SUP);
const MAT_OC = AC ? AC.mat.liquido(0xe0a820, { emissive: 0xc07a00, emissiveIntensity: .35, clippingPlanes: [NIVEL], roughness: .2 }) : new THREE.MeshStandardMaterial({ color: 0xf0b828, roughness: .3, emissive: 0xc07a00, emissiveIntensity: .35, clippingPlanes: [NIVEL] });
const OLEO_CAP = new THREE.Mesh(new THREE.CircleGeometry(1, 48), MAT_OC); OLEO_CAP.scale.set(OL_RX, OL_RY, 1); OLEO_CAP.position.set(0, OL_CY, .004); LAMP.add(OLEO_CAP);
const JATO = new THREE.Mesh(new THREE.CylinderGeometry(.05, .04, 1, NS(8)), AC ? AC.mat.liquido(0xe8b020, { emissive: 0xa06000, emissiveIntensity: .4 }) : new THREE.MeshStandardMaterial({ color: 0xf0b828, roughness: .2, emissive: 0xa06000, emissiveIntensity: .4 })); LAMP.add(JATO);
// pavio de pano torcido: corpo + dois fios em hélice (curva do bico até o fundo, assim "entra" pelo bico)
const PAV_PTS = [V(1.53, .47), V(1.4, .42), V(1.1, .36), V(.76, .29), V(.48, .16), V(.22, .1)];
const PAV_C = new THREE.CatmullRomCurve3(PAV_PTS), PAV_R = new THREE.CatmullRomCurve3(PAV_PTS.slice().reverse());
const PAV = new THREE.Group(); LAMP.add(PAV);
const MAT_P = AC ? AC.mat.couro(0xe8dcbc, { roughness: .95, bumpScale: 3, emissive: 0xffd060, emissiveIntensity: 0 }) : M(0xeee2c4, { emissive: 0xffd060, emissiveIntensity: 0 });
const PAVIO = sombra(new THREE.Mesh(new THREE.TubeGeometry(PAV_C, 60, .05, 8), MAT_P)); PAV.add(PAVIO);
const FIOS = [0, Math.PI].map(f0 => { const N = 180, fr = PAV_C.computeFrenetFrames(N), pts = []; for (let q = 0; q <= N; q++) { const u = q / N, p = PAV_C.getPointAt(u), a = u * 46 + f0;
    pts.push(p.clone().addScaledVector(fr.normals[q], Math.cos(a) * .048).addScaledVector(fr.binormals[q], Math.sin(a) * .048)); }
  const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 360, .017, 5), M(0xa8946a, { flatShading: !AC, roughness: AC ? .95 : .8 })); PAV.add(m); return m; });
const MOLHADO = new THREE.Mesh(new THREE.TubeGeometry(PAV_R, 60, .057, 8), new THREE.MeshStandardMaterial({ color: 0xe8a818, roughness: .3, emissive: 0xb06a00, emissiveIntensity: .35, transparent: true, opacity: .8 })); LAMP.add(MOLHADO);
// pontos de luz do azeite subindo pelo pavio
const GOTAS_P = [...Array(16)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.03, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff0a0 })); LAMP.add(m); return m; });
// chama (gota laranja, miolo claro, base azul) + halo + luz
const CHAMA = new THREE.Group(); CHAMA.position.set(1.54, .49, 0); LAMP.add(CHAMA);
const gota = pts => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), NS(16));
const FL1 = new THREE.Mesh(gota([[0, -.04], [.09, 0], [.13, .1], [.12, .22], [.07, .38], [0, .56]]), new THREE.MeshBasicMaterial({ color: 0xff8a1a, transparent: true, opacity: .92, depthWrite: false })); CHAMA.add(FL1);
const FL2 = new THREE.Mesh(gota([[0, -.02], [.06, .01], [.08, .09], [.06, .2], [0, .32]]), new THREE.MeshBasicMaterial({ color: 0xfff2b0 })); CHAMA.add(FL2);
const FL3 = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 6), new THREE.MeshBasicMaterial({ color: 0x3a7aff, transparent: true, opacity: .85 })); FL3.scale.set(1, .5, 1); FL3.position.y = .01; CHAMA.add(FL3);
const HALO = halo(0xffc070); HALO.position.y = .25; CHAMA.add(HALO);
const LUZ = new THREE.PointLight(0xffa050, 0, 0, 1.4); LUZ.position.set(0, .35, .6); CHAMA.add(LUZ);
const LUZ_IN = new THREE.PointLight(0xffa050, 0, 3.2, 1.2); LUZ_IN.position.set(-.6, .4, .5); CHAMA.add(LUZ_IN);
// vapor, oxigênio, fumaça (coordenadas da lamparina)
const VAP = [...Array(18)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff6e0, transparent: true, opacity: 0, depthWrite: false })); LAMP.add(m); return m; });
const MAT_OX = new THREE.MeshStandardMaterial({ color: 0x5ab8ff, emissive: 0x2a78ff, emissiveIntensity: .9, roughness: .3 });
const OX = [...Array(56)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.055, 10, 8), MAT_OX); LAMP.add(m);
  const a = hs(k + 200) * Math.PI * 2, e = .1 + hs(k + 201) * 1.2, r = 1.3 + hs(k + 202) * 1.0;   // vindo do ar em volta
  m.userData = { fora: V(1.54 + Math.cos(a) * r * Math.cos(e), .5 + Math.sin(e) * r * .9 - .2, Math.sin(a) * r * Math.cos(e) * .6 + .25),
    dentro: V(.37 + (hs(k + 203) - .5) * 2.2, .25 + hs(k + 204) * 1.35, (hs(k + 205) - .2) * .6), sp: .35 + hs(k + 206) * .3 }; return m; });
const FUMO = [...Array(26)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), new THREE.MeshStandardMaterial({ color: 0x9aa0ac, transparent: true, opacity: 0, depthWrite: false, roughness: 1 })); LAMP.add(m); return m; });
// ---- vaso de barro (cobre a lâmpada), em corte ----
const PV = [[1.32, 0], [1.42, .25], [1.5, .7], [1.38, 1.2], [1.0, 1.62], [.62, 1.82], [.001, 1.86], [.001, 1.78], [.6, 1.74], [.96, 1.55], [1.3, 1.18], [1.42, .7], [1.34, .25], [1.24, 0], [1.32, 0]];
const MAT_V = AC ? AC.mat.barro(0xa05a36, { roughness: .85, side: THREE.DoubleSide, clippingPlanes: [CORTE] }) : new THREE.MeshStandardMaterial({ color: 0xa8603a, roughness: .85, flatShading: true, side: THREE.DoubleSide, clippingPlanes: [CORTE] });
const VASO = new THREE.Group(); add(VASO);
VASO.add(sombra(new THREE.Mesh(new THREE.LatheGeometry(PV.map(([x, y]) => new THREE.Vector2(x, y)), NS(30)), MAT_V)));
{ const fx_ = new THREE.Mesh(new THREE.TorusGeometry(1.47, .04, NS(5), NS(30)), MAT_V); fx_.rotation.x = Math.PI / 2; fx_.position.y = .7; VASO.add(fx_); }
const SEC_V = secao([PV.slice(0, -1)], 0x7a3e22); VASO.add(SEC_V);
// placa com a referência (fala 11)
const PERG = new THREE.Group(); add(PERG);
const PERG_CV = document.createElement('canvas'); PERG_CV.width = 1024; PERG_CV.height = 512;
const pergTex = new THREE.CanvasTexture(PERG_CV); pergTex.colorSpace = THREE.SRGBColorSpace; let pergFeito = false;
const desenhaPerg = () => { if (pergFeito) return; pergFeito = true; const x = PERG_CV.getContext('2d'); x.fillStyle = '#ecdcb4'; x.fillRect(0, 0, 1024, 512);
  for (let k = 0; k < 400; k++) { x.fillStyle = `rgba(140,100,50,${hs(k) * .12})`; x.fillRect(hs(k + 1) * 1024, hs(k + 2) * 512, 3 + hs(k + 3) * 20, 2 + hs(k + 4) * 8); }
  x.fillStyle = '#3a2210'; x.textAlign = 'center'; x.font = '900 118px Int'; x.fillText('MATEUS 5:14-16', 512, 210); x.font = 'italic 700 50px Int'; x.fillText('"Vocês são a luz do mundo."', 512, 330); pergTex.needsUpdate = true; };
const PERG_F = new THREE.Mesh(new THREE.PlaneGeometry(4, 2), new THREE.MeshStandardMaterial({ map: pergTex, roughness: .9, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: pergTex, emissiveIntensity: .35 })); PERG.add(PERG_F);
const ROLOS = [-1, 1].map(s => { const r = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, 2.3, NS(12)), MAD(0x8a5a34))); PERG.add(r); r.userData.s = s; return r; });
// poeira quente flutuando na luz
const PO = [...Array(50)].map((_, k) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.035 + hs(k + 3) * .03, 0), new THREE.MeshBasicMaterial({ color: 0xffd88a, transparent: true, opacity: 0 })); add(m); return m; });

// ---- VISUAL ALTO: noite dentro de casa. A lamparina é a luz da casa (sombras de verdade nas paredes); luar frio entra pela janela; ar com poeira na luz ----
let FILL = null, POEIRA = null;
if (AC) {
  AC.clima('noite'); S.fog = new THREE.Fog(FUNDO, 34, 120);   // neblina do clima apagaria a cidade no monte: mantém a original
  Object.assign(AC.cfg, { bloom: [.32, .45, .86], vinheta: .66, contraste: 1.1, quente: .07, dof: .0003 });
  R.toneMappingExposure = 1.32;
  // luar: o sol vira a lua atrás da casa e só entra pela janela (a parede faz sombra)
  sol.color.setHex(0x7d9cff); sol.intensity = 1.2; sol.position.set(-5, 12, -26); sol.shadow.camera.far = 60; sol.shadow.camera.updateProjectionMatrix(); sol.shadow.radius = 3;
  // preenchimento frio sem sombra (no lugar da luz frontal antiga) para a peça em corte continuar legível com a chama apagada
  FILL = new THREE.DirectionalLight(0x9fb4ff, .6); FILL.position.set(-6, 11, 9); S.add(FILL);
  hemi.color.setHex(0x8ea6e8); hemi.groundColor.setHex(0x3a2c2a);
  // a chama projeta sombra no quarto todo
  LUZ.castShadow = true; LUZ.shadow.mapSize.set(1024, 1024); LUZ.shadow.radius = 5; LUZ.shadow.bias = -.002; LUZ.shadow.normalBias = .03; LUZ.shadow.camera.near = .2;
  LUZ.color.setHex(0xff9a3c);   // mesmo decaimento do original: no alto a luz chega na casa toda (fala 7)
  FL1.material.blending = THREE.AdditiveBlending; FL1.material.color.setHex(0xff7a10); FL2.material.color.setHex(0xfff4c8);
  HALO.material.opacity = .9;
  AC.suavizar(LAMP); AC.suavizar(VASO); AC.suavizar(SUP);
  AC.raio(V((WX0 + WX1) / 2, (WY0 + WY1) / 2 + .3, -6.3), V(2.4, PISO_Y, -.6), .9, 2.6, 0x8aa8ff, .1, MUNDO);   // feixe de luar
  POEIRA = AC.poeira(380, V(-.5, 1.2, .3), V(9, 6, 5), 0xffd8a0, MUNDO);
  AC.contato(LAMP, V(.25, .006, 0), 1.05, .8, .45);
  AC.contato(SUP, V(0, PISO_Y + .005, 0), 1.3, 1.3, .55);
}
