// ---------- VASO SANITÁRIO (cena escrita à mão, 29/11) · banheiro cortado na frente (z = 0) para ver por dentro ----------
chao.visible = false;
R.toneMappingExposure = 1.08; hemi.groundColor.setHex(0xa9a49a);
const MUNDO = new THREE.Group(); S.add(MUNDO);                 // tudo dentro dele: desliza em x para centralizar a peça da fala
const add = m => { MUNDO.add(m); return m; };
const P2 = (x, y) => new THREE.Vector2(x, y);
const telaTex = (cv, rx, ry) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
// ---- corte do chão: piso, contrapiso, laje com ferro, aterro ----
const PRF = 2.6;
const corteC = document.createElement('canvas'); corteC.width = 512; corteC.height = 1024; { const x = corteC.getContext('2d'), py = y => y / PRF * 1024;
  [[0, .06, '#efece6'], [.06, .2, '#9c9a94'], [.2, .45, '#b9bbbc'], [.45, 2.6, '#8a5e3a']].forEach(([a, b, c]) => { x.fillStyle = c; x.fillRect(0, py(a), 512, py(b) - py(a)); });
  for (let k = 0; k < 2200; k++) { const y = hs(k) * 1024, p = y / 1024 * PRF; if (p < .06) continue; const r = p > .45 ? 1 + hs(k + 7) * 3 : .6 + hs(k + 7) * 1.4;
    x.fillStyle = p > .45 ? `rgba(${hs(k + 3) > .7 ? '215,175,125' : '40,24,12'},${.1 + hs(k + 1) * .16})` : `rgba(${hs(k) > .5 ? '255,255,255' : '0,0,0'},${.1 + hs(k + 1) * .16})`;
    x.beginPath(); x.ellipse(hs(k * 3) * 512, y, r * 1.3, r, hs(k + 9) * 3, 0, 6.3); x.fill(); }
  x.fillStyle = '#6b4b3a'; for (let k = 0; k < 26; k++) { x.beginPath(); x.arc(10 + k * 20, py(.37), 3.2, 0, 6.3); x.fill(); }
  x.fillStyle = 'rgba(0,0,0,.28)'; [.06, .2, .45].forEach(a => x.fillRect(0, py(a) - 1, 512, 2)); }
const texCorte = (y0, y1, larg) => { const t = new THREE.CanvasTexture(corteC); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.set(larg / 5, (y1 - y0) / PRF); t.offset.set(0, (y0 + PRF) / PRF); return t; };
// ---- azulejos ----
const azulejo = (c1, c2, n, junta) => { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'); x.fillStyle = junta; x.fillRect(0, 0, 256, 256); const s = 256 / n;
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { x.fillStyle = (r + c) % 2 ? c2 : c1; x.fillRect(c * s + 2, r * s + 2, s - 4, s - 4);
    const g = x.createLinearGradient(c * s, r * s, c * s + s, r * s + s); g.addColorStop(0, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(0,0,0,.06)'); x.fillStyle = g; x.fillRect(c * s + 2, r * s + 2, s - 4, s - 4); }
  return cv; };
const pisoC = azulejo('#d9cfc1', '#cec3b3', 4, '#958b7e'), paredeC = azulejo('#eef5f7', '#e2edf1', 4, '#b5c3c9');
const MAT_ATERRO = M(0x6f4c30), MAT_FUNDO_VALA = M(0x3a2a1c);
const GRAMA = new THREE.MeshStandardMaterial({ color: 0x5fae3c, roughness: 1 });
const pisoMat = (l, p) => new THREE.MeshStandardMaterial({ map: telaTex(pisoC, l / 1.6, p / 1.6), roughness: .35 });
const bloco = (x0, x1, y0, y1, z0, z1, topo, frente) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0),
  [MAT_ATERRO, MAT_ATERRO, topo || MAT_ATERRO, MAT_ATERRO, frente || new THREE.MeshStandardMaterial({ map: texCorte(y0, y1, x1 - x0), roughness: 1 }), MAT_ATERRO]);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); m.receiveShadow = true; return add(m); };
