// ---------- TERREMOTO · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS_F = [...Array(6)].map(() => { const g = seta(); MUNDO.add(g); return g; });
const nome = (i, p) => tAbs(i, p) - .15;
// qual cenário aparece: bloco (corte da terra), globo inteiro ou globo cortado
function modo(t) { const i = fala(t); if (i === 0) return loc(t, 0) < .45 ? 'bloco' : 'corte'; if (i === 1 || i === 2 || i === 11 || i === 12 || i === 14) return 'globo'; return 'bloco'; }
const inicioModo = t => { let a = t; while (a > 0 && modo(a - .05) === modo(t)) a -= .05; return a; };
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const empurra = i === 3 ? seg(t, 3, .05, .35) : i === 5 ? 1 : i === 4 ? .6 : 0;
  const flex = i === 5 ? seg(t, 5, .05, .95) : i === 6 ? 1 - seg(t, 6, .42, .5) : 0;
  const salto = i < 6 ? 0 : i === 6 ? seg(t, 6, .42, .52) : i >= 9 ? 0 : 1;
  const tremor = i === 6 ? seg(t, 6, .42, .5) * (1 - seg(t, 6, .9, 1)) * .5 : i === 7 ? 1 - seg(t, 7, .85, 1) * .7 : i === 8 ? .15 * (1 - L) : i === 9 ? seg(t, 9, .3, .45) * (1 - seg(t, 9, .7, 1)) * .6 : 0;
  const ondas = i === 7 ? seg(t, 7, 0, .1) : i === 9 ? seg(t, 9, .3, .4) * (1 - seg(t, 9, .85, 1)) : 0;
  const hipo = i === 8 ? seg(t, 8, .05, .2) : 0, epi = i === 8 ? seg(t, 8, .55, .75) : 0;
  const mar = i === 9 || i === 10 ? 1 : 0, domo = i === 9 ? seg(t, 9, .35, .7) : i === 10 ? 1 : 0, onda = i === 10 ? seg(t, 10, .05, .75) : 0;
  const sa = i === 11 ? seg(t, 11, 0, .7) : i === 12 ? 1 : 0;
  const fim = i >= 13 ? seg(t, 13, .2, .6) : 0;
  return { i, L, empurra, flex, salto, tremor, ondas, hipo, epi, mar, domo, onda, sa, fim };
}
const FOCO = [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [.7, 0], [0, 0], [0, 0], [0, 0], [0, 0]];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L, md = modo(t), ap = eio((t - inicioModo(t)) / .45);
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.set(-lerp(k0[0], k1[0], f) + E.tremor * Math.sin(t * 47) * .06, E.tremor * Math.sin(t * 61) * .05, 0); }
  BLOCO.visible = md === 'bloco'; GLOBO.visible = AURA.visible = md === 'globo'; GCORTE.visible = md === 'corte'; DEDO.visible = i === 2;
  const esp = md !== 'bloco'; CEU_ESP.visible = esp; CEU_DIA.visible = !esp; NUVENS.forEach(n => n.visible = !esp); S.background.setHex(esp ? 0x08102a : 0xa8d4f2); S.fog.color.setHex(esp ? 0x08102a : 0xd8e8f2);
  const sc = .82 + .18 * ap; BLOCO.scale.setScalar(sc); GLOBO.scale.setScalar(sc * .72); AURA.scale.setScalar(sc * .72); GCORTE.scale.setScalar(sc * .72);
  // ---- globo ----
  if (md === 'globo') { MAT_GLOBO.map = MAT_GLOBO.emissiveMap = i >= 11 ? TEX_G2 : TEX_G; MAT_GLOBO.needsUpdate = true;
    const alvoY = -.05, alvoX = -.32; let ry = -.9 + t * .06, rx = .15;
    if (i >= 11) { const f = eio(E.sa); ry = lerp(-.9 + T0[11] * .06, alvoY, f) + (i === 14 ? (t - T0[14]) * .2 : 0); rx = lerp(.15, alvoX, f); }
    GLOBO.rotation.set(rx, ry, 0); MAT_GLOBO.emissiveIntensity = .12 + (i === 1 || i === 12 ? .25 + .2 * Math.sin(t * 6) : 0); }
  if (md === 'corte') { GCORTE.rotation.set(.05, Math.sin(t * .4) * .12, 0); }
  // unha crescendo
  if (i === 2) { DEDO.position.set(.9, -2.2, 2.6); DEDO.rotation.set(.35, -.35, 0); const g = .3 + 1.1 * seg(t, 2, .25, .95); DEDO.ponta.scale.x = g; DEDO.ponta.position.x = .85 + .1 * g; }
  // ---- bloco: flexão, salto, cidade ----
  if (md === 'bloco') {
    FLEX = .32 * eio(E.flex) * (1 + .04 * Math.sin(t * 9) * E.flex); SALTO = .22 * eio(E.salto); deforma();
    const quente = i === 5 ? E.flex : i === 6 ? 1 - seg(t, 6, .42, .6) : 0; PL.material.emissiveIntensity = PR.material.emissiveIntensity = quente * (.25 + .15 * Math.sin(t * 8));
    MAT_FALHA_LUZ.opacity = i === 4 && t > nome(4, 'falha') ? .75 + .25 * Math.sin(t * 7) : i === 3 && L > .3 ? .35 * (.5 + .5 * Math.sin(t * 10)) : i === 6 ? (seg(t, 6, .4, .45) - seg(t, 6, .5, .7)) : 0;
    MAT_FALHA_LUZ.color.setHex(i === 3 ? 0xff3a1a : i === 6 ? 0xffffff : 0xffd21f);
    const cidade = !E.mar; PREDIOS.forEach((m, k) => { m.visible = cidade; m.position.y = sup(m.x0); m.rotation.z = E.tremor * Math.sin(t * 38 + k * 1.7) * .14; m.rotation.x = E.tremor * Math.sin(t * 31 + k) * .06; });
    ARVORES.forEach((g, k) => { g.visible = cidade; g.position.y = sup(g.position.x); g.rotation.z = E.tremor * Math.sin(t * 40 + k) * .2; });
    RUA.visible = cidade;
    CARROS.forEach((m, k) => { m.visible = cidade; const dir = k % 2 ? -1 : 1, vel = E.tremor > .2 ? .1 : .7; const x = (((t * vel + k * 1.3) % (LP * 2)) + LP * 2) % (LP * 2) - LP; m.position.x = dir * x; m.position.y = sup(m.position.x) + .045; });
    PASSAROS.forEach((g, k) => { g.visible = i === 0 || i === 13; const q = ((t * .25 + k * .2) % 1); g.position.set(lerp(-3, 3, q), 1.6 + hs(k) * .5 + Math.sin(t * 2 + k) * .05, -1 - hs(k + 4)); g.children.forEach((a, s) => a.rotation.z = (s ? -1 : 1) * (.2 + .4 * Math.sin(t * 12 + k))); });
    ONDAS.forEach((m, k) => { const q = (t * .55 + k / ONDAS.length) % 1; m.visible = E.ondas > .01; m.position.set(0, E.mar ? -.6 : -1.35, .04); m.scale.setScalar(.2 + q * 3.4); m.material.opacity = E.ondas * (1 - q) * .9; });
    HIPO.visible = E.hipo > .01; HIPO.scale.setScalar(Math.max(.01, ebk(E.hipo)) * (1 + .15 * Math.sin(t * 8))); HIPO.rotation.y = t * 2;
    MAT_TRACO.opacity = E.epi; TRACOS.forEach((m, k) => m.visible = E.epi > .01 && k / TRACOS.length < E.epi * 1.3);
    EPI.visible = E.epi > .5; EPI.position.y = sup(0) + .9 * (1 - eio(seg(t, 8, .65, .8))) + Math.abs(Math.sin(t * 4)) * .04;
    // mar: domo sobre a falha e onda correndo até a praia
    MAR.visible = PRAIA.visible = E.mar > 0;
    if (MAR.visible) { const p = MAR.geometry.attributes.position, b = MAR.base, xw = lerp(0, LP - 1.25, eio(E.onda));
      for (let k = 0; k < p.count; k++) { const x = b[k * 3], y = b[k * 3 + 1]; if (y < .4) { p.setY(k, y); continue; }
        let h = .3 * eio(E.domo) * Math.exp(-((x / .55) ** 2)) * (1 - E.onda) + (E.onda > 0 ? .42 * Math.exp(-(((x - xw) / .3) ** 2)) * (1 - seg(t, 10, .8, 1)) + .15 * Math.exp(-(((x + xw * .8) / .35) ** 2)) : 0);
        h += .02 * Math.sin(x * 9 + t * 3); p.setY(k, y + h); } p.needsUpdate = true; MAR.geometry.computeVertexNormals(); }
    RESPINGOS.forEach((m, k) => { const q = seg(t, 10, .68, 1); m.visible = i === 10 && q > 0 && q < 1; if (!m.visible) return; const a = hs(k) * Math.PI, v = .8 + hs(k + 2) * 1.2;
      m.position.set(LP - 1.15 + Math.cos(a) * .3 * q * v, .7 + Math.sin(a) * v * q - 1.6 * q * q, -hs(k + 3) * DP * .9); });
    PRAIA.children.forEach(c => { if (c.type === 'Group') c.rotation.z = i === 10 ? -.25 * seg(t, 10, .7, .85) * (1 - seg(t, 10, .9, 1)) : 0; });
  }
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set((hs(k + 2) - .5) * 6, -1 + hs(k + 5) * 4, 2.5); m.scale.setScalar(Math.sin(f * Math.PI) * 2 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // setas de força
  SETAS_F.forEach(g => { g.visible = false; g.rotation.set(0, 0, 0); });
  const S2 = (k, x, y, z, esc, rz = 0) => { const g = SETAS_F[k]; g.visible = true; g.scale.setScalar(esc); g.position.set(x, y, z); g.rotation.set(0, 0, rz); };
  if (md === 'bloco' && E.empurra > .01 && i !== 4) { const d = ((t * 1.2) % 1) * .4; S2(0, -LP + .2 + d, -1.1, .3, .7, Math.PI / 2); S2(1, LP - .2 - d, -1.1, .3, .7, -Math.PI / 2); }
  if (md === 'globo' && i === 2) [0, 1, 2].forEach(k => S2(k, -1 + k * .9 + ((t * .15 + k * .3) % 1) * .25, .45 - k * .4, RG * .72 + .3, .35, k % 2 ? Math.PI / 2 : -Math.PI / 2));
  // seta da peça apresentada
  let alvo = null, esc = .8, rz = 0;
  if (i === 1 && t > nome(1, 'placas')) alvo = V(-.3, .3, RG * .72 + .15), esc = .45;
  if (i === 4 && t > nome(4, 'falha')) alvo = V(0, .25, .2);
  if (i === 8 && E.epi < .5) alvo = V(0, -1.05, .2), esc = .6;
  if (i === 10 && t > nome(10, 'tsunami')) alvo = V(LP - 1.3, 1.1, -.3);
  if ((i === 11 && L > .5) || i === 12) alvo = V(.3, .25, RG * .72 + .1), esc = .45;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .15, 0)); SETA_P.scale.setScalar(esc); SETA_P.rotation.set(0, 0, rz); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[10.5, 2.2, -.2, .28], [11.5, .3, 0, 0], [12.5, .2, -.5, .12], [15, 1.2, -1.1, .2], [8.5, -.4, -1.1, .08], [9.5, .4, -.8, .18], [11, .8, -.8, .1], [15, 2.2, -.6, .3],
  [9.5, -.2, -.7, .05], [14, 2.6, -.3, .35], [11, 2.2, .1, .3], [11, 0, 0, 0], [9.5, 0, 0, 0], [13, 3.2, -.3, -.3], [13, .6, 0, .2]];
function fx(t, A) { }
