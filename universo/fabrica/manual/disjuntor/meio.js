// ---------- QUADRO DE LUZ (cena escrita à mão, 30/11) · casa de 3 cômodos sem a parede da frente, fim de tarde; à direita (x = 14) um disjuntor gigante aberto ----------
R.toneMappingExposure = 1.05;
const MUNDO = new THREE.Group(); S.add(MUNDO);
const add = (m, g = MUNDO) => { g.add(m); return m; };
const caixa = (x0, x1, y0, y1, z0, z1, mat, g = MUNDO) => { const m = sombra(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.add(m); return m; };
// fio feito de cilindros, um por trecho, que se desenha do começo ao fim
const fioPoly = (pts, mat, r = .03, g = MUNDO) => { const grp = new THREE.Group(); g.add(grp); const L = [0]; for (let k = 1; k < pts.length; k++) L.push(L[k - 1] + pts[k].distanceTo(pts[k - 1]));
  const seg = pts.slice(1).map(() => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 8), mat); grp.add(m); return m; }); grp.userData = { pts, L, tot: L[L.length - 1], seg }; return grp; };
const desenha = (grp, f) => { const { pts, L, tot, seg } = grp.userData, d = cl(f) * tot; grp.visible = f > .001;
  seg.forEach((m, k) => { const a = pts[k], b = pts[k + 1], q = cl((d - L[k]) / (L[k + 1] - L[k] || 1)); m.visible = q > .001; if (!m.visible) return; const e = new THREE.Vector3().lerpVectors(a, b, q), v = e.clone().sub(a);
    m.scale.set(1, v.length() + .03, 1); m.position.copy(a).add(e).multiplyScalar(.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), v.normalize()); }); };
// ---- casa ----
const MAT_PISO = M(0xd8cdb8), MAT_PAREDE = M(0xf0e9dc, { roughness: .9 }), MAT_FORA = M(0xe6dccb), MAT_CORTE = M(0xb35c3a), MAT_AZUL = M(0xdfeef4, { roughness: .6 });
caixa(-4.2, 4.2, -.06, .06, -1.8, 1.8, M(0xb8b4ac)); caixa(-3.85, 3.85, .06, .07, -1.45, 1.6, MAT_PISO);
caixa(-4, 4, 0, 2.6, -1.6, -1.45, [MAT_FORA, MAT_FORA, MAT_CORTE, MAT_FORA, MAT_PAREDE, MAT_FORA]);
caixa(-4, -3.85, 0, 2.6, -1.6, 1.6, [MAT_PAREDE, MAT_FORA, MAT_CORTE, MAT_FORA, MAT_CORTE, MAT_FORA]); caixa(3.85, 4, 0, 2.6, -1.6, 1.6, [MAT_FORA, MAT_PAREDE, MAT_CORTE, MAT_FORA, MAT_CORTE, MAT_FORA]);
caixa(-1.41, -1.29, 0, 2.6, -1.45, .4, [MAT_PAREDE, MAT_PAREDE, MAT_CORTE, MAT_PAREDE, MAT_CORTE, MAT_PAREDE]); caixa(1.29, 1.41, 0, 2.6, -1.45, .4, [MAT_PAREDE, MAT_PAREDE, MAT_CORTE, MAT_PAREDE, MAT_CORTE, MAT_PAREDE]);
caixa(1.41, 3.85, .07, .08, -1.45, .4, M(0xcfe4ee)); caixa(1.42, 3.84, 0, 1.4, -1.44, -1.43, MAT_AZUL);                  // azulejo do banheiro
// sala: mesa, ferro, tomada, sofá
caixa(-2.9, -1.8, .7, .76, -1.2, -.5, M(0x8a5a36)); [[-2.85, -1.15], [-1.85, -1.15], [-2.85, -.55], [-1.85, -.55]].forEach(([x, z]) => caixa(x - .03, x + .03, .07, .7, z - .03, z + .03, M(0x6b4423)));
const FERRO = new THREE.Group(); { const b = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.13, .2, .12, 3), M(0xd94a3a))); b.rotation.y = Math.PI / 2; b.scale.set(1, 1, 1.6); FERRO.add(b);
  const a = sombra(new THREE.Mesh(new THREE.TorusGeometry(.09, .025, 6, 12, Math.PI), M(0x222222))); a.position.y = .08; FERRO.add(a); } FERRO.position.set(-2.3, .83, -.85); add(FERRO);
