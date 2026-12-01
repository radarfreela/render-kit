// ---------- CUPINZEIRO · animação fala a fala ----------
const SETA_P = seta(); MUNDO.add(SETA_P);
const SETAS = [...Array(5)].map(() => { const g = seta(); MUNDO.add(g); return g; });
const BURACO = new THREE.Mesh(new THREE.CircleGeometry(.35, 20), new THREE.MeshBasicMaterial({ color: 0x2a0e04, transparent: true })); BURACO.rotation.x = -Math.PI / 2; BURACO.position.set(0, .015, .7); add(BURACO);
const C_FILA = new THREE.CatmullRomCurve3([V(-13, .05, 4), V(-9, .05, 2.8), V(-5, .05, 3.4), V(-2, .05, 1.6), V(0, .05, .75), V(0, -.6, .7)]);
const mt = new THREE.Matrix4(), qq = new THREE.Quaternion(), vS = new THREE.Vector3(), vP = new THREE.Vector3(), Y1 = V(0, 1, 0), dir = new THREE.Vector3(), zero = V(0, 0, 0);
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const grow = i === 2 ? .12 + .88 * seg(t, 2, .1, .75) : 1;
  const drop = i === 1 ? seg(t, 1, 0, .12) : i === 2 ? 1 - seg(t, 2, 0, .1) : i === 3 ? seg(t, 3, .5, .7) : i >= 4 ? 1 : 0;
  const corte = i < 5 ? 0 : i === 5 ? seg(t, 5, .05, .35) : 1;
  const pessoa = i === 3 ? seg(t, 3, .05, .2) : 0;
  const fungo = i < 10 ? .25 : i === 10 ? .25 + .75 * seg(t, 10, .1, .7) : 1;
  const ovos = i < 11 ? 0 : i === 11 ? seg(t, 11, .3, 1) : 1;
  const predio = i === 12 ? seg(t, 12, .05, .4) : i > 12 ? 1 : 0;
  const fim = i >= 13 ? seg(t, 13, 0, .3) : 0;
  return { i, L, grow, drop, corte, pessoa, fungo, ovos, predio, fim };
}
const brilha = (mat, f, t, cor = 0xff7a1a) => { mat.emissive.setHex(cor); mat.emissiveIntensity = f * (.45 + .35 * Math.sin(t * 7)); };
const FOCO = [[0, 1.8, 0], [0, -2.6, 0], [0, 2.3, 0], [1.5, 0, 0], [0, 2.3, 0], [0, 2.3, 0], [-1.25, 1.6, 0], [0, 2.3, 0], [0, 2.4, 0], [0, -2.4, 0], [-2.3, -1.85, 0], [0, -2.75, 0], [4.5, 2.5, -2], [0, 0, 0], [0, .5, 0]];
const naSala = (k, t, s) => { const [x, y, rx, ry] = SALAS[s]; const a = hs(k) * 6.28 + t * (.15 + hs(k + 1) * .25) * (k % 2 ? 1 : -1), r = .35 + hs(k + 2) * .5;
  return [x + Math.cos(a) * r * rx, y - ry * .2 + Math.sin(a) * r * ry * .7, a + (k % 2 ? 1.57 : -1.57)]; };
const poeCupim = (k, x, y, z, dx, dy, dz, e = 1) => { dir.set(dx, dy, dz).normalize(); qq.setFromUnitVectors(Y1, dir); mt.compose(vP.set(x, y, z), qq, vS.setScalar(e)); CUP_C.setMatrixAt(k, mt);
  mt.compose(vP.set(x + dir.x * .11 * e, y + dir.y * .11 * e, z + dir.z * .11 * e), qq, vS.setScalar(e)); CUP_H.setMatrixAt(k, mt); };
