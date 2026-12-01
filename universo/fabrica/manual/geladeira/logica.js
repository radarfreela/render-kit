// ---------- GELADEIRA · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const JANELA = [null, null, null, [0, U_EVAP], [0, U_SUC], [0, (U_SUC + U_DESC) / 2], [0, U_DESC], [0, U_COND], [0, U_COND], [0, 1], [0, 1], [0, 1], [0, 1], [0, 1], [0, 1]];
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const gel = i < 3 ? 0 : i === 3 ? seg(t, 3, 0, .18) : 1;
  const evap = i < 3 ? 0 : i === 3 ? seg(t, 3, .08, .4) : 1, suc = i < 4 ? 0 : i === 4 ? seg(t, 4, .05, .35) : 1;
  const comp = i < 5 ? 0 : i === 5 ? seg(t, 5, .05, .3) : 1, desc = i < 5 ? 0 : i === 5 ? seg(t, 5, .3, .6) : 1;
  const cond = i < 7 ? 0 : i === 7 ? seg(t, 7, .05, .35) : 1, cap = i < 9 ? 0 : i === 9 ? seg(t, 9, .05, .35) : 1;
  const termo = i < 12 ? 0 : i === 12 ? seg(t, 12, .05, .3) : 1;
  let roda = i >= 5 ? 1 : 0; if (i === 11) roda = 1.8; if (i === 12) roda = 1.6 * (1 - seg(t, 12, .55, .65)) + .0; if (i >= 13) roda = 1;
  const gasOn = i >= 3 ? (i === 3 ? seg(t, 3, .35, .45) : 1) : 0;
  const congela = i === 11 ? seg(t, 11, .2, .5) : i === 12 ? 1 - seg(t, 12, .6, .9) : 0;
  const conta = i === 11 ? seg(t, 11, .5, .62) : 0, barra = i === 11 ? seg(t, 11, .6, .95) : 0;
  const iso = i <= 1 ? 1 : 0, derrete = i === 1 ? seg(t, 1, .05, .55) : i === 2 ? 1 : 0, saco = i === 1 ? seg(t, 1, .62, .8) : i === 2 ? 1 : 0;
  const spray = i === 2 ? 1 : 0, borrifa = i === 2 && L > .18 && L < .6 ? 1 : 0, gela = i === 2 ? seg(t, 2, .3, .55) : 0;
  const quenteComida = i === 4 ? seg(t, 4, .3, .7) : 0;
  const fim = i >= 13 ? seg(t, 13, .15, .4) : 0;
  return { i, L, gel, evap, suc, comp, desc, cond, cap, termo, roda, gasOn, congela, conta, barra, iso, derrete, saco, spray, borrifa, gela, quenteComida, fim };
}
const brilha = (mat, f, t, cor = 0xffa21f) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const FOCO = [-1.25, -1.25, -1.1, 0, 0, .3, .2, .3, .3, .3, .05, -.2, 0, 0, 0];
const C_AZUL = new THREE.Color(0x3aa0ff), C_LARANJA = new THREE.Color(0xffa04a), C_VERM = new THREE.Color(0xff2a10), C_AMAR = new THREE.Color(0xffd27a);
const corU = (u, c) => { if (u < U_EVAP) return c.copy(C_AZUL).lerp(C_LARANJA, (u / U_EVAP) ** 2); if (u < U_SUC - .005) return c.copy(C_LARANJA);
  if (u < U_DESC) return c.copy(C_VERM); if (u < U_COND) return c.copy(C_VERM).lerp(C_AMAR, (u - U_DESC) / (U_COND - U_DESC)); return c.copy(C_AMAR).lerp(C_AZUL, cl((u - U_COND) / (1 - U_COND) * 1.3)); };