caixa(-3.7, -3.2, .07, .45, -1.4, -.4, M(0x3f6fb0)); caixa(-3.75, -3.6, .07, .8, -1.4, -.4, M(0x3f6fb0));
const tomada = (x, y) => { caixa(x - .07, x + .07, y - .07, y + .07, -1.45, -1.42, M(0xffffff)); };
tomada(-2.05, .45); tomada(.35, 1.2);
// cozinha: balcão e micro-ondas
caixa(-.4, 1.25, .07, .9, -1.45, -.85, M(0xa7784a)); caixa(-.42, 1.27, .9, .95, -1.47, -.83, M(0x3a3a3a));
const MICRO = caixa(.1, .95, .95, 1.45, -1.4, -.9, M(0xe8e8e8)); const MAT_JANELA_MO = new THREE.MeshStandardMaterial({ color: 0x222222, emissive: 0xffc860, emissiveIntensity: 0 });
caixa(.16, .7, 1.02, 1.38, -.91, -.89, MAT_JANELA_MO);
// banheiro: chuveiro
const CHUV = new THREE.Group(); { const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.22, .17, .2, 16), M(0xf5f5f5))); CHUV.add(c); const br = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .45, 8), M(0xf5f5f5))); br.rotation.x = Math.PI / 2; br.position.z = -.22; br.position.y = .05; CHUV.add(br); }
CHUV.position.set(2.8, 2.05, -1.05); add(CHUV);
// arandelas (lâmpadas) e a luz de cada cômodo
const MAT_LAMP = [0, 1, 2].map(() => new THREE.MeshStandardMaterial({ color: 0xfff4d6, emissive: 0xffd98a, emissiveIntensity: 0 }));
const LAMPX = [-2.6, 0, 2.6], LUZES = LAMPX.map((x, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.12, 14, 10), MAT_LAMP[k]); m.position.set(x, 2.12, -1.36); add(m);
  caixa(x - .03, x + .03, 2.2, 2.45, -1.44, -1.41, M(0x333333)); const l = new THREE.PointLight(0xffd59a, 0, 7, 1.4); l.position.set(x, 2, -.6); add(l); return l; });