const someCupim = k => { mt.compose(zero, qq.identity(), vS.setScalar(.0001)); CUP_C.setMatrixAt(k, mt); CUP_H.setMatrixAt(k, mt); };
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); MUNDO.position.set(-lerp(k0[0], k1[0], f), -lerp(k0[1], k1[1], f), -lerp(k0[2], k1[2], f)); }
  HALO.material.opacity = .22 + .06 * Math.sin(t * 2);
  // chão da frente some quando o subsolo aparece
  FRENTE.material.opacity = 1 - E.drop; FRENTE.visible = E.drop < .99; BURACO.visible = E.drop < .5 && E.grow < .05; BURACO.material.opacity = 1 - E.drop;
  CAPIM.forEach(g => { if (g.userData.frente) { g.visible = E.drop < .9; g.scale.setScalar(1 - E.drop * .9); } g.rotation.z = Math.sin(t * 1.3 + g.position.x) * .05; });
  // torre
  TORRE.visible = E.grow > .002; TORRE.scale.set(1, Math.max(.001, E.grow), 1);
  const pulso = i === 4 ? 1 + .04 * Math.sin((t - T0[4]) * 5) * seg(t, 4, .2, .4) : 1; TORRE.scale.x = TORRE.scale.z = pulso;
  MAT_BARRO_F.opacity = 1 - E.corte; FRENTE_T.visible = E.corte < .99; FRENTE_T.position.z = E.corte * 1.5;
  CORTE_T.material.opacity = E.corte; CORTE_T.visible = E.corte > .01; CANAIS.forEach(c => c.visible = E.corte > .01); MAT_CANAL.opacity = E.corte;
  brilha(MAT_CANAL, i === 5 && L > .55 ? 1 : 0, t, 0xffb040);
  const aquece = i === 7 ? seg(t, 7, .05, .3) : i === 8 ? 1 - seg(t, 8, .6, 1) : 0; MAT_BARRO.emissive.setHex(0xff5a10); MAT_BARRO.emissiveIntensity = aquece * (.45 + .1 * Math.sin(t * 4)); MAT_BARRO_F.emissiveIntensity = MAT_BARRO.emissiveIntensity;
  MAT_SALA.emissive.setHex(0xff6a1a); MAT_SALA.emissiveIntensity = i === 1 ? seg(t, 1, .2, .6) * (.2 + .08 * Math.sin(t * 6)) : 0;
  // raios de sol batendo na parede (fala 7)
  RAIOS.forEach((r, k) => { r.visible = i === 7 && L > .02; if (!r.visible) return; const y = .7 + k * .5, s = k % 2 ? 1 : -1, P = V(s * (rAt(y) + .05), y, .35), A = P.clone().add(V(s * 3.6, 4.2, .4)), d = A.clone().sub(P);
    r.position.copy(P).add(A).multiplyScalar(.5); r.quaternion.setFromUnitVectors(Y1, d.clone().normalize()); r.scale.set(2.6, d.length() / 9 * seg(t, 7, 0, .25), 2.6); r.material.opacity = .5 + .25 * Math.sin(t * 6 + k); });
  // fungo
  FUNGO_P.forEach((f, k) => { const e = cl(E.fungo * 1.6 - (f.k / 55) * .6) * f.e * (1 + .05 * Math.sin(t * 2 + k)); mt.compose(vP.set(f.x, f.y, .1), qq.identity(), vS.setScalar(Math.max(.0001, e))); FUNGO.setMatrixAt(k, mt); }); FUNGO.instanceMatrix.needsUpdate = true;
  brilha(FUNGO.material, i === 10 && L > .55 ? .6 : 0, t, 0xffe0a0);
  // rainha e ovos
  RAINHA.scale.setScalar(1 + .03 * Math.sin(t * 3)); brilha(RAINHA.children[0].material, i === 11 && L > .6 ? .5 : 0, t, 0xffd080);
  for (let k = 0; k < 60; k++) { const q = ((t * .25 + k / 60) % 1), on = E.ovos > k / 60; const x = -1.0 - q * .5 + Math.sin(k) * .1, y = -2.95 + Math.cos(k * 1.7) * .12;
    mt.compose(vP.set(k < 30 ? x : .2 + (k - 30) * .03 * Math.cos(k), k < 30 ? y : -3.2 + Math.sin(k * 2.1) * .08, .25), qq.setFromAxisAngle(V(0, 0, 1), 1.57), vS.setScalar(on ? 1 : .0001)); OVOS.setMatrixAt(k, mt); } OVOS.instanceMatrix.needsUpdate = true;
  // cupins
  for (let k = 0; k < NCUP; k++) {
    let carrega = 0, pedaco = 0;
    if (i === 0) { if (k >= 120) { someCupim(k); continue; } const q = (((t - T0[0]) * .05 + k / 120) % 1 + 1) % 1, p = C_FILA.getPointAt(q), p2 = C_FILA.getPointAt(Math.min(1, q + .01));
      poeCupim(k, p.x, p.y, p.z, p2.x - p.x, p2.y - p.y, p2.z - p.z, 2.2); }
    else if (i === 2 && k < 40) { const q = ((t * .18 + hs(k)) % 1), y = q * TOPO * E.grow * .96, a = (hs(k + 5) - .5) * 2.2, r = rAt(y / Math.max(E.grow, .05)) + .06;
      poeCupim(k, Math.sin(a) * r, y + .05, Math.cos(a) * r, 0, 1, 0, 1.0); carrega = 1.0; }
    else if (i === 9 && k < 60) { const g = GAL[7 + (k % 2)], q = ((t * .12 + k / 60) % 1), p = g.getPointAt(q), p2 = g.getPointAt(Math.min(1, q + .02)); poeCupim(k, p.x, p.y, .14, p2.x - p.x, p2.y - p.y, 0, 1.3); pedaco = 1.3; }
    else if (i === 10 && k < 50) { const s = 1 + (k % 4 === 0 ? 0 : k % 4 === 1 ? 1 : k % 4 === 2 ? 2 : 3); const [x, y, a] = naSala(k, t, Math.min(s, 4)); poeCupim(k, x, y, .16, Math.cos(a), Math.sin(a), 0, 1.3); pedaco = k % 3 === 0 ? 1.3 : 0; }
    else if (i === 11 && k < 26) { const a = k / 26 * 6.28 + t * .2, x = Math.cos(a) * 1.0 - .1, y = -2.72 + Math.sin(a) * .5; poeCupim(k, x, y, .2, -Math.sin(a), Math.cos(a), 0, 1.4); }
    else if (i === 1 || i >= 3) { const [x, y, a] = naSala(k, t, k % 7); if (i === 1 && k % 3 === 0) { poeCupim(k, x * .7, y + .1, .14, Math.cos(a), Math.sin(a), 0, 1.25); } else poeCupim(k, x, y, .14, Math.cos(a), Math.sin(a), 0, 1.25); }
    else someCupim(k);
    mt.compose(vP.set(carrega ? CUP_H.instanceMatrix.array[k * 16 + 12] : 0, carrega ? CUP_H.instanceMatrix.array[k * 16 + 13] + .07 : 0, carrega ? CUP_H.instanceMatrix.array[k * 16 + 14] : 0), qq.identity(), vS.setScalar(carrega ? 1.2 : .0001)); BOLINHAS.setMatrixAt(k, mt);
    mt.compose(vP.set(pedaco ? CUP_H.instanceMatrix.array[k * 16 + 12] : 0, pedaco ? CUP_H.instanceMatrix.array[k * 16 + 13] + .06 : 0, pedaco ? CUP_H.instanceMatrix.array[k * 16 + 14] + .02 : 0), qq.identity(), vS.setScalar(pedaco ? 1.2 : .0001)); PEDACO.setMatrixAt(k, mt);
  }
  [CUP_C, CUP_H, BOLINHAS, PEDACO].forEach(m => m.instanceMatrix.needsUpdate = true);
  // calor e gás preso no ninho (fala 1)
  CALOR.forEach((m, k) => { m.visible = i === 1 && L > .15; if (!m.visible) return; const s = SALAS[k % 7], q = (t * .5 + hs(k)) % 1; m.position.set(s[0] + (hs(k + 3) - .5) * s[2] * 1.2, s[1] - .2 + q * .7, .3); m.material.opacity = .8 * Math.sin(q * Math.PI); });
  // ar: entra e sai pela parede (4, 6, 8); circula nos canais (5, 7); prédio (12)
  const AR = [...AR_Q.map(m => [m, 'q']), ...AR_F.map(m => [m, 'f']), ...CO2.map(m => [m, 'c'])];
  AR.forEach(([m, tp], k) => { m.visible = false; const q = (t * .22 + hs(k + 11)) % 1, y = .4 + hs(k + 21) * 3.4, s = hs(k + 31) > .5 ? 1 : -1, r = rAt(y);
    if (i === 1 && tp === 'c' && L > .3) { m.visible = true; const sl = SALAS[k % 7]; m.position.set(sl[0] + Math.sin(t + k) * sl[2] * .6, sl[1] + Math.cos(t * .7 + k) * sl[3] * .4, .3); m.scale.setScalar(.6 + seg(t, 1, .3, .9) * .8); return; }
    if (i === 4 && tp !== 'q' && L > .15) { m.visible = true; const sai = tp === 'c', f = sai ? q : 1 - q; m.position.set(s * (r + f * 1.6), y, .2 + (hs(k) - .5)); m.scale.setScalar(1); return; }
    if ((i === 5 && L > .5) || i === 7) { const lado = tp === 'f' ? CHAMINE : (k % 2 ? CAN_E : CAN_D); if (tp === 'c') return; m.visible = true; const p = lado.getPointAt(tp === 'f' ? q : q); m.position.set(p.x, p.y, .3); m.scale.setScalar(i === 5 ? .8 : 1.15);
      if (i === 5) m.material.color.setHex(0xfff0d0), m.material.emissive.setHex(0xfff0d0); else m.material.color.setHex(tp === 'f' ? 0x4ab4ff : 0xff7a2a), m.material.emissive.setHex(tp === 'f' ? 0x4ab4ff : 0xff7a2a); return; }
    if ((i === 6 || i === 8) && tp !== 'q') { m.visible = true; const f = (t * (i === 6 ? .08 : .2) + hs(k + 5)) % 1, sai = tp === 'c', yy = i === 6 ? 1.0 + hs(k + 21) * 1.4 : y, rr = rAt(yy), g = sai ? f : 1 - f;
      m.position.set(-(rr - .45 + g * 1.4) * (i === 8 ? s : 1), yy + Math.sin(t * 2 + k) * .03, .3); m.scale.setScalar(i === 6 ? .9 : 1.1); return; } });
  // prédio que copiou a ideia
  PREDIO.visible = E.predio > .01; PREDIO.scale.set(1, Math.max(.001, E.predio), 1);
  PREDIO_AR.forEach((m, k) => { m.visible = i === 12 && L > .4; if (!m.visible) return; const q = (t * .3 + k / 24) % 1, c = k % 5;
    if (k % 2) m.position.set(9 - 2.6 - q * .2, .3 + q * 5.5, -5 + 1.7); else m.position.set(9 - 2 + c * 1 + .15, 6.2 + q * 2.5, -5 - .1); });
  PESSOA.visible = E.pessoa > .01; PESSOA.scale.setScalar(Math.max(.001, ebk(E.pessoa)));
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set(-2.5 + hs(k + 2) * 5, .3 + hs(k + 5) * 4.5, 1 + hs(k + 7)); m.scale.setScalar(Math.sin(f * Math.PI) * 1.6); m.rotation.set(t, t * 1.3, 0); });
  // setas auxiliares: 1 = falta ar (para baixo nas salas); 7 = circulação (sobe dos lados, desce no meio); 9 = comida?
  SETAS.forEach((g, k) => { g.visible = false; g.scale.setScalar(.5); const b = Math.abs(Math.sin(t * 5 + k)) * .1;
    if (i === 7 && L > .25 && k < 3) { g.visible = true; if (k < 2) { const s = k ? 1 : -1; g.position.set(s * 1.25, 2.4 + b, .45); g.rotation.set(0, 0, Math.PI); } else { g.position.set(0, 2.2 - b, .5); g.rotation.set(0, 0, 0); } }
    if (i === 9 && L > .3 && k < 4) { g.visible = true; const s = [SALAS[1], SALAS[2], SALAS[3], SALAS[4]][k]; g.position.set(s[0], s[1] + s[3] + .15 + b, .3); g.rotation.set(0, 0, 0); }
    if (i === 1 && L > .5 && k < 3) { g.visible = true; const s = SALAS[[0, 1, 2][k]]; g.position.set(s[0], s[1] + s[3] + .2 + b, .3); g.rotation.set(0, 0, 0); } });
  const alvo = i === 2 && L > .72 ? V(0, TOPO + .2, 0) : i === 5 && L > .55 ? V(-1.3, 1.6, .3) : i === 10 && L > .6 ? V(-2.4, -1.35, .3) : i === 11 && L > .6 ? V(0, -2.05, .3) : null;
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .12, 0)); SETA_P.scale.setScalar(i >= 10 ? .45 : .7); SETA_P.rotation.set(0, 0, 0); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[26, 3.5, .6, .3], [24, .3, 0, 0], [17, 1.5, .3, .25], [22, .5, 0, -.15], [16, 1.2, 0, .12], [14, .6, 0, .04], [7.5, .3, 0, -.3], [15, .8, 0, .08],
  [13, .6, 0, -.06], [24, .3, 0, .1], [9, .2, 0, .12], [8, .2, 0, -.1], [36, 4, 0, .3], [30, 2.5, 0, .15], [32, 3, .2, -.2]];
function fx(t, A) { }
