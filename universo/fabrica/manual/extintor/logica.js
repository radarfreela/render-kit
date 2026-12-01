// ---------- EXTINTOR · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS_G = [...Array(3)].map(() => { const g = seta(); MUNDO.add(g); return g; });
const NV = .38;                                                              // nível cheio da água
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const ext = i < 2 ? 0 : i === 2 ? seg(t, 2, .08, .4) : 1;
  let agua = i < 2 ? 0 : i === 2 ? seg(t, 2, .35, .62) : 1;
  if (i === 5) agua = 1 - .4 * seg(t, 5, .1, .9); if (i >= 6) agua = .6; if (i === 6) agua = .6 - .05 * seg(t, 6, .5, .8); if (i >= 7) agua = .55; if (i === 10) agua = .55 - .08 * seg(t, 10, .55, .95); if (i >= 11) agua = .47;
  const po = i < 12 ? 0 : i === 12 ? seg(t, 12, .05, .28) : 1;
  const mang = i < 3 ? 0 : i === 3 ? seg(t, 3, .02, .25) : 1;
  let gas = i < 4 ? 0 : i === 4 ? seg(t, 4, .15, .5) : 1;
  if (i === 8) gas = 1 - .7 * seg(t, 8, .15, .9); if (i === 9) gas = .3 + .7 * seg(t, 9, .4, .7);
  const vaza = i === 8 && L > .12 ? 1 : 0;
  const gat = i < 6 ? 0 : i === 6 ? seg(t, 6, .05, .3) : 1;
  let aperta = i === 6 ? seg(t, 6, .45, .52) * (1 - seg(t, 6, .8, .86)) : i === 7 ? .25 * seg(t, 7, .4, .45) * (1 - seg(t, 7, .5, .55)) : i === 10 ? seg(t, 10, .5, .56) * (1 - seg(t, 10, .93, .98)) : 0;
  if (i === 11) aperta = seg(t, 11, .05, .1); if (i === 12) aperta = seg(t, 12, .25, .3) * (1 - seg(t, 12, .5, .55));
  const pino = i < 7 ? 0 : i === 7 ? seg(t, 7, .08, .32) : i === 11 || i === 12 ? 0 : 1;
  const mano = i < 9 ? 0 : i === 9 ? seg(t, 9, .05, .3) : 1;
  const ponteiro = i < 9 ? 1 : i === 9 ? seg(t, 9, .4, .7) : 1;
  const sifao = i < 10 ? 0 : i === 10 ? seg(t, 10, .05, .4) : 1;
  // jatos: alvo e força
  let jato = 0, alvo = null, tipo = 'agua';
  if (i === 3) { jato = L > .4 ? .08 : 0; alvo = V(-.2, 0, .03); }
  if (i === 4 && L > .55) { jato = seg(t, 4, .55, .62); alvo = V(-1.0, 0, .1); }
  if (i === 5) { jato = 1 - seg(t, 5, .9, .97); alvo = V(-1.0, 0, .1); }
  if (i === 6 || i === 10) { jato = aperta; alvo = V(-.95, 0, .1); }
  if (i === 11) { jato = L > .08 && L < .95 ? 1 : 0; alvo = L < .5 ? V(-1.05, .87, -.4) : V(-.72, .95, ZW + .03); }
  if (i === 12 && L > .27 && L < .55) { jato = 1; alvo = V(-1.05, .87, -.4); tipo = 'po'; }
  const co2 = i < 12 ? 0 : i === 12 ? seg(t, 12, .5, .6) : 1, co2jato = i === 12 && L > .6 && L < .92 ? 1 : 0;
  const fogoPan = i === 11 ? 1 + .7 * seg(t, 11, .2, .45) - .35 * seg(t, 11, .55, .7) : i === 12 ? 1.35 * (1 - seg(t, 12, .35, .55)) : 0;
  const fogoMon = i === 11 ? seg(t, 11, .5, .6) : i === 12 ? 1 - seg(t, 12, .65, .88) : 0;
  const choque = i === 11 ? seg(t, 11, .58, .65) * (1 - seg(t, 11, .93, 1)) : 0;
  const frente = i < 13 ? 0 : i === 13 ? seg(t, 13, 0, .2) : 1;
  const balde = i === 0 ? seg(t, 0, .25, .5) * (1 - seg(t, 0, .8, .95)) : i === 1 ? seg(t, 1, .3, .5) * (1 - seg(t, 1, .85, 1)) : 0;
  const balde0 = i === 0 && L > .38 && L < .78 ? 1 : 0, balde1 = i === 1 && L > .42 && L < .8 ? 1 : 0;
  const pesado = i === 1 ? seg(t, 1, 0, .25) * (1 - seg(t, 1, .3, .45)) : 0;
  const fogoMad = i === 0 ? 1 - .45 * seg(t, 0, .5, .8) : i === 1 ? .55 : 0;
  const poca = i === 0 ? seg(t, 0, .5, .8) * .5 : i === 1 ? .5 + .5 * seg(t, 1, .5, 1) : 0;
  const pocaE = i === 4 ? seg(t, 4, .6, 1) * .4 : i === 5 ? .4 + .6 * seg(t, 5, 0, .9) : i === 6 ? 1 - seg(t, 6, 0, .3) : 0;
  const fim = i >= 14 ? seg(t, 14, .15, .4) : 0;
  return { i, L, ext, agua, po, mang, gas, vaza, gat, aperta, pino, mano, ponteiro, sifao, jato, alvo, tipo, co2, co2jato, fogoPan, fogoMon, choque, frente, balde, balde0, balde1, pesado, fogoMad, poca, pocaE, fim };
}
const brilha = (mat, f, t, cor = 0xffa21f) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const FOCO = [1.65, 1.4, 0, 0, 0, 0, 0, 0, 0, 0, 0, -.72, -.9, 0, 0, 0];
const chamas = (g, f, t) => { g.visible = f > .02; if (!g.visible) return; g.scale.setScalar(f); g.children.forEach((c, k) => { c.scale.y = .7 + .5 * Math.abs(Math.sin(t * 9 + c.userData.f)); c.rotation.z = Math.sin(t * 5 + k) * .15; }); };
const arco = (a, b, q, h) => V(lerp(a.x, b.x, q), lerp(a.y, b.y, q) + Math.sin(q * Math.PI) * h, lerp(a.z, b.z, q));
const cPo = new THREE.Color(0xf3e6b0), cAgua = new THREE.Color(0x3f9be0);
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.x = -lerp(k0, k1, f); }
  // extintor
  EXT.visible = E.ext > .01; EXT.position.y = (1 - ebk(E.ext)) * .8; EXT.scale.setScalar(Math.max(.01, .6 + .4 * E.ext));
  brilha(MAT_CASCO, i === 2 && L > .6 ? 1 : 0, t, 0xffb21f);
  const h = Math.max(.001, NV * E.agua); AGUA.visible = E.agua > .01; AGUA.scale.y = h; AGUA.position.y = .01 + h / 2;
  MAT_AGUA.color.copy(cAgua).lerp(cPo, E.po); MAT_AGUA.opacity = .7 + .25 * E.po;
  FRENTE.visible = E.frente > .01; FRENTE.position.z = (1 - eio(E.frente)) * .4; FRENTE.children.forEach(c => { if (c.material && c.material.transparent === false) c.material.transparent = false; });
  // cabeça
  VALV.visible = E.mang > .01; VALV.position.y = (1 - eio(E.mang)) * .2;
  ALCA.visible = GATILHO.visible = E.gat > .01; GATILHO.position.y = .7 + (1 - eio(E.gat)) * .1; GATILHO.rotation.z = -E.aperta * .2;
  brilha(MAT_GAT, i === 6 && L > .62 ? 1 : 0, t, 0xffb21f);
  PINO.visible = E.pino > .01; PINO.position.z = (1 - eio(E.pino)) * .12; brilha(MAT_PINO, i === 7 && L > .62 ? 1 : 0, t, 0xffb21f); brilha(MAT_LACRE, i === 7 && L > .62 ? 1 : 0, t, 0xffd21f);
  MANO.visible = E.mano > .01; MANO.scale.setScalar(Math.max(.01, ebk(E.mano)));
  const nivelGas = E.gas; AGULHA.rotation.z = lerp(1.9, 0, cl(E.ponteiro * nivelGas)) ; brilha(MAT_MANO, i === 9 && L > .62 ? .8 : 0, t, 0xffd21f);
  SIFAO.visible = E.sifao > .01; { const hs2 = .6 * E.sifao; SIFAO.scale.y = Math.max(.001, hs2); SIFAO.position.y = .62 - hs2 / 2; } brilha(MAT_SIF, i === 10 && L > .62 ? 1 : 0, t, 0xffb21f);
  // gás apertado no topo: bolinhas e setas empurrando a água
  const topo = .01 + h;
  GAS.forEach((m, k) => { const n = Math.floor(E.gas * GAS.length); m.visible = k < n && E.ext > .9; if (m.visible) { const a = Math.PI / 2 + hs(k) * Math.PI, r = hs(k + 2) * .07;
      m.position.set(Math.sin(a) * r + Math.sin(t * 6 + k) * .006, topo + .01 + hs(k + 4) * (.55 - topo) + Math.sin(t * 8 + k * 2) * .006, Math.min(-.005, Math.cos(a) * r)); }
    if (E.vaza && k >= 30) { m.visible = true; const q = (t * .9 + k / 10) % 1; m.position.set(Math.sin(k * 3) * .02 * q, .69 + q * .25, Math.cos(k * 2) * .02 * q); } });
  MAT_GAS.color.setHex(i === 4 && L > .6 ? 0xffd27a : 0xcfe9ff);
  SETAS_G.forEach((g, k) => { g.visible = E.gas > .3 && E.ext > .9 && i >= 4 && i <= 10 && !(i === 4 && L < .45); if (!g.visible) return; g.position.set((k - 1) * .045, topo + .035 + Math.abs(Math.sin(t * 6 + k)) * .01, .01); g.scale.setScalar(.028 * (.5 + .5 * E.gas)); g.rotation.set(0, 0, 0); });
  // jatos: água (gotas), pó (nuvem amarelada), gás carbônico (nuvem branca)
  const boca = V(BOCA.x, BOCA.y + VALV.position.y, BOCA.z);
  GOTAS.forEach((m, k) => { m.visible = false; const q = (t * 1.3 + k / GOTAS.length) % 1;
    if (E.jato > .02 && E.tipo === 'agua' && E.alvo && k / GOTAS.length < E.jato + .05) { m.visible = true; const p = arco(boca, E.alvo, q, i === 11 ? .25 : .12); m.position.copy(p).add(V(Math.sin(k * 7) * .01 * q, 0, Math.cos(k * 5) * .015 * q)); m.scale.setScalar(i >= 11 ? 1.4 : 1); return; }
    if (E.balde0 || E.balde1) { m.visible = true; const ini = V(1.55, 1.25, -.1), fim = E.balde0 ? V(1.22, .1, -.25) : V(.85, .0, -.35); const qq = (q * 1.4 + hs(k) * .3) % 1;
      m.position.copy(arco(ini, fim, qq, .25)).add(V(Math.sin(k * 3) * .08 * qq, 0, Math.cos(k * 7) * .1 * qq)); m.scale.setScalar(2.2); return; } });
  NUVEM.forEach((m, k) => { m.visible = false; const q = (t * .8 + k / NUVEM.length) % 1;
    if (E.tipo === 'po' && E.jato > .1 && k < 40) { m.visible = true; m.material.color.setHex(0xf6ecc4); m.position.copy(arco(boca, E.alvo, q, .2)).add(V(Math.sin(k * 5) * .1 * q, Math.sin(k) * .05 * q, Math.cos(k * 3) * .1 * q)); m.scale.setScalar(.6 + q * 2.2); m.material.opacity = .85 * (1 - q * .4); return; }
    if (E.co2jato && k >= 0) { m.visible = true; m.material.color.setHex(0xffffff); m.position.copy(arco(BOCA_CO2, V(-1.52, 1.0, -.5), q, .05)).add(V(Math.sin(k * 5) * .07 * q, Math.sin(k) * .05 * q, Math.cos(k * 3) * .07 * q)); m.scale.setScalar(.5 + q * 2.6); m.material.opacity = .9 * (1 - q * .5); return; }
    if (E.tipo === 'agua' && i === 11 && L > .2 && L < .5 && k < 20) { m.visible = true; m.material.color.setHex(0xffb34a); const qq = (t * 1.2 + k / 20) % 1; m.position.set(-1.05 + Math.sin(k * 4) * .3 * qq, .9 + qq * .5, -.4 + Math.cos(k * 3) * .2 * qq); m.scale.setScalar(.8 + qq * 1.5); m.material.opacity = .9 * (1 - qq); } });
  // poças
  const pp = E.poca > .01 ? E.poca : E.pocaE; POCA.visible = pp > .01; if (POCA.visible) { POCA.scale.setScalar(.05 + .5 * pp); POCA.position.set(E.poca > .01 ? 1.0 : -.75, .004, E.poca > .01 ? -.15 : .1); }
  // fogos
  chamas(FOGO_MAD, E.fogoMad, t); MADEIRA.visible = i <= 1; chamas(FOGO_LONGE, i === 1 ? 1 : 0, t);
  chamas(FOGO_PAN, E.fogoPan * .9, t); chamas(FOGO_MON, E.fogoMon, t);
  // segundo extintor
  CO2.visible = E.co2 > .01; CO2.scale.setScalar(Math.max(.01, ebk(E.co2)));
  // choque: raios voltando pelo jato
  RAIOS.forEach((ln, k) => { ln.visible = E.choque > .1 && Math.sin(t * 37 + k * 2) > -.2; if (!ln.visible) return; const p = ln.geometry.attributes.position;
    for (let q = 0; q < 10; q++) { const f = q / 9, a = arco(V(-.72, .95, ZW + .04), boca, f, .25); p.setXYZ(q, a.x + (hs(q + k * 13 + Math.floor(t * 18)) - .5) * .06, a.y + (hs(q * 7 + k + Math.floor(t * 18)) - .5) * .06, a.z); } p.needsUpdate = true; });
  FAI.forEach((m, k) => { m.visible = E.choque > .1; if (!m.visible) return; const q = (t * 1.1 + k / FAI.length) % 1; const a = arco(V(-.72, .95, ZW + .04), boca, q, .25);
    m.position.set(a.x + (hs(k + Math.floor(t * 20)) - .5) * .05, a.y + (hs(k * 3 + Math.floor(t * 20)) - .5) * .05, a.z); m.scale.setScalar(2.2); });
  TOMADA.material.emissive.setHex(0xffe14a); TOMADA.material.emissiveIntensity = E.choque * (Math.sin(t * 30) > 0 ? 1 : .2);
  // água subindo pelo tubo sifão
  SOBE.forEach((m, k) => { m.visible = E.sifao > .99 && E.aperta > .5; if (!m.visible) return; const q = (t * 1.2 + k / SOBE.length) % 1; m.position.set(0, .03 + q * .58, -.012); });
  // pessoa e balde
  PESSOA.visible = i <= 1; PESSOA.rotation.z = -.35 * E.pesado; BRACOS.rotation.z = -.9 * E.balde + .2; BALDE.rotation.z = E.balde * 1.6;
  // letras do rótulo acendem na palavra
  [['madeira', 0], ['liquidos', 1], ['equipamento', 2]].forEach(([w, k]) => { const s = i === 13 ? tAbs(13, w) - .35 : 1e9; const f = i === 13 ? cl((t - s) / .2) * (1 - .7 * cl((t - s - 1.8) / .3)) : 0;
    LUZ_ABC[k].material.opacity = f * (.45 + .2 * Math.sin(t * 8)); });
  // brilhos
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set((hs(k + 2) - .5) * .5, .1 + hs(k + 5) * .7, .15); m.scale.setScalar(Math.sin(f * Math.PI) * 1.3 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // seta da peça apresentada
  let alvo = null, esc = .05, rz = 0;
  if (i === 2 && L > .6) { alvo = V(.17, .3, .02); rz = -Math.PI / 2; }
  if (i === 4 && L > .62) { alvo = V(.15, .48, .02); rz = -Math.PI / 2; esc = .04; }
  if (i === 6 && L > .62) { alvo = V(.11, .8, 0); esc = .03; }
  if (i === 7 && L > .62) { alvo = V(.035, .76, .045); esc = .026; }
  if (i === 9 && L > .62) { alvo = V(-.075, .656, .04); rz = Math.PI / 2; esc = .022; }
  if (i === 10 && L > .62) { alvo = V(.13, .2, .0); rz = -Math.PI / 2; esc = .04; }
  SETA_P.visible = !!alvo; if (alvo) { const b = Math.abs(Math.sin(t * 5)) * esc * .3; SETA_P.position.copy(alvo).add(rz ? V(rz < 0 ? b : -b, 0, 0) : V(0, b, 0)); SETA_P.scale.setScalar(esc); SETA_P.rotation.set(0, 0, rz); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[3.7, 1.35, .95, .25], [4.9, 1.3, .9, -.2], [1.9, .75, .33, .2], [1.7, .6, .35, -.18], [1.55, .72, .4, .15], [2.6, .7, .32, -.25], [.8, .78, .64, .22], [.62, .74, .67, -.2],
  [1.45, .82, .5, .25], [.55, .7, .65, -.1], [1.7, .6, .35, .2], [2.9, 1.25, .72, .12], [3.3, 1.15, .7, -.2], [1.05, .42, .32, .05], [2.6, 1.0, .42, .3], [2.4, .9, .42, -.3]];
function fx(t, A) { }