// poste
const MAT_POSTE = M(0x9a9a94); caixa(-6.65, -6.35, 0, 6, -1.05, -.75, MAT_POSTE); caixa(-7.3, -5.7, 5.5, 5.62, -.95, -.85, MAT_POSTE);
[[-7.1], [-6.5], [-5.9]].forEach(([x]) => { const m = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.05, .06, .14, 8), M(0xeeeeee))); m.position.set(x, 5.69, -.9); add(m); });
// ---- fiação ----
const MAT_FIO = M(0x2b2b2b), MAT_FIO_L = M(0xf2c12e), MAT_FIO_T = M(0x2f7fd6), MAT_FIO_C = M(0xd8342c);
const ZW = -1.41, YF = 2.45;
const P_UNICO = [V(-5.9, 5.69, -.9), V(-5, 4.2, -.9), V(-4.05, YF, -.9), V(-3.83, YF, -.9), V(-3.83, YF, ZW), V(-3.83, 1.7, ZW), V(-2.95, 1.7, ZW), V(-2.95, YF, ZW), V(3.6, YF, ZW)];
const FIO_UNICO = fioPoly(P_UNICO, MAT_FIO, .035);
const QX = -3.3, QY = 1.7;                           // disjuntor (e depois o quadro) na parede do fundo da sala
const DESCE = [[-2.6, YF, 2.2], [0, YF, 2.2], [2.6, YF, 2.2], [3.2, YF, 2.05], [.35, YF, 1.25], [-2.05, YF, .5]].map(([x, y0, y1]) => fioPoly([V(x, y0, ZW), V(x, y1, ZW)], MAT_FIO, .025));
// circuitos separados (fala 8)
const C_L = fioPoly([V(QX - .12, QY + .3, ZW + .01), V(QX - .12, 2.55, ZW + .01), V(2.6, 2.55, ZW + .01)], MAT_FIO_L, .03);
const C_T = fioPoly([V(QX, QY + .3, ZW + .01), V(QX, 2.36, ZW + .01), V(.35, 2.36, ZW + .01)], MAT_FIO_T, .03);
const C_C = fioPoly([V(QX + .12, QY + .3, ZW + .01), V(QX + .12, 2.22, ZW + .01), V(3.2, 2.22, ZW + .01)], MAT_FIO_C, .03);
const C_D = [[-2.6, 2.55, 2.2, MAT_FIO_L], [0, 2.55, 2.2, MAT_FIO_L], [2.6, 2.55, 2.2, MAT_FIO_L], [-2.05, 2.36, .5, MAT_FIO_T], [.35, 2.36, 1.25, MAT_FIO_T], [3.2, 2.22, 2.05, MAT_FIO_C]].map(([x, a, b, m]) => fioPoly([V(x, a, ZW + .01), V(x, b, ZW + .01)], m, .022));
const CABO_FERRO = fioPoly([V(-2.05, .45, -1.4), V(-2.1, .3, -1.2), V(-2.25, .76, -.95)], MAT_FIO, .018);
// disjuntores pequenos (módulos brancos com alavanca preta)
const modulo = (x, y, larg = .16) => { const g = new THREE.Group(); g.position.set(x, y, ZW + .07); caixa(-larg / 2, larg / 2, -.16, .16, -.06, .06, M(0xf6f6f2), g);
  const alav = new THREE.Group(); alav.position.set(0, 0, .06); caixa(-.025, .025, 0, .09, -.02, .02, M(0x1a1a1a), alav); g.add(alav); g.userData.alav = alav; add(g); return g; };
const DISJ = modulo(QX, QY, .18);
const DISJS = [modulo(QX - .12, QY, .11), modulo(QX, QY, .11), modulo(QX + .12, QY, .11)];
const DR = modulo(QX + .33, QY, .3); { const b = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .02, 10), M(0x2a6fd0)); b.rotation.x = Math.PI / 2; b.position.set(.09, -.09, .065); DR.add(b); }
const MAT_QUADRO = M(0xbfc3c6, { metalness: .3, roughness: .5 });
const QUADRO = new THREE.Group(); QUADRO.position.set(QX + .1, QY, ZW); add(QUADRO);
caixa(-.45, .45, -.32, .32, 0, .03, MAT_QUADRO, QUADRO); caixa(-.45, .45, .29, .32, .03, .14, MAT_QUADRO, QUADRO); caixa(-.45, .45, -.32, -.29, .03, .14, MAT_QUADRO, QUADRO); caixa(-.45, -.42, -.32, .32, .03, .14, MAT_QUADRO, QUADRO); caixa(.42, .45, -.32, .32, .03, .14, MAT_QUADRO, QUADRO);
const PORTA = new THREE.Group(); PORTA.position.set(-.45, 0, .14); QUADRO.add(PORTA); caixa(0, .9, -.32, .32, 0, .02, MAT_QUADRO, PORTA);
// ---- boneco ----
const boneco = cor => { const g = new THREE.Group(); const c = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.14, .3, 4, 10), M(cor))); c.position.y = .3; g.add(c);
  const h = sombra(new THREE.Mesh(new THREE.SphereGeometry(.13, 14, 10), M(0xe0ac80))); h.position.y = .66; g.add(h);
  const cab = sombra(new THREE.Mesh(new THREE.SphereGeometry(.135, 14, 10, 0, 6.3, 0, 1.4), M(0x2b1d14))); cab.position.y = .68; g.add(cab);
  const br = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(.04, .3, 4, 6), M(cor))); br.position.set(-.16, .42, 0); br.rotation.z = 1.2; g.add(br); g.userData.br = br; add(g); return g; };
