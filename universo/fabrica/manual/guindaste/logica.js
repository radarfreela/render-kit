// ---------- GUINDASTE · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS = [...Array(4)].map(() => { const g = seta(); MUNDO.add(g); return g; });
const brilha = (mat, f, t, cor = 0xffa21f) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const XCH = 1.6, XPONTA = 7.2, YC = YT + LY - .08;               // palete no chão; ponta da lança; altura do carro
const _v = V(0, 0, 0);
function estado(t) {
  const i = fala(t), L = loc(t, i);
  // saco puxado à mão (0, 1)
  const saco = i === 0 ? lerp(.1, 3.2, seg(t, 0, 0, .95)) : i === 1 ? lerp(3.2, 3.5, seg(t, 1, 0, .25)) - 2.2 * seg(t, 1, .4, .85) : .1;
  const mastro = i < 2 ? 0 : i === 2 ? seg(t, 2, .05, .7) : 1;
  const lanca = i < 3 ? 0 : i === 3 ? seg(t, 3, .05, .4) : 1;
  const carroV = i >= 4;
  const tambor = i < 5 ? 0 : i === 5 ? seg(t, 5, 0, .15) : 1;
  const contra = i < 7 ? 0 : i === 7 ? seg(t, 7, .05, .3) : 1;
  const blocos = i < 7 ? 0 : i === 7 ? seg(t, 7, .3, .75) : 1;      // 0..1: os 4 blocos descem um a um
  // carro (x) e cabo (comprimento) — carga presa (preso) ou no chão
  let cx = 3.2, cabo = .6, preso = false, chaoX = XCH;
  if (i === 4) { cx = 4 + 2.6 * Math.sin(seg(t, 4, .1, 1) * Math.PI * 2); cabo = .6; }
  if (i === 5) { cx = lerp(4, XCH, seg(t, 5, .05, .25)); cabo = lerp(.6, 6.2, seg(t, 5, .25, .5)); if (L > .52) { preso = true; cabo = lerp(6.2, .5, seg(t, 5, .58, .98)); } }
  if (i === 6) { preso = true; cabo = .5; cx = lerp(XCH, XPONTA, seg(t, 6, .02, .4)); }
  if (i >= 7 && i <= 10) { preso = true; cabo = .5; cx = XPONTA; }
  if (i === 11) { cx = XPONTA; cabo = lerp(.5, 6.2, seg(t, 11, 0, .2)); preso = L < .2; chaoX = XPONTA; if (L > .45) { preso = true; cabo = 6.2 - .25 * seg(t, 11, .5, .65); } }
  if (i === 12) { cx = XPONTA; cabo = 6.2; preso = false; chaoX = XPONTA; }
  if (i >= 13) { const a = i === 13 ? seg(t, 13, 0, .35) : 1, b = i === 13 ? seg(t, 13, .35, .65) : 1, c = i === 13 ? seg(t, 13, .65, .85) : 1; cx = lerp(XPONTA, 4.7, b); cabo = lerp(6.2, .45, a) + .15 * c; preso = true; chaoX = XPONTA; }
  const extras = i < 11 ? 0 : i === 11 ? seg(t, 11, .2, .45) : i === 12 ? 1 : 0;
  // tombo / vento / peso demais
  let tomba = 0;
  if (i === 6) tomba = -.2 * seg(t, 6, .42, .8); if (i === 7) tomba = -.2 * (1 - seg(t, 7, .45, .8));
  if (i === 9) tomba = -.07 * Math.abs(Math.sin((t - T0[9]) * 2.6)) * seg(t, 9, .15, .3);
  if (i === 11) tomba = -.13 * seg(t, 11, .55, .85); if (i === 12) tomba = -.13 * (1 - seg(t, 12, 0, .25));
  const dobra = i === 11 ? -.05 * seg(t, 11, .55, .85) : i === 12 ? -.05 * (1 - seg(t, 12, 0, .25)) : 0;
  const balanco = i === 8 ? Math.sin((t - T0[8]) * 3) * .018 * (1 - L) : 0;
  const corte = i >= 10 && i <= 12 ? (i === 10 ? seg(t, 10, .05, .3) : 1) : 0;
  const lim = i === 12 ? seg(t, 12, .15, .55) : 0;              // barra do limitador
  const giro = i === 13 ? Math.sin(seg(t, 13, 0, 1) * Math.PI) * .25 : i === 14 ? -.3 * seg(t, 14, 0, 1) : 0;
  const andares = 10;
  const fim = i >= 13 ? seg(t, 13, .5, .8) : 0;
  return { i, L, saco, mastro, lanca, carroV, tambor, contra, blocos, cx, cabo, preso, chaoX, extras, tomba: tomba + balanco, dobra, corte, lim, giro, andares, fim };
}
// x da peça em foco (MUNDO desliza)
const FOCO = [2.4, 2.2, 2, 3.6, 3.6, 1.2, 3.8, -1.6, 2.6, 1.2, 0, 5.5, .55, 2.8, 2.2];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = eio((t - T0[i]) / 2.2); MUNDO.position.x = -lerp(k0, k1, i === 0 ? 1 : f); }
  // homem e saco (falas 0, 1)
  HOMEM.visible = SACO.visible = CORDA.visible = CORDA2.visible = VIGA.visible = ROLDANA.visible = i <= 1;
  SACO.position.y = Math.max(.16, E.saco); SACO.rotation.z = i === 1 ? Math.sin(t * 9) * .1 * seg(t, 1, .35, .5) : Math.sin(t * 3) * .05;
  H_BRACO.rotation.z = 1.1 + Math.sin(t * (i === 0 ? 6 : 11)) * (i === 0 ? .35 : .15); HOMEM.rotation.z = i === 1 ? .25 * seg(t, 1, .3, .6) : .08 * Math.sin(t * 6);
  { const top = V(PX0 - .75, TOPO + .5, .3), bot = V(SACO.position.x, SACO.position.y + .16, .3); CORDA.position.copy(top); CORDA.scale.y = top.y - bot.y; }
  SUOR.forEach((m, k) => { m.visible = i === 1 && L > .2; if (!m.visible) return; const q = (t * 1.3 + k / 6) % 1; m.position.set(PX0 + .3 + Math.cos(k * 2) * .18, TOPO + .85 - q * .6, .3 + Math.sin(k * 2) * .18); });
  // prédio
  ANDARES.forEach((g, k) => { g.visible = k < Math.ceil(E.andares); g.scale.y = k < Math.floor(E.andares) ? 1 : Math.max(.01, E.andares - k); });
  // guindaste
  GRUA.visible = E.mastro > .001;
  SEGS.forEach((g, k) => { const f = cl(E.mastro * NSEG - k); g.visible = f > 0; g.scale.y = Math.max(.01, ebk(f)); });
  brilha(AMAR, i === 2 && L > .72 ? 1 : 0, t);
  GIRA.visible = E.lanca > .001; LANCA.scale.x = Math.max(.01, ebk(E.lanca)); PICO.scale.y = Math.max(.01, E.lanca);
  brilha(MAT_L, i === 3 && L > .4 && L < .75 ? 1 : 0, t);
  CONTRA.visible = E.contra > .001; CONTRA.scale.x = Math.max(.01, ebk(E.contra));
  BLOCOS.forEach((b, k) => { const f = cl(E.blocos * 4 - k); b.visible = f > 0; b.position.y = b.userData.y0 + (1 - eo(f)) * 2.5; });
  brilha(MAT_CP, i === 7 && L > .7 ? 1 : 0, t);
  TAMBOR.visible = E.tambor > .001; TAMBOR.scale.setScalar(Math.max(.01, ebk(E.tambor))); TAMB.rotation.y = i === 5 ? (L < .5 ? t * 6 : -t * 6) : i === 11 || i === 13 ? t * 5 : 0;
  CARRO.visible = E.carroV; CARRO.position.x = E.cx; brilha(MAT_CARRO, i === 4 && L > .55 ? 1 : 0, t);
  CABO.scale.y = E.cabo; GANCHO.position.y = -E.cabo - .12;
  PIVO.rotation.z = E.tomba; GIRA.rotation.y = E.giro; LANCA.rotation.z = E.dobra;
  // carga: presa no gancho ou parada no chão
  CARGA.visible = i >= 5;
  if (E.preso) { GANCHO.getWorldPosition(_v); MUNDO.worldToLocal(_v); CARGA.position.set(_v.x, _v.y - .85, _v.z); CARGA.rotation.set(0, 0, Math.sin(t * 2.2) * .04); }
  else { CARGA.position.set(E.chaoX, 0, 0); CARGA.rotation.set(0, 0, 0); }
  CINTA.forEach(c => c.visible = E.preso);
  EXTRAS.forEach((g, k) => { const f = cl(E.extras * 4 - k); g.visible = f > 0 && i >= 11 && i <= 12; g.position.y = .25 + k * .28 + (1 - eo(f)) * 3; g.position.x = 0; });
  if (i >= 11 && i <= 12) EXTRAS.forEach((g, k) => g.position.y -= 0);
  // corte da fundação
  CORTE.visible = E.corte < .5; FUND.visible = E.corte > .01; brilha(MAT_FUND, i === 10 && L > .55 ? 1 : 0, t);
  PARAF.forEach(p => p.scale.y = i >= 10 && i <= 12 ? 3.2 : 1); PARAF.forEach(p => p.position.y = i >= 10 && i <= 12 ? -.65 : -.1);
  // limitador
  BARRA.scale.x = Math.max(.02, i === 12 ? lerp(.3, 1, E.lim) : .35); MAT_BARRA.color.setHex(E.lim > .78 ? 0xff3a3a : E.lim > .45 ? 0xffc21a : 0x3ad16a); MAT_BARRA.emissive.copy(MAT_BARRA.color);
  const pisca = i === 12 && E.lim > .78 ? (Math.sin(t * 14) > 0 ? 1 : 0) : 0; MAT_LAMP.emissiveIntensity = pisca * 2.2; LUZ_LAMP.intensity = pisca * 6;
  // vento (9, 10), poeira (6, 7, 11), brilhos (13)
  VENTO.forEach((m, k) => { m.visible = i === 9 || (i === 10 && L < .5); if (!m.visible) return; const q = (t * .9 + k / 36) % 1; m.position.set(-9 + q * 18, .5 + hs(k) * 8, -2 + hs(k + 5) * 4); m.material.opacity = .7 * Math.sin(q * Math.PI); });
  POEIRA.forEach((m, k) => { m.visible = (i === 7 && L > .3 && L < .85) || (i === 9 && L > .2) || (i === 6 && L > .6); if (!m.visible) return; const q = (t * 1.1 + k / 24) % 1;
    const bx = i === 7 ? -2.2 : 0, by = i === 7 ? YT - .2 : .1; m.position.set(bx + Math.cos(k * 2.3) * q * 1.2, by + q * .5, Math.sin(k * 2.3) * q * 1.2); m.scale.setScalar(.5 + q * 1.5); m.material.opacity = .45 * (1 - q); });
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-2 + hs(k + 2) * 10, 1 + hs(k + 5) * 7, -2 + hs(k + 7) * 4); m.scale.setScalar(Math.sin(f * Math.PI) * 1.6 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // setas de força: 1 (saco escorrega), 6/11 (tomba), 8 (equilíbrio)
  SETAS.forEach((g, k) => { g.visible = false; g.rotation.set(0, 0, 0); g.scale.setScalar(.7); const q = Math.abs(Math.sin(t * 5 + k)) * .12;
    if (i === 1 && L > .4 && k < 2) { g.visible = true; g.position.set(SACO.position.x + (k ? .35 : -.35), SACO.position.y + .9 + q, .3); }
    if ((i === 6 && L > .45 || i === 11 && L > .55) && k < 2) { g.visible = true; g.scale.setScalar(1); g.position.set(XPONTA + .4 + k * .6, YT + 1.4 + q, 0); }
    if (i === 8 && k < 2) { g.visible = true; g.scale.setScalar(.9); g.position.set(k ? -2.25 : CARGA.position.x, k ? YT + 1.1 + q : CARGA.position.y + 1.9 + q, 0); } });
  const alvo = i === 2 && L > .72 ? V(-.55, 4.2, .3) : i === 3 && L > .4 && L < .75 ? V(4.6, YT + 1.25, 0) : i === 4 && L > .55 ? V(E.cx, YC + .85, 0) : i === 7 && L > .7 ? V(-2.25, YT + 1.15, 0)
    : i === 10 && L > .55 ? V(1.25, .15, .4) : i === 12 && L > .55 ? V(.55 + .42, YT - .13, .7) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .1, 0)); SETA_P.scale.setScalar(i === 12 ? .32 : i === 2 ? .8 : .7); SETA_P.rotation.set(0, 0, i === 12 ? -Math.PI / 2 : i === 2 ? -Math.PI / 2 : 0); }
  if (i === 2 && alvo) SETA_P.position.x = -.85;
  return { E };
}
// [distância, altura da câmera, alvo y, giro]
const CAMK = [[11, 4, 3.5, -.12], [8, 5.2, 4.2, -.3], [17, 4, 3.8, .35], [22, 8, 6.2, .15], [9, 7.6, 6.9, .35], [17, 4, 3.8, .7], [21, 5, 4.2, .25], [14, 9, 6.4, .5],
  [22, 6, 4.4, -.25], [18, 3, 3.4, -.7], [7, 1.4, -.5, .35], [18, 3.5, 3.4, .15], [3.4, 6.95, 6.85, .12], [20, 6.5, 4.3, .8], [24, 8, 4.2, -.5]];
function fx(t, A) { }
