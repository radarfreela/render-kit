// ---------- ESTAÇÃO DE TRATAMENTO · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS = [...Array(3)].map(() => { const g = seta(); MUNDO.add(g); g.scale.setScalar(.45); return g; });
const caminho = pts => { const L = [0]; for (let k = 1; k < pts.length; k++) L.push(L[k - 1] + pts[k].distanceTo(pts[k - 1])); return { pts, L, tot: L[L.length - 1] }; };
const no = (c, q) => { const d = cl(q) * c.tot; let k = 1; while (k < c.L.length - 1 && c.L[k] < d) k++; const f = (d - c.L[k - 1]) / ((c.L[k] - c.L[k - 1]) || 1); return new THREE.Vector3().lerpVectors(c.pts[k - 1], c.pts[k], cl(f)); };
const C_SOBE = caminho(P_SOBE), C_DESCE = caminho(P_DESCE), C_FRACO = caminho(P_FRACO);
const C_CANAL = caminho([V(-9.5, .05, -6), V(-8, .05, -1.2), V(RX1 + .3, .75, -.7), V(-5.7, .75, -.7)]);
const TANQUES = [CANAL, COAG, FLOC, DEC, FIL, DES];
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const vis = [i < 2 ? 0 : i === 2 ? seg(t, 2, .05, .3) : 1, i < 4 ? 0 : i === 4 ? seg(t, 4, .02, .25) : 1, i < 5 ? 0 : i === 5 ? seg(t, 5, .02, .25) : 1,
    i < 7 ? 0 : i === 7 ? seg(t, 7, .02, .25) : 1, i < 9 ? 0 : i === 9 ? seg(t, 9, .02, .25) : 1, i < 10 ? 0 : i === 10 ? seg(t, 10, .02, .2) : 1];
  const grade = i < 2 ? 0 : i === 2 ? seg(t, 2, .3, .5) : 1;
  const dosador = i < 4 ? 0 : i === 4 ? seg(t, 4, .2, .4) : 1;
  const pinga = i === 4 && L > .4 ? 1 : 0;
  const gira = i >= 5 ? 1 : 0;
  const flocos = i < 5 ? 0 : i === 5 ? seg(t, 5, .2, .85) : 1;
  const afunda = i < 7 ? 0 : i === 7 ? seg(t, 7, .3, .85) : 1;
  const camadas = i < 9 ? 0 : i === 9 ? seg(t, 9, .15, .45) : 1;
  const presa = i < 9 ? 0 : i === 9 ? seg(t, 9, .5, .95) : 1;
  const micro = i === 10 ? seg(t, 10, .15, .4) : i === 11 ? 1 - seg(t, 11, .5, .85) : 0;
  const cloro = i < 11 ? 0 : i === 11 ? seg(t, 11, .05, .3) : 1;
  const pingaCl = i === 11 && L > .3 && L < .85 ? 1 : 0;
  const fluor = i < 12 ? 0 : i === 12 ? seg(t, 12, .05, .3) : 1;
  const pingaFl = i === 12 && L > .3 && L < .85 ? 1 : 0;
  const fraco = i === 13 ? seg(t, 13, .05, .3) : 0;
  const bomba = i < 14 ? 0 : i === 14 ? seg(t, 14, .02, .18) : 1;
  const sobe = i < 14 ? 0 : i === 14 ? seg(t, 14, .15, .35) : 1;
  const torre = i < 14 ? 0 : i === 14 ? seg(t, 14, .05, .3) : 1;
  const enche = i < 14 ? 0 : i === 14 ? seg(t, 14, .35, .7) : 1;
  const desce = i < 14 ? 0 : i === 14 ? seg(t, 14, .65, .8) : 1;
  const forte = (i === 14 && L > .8) || i > 14 ? 1 : 0;
  const fim = i >= 15 ? seg(t, 15, 0, .3) : 0;
  return { i, L, vis, grade, dosador, pinga, gira, flocos, afunda, camadas, presa, micro, cloro, pingaCl, fluor, pingaFl, fraco, bomba, sobe, torre, enche, desce, forte, fim };
}
const brilha = (mat, f, t, cor = 0xff7a1a) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const FOCO = [-7.4, -9.6, -6.8, -5.8, -5.0, -3.0, -1.8, .5, 1.8, 3.6, 5.25, 5.2, 5.4, 9.8, 8.4, 3.2, 3.2];
const luz = (g, f, t) => { g.userData.luz.material.opacity = f ? .22 + .14 * Math.sin(t * 7) : 0; };
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = eio((t - T0[i]) / 2.2); MUNDO.position.x = -lerp(k0, k1, i === 0 ? 1 : f); }
  // tanques surgem do chão, cada um na sua fala
  TANQUES.forEach((g, k) => { g.visible = E.vis[k] > .01; g.scale.y = Math.max(.01, ebk(E.vis[k])); });
  const cores = [C_BARRO, C_BARRO.clone().lerp(C_TURVA, i >= 5 ? 1 : 0), C_TURVA, C_TURVA.clone().lerp(C_CLARA, E.afunda), C_CLARA.clone().lerp(C_LIMPA, E.presa), C_LIMPA];
  TANQUES.forEach((g, k) => nivel(g, E.vis[k] > .99 ? CY : 0, cores[k]));
  luz(CANAL, i === 2 && L > .6, t); luz(COAG, i === 4 && L > .65, t); luz(FLOC, i === 5 && L > .7, t); luz(DEC, i === 7 && L > .7, t); luz(FIL, i === 9 && L > .7, t); luz(DES, (i === 11 || i === 12) && L > .65, t);
  MAT_RIO.color.setHex(0x6f8a5a);
  GRADE.visible = E.grade > .01; GRADE.position.y = (1 - ebk(E.grade)) * 2.5; brilha(MAT_GRADE, i === 2 && L > .6 ? 1 : 0, t, 0xffa21f);
  DOSADOR.visible = E.dosador > .01; DOSADOR.position.y = 2.1 + (1 - ebk(E.dosador)) * 2; brilha(MAT_DOS, i === 4 && L > .65 ? .6 : 0, t, 0xffa21f);
  PAS.forEach((g, k) => { g.visible = E.vis[2] > .5; g.userData.r.rotation.y = E.gira ? t * .9 * (k ? -1 : 1) : 0; });
  LODO_D.visible = E.vis[3] > .99 && E.afunda > .02; LODO_D.scale.y = .02 + .16 * E.afunda; LODO_D.position.y = .12 + LODO_D.scale.y / 2;
  CAMADAS.visible = E.camadas > .01; CAMADAS.position.y = (1 - ebk(E.camadas)) * 2;
  SUJ_FIL.visible = E.presa > .02; SUJ_FIL.scale.y = .2 + E.presa; SUJ_FIL.position.y = .8 + .025 * SUJ_FIL.scale.y;
  CLORO.visible = E.cloro > .01; CLORO.position.y = 2.0 + (1 - ebk(E.cloro)) * 2; brilha(CLORO.userData.mat, i === 11 && L > .65 ? 1 : 0, t, 0x9aff6a);
  FLUOR.visible = E.fluor > .01; FLUOR.position.y = 2.0 + (1 - ebk(E.fluor)) * 2; brilha(FLUOR.userData.mat, i === 12 && L > .65 ? 1 : 0, t, 0xffd21f);
  BOMBA.visible = E.bomba > .01; BOMBA.scale.setScalar(Math.max(.01, ebk(E.bomba))); brilha(MAT_MOTOR, i === 14 && L > .1 && L < .4 ? 1 : 0, t, 0xffa21f);
  TORRE.visible = E.torre > .01; TORRE.scale.y = Math.max(.01, ebk(E.torre));
  { const h = TH * .85 * E.enche; AGUA_T.visible = AGUA_TF.visible = h > .02; AGUA_T.scale.y = AGUA_TF.scale.y = Math.max(.01, h); AGUA_T.position.y = AGUA_TF.position.y = TY0 + .08 + h / 2; }
  brilha(MAT_TORRE, i === 14 && L > .72 ? .6 : 0, t, 0xffa21f);
  cresce(CANO_FRACO, E.fraco * (1 - E.sobe)); cresce(CANO_SOBE, E.sobe); cresce(CANO_DESCE, E.desce);
  // lixo do rio: boia (1) e para na grade (2)
  LIXO.forEach((g, k) => { g.visible = i <= 2; if (!g.visible) return; const q = (t * .12 + k / 10) % 1;
    if (i < 2) { g.position.set(RX0 + .6 + hs(k) * (RX1 - RX0 - 1.2), .08 + Math.sin(t * 2 + k) * .02, lerp(-8, 3, q)); g.rotation.y = t * .3 + k; }
    else { const f = cl(L * 1.4 - hs(k) * .3); g.position.set(lerp(RX1 - .4, -6.85, eio(f)), .82 + Math.sin(t * 2 + k) * .02, -.25 - (k % 5) * .22); g.rotation.y = k; } });
  // fluxo de água
  AGP.forEach((m, k) => { m.visible = false; const q = (t * .35 + k / 30) % 1;
    if (i === 2 && L > .45 && k < 30) { m.visible = true; m.position.copy(no(C_CANAL, q)); m.material.color.setHex(0x8a7a52); return; }
    if (i === 13 && k < 30) { m.visible = true; const p = no(C_FRACO, q * E.fraco); m.position.copy(p); m.material.color.setHex(0x6fd0ff); return; }
    if (E.sobe > .99 && k < 30) { m.visible = true; m.position.copy(no(C_SOBE, q)); m.material.color.setHex(0x6fd0ff); return; }
    if (E.desce > .99 && k >= 30 && k < 60) { m.visible = true; m.position.copy(no(C_DESCE, (t * .45 + (k - 30) / 30) % 1)); m.material.color.setHex(0x6fd0ff); return; }
    if (k >= 60) { const f = (t * 1.5 + (k - 60) / 10) % 1, c = CASAS[(k - 60) % 3];   // torneiras: pinga fraco (13) e jorra (14+)
      if (i === 13 || E.forte) { if (i === 13 && (k - 60) % 3 !== 0) return; m.visible = true; m.position.set(c.position.x - .45, .62 - f * (E.forte ? .2 : .12), c.position.z + .96); m.material.color.setHex(0x6fd0ff); m.scale.setScalar(E.forte ? 1.4 : .8); } } });
  // terra fininha (3–4) que gruda (4) e vira flocos (5–7)
  TERRA.forEach((m, k) => { m.visible = false; const X0 = i === 3 ? -6.85 : -5.45, X1 = i === 3 ? -5.75 : -4.45;
    if (i === 3 || i === 4) { m.visible = true; const par = i === 4 ? seg(t, 4, .55, .95) : 0, base = V(X0 + hs(k) * (X1 - X0), .2 + hs(k + 1) * .6, -.2 - hs(k + 2) * 1.5);
      const par0 = V(X0 + hs(k - k % 3) * (X1 - X0), .2 + hs(k - k % 3 + 1) * .6, -.2 - hs(k - k % 3 + 2) * 1.5); m.position.lerpVectors(base, par0, eio(par)).add(V(Math.sin(t * 2 + k) * .04, Math.sin(t * 1.7 + k * 2) * .04, 0)); } });
  FLOCOS.forEach((m, k) => { m.visible = false;
    if (i === 5 || i === 6) { m.visible = true; const a = t * .9 * (k % 2 ? -1 : 1) + k, r = .25 + hs(k) * .3, cx0 = k % 2 ? -2.3 : -3.6;
      if (i === 6) { const q = (t * .12 + k / 34) % 1; m.position.set(lerp(-4.0, -1.8, q), .3 + hs(k + 1) * .5 + Math.sin(t * 2 + k) * .05, -.25 - hs(k + 2) * 1.5); }
      else m.position.set(cx0 + Math.cos(a) * r, .25 + hs(k + 1) * .5, -1.0 + Math.sin(a) * r); m.scale.setScalar(.4 + .9 * E.flocos * (.7 + .5 * hs(k + 4))); return; }
    if (i === 7 || i === 8) { m.visible = true; const x = -1.3 + hs(k) * 3.6, d = cl(E.afunda * 1.3 - hs(k + 5) * .3); m.position.set(x, lerp(.75 - hs(k + 1) * .4, .18 + hs(k + 3) * .06, eio(d)), -.25 - hs(k + 2) * 1.5); m.scale.setScalar(1.1); } });
  // sujeira que o olho não vê (8) e que para na areia (9)
  MICRO.forEach((m, k) => { m.visible = false; m.material.color.setHex(k % 2 ? 0x7be04a : 0xc05ae0);
    if (i === 8 && k < 18) { m.visible = true; m.material.color.setHex(0xb08a4a); m.material.emissive.setHex(0xffc060); m.material.emissiveIntensity = .4 + .4 * Math.sin(t * 6 + k); const q = (t * .15 + k / 18) % 1; m.position.set(lerp(1.2, 2.5, q), .55 + hs(k) * .3, -.2 - hs(k + 1) * .6); m.scale.setScalar(.5); m.rotation.set(t + k, k, 0); return; }
    if (i === 9 && k < 18) { m.visible = true; m.material.color.setHex(0xb08a4a); m.material.emissive.setHex(0xffc060); m.material.emissiveIntensity = .3; const d = cl(L * 1.5 - .3 - hs(k) * .3); m.position.set(2.8 + hs(k) * 1.6, lerp(1.1, .84, eio(d)), -.06 - hs(k + 1) * .3); m.scale.setScalar(.5); return; }
    if (E.micro > .01) { m.visible = true; m.material.emissive.setHex(k % 2 ? 0x3a9a1a : 0x7a2aa0); m.material.emissiveIntensity = .7; m.position.set(4.8 + hs(k) * .9 + Math.sin(t * 2 + k) * .05, .25 + hs(k + 1) * .55 + Math.sin(t * 1.6 + k) * .04, -.1 - hs(k + 2) * .5);
      m.scale.setScalar(1.5 * E.micro * (1 + .2 * Math.sin(t * 6 + k))); m.rotation.set(t * 2 + k, k, t + k); } });
  // gotas dos dosadores
  DOSE.forEach((m, k) => { m.visible = false; const f = (t * 1.3 + k / 24) % 1;
    if (E.pinga) { m.visible = true; m.position.set(-4.95 + (k % 3 - 1) * .02, 1.45 - f * (1.45 - CY), -1.0); m.material.color.setHex(0xffffff); return; }
    if (E.pingaCl) { m.visible = true; m.position.set(4.95, 1.4 - f * (1.4 - CY), -1.0); m.material.color.setHex(0x8fef5a); m.material.emissive.setHex(0x4aaa2a); return; }
    if (E.pingaFl) { m.visible = true; m.position.set(5.55, 1.4 - f * (1.4 - CY), -1.0); m.material.color.setHex(0xffffff); m.material.emissive.setHex(0xffffff); } });
  // boneco com balde no rio (0)
  BONECO.visible = BALDE.visible = i === 0; if (i === 0) { BONECO.position.set(-6.6, 0, .4); BONECO.rotation.set(0, -Math.PI / 2, .25 * seg(t, 0, .1, .3) * (1 - seg(t, 0, .6, .8)));
    const m = seg(t, 0, .2, .45) * (1 - seg(t, 0, .6, .85)); BALDE.position.set(lerp(-6.9, -7.6, m), lerp(1.0, .1, m), .4); BALDE.rotation.z = m * .6; AGUA_BALDE.visible = L > .45; }
  BRILHOS.forEach((m, k) => { const dentro = i === 12 && L > .5; m.visible = E.fim > .01 || dentro; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1;
    if (dentro) m.position.set(4.75 + hs(k + 2) * 1.0, .3 + hs(k + 5) * .7, -.1); else m.position.set(-6 + hs(k + 2) * 20, .5 + hs(k + 5) * 6, .3);
    m.scale.setScalar(Math.sin(f * Math.PI) * (dentro ? 1 : 2)); m.rotation.set(t, t * 1.3, 0); });
  // setas: 3 = terra misturada; 8 = sujeira invisível; 13 = água sem força
  SETAS.forEach((g, k) => { g.visible = false;
    if (i === 3 && L > .3) { g.visible = true; g.position.set(-6.7 + k * .45, 1.3 + Math.abs(Math.sin(t * 5 + k)) * .1, -.3); g.rotation.set(0, 0, 0); }
    if (i === 8 && L > .3 && k === 0) { g.visible = true; g.position.set(1.8, 1.25 + Math.abs(Math.sin(t * 5)) * .1, -.3); g.rotation.set(0, 0, 0); }
    if (i === 13 && L > .4) { g.visible = true; const c = CASAS[k]; g.position.set(c.position.x - .45, 1.35 + Math.abs(Math.sin(t * 5 + k)) * .1, c.position.z + 1.0); g.rotation.set(0, 0, 0); } });
  // seta da peça apresentada
  const alvo = i === 2 && L > .6 ? V(-6.7, 2.2, -.5) : i === 4 && L > .65 ? V(-4.95, 1.45, -.2) : i === 5 && L > .7 ? V(-2.95, 1.7, -.4) : i === 7 && L > .7 ? V(.5, 1.9, -.4)
    : i === 9 && L > .7 ? V(3.6, 1.9, -.4) : i === 11 && L > .65 ? V(4.95, 3.1, -1.0) : i === 12 && L > .65 ? V(5.55, 3.1, -1.0) : i === 14 && L > .72 ? V(TX, TY0 + TH + 1.6, -1.1) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .1, 0)); SETA_P.scale.setScalar(i === 14 ? 1.1 : .55); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[7.6, 1.9, 1.0, .3], [6.5, 2.6, .3, -.15], [6.5, 2.4, .6, .12], [4.6, 1.7, .6, -.1], [5.4, 2.4, 1.2, .1], [6, 2.5, .9, -.1], [7, 2.2, .7, .12], [7.6, 2.2, .6, -.1],
  [3.8, 1.4, .8, .05], [5.2, 1.9, .7, .1], [3.8, 1.6, .65, -.08], [4.8, 2.4, 1.3, .1], [4.8, 2.4, 1.3, -.1], [10.5, 2.2, .9, .15], [14.5, 4.2, 3.0, -.12], [27, 7.5, 2.0, .5], [28, 8.5, 2.0, .28]];
function fx(t, A) { }