const PESSOA = boneco(0x2f9a5a); PESSOA.scale.setScalar(2.1); PESSOA.position.set(-1.65, .07, -.85); PESSOA.rotation.y = -Math.PI / 2;
// ---- água do chuveiro, vapor do ferro, gotas da capa derretida, fogo ----
const AGUA = [...Array(30)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.03, 6, 4), new THREE.MeshBasicMaterial({ color: 0x7cc4ff }))));
const VAPOR = [...Array(10)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .6, depthWrite: false }))));
const PINGO_CAPA = [...Array(14)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.035, 6, 4), M(0x111111))));
const FOGO = [...Array(12)].map((_, k) => add(new THREE.Mesh(new THREE.ConeGeometry(.07 + hs(k) * .05, .3 + hs(k + 1) * .15, 6), new THREE.MeshBasicMaterial({ color: k % 3 ? 0xff8a1f : 0xffd23a, transparent: true, opacity: .9 }))));
// ---- disjuntor gigante aberto (x = 14) ----
const XM = 14, MODELO = new THREE.Group(); MODELO.position.set(XM, 0, 0); MUNDO.add(MODELO);
const MAT_CAIXA = M(0x3a3f45), MAT_LATAO = M(0xc9a04a, { metalness: .7, roughness: .3, flatShading: false }), MAT_COBRE = M(0xd27a3a, { metalness: .6, roughness: .35, flatShading: false });
caixa(-1.4, 1.4, .6, 4.6, -.5, -.4, MAT_CAIXA, MODELO); caixa(-1.4, -1.3, .6, 4.6, -.4, .35, MAT_CAIXA, MODELO); caixa(1.3, 1.4, .6, 4.6, -.4, .35, MAT_CAIXA, MODELO);
caixa(-1.4, 1.4, 4.5, 4.6, -.4, .35, MAT_CAIXA, MODELO); caixa(-1.4, 1.4, .6, .7, -.4, .35, MAT_CAIXA, MODELO);
{ const pe = new THREE.Mesh(new THREE.BoxGeometry(3.4, .1, 1.4), M(0x6c7076)); pe.position.set(0, .55, -.05); MODELO.add(pe); }
caixa(-.25, .25, 4.15, 4.45, -.3, .1, MAT_LATAO, MODELO); caixa(-.25, .25, .75, 1.05, -.3, .1, MAT_LATAO, MODELO);       // bornes de cima e de baixo
const ALAV_G = new THREE.Group(); ALAV_G.position.set(-.75, 4.55, 0); MODELO.add(ALAV_G); caixa(-.08, .08, 0, .6, -.08, .08, M(0x1a1a1a), ALAV_G);
// braço do contato móvel (gira no pino) e contato fixo
const BRACO = new THREE.Group(); BRACO.position.set(.45, 3.75, 0); MODELO.add(BRACO); caixa(-1.15, 0, -.05, .05, -.06, .06, MAT_COBRE, BRACO);
{ const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, .12, 14), M(0xd9d9d9, { metalness: .8, flatShading: false }))); c.position.set(-1.1, -.09, 0); BRACO.add(c); }
{ const p = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .3, 12), M(0x888888))); p.rotation.x = Math.PI / 2; BRACO.add(p); }
caixa(-.8, -.55, 3.45, 3.55, -.06, .06, M(0xd9d9d9, { metalness: .8 }), MODELO);                                     // contato fixo
const MOLA = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([...Array(40)].map((_, k) => V(Math.cos(k * 1.2) * .06, k / 39, Math.sin(k * 1.2) * .06))), 160, .012, 6), M(0xb0b4b8));
const MOLA_G = new THREE.Group(); MOLA_G.add(MOLA); MOLA_G.position.set(-.3, 3.8, 0); MODELO.add(MOLA_G);
// trava (barra que segura o braço)
const MAT_TRAVA = M(0x2f9a5a); const TRAVA = new THREE.Group(); TRAVA.position.set(.15, 3.05, .02); MODELO.add(TRAVA); caixa(-.55, .55, -.05, .05, -.05, .05, MAT_TRAVA, TRAVA); caixa(-.55, -.45, -.05, .6, -.05, .05, MAT_TRAVA, TRAVA);
// lâmina bimetálica: 8 pedaços encadeados (cobre de um lado, aço do outro) que entortam juntos
const MAT_BI_A = M(0xd27a3a, { emissive: 0xff2a00, emissiveIntensity: 0 }), MAT_BI_B = M(0x9ea4aa, { emissive: 0xff2a00, emissiveIntensity: 0 });
const BIMETAL = []; { let pai = MODELO; for (let k = 0; k < 8; k++) { const g = new THREE.Group(); g.position.set(k === 0 ? .85 : 0, k === 0 ? 1.4 : .2, 0); pai.add(g);
  const a = new THREE.Mesh(new THREE.BoxGeometry(.06, .21, .22), MAT_BI_A); a.position.set(-.03, .1, 0); g.add(a); const b = new THREE.Mesh(new THREE.BoxGeometry(.06, .21, .22), MAT_BI_B); b.position.set(.03, .1, 0); g.add(b); BIMETAL.push(g); pai = g; } }