// valas dos canos: esgoto desce em x = -0.64 e corre em y = -0.75 para a esquerda; ventilação sobe em x = -2.6
const XD = -.64, YH = -.75, XV = -2.6, RT = .13, FL = .155, ZB = -3.5;
bloco(XD + FL, 3.6, -PRF, 0, ZB, 0, pisoMat(4.25, 3.5)); bloco(3.6, 16, -PRF, 0, ZB, 0, GRAMA);
bloco(-16, XD + FL, -PRF, YH - FL, ZB, 0);
bloco(-16, -4.5, YH + FL, 0, ZB, 0, GRAMA); bloco(-4.5, XV - FL, YH + FL, 0, ZB, 0, pisoMat(1.75, 3.5)); bloco(XV + FL, XD - FL, YH + FL, 0, ZB, 0, pisoMat(1.65, 3.5));
bloco(-16, XD + FL, YH - FL, YH + FL, ZB, -.17, null, MAT_FUNDO_VALA); bloco(XD - FL, XD + FL, YH + FL, 0, ZB, -.17, pisoMat(.2, 3.3), MAT_FUNDO_VALA); bloco(XV - FL, XV + FL, YH + FL, 0, ZB, -.17, pisoMat(.2, 3.3), MAT_FUNDO_VALA);
const VENT_TERRA = bloco(XV - FL, XV + FL, YH + FL, 0, -.17, 0, pisoMat(.2, .1));        // some quando o tubo de ventilação é instalado
// canos de esgoto cortados (meia volta, por dentro)
const MAT_CANO_IN = new THREE.MeshStandardMaterial({ color: 0xc9ced2, roughness: .5, side: THREE.BackSide }), MAT_CANO_BORDA = M(0xf2f2ee, { roughness: .4 });
const meioCano = (len, borda = true) => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.CylinderGeometry(RT, RT, len, 22, 1, true, Math.PI / 2, Math.PI), MAT_CANO_IN));
  if (borda) [-1, 1].forEach(s => { const b = new THREE.Mesh(new THREE.BoxGeometry(.028, len, .02), MAT_CANO_BORDA); b.position.set(s * (RT + .014), 0, -.01); g.add(b); }); return add(g); };
const CANO_DESCE = meioCano(-YH + .02); CANO_DESCE.position.set(XD, YH / 2, 0);
const CANO_RUA = meioCano(16 + XD + .1); CANO_RUA.rotation.z = Math.PI / 2; CANO_RUA.position.set((-16 + XD) / 2 + .05, YH, 0);
const CANO_VENT_B = meioCano(-YH); CANO_VENT_B.position.set(XV, YH / 2, 0);              // trecho do tubo de ventilação dentro do chão
// ---- louça (cortada no meio): bacia simples (falas 0 e 1) e vaso com sifão ----
const CER = new THREE.MeshStandardMaterial({ color: 0xf7f7f4, roughness: .2, metalness: 0 }), CER_CORTE = new THREE.MeshStandardMaterial({ color: 0xdcd6cb, roughness: .75 });
const peca = (pts, D = 1, bev = true) => { const sh = new THREE.Shape(pts.map(p => P2(p.x ?? p[0], p.y ?? p[1])));
  const g = new THREE.ExtrudeGeometry(sh, bev ? { depth: D - .06, bevelEnabled: true, bevelSize: .022, bevelThickness: .03, bevelSegments: 2, curveSegments: 12 } : { depth: D, bevelEnabled: false });
  const m = sombra(new THREE.Mesh(g, [CER_CORTE, CER])); m.position.z = bev ? -D + .03 : -D; return m; };