const faixa = (m, f) => { m.visible = f > .01; m.geometry.setDrawRange(0, Math.floor(cl(f) * m.geometry.index.count / 3) * 3); };
let fase = 0, tAnt = 0;
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.x = -lerp(k0, k1, f); }
  // geladeira e peças do circuito
  GEL.visible = E.gel > .01; GEL.position.y = (1 - ebk(E.gel)) * -1.8;
  faixa(T_EVAP, E.evap); faixa(T_SUC, E.suc); faixa(T_DESC, E.desc); faixa(T_COND, E.cond); faixa(T_CAP, E.cap); faixa(FIO_T, E.termo);
  GRADE.forEach((m, k) => { m.visible = E.cond > .3; m.scale.y = Math.max(.01, cl(E.cond * 1.4 - .3)); });
  COMPR.visible = E.comp > .01; COMPR.scale.setScalar(Math.max(.01, ebk(E.comp))); const vib = E.roda * (i === 11 ? 1.8 : 1); COMPR.position.set(COMP.x + Math.sin(t * 47) * .004 * vib, COMP.y + Math.abs(Math.sin(t * 39)) * .004 * vib, COMP.z);
  TERMO.visible = E.termo > .01; TERMO.scale.setScalar(Math.max(.01, ebk(E.termo))); TERMO.children[1].rotation.y = i === 12 ? seg(t, 12, .4, .55) * 1.5 : 0;
  brilha(MAT_EVAP, i === 3 && L > .62 ? 1 : 0, t, 0x6ad2ff); brilha(MAT_COMP, i === 5 && L > .45 ? 1 : 0, t); brilha(MAT_COND, i === 7 && L > .55 ? 1 : 0, t); brilha(MAT_CAP, i === 9 && L > .6 ? 1.4 : 0, t, 0xffd27a); brilha(MAT_TERMO, i === 12 ? (L > .62 ? 1 : 0) : 0, t, 0xffd21f);
  if (i === 11 || (i === 12 && L < .6)) { MAT_COMP.emissive.setHex(0xff2a10); MAT_COMP.emissiveIntensity = .5 + .3 * Math.sin(t * 9); }
  // comida: esquenta (4), congela (11)
  MAT_COMIDA.forEach(m => { m.emissive.setHex(E.congela > .01 ? 0xcfefff : 0xff3a10); m.emissiveIntensity = E.congela > .01 ? .7 * E.congela : .35 * E.quenteComida; });
  // gás correndo no circuito
  fase += (t - tAnt > 0 && t - tAnt < .5 ? t - tAnt : 0) * .06 * E.roda + (i >= 3 && i <= 4 ? (t - tAnt > 0 && t - tAnt < .5 ? t - tAnt : 0) * .05 : 0); tAnt = t;
  const jan = JANELA[i] || null;
  GAS.forEach((m, k) => { m.visible = !!jan && E.gasOn > .1 && E.gel > .9; if (!m.visible) return; const sp = i <= 4 ? t * .05 : (i >= 5 ? t * .06 * (i === 11 ? 1.8 : 1) : 0);
    const parado = i === 12 && L > .6 ? (T0[12] + (FIM[12] - T0[12]) * .6) * .06 * 1.6 : null;
    let f = ((k / GAS.length) + (parado !== null ? parado : sp)) % 1; if (i === 8) f = Math.min(f, .985);
    const u = jan[0] + f * (jan[1] - jan[0]); if (i === 3 && u > U_EVAP * E.evap) { m.visible = false; return; }
    m.position.copy(no(LOOP, u)).add(GEL.position); corU(u, m.material.color); if (i === 4 && u < U_EVAP) m.material.color.lerp(C_LARANJA, .5); m.scale.setScalar(i === 8 && u > U_COND - .08 ? 1.5 : 1); });
  // calor: da comida para o evaporador (3); do condensador para o ar (6–7, 10)
  CALOR.forEach((m, k) => { m.visible = false; const q = (t * .45 + k / CALOR.length) % 1;
    if (i === 3 && L > .45 && E.gel > .9) { m.visible = true; const c = COMIDA[k % COMIDA.length].position; m.position.lerpVectors(c, V(c.x * .5, 1.45, -.62), q).add(V(Math.sin(t * 3 + k) * .02, 0, 0)).add(GEL.position); m.material.opacity = .85 * Math.sin(q * Math.PI); m.scale.setScalar(1); return; }
    if ((i === 6 && L > .4) || i === 7 || i === 10 || i === 13) { m.visible = true; const y = .45 + hs(k) * 1.15, z = -.1 - hs(k + 3) * .52; m.position.set(.46 + q * .5, y + q * .25 + Math.sin(t * 4 + k) * .03, z); m.material.opacity = .8 * (1 - q); m.scale.setScalar(1 + q * 1.5); } });
  // isopor: gelo derrete, água sobe, chega saco novo
  ISOPOR.visible = i <= 2; GELOS.forEach((m, k) => { const s = Math.max(.05, 1 - E.derrete * (.7 + hs(k) * .3)); m.scale.setScalar(s); });
  { const ha = .02 + .14 * E.derrete; AGUA_ISO.scale.y = ha; AGUA_ISO.position.y = .04 + ha / 2; }
  SACO.visible = (i === 1 && L > .6) || i === 2; SACO.position.set(0, .2 + (1 - eo(E.saco)) * 1.2, -.25); SACO.rotation.z = (1 - E.saco) * .8;
  // spray gelando a mão
  SPRAY.visible = MAO.visible = E.spray > 0; SPRAY.children[2].position.y = .15 - (E.borrifa ? .008 : 0);
  MAT_MAO.emissive.setHex(0x6ac8ff); MAT_MAO.emissiveIntensity = .7 * E.gela;
  NUVEM.forEach((m, k) => { m.visible = !!E.borrifa; if (!m.visible) return; const q = (t * 1.4 + k / NUVEM.length) % 1; m.position.set(lerp(-1.23, -.96, q), 1.1 - q * .1 + Math.sin(k * 3) * .03 * q, -.2 + Math.cos(k * 5) * .04 * q); m.scale.setScalar(.6 + q * 1.6); m.material.opacity = .8 * (1 - q * .6); });
  // conta de luz
  CONTA.visible = E.conta > .01; CONTA.scale.setScalar(Math.max(.01, ebk(E.conta)) * (1 + .25 * E.barra)); CONTA.rotation.z = Math.sin(t * 3) * .05; { const hb = .02 + .2 * E.barra; BARRA.scale.y = hb; BARRA.position.y = -.16 + hb / 2; }
  // brilhos
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-.4 + hs(k + 2) * .9, .2 + hs(k + 5) * 1.6, .1); m.scale.setScalar(Math.sin(f * Math.PI) * 1.3 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // seta da peça apresentada
  let alvo = null, esc = .07, rz = 0;
  if (i === 2 && L > .6) { alvo = V(-1.25, 1.22, -.2); }
  if (i === 3 && L > .6) { alvo = V(-.02, 1.75, -.6); esc = .06; }
  if (i === 5 && L > .45) { alvo = V(.5, .42, -.35); esc = .08; }
  if (i === 7 && L > .55) { alvo = V(.66, 1.05, -.12); rz = -Math.PI / 2; esc = .1; }
  if (i === 9 && L > .6) { alvo = V(.56, 1.05, -.45); rz = -Math.PI / 2; esc = .07; }
  if (i === 12 && L > .6) { alvo = V(-.24, 1.24, -.55); rz = Math.PI / 2; esc = .05; }
  SETA_P.visible = !!alvo; if (alvo) { const b = Math.abs(Math.sin(t * 5)) * esc * .3; SETA_P.position.copy(alvo).add(rz ? V(rz < 0 ? b : -b, 0, 0) : V(0, b, 0)); SETA_P.scale.setScalar(esc); SETA_P.rotation.set(0, 0, rz); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[1.35, .8, .24, .3], [1.3, .75, .22, -.2], [1.3, 1.05, .98, .15], [2.5, 1.5, 1.15, .25], [2.7, 1.2, 1.0, -.2], [1.5, .6, .35, .35], [3.2, 1.05, .9, .6],
  [2.8, 1.1, 1.0, .95], [2.4, .9, .8, .75], [2.4, 1.2, 1.0, .85], [3.8, 1.3, .9, .45], [3.6, 1.15, .85, .15], [1.9, 1.3, 1.1, -.15], [4.0, 1.4, .9, .35], [3.8, 1.3, .9, -.25]];
function fx(t, A) { }