// bobina: fio de cobre enrolado num ferrinho (núcleo que pula)
const BOBINA = new THREE.Group(); BOBINA.position.set(-.75, 1.5, 0); MODELO.add(BOBINA);
const MAT_BOB = M(0xd27a3a, { metalness: .6, roughness: .35, flatShading: false });
BOBINA.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([...Array(90)].map((_, k) => V(Math.cos(k * .9) * .2, k / 89 * 1.05, Math.sin(k * .9) * .2))), 400, .03, 6), MAT_BOB));
const NUCLEO = sombra(new THREE.Mesh(new THREE.CylinderGeometry(.11, .11, 1.1, 14), M(0x8d9399, { metalness: .7, flatShading: false }))); NUCLEO.position.y = .55; BOBINA.add(NUCLEO);
const CAMPO = [...Array(4)].map((_, k) => { const m = new THREE.Mesh(new THREE.TorusGeometry(.45 + k * .15, .012, 6, 40), new THREE.MeshBasicMaterial({ color: 0x7fd0ff, transparent: true, opacity: .8 })); m.rotation.y = Math.PI / 2; m.scale.set(1, 1.6, 1); m.position.y = .55; BOBINA.add(m); return m; });
// caminhos da corrente dentro do modelo (com e sem bobina)
const MP = (x, y) => V(XM + x, y, .12);
const CAM_SEM = [MP(0, 4.3), MP(.45, 3.75), MP(-.65, 3.55), MP(-.65, 3.2), MP(-.65, 2.2), MP(.85, 1.2), MP(.85, 1.4), MP(.85, 2.95), MP(.4, 2.6), MP(.1, 1.3), MP(0, .9)];
const CAM_COM = [MP(0, 4.3), MP(.45, 3.75), MP(-.65, 3.55), MP(-.65, 3.2), MP(-.75, 2.7), MP(-.95, 2.4), MP(-.55, 2.1), MP(-.95, 1.8), MP(-.55, 1.55), MP(.85, 1.2), MP(.85, 1.4), MP(.85, 2.95), MP(.4, 2.6), MP(.1, 1.3), MP(0, .9)];
const FIO_M = fioPoly([MP(-.65, 3.45), MP(-.65, 2.2), MP(.85, 1.25), MP(.85, 1.4)].map(p => p.sub(V(XM, 0, 0))), MAT_COBRE, .04, MODELO);
const FIO_M2 = fioPoly([MP(.85, 2.95), MP(.4, 2.6), MP(.1, 1.3), MP(0, 1.0)].map(p => p.sub(V(XM, 0, 0))), MAT_COBRE, .035, MODELO);
const FIO_B = fioPoly([MP(-.65, 3.45), MP(-.75, 2.6), MP(-.55, 1.55), MP(.85, 1.25)].map(p => p.sub(V(XM, 0, 0))), MAT_COBRE, .04, MODELO);
// ---- corrente, faíscas ----
const CORR = [...Array(70)].map(() => add(new THREE.Mesh(new THREE.SphereGeometry(.045, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffe14a }))));
const FAISCA = [...Array(20)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.04, 0), new THREE.MeshBasicMaterial({ color: 0xfff2a0 }))));
// ---- lá fora: rua de noite (calçada, asfalto, muros dos vizinhos, poste com luz de sódio, estrelas) ----
chao.material.color.setHex(0x2c2a2a);
const plano = (x0, x1, z0, z1, y, mat) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), mat); m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); m.receiveShadow = true; add(m); return m; };
plano(-40, 40, 1.8, 3.2, .02, M(0x77736e)); plano(-40, 40, 3.2, 10, .015, M(0x1f2024)); for (let k = 0; k < 14; k++) plano(-30 + k * 4.6, -28.2 + k * 4.6, 6.5, 6.7, .02, M(0xd9c86a));
caixa(-12, -4.3, 0, 2, -1.7, -1.5, M(0x6d6a74)); caixa(4.3, 12, 0, 2, -1.7, -1.5, M(0x6d6a74));
[[-8, -5, 5, 3.6, 0x5c4f6e], [8.5, -5.5, 6, 4.2, 0x4f5d6e], [0, -9, 9, 5.5, 0x584a5a], [-14, -9, 6, 6, 0x4a5466], [16, -10, 7, 4.5, 0x5a5066]].forEach(([x, z, w, h, c], k) => {
  caixa(x - w / 2, x + w / 2, 0, h, z - 2, z + 2, M(c, { roughness: .9 }));
  for (let j = 0; j < 3; j++) if (hs(k * 5 + j) > .35) { const jan = new THREE.Mesh(new THREE.PlaneGeometry(.8, .9), new THREE.MeshBasicMaterial({ color: hs(k + j) > .5 ? 0xffcf80 : 0xffe9b0 })); jan.position.set(x - w / 3 + j * w / 3, h * .6, z + 2.02); add(jan); } });