const CONTORNO = [[.6, 0], [.8, .55], [1.25, 1.08], [1.48, 1.32], [1.55, 1.5], [-.98, 1.5], [-1, 1.2], [-.96, .5], [-.88, 0]];
const PAREDE_FRENTE = [[.6, 0], [.8, .55], [1.25, 1.08], [1.48, 1.32], [1.55, 1.5], [1.38, 1.5], [1.3, 1.25], [1.1, .98], [.85, .75], [.6, .6], [.45, .52]];
// sifão: linha central do canal e as duas bordas
const CH = new THREE.CatmullRomCurve3([V(.32, .55), V(.05, .47), V(-.22, .62), V(-.38, .88), V(-.47, .99), V(-.58, .9), V(-.64, .6), V(-.64, .2), V(-.64, -.02)]);
const HWC = .11, NCC = 48, BORDA_L = [], BORDA_R = [];
for (let k = 0; k <= NCC; k++) { const p = CH.getPointAt(k / NCC), tg = CH.getTangentAt(k / NCC), n = P2(-tg.y, tg.x); BORDA_L.push(P2(p.x + n.x * HWC, p.y + n.y * HWC)); BORDA_R.push(P2(p.x - n.x * HWC, p.y - n.y * HWC)); }
const VASO = new THREE.Group(); add(VASO);
VASO.add(peca([...PAREDE_FRENTE, ...BORDA_L.map(p => [p.x, p.y])]));
VASO.add(peca([[-.98, 1.5], [-.88, 1.5], [-.88, 1.28], [-.33, 1.28], [-.25, 1.15], [-.12, 1], [.02, .86], [.15, .74], [.24, .64], ...BORDA_R.map(p => [p.x, p.y]), [-.88, 0], [-.96, .5], [-1, 1.2]]));
VASO.add(peca([[-.68, 1.5], [-.68, 1.42], [-.36, 1.42], [-.27, 1.46], [-.25, 1.5]]));                     // borda da bacia (por onde a água da caixa entra)
const fundoV = peca(CONTORNO, .05, false); fundoV.position.z = -1.03; fundoV.material = [CER, CER]; VASO.add(fundoV);
const BACIA0 = new THREE.Group(); add(BACIA0);
BACIA0.add(peca([...PAREDE_FRENTE, [.42, .48], [-.53, 0]]));
BACIA0.add(peca([[-.98, 1.5], [-.45, 1.5], [-.35, 1.3], [-.12, 1], [.05, .82], [.24, .62], [-.75, 0], [-.88, 0], [-.96, .5], [-1, 1.2]]));
const fundoB = peca(CONTORNO, .05, false); fundoB.position.z = -1.03; fundoB.material = [CER, CER]; BACIA0.add(fundoB);
// assento (meio anel oval por cima)
const ASSENTO = new THREE.Group(); add(ASSENTO); { const sh = new THREE.Shape(); sh.absarc(0, 0, .93, 0, Math.PI, false); sh.lineTo(-.62, 0); sh.absarc(0, 0, .62, Math.PI, 0, true); sh.lineTo(.93, 0);
  const g = new THREE.ExtrudeGeometry(sh, { depth: .07, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, bevelSegments: 2, curveSegments: 32 }); const m = sombra(new THREE.Mesh(g, [CER_CORTE, CER]));
  m.rotation.x = -Math.PI / 2; m.scale.set(1.0, 1.05, 1); ASSENTO.add(m); ASSENTO.position.set(.66, 1.515, 0); }
