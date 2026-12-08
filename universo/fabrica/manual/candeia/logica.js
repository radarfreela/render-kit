// ---------- CANDEIA · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const Y0 = V(0, 1, 0), QQ = new THREE.Quaternion();
const entre = (m, a, b) => { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).add(b).multiplyScalar(.5); m.scale.set(1, Math.max(.001, L), 1); m.quaternion.copy(QQ.setFromUnitVectors(Y0, d.normalize())); };
const L_MESA = V(0, 0, 0), L_ALTO = V(STX - .37, TOPO_Y, 0), VX = .37, BASE_CH = V(1.54, .5, 0);
const pulso = t => .5 + .5 * Math.sin(t * 7);
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const tFogo = tAbs(5, 'fogo'), tEnc = tAbs(9, 'encolhe'), tApaga = tAbs(9, 'apaga'), tEx = tAbs(12, 'existe');
  // tamanho da chama
  let ch = 1;
  if (i === 2) ch = 1 - seg(t, 2, 0, .1); else if (i === 3 || i === 4) ch = 0;
  else if (i === 5) ch = t < tFogo ? 0 : eo((t - tFogo) / .7);
  else if (i === 9) ch = t < tEnc ? 1 - .15 * cl((t - T0[9]) / (tEnc - T0[9] + .01)) : .85 * Math.max(0, 1 - (t - tEnc) / Math.max(.4, tApaga + .35 - tEnc));
  else if (i === 10 || i === 11) ch = 0;
  else if (i === 12) ch = t < tEx + .5 ? 0 : eo((t - tEx - .5) / .7);
  // nível do azeite (lamparina oca no começo da fala 2, enche com o jarro)
  const nv = i === 2 ? .07 + .35 * seg(t, 2, .3, .66) : i >= 8 ? .38 : .42;
  // posição da lamparina: mesa -> suporte alto (fala 7)
  const sub = i < 7 ? 0 : i === 7 ? seg(t, 7, .1, .5) : 1;
  // vaso: altura da boca acima de onde a lamparina está
  let vy = null;
  if (i === 0) vy = lerp(4.4, 1.5, seg(t, 0, .05, .85)) + .05 * Math.sin(t * 3);
  else if (i === 1 && L < .4) vy = 1.5 + 7 * seg(t, 1, 0, .35);
  else if (i === 8) vy = 5.5 * (1 - eo(cl((L - .08) / .34)));
  else if (i === 9 || i === 10 || i === 11) vy = 0;
  else if (i === 12 && t < tEx + 1.2) vy = 7.5 * eio(cl((t - tEx + .2) / 1));
  const cob = i === 8 ? seg(t, 8, .32, .42) : (i >= 9 && i <= 11) ? 1 : i === 12 ? 1 - cl((t - tEx + .2) / .5) : 0;
  const cortado = (i >= 2 && i <= 6) || (i >= 8 && i <= 10);
  return { i, L, ch, nv, sub, vy, cob, cortado, tFogo, tEnc, tApaga, tEx };
}
// foco do quadro: o mundo anda pra peça ficar no centro [x, y]
const FOCO = [[.45, 1.0], [0, .7], [.05, .35], [.85, .42], [.88, .42], [1.38, .82], [1.0, .8], [STX, -.1], [STX - .1, TOPO_Y + 1.05], [STX + .1, TOPO_Y + .9], [STX, TOPO_Y + .9],
  [1.6, 2.9], [STX, TOPO_Y - .3], [-.9, 1.0], [-.9, 1.0]];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.set(-lerp(k0[0], k1[0], f), -lerp(k0[1], k1[1], f), 0); }
  // ---- lamparina ----
  const s = E.sub; LAMP.position.lerpVectors(L_MESA, L_ALTO, s); LAMP.position.y += Math.sin(Math.PI * s) * 1.3;
  CORTE.constant = E.cortado ? 0 : 1000;
  SEC_L.visible = SEC_B.visible = E.cortado;
  const nv = E.nv; NIVEL.constant = MUNDO.position.y + LAMP.position.y + nv * SY;
  const rS = OL_RX * Math.sqrt(Math.max(0, 1 - ((nv - OL_CY) / OL_RY) ** 2));
  OLEO.visible = nv > .075; OLEO_SUP.visible = nv > .075; OLEO_SUP.position.y = nv; OLEO_SUP.scale.setScalar(Math.max(.01, rS)); OLEO_CAP.visible = E.cortado && nv > .075;
  OLEO_SUP.rotation.z = t * .5;
  // jarro de azeite enchendo (fala 2)
  JATO.visible = i === 2 && E.cortado && L > .26 && L < .68; if (JATO.visible) entre(JATO, V(0, 3.4, 0), V(0, nv, 0));
  // pavio entra pelo bico (fala 3)
  const fp = i === 2 ? 0 : i === 3 ? seg(t, 3, .06, .4) : 1; PAV.visible = fp > .01;
  PAVIO.geometry.setDrawRange(0, Math.ceil(fp * 60) * 48); FIOS.forEach(m => m.geometry.setDrawRange(0, Math.ceil(fp * 360) * 30));
  // azeite subindo pelo pano (fala 4)
  const w = i < 2 ? 1 : i === 2 ? 0 : i === 3 ? .2 * seg(t, 3, .38, .48) : i === 4 ? .2 + .8 * seg(t, 4, .08, .62) : 1;
  MOLHADO.visible = w > .01; MOLHADO.geometry.setDrawRange(0, Math.ceil(w * 60) * 48);
  const dotsOn = (i === 4 && L > .08) || ((i === 5 || i === 6 || i === 8) && E.cortado);
  GOTAS_P.forEach((m, k) => { const u = (t * .32 + k / GOTAS_P.length) % 1, uu = lerp(.16, 1, u); m.visible = dotsOn && uu <= w;
    if (m.visible) { m.position.copy(PAV_R.getPointAt(uu)); m.position.z = .065; m.scale.setScalar((.8 + .5 * Math.sin(t * 9 + k)) * (i === 4 ? 1.3 : 1)); } });
  // ---- chama ----
  const fl = .9 + .1 * Math.sin(t * 13) * Math.sin(t * 7.3), ch = E.ch;
  CHAMA.visible = ch > .01; const pc = i === 5 && t > tAbs(5, 'essa') - .2 ? 1 + .18 * Math.sin(t * 9) : 1;
  CHAMA.scale.set(Math.max(.01, ch * pc), Math.max(.01, ch * fl * pc), Math.max(.01, ch * pc)); FL1.rotation.z = .06 * Math.sin(t * 5);
  HALO.visible = ch > .01; HALO.scale.setScalar(1.7 * fl);
  const alto = cl(LAMP.position.y / TOPO_Y);
  LUZ.intensity = 30 * ch * fl * (.8 + .7 * alto) * (1 - .92 * E.cob); LUZ_IN.intensity = 5 * ch * E.cob;
  const semLuz = (i >= 2 && i <= 4) || (i === 5 && ch < .5);
  const hI = semLuz ? 1.45 : (ch < .1 && E.cob > .5) ? .92 : 1.0, sI = semLuz ? 2.3 : (ch < .1 && E.cob > .5) ? 1.45 : 1.5;
  if (AC) { hemi.intensity = .62 * hI; FILL.intensity = .62 * sI; POEIRA.material.opacity = .08 + .6 * ch * (1 - E.cob); }   // visual alto: ambiente frio baixo, a chama manda
  else { hemi.intensity = hI; sol.intensity = sI; }
  // vapor (fala 5)
  VAP.forEach((m, k) => { const f = (t * .7 + hs(k + 40)) % 1; const on = i === 5 ? seg(t, 5, .06, .2) * (1 - cl((t - E.tFogo - .4) / .8)) : 0;
    m.visible = on > .01; if (!m.visible) return; m.position.set(1.54 + (hs(k + 41) - .5) * .15 + Math.sin(f * 6 + k) * .05, .48 + f * .7, .05 + (hs(k + 42) - .5) * .1);
    m.scale.setScalar(.6 + f * 1.4); m.material.opacity = .9 * on * (1 - f * .8); });
  // oxigênio: do ar para a base da chama
  let oxM = 0, rem = 0;
  if (i === 6) { oxM = 1; rem = seg(t, 6, .05, .25); } else if (i === 7 && L < .35) { oxM = 1; rem = 1 - seg(t, 7, .1, .35); }
  else if (i === 8) { oxM = 2; rem = 1 - .65 * seg(t, 8, .45, 1); } else if (i === 9) { oxM = 2; rem = .35 * (1 - cl((t - T0[9]) / (E.tEnc - T0[9] + .4))); }
  else if (i === 12 && t > E.tEx + .2) { oxM = 1; rem = 1 - seg(t, 12, .85, 1); }
  MAT_OX.emissiveIntensity = i === 6 && t > tAbs(6, 'esse') - .2 ? .9 + .9 * pulso(t) : .9;
  OX.forEach((m, k) => { const u = m.userData; m.visible = oxM > 0 && k < OX.length * rem; if (!m.visible) return; const f = (t * u.sp * (oxM === 1 && i === 12 ? 1.6 : 1) + hs(k + 210)) % 1;
    const de = oxM === 1 ? u.fora : u.dentro; m.position.lerpVectors(de, BASE_CH, eio(f)); m.position.y += Math.sin(f * 7 + k) * .06; m.scale.setScalar(Math.max(.05, 1 - f ** 4)); });
  // fumaça depois de apagar (falas 9–10)
  const fOn = i === 9 ? cl((t - E.tApaga + .1) / .6) : i === 10 ? 1 : i === 11 ? 1 - seg(t, 11, 0, .3) : 0;
  FUMO.forEach((m, k) => { m.visible = fOn > .01 && (i !== 11 || E.cortado); if (!m.visible) return; const f = (t * .22 + hs(k + 300)) % 1;
    const sobe = Math.min(1, f * 1.6), esp = Math.max(0, f * 1.6 - 1) / .6;
    m.position.set(lerp(1.54, VX + (hs(k + 301) - .5) * 2.0, esp) + Math.sin(t * 1.5 + k) * .08, .55 + sobe * 1.05 + Math.sin(t + k) * .04, (hs(k + 302) - .3) * .4);
    m.scale.setScalar(.6 + f * 1.8); m.material.opacity = .55 * fOn * (1 - f * .6); });
  // ---- vaso ----
  VASO.visible = E.vy !== null; if (VASO.visible) VASO.position.set(LAMP.position.x + VX, LAMP.position.y + E.vy, 0);
  SEC_V.visible = VASO.visible && E.cortado;
  // ---- destaque da peça apresentada (acende) ----
  const aS = k => t > tAbs(k, k === 4 ? 'isso' : k === 5 ? 'essa' : 'esse') - .2;
  const lampAcende = (i === 1 && t > tAbs(1, 'barro') - .3) || i === 10 ? .35 * pulso(t) : 0;
  MAT_L.emissiveIntensity = lampAcende; SEC_L.material.emissiveIntensity = lampAcende;
  MAT_O.emissiveIntensity = MAT_OC.emissiveIntensity = i === 2 && aS(2) ? .35 + .45 * pulso(t) : .3;
  MAT_P.emissiveIntensity = i === 3 && aS(3) ? .55 * pulso(t) : 0;
  MOLHADO.material.emissiveIntensity = i === 4 ? .35 + .5 * pulso(t) * (aS(4) ? 1 : .4) : .35;
  MAT_S.emissiveIntensity = i === 7 && aS(7) ? .4 * pulso(t) : 0;
  // ---- placa (fala 11) e cidade no monte ----
  const pg = i === 11 ? seg(t, 11, .05, .35) * (1 - seg(t, 11, .92, 1)) : 0; PERG.visible = pg > .01;
  if (PERG.visible) { desenhaPerg(); PERG.position.copy(C.position).multiplyScalar(.5).add(V(0, 1.45 + Math.sin(t) * .04, 0)).sub(MUNDO.position); PERG.scale.setScalar(.42); PERG.lookAt(C.position); const u = Math.max(.02, eio(pg));
    PERG_F.scale.set(u, 1, 1); ROLOS.forEach(r => r.position.set(r.userData.s * 2 * u, 0, .05)); }
  HALO_CID.scale.setScalar(16 * (i === 11 ? 1 + .35 * seg(t, 11, .3, .7) : 1) * (1 + .04 * Math.sin(t * 2)));
  // poeira quente em volta da luz
  PO.forEach((m, k) => { const f = (t * .08 + hs(k)) % 1, a = ch * (1 - E.cob) * Math.sin(f * Math.PI) * .8; m.visible = a > .02; if (!m.visible) return;
    if (AC) { m.visible = false; return; } m.material.opacity = a; m.position.set(LAMP.position.x + 1 + (hs(k + 1) - .5) * 6, LAMP.position.y - 1 + f * 4, (hs(k + 2) - .5) * 4); m.rotation.set(t + k, t * 1.3, 0); });
  // ---- seta da peça apresentada ----
  const LP = LAMP.position, LQ = (x, y, z) => V(x, y * SY, z).add(LP); let alvo = null, dir = V(0, -1, 0), sc = .38;
  if (i === 2 && aS(2)) { alvo = LQ(-.25, nv + .01, .12); sc = .4; }
  else if (i === 3 && aS(3)) alvo = LQ(1.12, .42, .08);
  else if (i === 4 && aS(4)) { alvo = LQ(1.0, .44, .1); dir = V(.93, .37, 0).normalize(); sc = .34; }
  else if (i === 5 && aS(5)) { alvo = LQ(1.36, .72, .1); dir = V(1, 0, 0); sc = .34; }
  else if (i === 6 && aS(6)) { alvo = LQ(1.1, .95, .3); dir = V(.45, -.9, 0).normalize(); sc = .4; }
  else if (i === 7 && aS(7)) { alvo = V(STX - .2, .1, .35); dir = V(1, 0, 0); sc = .8; }
  SETA_P.visible = !!alvo;
  if (alvo) { const b = Math.abs(Math.sin(t * 5)) * .25 * sc; SETA_P.scale.setScalar(sc); SETA_P.rotation.set(0, 0, Math.atan2(dir.x, -dir.y)); SETA_P.position.copy(alvo).addScaledVector(dir, -.1 * sc - b); }
  return { E };
}
// [distância, altura, alvo y, giro]; o giro desconta o giro lento do _cam.js (t*.006) para o enquadramento valer na voz real
const CAMK0 = [[8.5, 1.4, .1, .25], [14, 2.6, .2, -.22], [5.6, 2.2, .05, 0], [5.4, 2.4, 0, .08], [4.8, 1.7, 0, -.06], [4.2, .3, .05, .08], [6.4, 1.1, 0, -.1], [12.5, 1.6, .2, .3],
  [8, 1.2, 0, 0], [6.4, .5, 0, -.08], [6, 1.3, 0, .12], [18, 1.0, 0, 0], [11, 2, .3, -.2], [23, 3.4, .6, .24], [22, 3.6, .6, -.2]];
const CAMK = CAMK0.map((k, i) => [k[0], k[1], k[2], k[3] - .006 * (T0[Math.min(i, T0.length - 1)] + FIM[Math.min(i, FIM.length - 1)]) / 2]);
function fx(t, A) { }