const POSTE_LUZ = new THREE.PointLight(0xffb060, 14, 14, 1.3); POSTE_LUZ.position.set(-6.5, 5.4, 0); add(POSTE_LUZ);
{ const l = new THREE.Mesh(new THREE.SphereGeometry(.22, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffc070 })); l.position.set(-6.5, 5.35, -.3); add(l); }
const ESTRELAS = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([...Array(400)].flatMap((_, k) => { const a = hs(k) * Math.PI - Math.PI, e = .12 + hs(k + 500) * .9, r = 90; return [Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r, Math.sin(a) * Math.cos(e) * r]; }), 3)),
  new THREE.PointsMaterial({ color: 0xffffff, size: .5, sizeAttenuation: true })); S.add(ESTRELAS);
const LUZ_MODELO = new THREE.SpotLight(0xffffff, 60, 30, .5, .5, 1.2); LUZ_MODELO.position.set(XM + 2, 8, 6); LUZ_MODELO.target.position.set(XM, 2.5, 0); add(LUZ_MODELO); add(LUZ_MODELO.target);
caixa(XM - 3, XM + 3, 0, .5, -1.2, 1.2, M(0x5a3c28));      // bancada sob o disjuntor gigante
const NUVENS = [...Array(7)].map((_, k) => { const g = new THREE.Group(); for (let q = 0; q < 5; q++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1 + hs(k * 7 + q) * .8, 1), M(0x2b3150, { roughness: 1 })); b.position.set(q * 1.3 - 2.6, hs(k + q) * .6, hs(q * 3 + k) * .8); g.add(b); }
  g.position.set(-25 + k * 8, 15 + hs(k) * 4, -24 - hs(k + 4) * 8); S.add(g); return g; });
const BRILHOS = [...Array(10)].map(() => add(new THREE.Mesh(new THREE.OctahedronGeometry(.1, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }))));