// sifão aceso (linha que se desenha) e água parada
const SIFAO_LUZ = new THREE.Mesh(new THREE.TubeGeometry(CH, 60, .035, 8, false), new THREE.MeshBasicMaterial({ color: 0xffa21f })); SIFAO_LUZ.position.z = -.3; add(SIFAO_LUZ);
const MAT_AGUA = new THREE.MeshStandardMaterial({ color: 0x3a9be0, transparent: true, opacity: .72, roughness: .12, metalness: .1 });
const caixaAgua = () => add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), MAT_AGUA));
const AGUA_B = caixaAgua(), AGUA_D = caixaAgua();           // bacia + subida do sifão / descida do sifão (só no efeito sifão)
// ---- caixa acoplada (cortada) ----
const CX0 = -1.05, CX1 = -.3, CY0 = 1.5, CY1 = 2.82, CZ0 = -.95, EP = .05;
const CAIXA = new THREE.Group(); add(CAIXA);
const parede = (x0, x1, y0, y1, z0, z1, g = CAIXA, mat = CER) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), [mat, mat, mat, mat, CER_CORTE, mat])); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.add(m); return m; };
parede(CX0, CX0 + EP, CY0, CY1, CZ0, 0); parede(CX1 - EP, CX1, CY0, CY1, CZ0, 0); parede(CX0, CX1, CY0, CY1, CZ0 - EP, CZ0);
parede(CX0, -.88, CY0, CY0 + EP, CZ0, 0); parede(-.68, CX1, CY0, CY0 + EP, CZ0, 0);
const TAMPA_CX = parede(CX0 - .03, CX1 + .03, CY1, CY1 + .07, CZ0 - EP - .03, 0);
const MAT_CX_LUZ = new THREE.MeshBasicMaterial({ color: 0xffb21f, transparent: true, opacity: 0 });
const CX_LUZ = new THREE.Mesh(new THREE.PlaneGeometry(CX1 - CX0 + .1, CY1 - CY0 + .15), MAT_CX_LUZ); CX_LUZ.position.set((CX0 + CX1) / 2, (CY0 + CY1) / 2 + .03, -1.02); CAIXA.add(CX_LUZ);
const AGUA_C = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), MAT_AGUA); CAIXA.add(AGUA_C);
// botão, alavanca, corrente e obturador (borracha vermelha articulada)
const CROMO = M(0xd5d9dd, { metalness: .85, roughness: .22, flatShading: false });
const BOTAO = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.075, .075, .05, 20), CROMO)); BOTAO.position.set(-.94, CY1 + .095, -.12); CAIXA.add(BOTAO);
const HASTE = new THREE.Mesh(new THREE.CylinderGeometry(.014, .014, 1, 6), CROMO); CAIXA.add(HASTE);
const ALAVANCA = new THREE.Group(); ALAVANCA.position.set(-.84, 2.52, -.06); CAIXA.add(ALAVANCA); { const b = new THREE.Mesh(new THREE.BoxGeometry(.3, .03, .03), M(0x9aa2a8)); b.position.x = .04; ALAVANCA.add(b); }
const CORRENTE = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(0, 0, 0), V(0, 1, 0)]), new THREE.LineBasicMaterial({ color: 0x55595d })); CAIXA.add(CORRENTE);
const OBT = new THREE.Group(); OBT.position.set(-.9, CY0 + .07, 0); CAIXA.add(OBT);
const MAT_OBT = M(0xd8342c, { roughness: .6 }); { const d = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.115, .115, .045, 24, 1, false, Math.PI / 2, Math.PI), MAT_OBT)); d.position.x = .12; OBT.add(d); }
// válvula de entrada + boia (cilindro que corre no tubo) + cano de água (marrom) com registro
const MAT_BOIA = M(0xff8a1f, { roughness: .45 });
const VALVULA = new THREE.Group(); CAIXA.add(VALVULA);
{ const tb = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .78, 10), M(0x9a9fa6))); tb.position.set(-.94, 1.95, -.6); VALVULA.add(tb);
  const cab = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .07, 12), M(0x6d737a))); cab.position.set(-.94, 2.36, -.6); VALVULA.add(cab);
  const MARROM = M(0x8a4a24, { roughness: .6 }); const c1 = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, 1.2, 10), MARROM)); c1.rotation.x = Math.PI / 2; c1.position.set(-1.35, 1.7, -1.2); VALVULA.add(c1);
  const c2 = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .6, 10), MARROM)); c2.rotation.z = Math.PI / 2; c2.position.set(-1.1, 1.7, -.6); VALVULA.add(c2);
  const cot = sombra(new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 8), MARROM)); cot.position.set(-1.35, 1.7, -.6); VALVULA.add(cot);
  const reg = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .12, 14), CROMO)); reg.rotation.x = Math.PI / 2; reg.position.set(-1.35, 1.7, -1.35); VALVULA.add(reg);
  const vol = sombra(new THREE.Mesh(new THREE.BoxGeometry(.04, .14, .04), CROMO)); vol.position.set(-1.35, 1.8, -1.35); VALVULA.add(vol); }
