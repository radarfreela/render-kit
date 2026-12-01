// ---------- CORAÇÃO · animação fala a fala ----------
const SETAS = [...Array(3)].map(() => { const g = seta(); MUNDO.add(g); g.scale.setScalar(.45); return g; });
const SETA_P = seta(); MUNDO.add(SETA_P);
const caminho = pts => { const L = [0]; for (let k = 1; k < pts.length; k++) L.push(L[k - 1] + pts[k].distanceTo(pts[k - 1])); return { pts, L, tot: L[L.length - 1] }; };
const no = (c, q) => { const d = cl(q) * c.tot; let k = 1; while (k < c.L.length - 1 && c.L[k] < d) k++; const f = (d - c.L[k - 1]) / ((c.L[k] - c.L[k - 1]) || 1); return new THREE.Vector3().lerpVectors(c.pts[k - 1], c.pts[k], cl(f)); };
const cen = k => V(CAMARAS[k][0], CAMARAS[k][1], -.6);
const F_AORTA = caminho([cen('LV'), V(.55, -.2, -.5), ...C_AORTA.getPoints(30)]);
const F_CAVA = caminho([...C_CAVA_S.getPoints(20), cen('RA'), V(-.95, .22, -.5), cen('RV')]);
const F_PULM = caminho([cen('RV'), ...C_PULM.getPoints(30), V(4.0, 1.4, -.8), V(4.4, .3, -.8), ...C_VPULM.getPoints(20), cen('LA'), V(1.0, .5, -.5), cen('LV')]);
const Q_PULMAO = (() => { let q = 0; for (let u = 0; u < 1; u += .005) if (no(F_PULM, u).x > 3.9) { q = u; break; } return q; })();
const F_CORPO = VASOS_CORPO.map(c => caminho([...C_AORTA.getPoints(10).slice(0, 4), ...c.getPoints(30)]));
const F_VOLTA = VASOS_CORPO.map(c => caminho([...c.getPoints(30).reverse().map(p => p.clone().add(V(.28, 0, -.2))), ...C_CAVA_S.getPoints(10).slice(-3), cen('RA')]));
const F_REFLUXO = caminho([cen('LV'), V(1.0, .5, -.5), cen('LA')]);
const C_ART = new THREE.Color(0xe8313a), C_VEN = new THREE.Color(0x5a4ab8);
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const fase = (t * 1.15) % 1, sis = Math.sin(cl((fase - .2) / .3) * Math.PI), atr = Math.sin(cl(fase / .15) * Math.PI);
  const cor = i < 1 ? .35 : i === 1 ? lerp(.35, 1, seg(t, 1, .05, .4)) : 1;
  const corpo = i === 0 ? 1 : i === 1 ? 1 - seg(t, 1, 0, .5) : i === 3 ? seg(t, 3, 0, .3) * (1 - seg(t, 3, .8, 1)) : i >= 14 ? seg(t, 14, 0, .4) : 0;
  const mao = i === 1 ? seg(t, 1, .5, .7) : i === 2 ? 1 - seg(t, 2, 0, .2) : 0;
  const pulmoes = i < 4 ? 0 : i === 4 ? seg(t, 4, .05, .3) : 1;
  const valv = i < 10 ? 0 : i === 10 ? seg(t, 10, .05, .25) : 1;
  const no = i < 12 ? 0 : i === 12 ? seg(t, 12, .05, .3) : 1;
  const fios = i === 13 ? 1 : i >= 14 ? 1 : 0;
  const fim = i >= 14 ? seg(t, 14, 0, .3) : 0;
  return { i, L, fase, sis, atr, cor, corpo, mao, pulmoes, valv, no, fios, fim };
}
const FOCO = [0, 2.1, 0, 0, 0, .3, 0, 0, 0, .9, 0, 0, -1.0, 0, 0, 0];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = eio((t - T0[i]) / 2.2); MUNDO.position.x = -lerp(k0, k1, i === 0 ? 1 : f); }
  HEMACIAS.forEach((m, k) => { const u = m.userData; m.position.set(((u.x + t * u.v + 30) % 60) - 30, u.y + Math.sin(t * .4 + k) * .6, u.z); m.rotation.set(t * .3 + k, t * .2, 0); });
  // corpo
  CORPO.visible = E.corpo > .01; MAT_CORPO.opacity = .1 * E.corpo; MAT_ART.opacity = MAT_VEIA.opacity = 1;
  CORPO.children.forEach(c => { if (c.material === MAT_ART || c.material === MAT_VEIA) c.visible = E.corpo > .3; });
  // coração batendo (aperta os ventrículos, depois os átrios)
  const s = E.cor * (1 - .045 * E.sis - .02 * E.atr); CORACAO.scale.set(s, E.cor * (1 - .03 * E.sis), s);
  SANGUE.RV.scale.set(1 - .25 * E.sis, 1 - .2 * E.sis, 1); SANGUE.LV.scale.set(1 - .25 * E.sis, 1 - .2 * E.sis, 1); SANGUE.RA.scale.setScalar(1 - .2 * E.atr); SANGUE.LA.scale.setScalar(1 - .2 * E.atr);
  const acende = { RA: (i === 4 && L > .1) || (i === 7 && L > .55) || (i === 6 && L > .5), LA: (i === 5 && L > .1) || (i === 7 && L > .55) || (i === 6 && L > .5), RV: (i === 4 && L > .1) || (i === 8 && L > .55), LV: (i === 5 && L > .1) || (i === 8 && L > .55) };
  Object.entries(SANGUE).forEach(([k, m]) => { m.userData.luz.material.opacity = acende[k] ? .35 + .25 * Math.sin(t * 7) : 0; m.userData.luz.scale.copy(m.scale).multiplyScalar(1.12); });
  MAT_SEPTO.opacity = (i === 4 || i === 5) && L < .4 ? .5 + .3 * Math.sin(t * 7) : 0;
  MAT_MUSC.emissive.setHex(i === 13 ? 0xffc020 : 0xff2a3a); MAT_MUSC.emissiveIntensity = i === 13 ? .35 * Math.max(0, Math.sin(E.fase * Math.PI * 2)) : (i === 1 && L > .3 ? .15 + .1 * Math.sin(t * 7) : 0);
  MAO.visible = E.mao > .01; MAO.scale.setScalar(Math.max(.01, ebk(E.mao)) * .95);
  PULMOES.forEach((g, k) => { g.visible = E.pulmoes > .01; g.scale.setScalar(Math.max(.01, ebk(E.pulmoes)) * (1 + .05 * Math.sin(t * 1.5))); }); MAT_PULMAO.emissive.setHex(0xff6a8a); MAT_PULMAO.emissiveIntensity = i === 4 && L > .45 ? .25 : 0;
  // válvulas: abertas quando o átrio enche, fechadas quando o ventrículo aperta
  VALVULAS.forEach((g, k) => { g.visible = E.valv > .01; g.scale.setScalar(Math.max(.01, ebk(E.valv))); const aberta = E.fase < .18 || E.fase > .6 ? 1 : 0;
    g.userData.abas.forEach(p => p.rotation.z = p.userData.s * -1.1 * aberta); });
  MAT_VALV.emissive.setHex(0xffa21f); MAT_VALV.emissiveIntensity = i === 10 && L > .55 ? .4 + .3 * Math.sin(t * 7) : 0;
  ANEIS.forEach((a, k) => { const f = cl((E.fase - (k ? .6 : .2)) / .25); a.visible = i === 10 && L > .5 && f > 0 && f < 1; a.position.set(k ? 0 : -.2, .3, .2); a.scale.setScalar(.6 + f * 2.4); a.material.opacity = .6 * (1 - f); });
  // marcapasso: ponto aceso, faíscas; fios conduzindo
  NO_SA.visible = E.no > .01; NO_SA.scale.setScalar(Math.max(.01, ebk(E.no)) * (1 + .5 * Math.max(0, Math.sin(E.fase * Math.PI * 2)))); MAT_NO.emissiveIntensity = .8 + .8 * (E.fase < .1 ? 1 : 0);
  FIOS.forEach(m => { m.visible = E.fios > 0; if (!m.visible) return; const f = cl(E.fase / .5); m.geometry.setDrawRange(0, Math.floor(f * 80) * 6 * 6); });
  FAISCAS.forEach((m, k) => { m.visible = (i === 12 && L > .3) || (i === 13 && E.fase < .5); if (!m.visible) return; const a = k * 2.4 + t * 6, r = .2 + ((t * 2 + k / 20) % 1) * .5;
    if (i === 13) { m.position.copy(C_FIO.getPointAt(cl(E.fase / .5))).add(V(Math.cos(a) * .15, Math.sin(a) * .15, .1)); } else m.position.set(-1.45 + Math.cos(a) * r, 1.25 + Math.sin(a) * r, .2); });
  // sangue correndo
  GLOB.forEach((m, k) => { m.visible = false; const q = (t * .22 + k / 40) % 1; let p = null, c = C_ART;
    if (i === 0 || i >= 14) { const r = k % 5; if (k < 55) { p = no(F_CORPO[r], q); c = C_ART; } else { p = no(F_VOLTA[r], q); c = C_VEN; } }
    else if (i === 1 || i === 2 || i === 11 || i === 12 || i === 13 || i === 6 || i === 7 || i === 8 || i === 10) { if (k < 35) { p = no(F_AORTA, (t * .3 + k / 35) % 1); c = C_ART; } else if (k < 70) { p = no(F_CAVA, (t * .3 + k / 35) % 1); c = C_VEN; } }
    else if (i === 3) { const r = k % 5; if (k < 70) { p = no(F_VOLTA[r], q); c = C_VEN; } }
    else if (i === 4) { if (k < 40) { p = no(F_CAVA, (t * .3 + k / 40) % 1); c = C_VEN; } else { const qq = (t * .18 + k / 70) % 1; p = no(F_PULM, qq * (Q_PULMAO + .15)); c = qq * (Q_PULMAO + .15) < Q_PULMAO ? C_VEN : C_ART; } }
    else if (i === 5) { if (k < 50) { const qq = Q_PULMAO + ((t * .2 + k / 50) % 1) * (1 - Q_PULMAO); p = no(F_PULM, qq); c = C_ART; } else if (k < 100) { p = no(F_AORTA, (t * .3 + k / 50) % 1); c = C_ART; } }
    else if (i === 9) { if (k < 30) { p = no(F_REFLUXO, (t * .6 + k / 30) % 1); c = C_ART; } else if (k < 60) { p = no(F_AORTA, (t * .3 + k / 30) % 1); c = C_ART; } }
    if (!p) return; m.visible = true; p.multiplyScalar(i === 0 || i >= 14 || i === 3 ? 1 : 1); m.position.copy(p).multiply(V(CORACAO.scale.x, 1, 1)); m.material.color.copy(c); m.material.emissive.copy(c).multiplyScalar(.4); });
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-5 + hs(k + 2) * 10, -4 + hs(k + 5) * 9, .5); m.scale.setScalar(Math.sin(f * Math.PI) * 1.8 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // setas: 3 = sangue sem oxigênio; 5 = parede grossa; 9 = volta pra trás; 11 = quem manda?
  SETAS.forEach((g, k) => { g.visible = false; const q = Math.abs(Math.sin(t * 5 + k));
    if (i === 5 && L > .55 && k === 0) { g.visible = true; g.position.set(2.5 + q * .1, -1.0, .2); g.rotation.set(0, 0, -Math.PI / 2); g.scale.setScalar(.5); }
    if (i === 9 && L > .2 && k < 2) { g.visible = true; g.position.set(1.0 + k * .3, -.2 + q * .1, .3); g.rotation.set(0, 0, Math.PI); g.scale.setScalar(.45); }
    if (i === 11 && L > .2 && k === 0) { g.visible = true; g.position.set(-.3, 2.9 + q * .15, .3); g.rotation.set(0, 0, 0); g.scale.setScalar(.6); }
    if (i === 6 && L > .3 && k < 2) { g.visible = true; g.position.set(k ? 1.05 : -1.05, 1.95 + q * .1, .2); g.rotation.set(0, 0, 0); g.scale.setScalar(.45); } });
  const alvo = i === 1 && L > .3 ? V(0, 2.6, .3) : i === 7 && L > .55 ? V(0, 2.2, .3) : i === 8 && L > .55 ? V(0, .6, .5) : i === 10 && L > .55 ? V(-.95, 1.05, .2) : i === 12 && L > .6 ? V(-1.45, 2.05, .2) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .1, 0)); SETA_P.scale.setScalar(.5); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[40, 2, -1, .2], [15.5, 1, 0, .15], [14, 1.5, .5, -.15], [26, 2, 0, .2], [22, 1.5, .7, .05], [14, 1.5, .3, -.1], [11, .8, 0, .1], [10, 1.5, .8, -.05],
  [10.5, -.5, -.8, .08], [9.5, .6, .2, .1], [7.5, .9, .4, -.08], [13, 1.5, .3, .3], [7, 2, .9, -.15], [10, 1, -.2, .1], [30, 2, 0, .25], [32, 3, 0, -.3]];
function fx(t, A) { }
