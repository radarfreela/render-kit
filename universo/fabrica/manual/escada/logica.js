// ---------- ESCADA ROLANTE · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS = [...Array(4)].map(() => { const g = seta(); MUNDO.add(g); return g; });
const VEL = .5;                                                             // velocidade da corrente (unidades por segundo)
const CCUM = [0]; for (let k = 1; k < CIMA.length; k++) CCUM.push(CCUM[k - 1] + CIMA[k].distanceTo(CIMA[k - 1]));
const CTOT = CCUM[CCUM.length - 1];
const noCima = s => { s = Math.max(0, Math.min(CTOT, s)); let k = 0; while (k < CCUM.length - 2 && CCUM[k + 1] < s) k++; const f = (s - CCUM[k]) / ((CCUM[k + 1] - CCUM[k]) || 1); return V(lerp(CIMA[k].x, CIMA[k + 1].x, f), lerp(CIMA[k].y, CIMA[k + 1].y, f)); };
const pisada = x => { const xc = Math.max(-XE, Math.min(XE, x + .17)); return yCima(xc) + OFS; };   // altura do degrau onde a pessoa pisa
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const t2 = T0[2] + (FIM[2] - T0[2]) * .3;
  const anda = t < t2 ? 0 : VEL * (t - t2) - VEL * .6 * (1 - Math.exp(-(t - t2) / .6));     // trajeto já percorrido pela corrente (arranque suave)
  const metal = i < 2 ? 0 : i === 2 ? seg(t, 2, .12, .3) : 1;
  const rodas = i < 2 ? 0 : i === 2 ? seg(t, 2, .3, .45) : 1;
  const trilho = i < 2 ? 0 : i === 2 ? seg(t, 2, .35, .55) : 1;
  const separa = i === 3 ? seg(t, 3, .1, .7) : i === 4 ? 1 - seg(t, 4, .15, .45) : 0;
  const corrente = i < 4 ? 0 : i === 4 ? seg(t, 4, .1, .4) : 1;
  const maq = i < 5 ? 0 : i === 5 ? seg(t, 5, .05, .32) : 1;
  const volta = i < 6 ? 0 : i === 6 ? seg(t, 6, 0, .15) : 1;               // degraus da volta (embaixo) aparecem
  const torto = i === 7 ? seg(t, 7, .12, .4) : i === 8 ? 1 - seg(t, 8, 0, .3) : 0;
  const pente = i < 11 ? 0 : i === 11 ? seg(t, 11, .05, .3) : 1;
  const corri = i < 13 ? 0 : i === 13 ? seg(t, 13, .05, .35) : 1;
  const fim = i >= 14 ? seg(t, 14, 0, .3) : 0;
  return { i, L, anda, metal, rodas, trilho, separa, corrente, maq, volta, torto, pente, corri, fim };
}
const brilha = (mat, f, t, cor = 0xff7a1a) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const FOCO = [0, .5, -.6, -.5, -1.4, 4.4, 0, .3, -.3, 3.4, 3.9, 3.75, .8, .6, 0, 0];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = eio((t - T0[i]) / 2.2); MUNDO.position.x = -lerp(k0, k1, i === 0 ? 1 : f); }
  const du0 = E.anda / LTOT;
  // degraus
  MAT_CONCRETO.opacity = 1;
  DEGRAUS.forEach((d, k) => { const sep = E.separa * (k % 3 === 0 ? -1.6 : k % 3 === 1 ? .9 : 0) * PASSO * (.6 + .4 * Math.sin(t * 1.3 + k)) / LTOT;
    const u = k * DU + du0 + sep, p = noLaco(u); let r = giroEm(p); const cima = Math.abs(r) < 1e-3;
    const dentro = p.x > XB + .25 && p.x < XT - .25 && cima;
    if (dentro) r += ANG * E.torto;
    d.g.position.set(p.x, p.y, 0); d.g.rotation.z = r;
    d.g.visible = cima ? (E.metal > .5 || (p.x > XB - .5 && p.x < XT + .5)) : E.volta > .5;
    d.conc.visible = E.metal < .5; d.pis.visible = d.esp.visible = d.borda.visible = E.metal >= .5; d.lados.forEach(l => l.visible = E.metal >= .5);
    d.rodas.forEach(m => m.visible = E.rodas > .5); d.eixo.visible = E.rodas > .5; });
  brilha(MAT_DEG, i === 2 && L > .72 ? 1 : 0, t, 0xffa21f); brilha(MAT_PISADA, i === 2 && L > .72 ? .6 : 0, t, 0xffa21f);
  // trilhos (na fala 8 e 9: o da frente azul, o de trás laranja)
  const duas = i === 8 && L > .2 || i === 9;
  [...TRILHO_F, ...TRILHO_T].forEach(m => m.visible = E.trilho > .5);
  if (duas) { MAT_TRF.color.setHex(0x2f7fd6); MAT_TRT.color.setHex(0xff8a1f); MAT_RODA_F.color.setHex(0x2f7fd6); MAT_RODA_T.color.setHex(0xff8a1f); brilha(MAT_TRF, .8, t, 0x2f7fd6); brilha(MAT_TRT, .8, t, 0xff7a1a); }
  else { MAT_TRF.color.setHex(0x4a5058); MAT_TRT.color.setHex(0x4a5058); MAT_RODA_F.color.setHex(0x2c3035); MAT_RODA_T.color.setHex(0x2c3035); brilha(MAT_TRF, i === 2 && L > .5 && L < .72 ? .8 : 0, t, 0xffa21f); brilha(MAT_TRT, i === 2 && L > .5 && L < .72 ? .8 : 0, t, 0xffa21f); }
  // corrente e elos andando
  CORR.forEach(m => m.visible = E.corrente > .01); RODA_BAIXO.visible = RODA_BAIXO2.visible = E.corrente > .01;
  const ne = Math.floor(NELO * cl(E.corrente));
  ELOS.forEach((m, j) => { const k = j % NELO; m.visible = E.corrente > .01 && k < ne; if (!m.visible) return; const u = k / NELO + du0, p = noLaco(u), q = noLaco(u + .002);
    m.position.set(p.x, p.y, j < NELO ? .47 : -.47); m.rotation.z = Math.atan2(q.y - p.y, q.x - p.x); });
  brilha(MAT_CORR, i === 4 && L > .7 ? 1 : 0, t, 0xffa21f); brilha(MAT_ELO, i === 4 && L > .7 ? 1 : 0, t, 0xffa21f);
  RODA_BAIXO.rotation.z = RODA_BAIXO2.rotation.z = -E.anda / (RC - .02);
  // máquina
  MAQ.visible = E.maq > .01; MAQ.position.y = (1 - ebk(E.maq)) * 3;
  RODAS_D.forEach(g => g.rotation.z = -E.anda / (RC - .02)); POLIA_M.rotation.z = -E.anda / .16;
  { const a = V(CT.x + .3 - .16, CT.y - 1.35, -.05), b = V(CT.x - .16, CT.y, -.05), c = V(CT.x + .3 + .16, CT.y - 1.35, -.05), d = V(CT.x + .16, CT.y, -.05); liga(CORREIA[0], a, b); liga(CORREIA[1], c, d); }
  brilha(MAT_RODA_D, i === 5 && L > .7 ? 1 : 0, t, 0xffa21f); brilha(MAT_MOTOR, i === 5 && L > .3 && L < .7 ? 1 : 0, t, 0x3aff7a);
  // pente
  [PENTE_C, PENTE_B].forEach(g => { g.visible = E.pente > .01; g.scale.setScalar(Math.max(.01, ebk(E.pente))); });
  brilha(MAT_PENTE, i === 11 && L > .55 ? 1 : 0, t, 0xffa21f);
  // corrimão + vidro
  CORRIMAO.forEach(m => m.visible = E.corri > .01); VIDROS.forEach(m => m.visible = E.corri > .01); MAT_VIDRO.opacity = .16 * E.corri;
  CORRIMAO.forEach(m => m.scale.y = 1);
  MARCAS.forEach((m, k) => { m.visible = E.corri > .5; if (!m.visible) return; const p = noCorri(k / 14 + E.anda / CLC[CLC.length - 1]); m.position.set(p.x, p.y, k < 14 ? .62 : -.62); });
  brilha(MAT_CORRI, i === 13 && L > .62 ? 1 : 0, t, 0xffa21f);
  // gente: sobe a pé (0 e 1), depois anda junto com os degraus
  SUOR.forEach(m => m.visible = false);
  GENTE.forEach((g, k) => { let s, vis = true, rz = 0;
    if (i <= 1) { const ta = t - T0[0], cans = i === 1 ? seg(t, 1, .15, .5) : 0; s = 3.0 + k * 1.55 + .33 * ta - .25 * (i === 1 ? (t - T0[1]) * seg(t, 1, .15, .5) : 0);
      rz = -.06 * Math.sin(ta * 6 + k) - cans * .25; if (i === 1 && L > .3 && k < 3) SUOR.slice(k * 2, k * 2 + 2).forEach((m, q) => { m.visible = true; const f = (t * 1.3 + q / 2 + k * .3) % 1; m.position.set(0, 0, 0); m.userData.k = k; m.userData.f = f; }); }
    else { const base = 3.0 + k * 1.55 + .33 * (T0[2] - T0[0]) - .25 * (FIM[1] - T0[1]) * .7; s = ((base + E.anda - 1) % (CTOT - 1.4)) + .7;
      if (i === 7) { s -= 1.2 * E.torto * (1 - k * .1); rz = .45 * E.torto + Math.sin(t * 9 + k) * .05 * E.torto; }
      if (i === 12 && k === 2) rz = Math.sin(t * 7) * .22 * seg(t, 12, .1, .3); }
    const p = noCima(s); const x = p.x; vis = x > -XE + .2 && x < XE - .35;
    if (i === 10 || i === 11) vis = vis && x < XE - 1.6;
    g.visible = vis && [0, 1, 7, 12, 13, 14, 15].includes(i); g.position.set(x - .1, pisada(x) - (i === 7 && x > XB && x < XT ? .1 * E.torto : 0), (k % 2 ? .18 : -.18)); g.rotation.set(0, Math.PI / 2 * 0, rz);
    SUOR.forEach(m => { if (m.visible && m.userData.k === k) m.position.set(g.position.x + (m.userData.f - .5) * .1, g.position.y + 1.75 - m.userData.f * .45, g.position.z + .3); }); });
  // pé no vão (10) e passando por cima do pente (11)
  TENIS.visible = i === 10 || i === 11; PERIGO.material.opacity = 0;
  if (i === 10) { const x = lerp(XE - 1.3, XE - .42, seg(t, 10, 0, .45)), preso = seg(t, 10, .45, .55);
    TENIS.position.set(x + Math.sin(t * 25) * .01 * preso, HS - .04 * preso, .2); TENIS.rotation.set(0, 0, -.25 * preso);
    MAT_TENIS.emissive.setHex(0xff1010); MAT_TENIS.emissiveIntensity = preso * (Math.sin(t * 10) > 0 ? .7 : .1); PERIGO.material.opacity = preso * (.35 + .2 * Math.sin(t * 9)); }
  if (i === 11) { const x = lerp(XE - .75, XE + .15, seg(t, 11, .25, .85)), sobe = cl((x - (XE - .45)) / .25); TENIS.position.set(x, HS + .07 * sobe, .2); TENIS.rotation.set(0, 0, 0); MAT_TENIS.emissiveIntensity = 0; }
  // setas
  SETAS.forEach(g => g.visible = false);
  const setF = (k, x, y, z, rz, s = .5) => { const g = SETAS[k]; g.visible = true; g.position.set(x, y, z); g.rotation.set(0, 0, rz); g.scale.setScalar(s); };
  if (i === 1 && L > .25) GENTE.slice(0, 3).forEach((g, k) => { if (g.visible) setF(k, g.position.x, g.position.y + 2.15 + Math.abs(Math.sin(t * 6 + k)) * .12, g.position.z, 0, .45); });
  if (i === 7 && L > .3) GENTE.slice(0, 3).forEach((g, k) => { if (g.visible) setF(k, g.position.x - .5, g.position.y + .8, g.position.z + .3, -Math.PI / 2 - ANG + Math.PI, .45); });
  if (i === 10 && L > .5) setF(0, XE - .42, HS + .75 + Math.abs(Math.sin(t * 6)) * .1, .2, 0, .35);
  if (i === 12 && L > .25) { const g = GENTE[2]; if (g.visible) setF(0, g.position.x, g.position.y + 2.2 + Math.abs(Math.sin(t * 6)) * .12, g.position.z, 0, .45); }
  if (i === 8 && L > .65) { const x = -.4, pf = V(x, yCima(x) - .08), pt = V(x - .35, yCima(x) - .08); setF(1, pf.x + .1, pf.y - .75, .7, Math.PI, .35); }
  // brilhos
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-4 + hs(k + 2) * 8, .5 + hs(k + 5) * 4, .8); m.scale.setScalar(Math.sin(f * Math.PI) * 1.5 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // seta da peça apresentada
  const xr = -.4;
  const alvo = i === 2 && L > .72 ? [V(0, yCima(0) + OFS + .9, .2), 0, .5] : i === 4 && L > .7 ? [V(-2.1, yCima(-1.5), .55), Math.PI / 2, .4]
    : i === 5 && L > .7 ? [V(CT.x - 1.2, CT.y, .6), Math.PI / 2, .45] : i === 8 && L > .65 ? [V(xr - .35, yCima(xr) + .75, .7), 0, .35]
    : i === 11 && L > .55 ? [V(XE - .35, HS + .65, .3), 0, .35] : i === 13 && L > .62 ? [V(0, yCima(0) + OFS + 1.6, .62), 0, .45] : null;
  SETA_P.visible = !!alvo; if (alvo) { const b = Math.abs(Math.sin(t * 5)) * .1; SETA_P.position.copy(alvo[0]).add(alvo[1] ? V(-b, 0, 0) : V(0, b, 0)); SETA_P.scale.setScalar(alvo[2]); SETA_P.rotation.set(0, 0, alvo[1]); }
  return { E };
}
const liga = (m, a, b) => { m.position.copy(a).add(b).multiplyScalar(.5); m.scale.set(1, Math.max(.001, a.distanceTo(b)), 1); m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); };
// [distância, altura da câmera, alvo y, giro]
const CAMK = [[13, 3.5, 2.0, .55], [9, 3.2, 2.2, .35], [6.5, 2.2, 1.2, .25], [6, 2.0, 1.0, .15], [6, 1.4, .5, .15], [5, 3.2, 2.1, .2], [22, 3, .8, .75], [8, 3, 1.8, .3],
  [4.5, 1.6, 1.0, .12], [5.5, 3.6, 2.6, .2], [3.2, 3.7, 3.1, .5], [2.4, 3.65, 3.0, .45], [7, 3.4, 2.4, .4], [7.5, 3.4, 2.4, .25], [15, 4.5, 1.8, .45], [17, 4.5, 1.8, -.5]];
function fx(t, A) { }