const BOIA = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.085, .085, .16, 18), MAT_BOIA)); BOIA.position.set(-.94, 2.1, -.6); CAIXA.add(BOIA);
// ladrão: tubo em pé, mais alto que a água
const MAT_LADRAO = M(0xeceff1, { roughness: .4 });
const LADRAO = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, 1.04, 14), MAT_LADRAO)); LADRAO.position.set(-.5, CY0 + .05 + .52, -.3); CAIXA.add(LADRAO);
const BOCA_LADRAO = new THREE.Mesh(new THREE.CircleGeometry(.036, 14), new THREE.MeshBasicMaterial({ color: 0x24292e })); BOCA_LADRAO.rotation.x = -Math.PI / 2; BOCA_LADRAO.position.set(-.5, CY0 + 1.095, -.3); CAIXA.add(BOCA_LADRAO);
// ---- banheiro: paredes, teto, telhado ----
const MAT_PINTURA = M(0xe9e3d6, { roughness: .9 }), MAT_PAREDE_CORTE = M(0xb35c3a);
const paredeAz = (x0, x1, y0, y1, z0, z1, rx, ry, face) => { const az = new THREE.MeshStandardMaterial({ map: telaTex(paredeC, rx, ry), roughness: .3 }); const mats = [MAT_PINTURA, MAT_PINTURA, MAT_PINTURA, MAT_PINTURA, MAT_PAREDE_CORTE, MAT_PINTURA]; mats[face] = az;
  const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mats); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); m.receiveShadow = true; return add(m); };
const ZP = -1.8;
paredeAz(-4.65, 3.75, 0, 2.4, ZP - .15, ZP, 8.4 / 1.2, 2, 4); const pint = new THREE.Mesh(new THREE.BoxGeometry(8.4, 2.8, .15), MAT_PINTURA); pint.position.set(-.45, 3.8, ZP - .075); pint.receiveShadow = true; add(pint);
const ladoE = paredeAz(-4.65, -4.5, 0, 5.2, ZP, 0, 1.8 / 1.2, 2, 0); const ladoD = paredeAz(3.6, 3.75, 0, 5.2, ZP, 0, 1.8 / 1.2, 2, 1);
[ladoE, ladoD].forEach(w => { w.geometry.groups.length; });
const TETO = new THREE.Mesh(new THREE.BoxGeometry(8.4, .25, 1.95), [M(0xc9c9c4), M(0xc9c9c4), M(0xc9c9c4), M(0xf4f2ec), M(0xa9abac), M(0xc9c9c4)]); TETO.position.set(-.45, 5.325, -.975); add(TETO);
const telhC = document.createElement('canvas'); telhC.width = 256; telhC.height = 256; { const x = telhC.getContext('2d'); for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const g = x.createLinearGradient(c * 32, 0, c * 32 + 32, 0); g.addColorStop(0, '#9e3d22'); g.addColorStop(.5, '#cf6a3e'); g.addColorStop(1, '#a8452a'); x.fillStyle = g; x.fillRect(c * 32, r * 32, 32, 30); } }
{ const sh = new THREE.Shape([P2(-5.1, 0), P2(4.2, 0), P2(-.45, 1.9)]); const g = new THREE.ExtrudeGeometry(sh, { depth: 1.95, bevelEnabled: false });
  const TELHADO = new THREE.Mesh(g, [M(0x8a5a3a), new THREE.MeshStandardMaterial({ map: telaTex(telhC, 3, 1), roughness: .8 })]); TELHADO.position.set(0, 5.45, -1.95); add(TELHADO); }
// janela, pia com espelho, papel higiênico
{ const jan = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1, .04), new THREE.MeshStandardMaterial({ color: 0xa9dcff, emissive: 0x6fb8ef, emissiveIntensity: .55, roughness: .1 })); jan.position.set(.7, 3.9, ZP + .02); add(jan);
  const mol = new THREE.Mesh(new THREE.BoxGeometry(1.32, 1.12, .03), M(0xf4f4f0)); mol.position.set(.7, 3.9, ZP + .005); add(mol);
  const tr = new THREE.Mesh(new THREE.BoxGeometry(.04, 1, .06), M(0xf4f4f0)); tr.position.set(.7, 3.9, ZP + .04); add(tr);
  const arm = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.4, .7), M(0x8a5a36))); arm.position.set(2.85, .7, ZP + .35); add(arm);
  const tamp = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.2, .1, .78), CER)); tamp.position.set(2.85, 1.45, ZP + .39); add(tamp);
  const cuba = new THREE.Mesh(new THREE.CylinderGeometry(.34, .26, .06, 24), M(0xd9dfe3)); cuba.position.set(2.85, 1.48, ZP + .4); add(cuba);
  const torn = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .32, 10), CROMO)); torn.position.set(2.85, 1.65, ZP + .08); add(torn);
  const bic = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .22, 10), CROMO)); bic.rotation.x = Math.PI / 2; bic.position.set(2.85, 1.78, ZP + .18); add(bic);
  const esp = new THREE.Mesh(new THREE.BoxGeometry(.85, 1.15, .03), new THREE.MeshStandardMaterial({ color: 0xcfe6f2, metalness: .9, roughness: .08 })); esp.position.set(2.85, 2.95, ZP + .02); add(esp);
  const sup = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, .3, 8), CROMO)); sup.rotation.z = Math.PI / 2; sup.position.set(1.95, 1.25, ZP + .12); add(sup);
  const rolo = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .22, 18), M(0xfbfbf8, { flatShading: false }))); rolo.rotation.z = Math.PI / 2; rolo.position.set(1.95, 1.25, ZP + .12); add(rolo);
  const tap = new THREE.Mesh(new THREE.BoxGeometry(1.1, .02, .7), M(0x3b7fb0, { roughness: 1 })); tap.position.set(2.3, .012, -.7); tap.receiveShadow = true; add(tap); }
// tubo de ventilação (sobe do esgoto até acima do telhado) e chapéu
const MAT_VENT = M(0xf0f0ec, { roughness: .45, flatShading: false });
const VENT = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, 1, 18), MAT_VENT)); add(VENT);
const CHAPEU = sombra(new THREE.Mesh(new THREE.ConeGeometry(.24, .2, 18), M(0x9aa0a6))); add(CHAPEU);
// ---- lá fora: grama, árvores, montanhas, nuvens ----
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(200, 90), GRAMA); g.rotation.x = -Math.PI / 2; g.position.set(0, -.005, ZB - 45); g.receiveShadow = true; add(g); }
const arvore = (x, z, k, e = 1) => { const g = new THREE.Group(); g.position.set(x, 0, z);
  const tr = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.14, .2, 1.3, 7), M(0x7a5532))); tr.position.y = .65; g.add(tr);
  if (k % 4 === 0) { [0, 1, 2].forEach(q => { const c = sombra(new THREE.Mesh(new THREE.ConeGeometry(1.1 - q * .25, 1.4, 8), M(0x2f7a3a))); c.position.y = 1.5 + q * .7; g.add(c); }); }
  else { [0, 1, 2].forEach(q => { const co = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(.75 + hs(k + q) * .35, 1), M([0x58a83c, 0x6cbb44, 0x4c9a38][(k + q) % 3]))); co.position.set((q - 1) * .45, 1.9 + (q === 1 ? .45 : 0), hs(k * 3 + q) * .3); g.add(co); }); }
  g.scale.setScalar(e * (1.3 + hs(k + 5) * .8)); g.rotation.y = hs(k) * 6; add(g); };
for (let k = 0; k < 30; k++) arvore((hs(k) - .5) * 40, -6 - hs(k + 9) * 18, k);
for (let k = 0; k < 6; k++) arvore(-6 - hs(k) * 8, -1 - hs(k + 3) * 2.2, k + 30, .9);
for (let k = 0; k < 6; k++) arvore(5 + hs(k + 11) * 8, -1 - hs(k + 13) * 2.2, k + 40, .9);
for (let k = 0; k < 14; k++) { const a = Math.PI + (k / 13 - .5) * 2.6, r = 62 + hs(k + 2) * 10; const m = new THREE.Mesh(new THREE.ConeGeometry(9 + hs(k) * 7, 10 + hs(k + 1) * 9, 6), M(k % 2 ? 0x9fb8c9 : 0x8faabd)); m.position.set(Math.sin(a) * r, 4, Math.cos(a) * r); add(m); }
const NUVENS = [...Array(7)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 5; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1 + hs(k * 7 + q) * .8, 1), M(0xffffff, { roughness: 1 })); b.position.set(q * 1.3 - 2.6, hs(k + q) * .6, hs(q * 3 + k) * .8); g.add(b); }
  g.position.set(-25 + k * 8, 15 + hs(k) * 4, -24 - hs(k + 4) * 8); add(g); return g; });
// ---- boneco com balde ----
const boneco = (cor) => { const g = new THREE.Group(); const c = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.14, .3, 4, 10), M(cor))); c.position.y = .3; g.add(c);
  const h = sombra(new THREE.Mesh(new THREE.SphereGeometry(.13, 14, 10), M(0xe0ac80))); h.position.y = .66; g.add(h);
  const cab = sombra(new THREE.Mesh(new THREE.SphereGeometry(.135, 14, 10, 0, 6.3, 0, 1.4), M(0x2b1d14))); cab.position.y = .68; g.add(cab); add(g); return g; };
const BONECO = boneco(0x2f7fd6); BONECO.scale.setScalar(3.4);
const BALDE = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.26, .2, .42, 16), M(0x9aa0a6, { metalness: .5, roughness: .35 }))); add(BALDE);
const SUOR = [...Array(5)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.05, 6, 4), new THREE.MeshBasicMaterial({ color: 0x8fd0ff }))));
// ---- partículas: água, cocô, papel, gás, ar ----
const gota = (c, r) => add(new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .35, roughness: .2 })));
const GOTAS = [...Array(60)].map(() => gota(0x3aa4ff, .045));
const ESGOTO = [...Array(30)].map((_, k) => gota(k % 3 ? 0x6b8f9c : 0x7a5a36, .05));
const COCO = [...Array(3)].map((_, k) => { const m = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.055, .12, 4, 8), M(0x6b4423, { roughness: .7 }))); m.rotation.z = 1.2 + k; return add(m); });
const PAPEL = [...Array(2)].map(() => add(new THREE.Mesh(new THREE.BoxGeometry(.16, .012, .16), M(0xfafaf6))));
const GAS = [...Array(40)].map((_, k) => add(new THREE.Mesh(new THREE.SphereGeometry(.06 + hs(k) * .06, 8, 6), new THREE.MeshBasicMaterial({ color: k % 2 ? 0x9cc23a : 0x7fa12c, transparent: true, opacity: .55, depthWrite: false }))));
const AR = [...Array(24)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0xe8f6ff, transparent: true, opacity: .9 }))));
const POCA = new THREE.Mesh(new THREE.CircleGeometry(1, 32), new THREE.MeshStandardMaterial({ color: 0x5fb4f0, transparent: true, opacity: .7, roughness: .05 })); POCA.rotation.x = -Math.PI / 2; POCA.position.set(-1.6, .012, -.7); add(POCA);
const BRILHOS = [...Array(10)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.09, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
