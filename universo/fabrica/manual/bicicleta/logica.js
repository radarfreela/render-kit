// ---------- BICICLETA · animação fala a fala ----------
const SETA_P = seta(); BIKE.add(SETA_P); PEDAIS[0].p.material = PEDAIS[0].p.material.clone(); [PERNAS[0].coxa, PERNAS[0].canela, PERNAS[0].pe, BRACOS[0]].forEach(m => m.material = m.material.clone());
const SETAS_F = [...Array(4)].map(() => { const g = seta(); RAIZ.add(g); return g; });
const nome = (i, p) => tAbs(i, p) - .15;
// velocidade (m/s) por fala; com ela se integra distância, giro da roda e da corrente (tabela fixa: cada quadro é independente)
const IK = 4;                                                   // catraca usada: 0 = pequena ... 4 = grande
function rrDe(t) { const i = fala(t); if (i < 6) return [RCAT[0], 0]; if (i === 6) { const f = seg(t, 6, .45, .7); return [lerp(RCAT[0], RCAT[IK], f), f * IK]; }
  if (i === 7) { const f = seg(t, 7, .45, .62); return [lerp(RCAT[IK], RCAT[0], f), (1 - f) * IK]; } return [RCAT[0], 0]; }
function vel(t) { const i = fala(t);
  if (i === 0) return 1.3 * seg(t, 0, .6, .9); if (i === 1) return 1.1; if (i === 2) return 1.4; if (i === 3) return 1.9; if (i === 4) return 2.4;
  if (i === 5) return lerp(2.4, .55, seg(t, 5, 0, .3)); if (i === 6) return lerp(.55, 1.2, seg(t, 6, .6, .9)); if (i === 7) return lerp(1.1, 3.2, seg(t, 7, .5, .8));
  if (i === 8) return 3.2 * (1 - seg(t, 8, 0, .2)); if (i === 9) return 2.6 * seg(t, 9, 0, .15) + .01; if (i === 10) return 1.6; if (i === 11) return 1.8;
  if (i === 12) return 1.8 * (1 - seg(t, 12, .12, .62)); if (i === 13) return 2.2 * seg(t, 13, .1, .5); return 2.2; }
const DT = .02, NT = Math.ceil((window.DUR + 1) / DT) + 2, TAB = new Float32Array(NT * 3);   // [distância, ângulo da roda, corrente]
{ let D = 0, Ch = 0; for (let k = 0; k < NT; k++) { const t = k * DT, v = vel(t), [rr] = rrDe(t); TAB[k * 3] = D; TAB[k * 3 + 1] = D / RW; TAB[k * 3 + 2] = Ch; D += v * DT; Ch += v / RW * rr * DT; } }
const tab = (t, q) => { const x = cl(t / DT, 0, NT - 1.001), k = Math.floor(x), f = x - k; return lerp(TAB[k * 3 + q], TAB[(k + 1) * 3 + q], f); };
// obstáculo: a bola para 0,9 m à frente da roda quando a bicicleta para
const D_PARA = tab(FIM[12] - .05, 0), X_BOLA = FA.x + RW + .9 + .22;
function estado(t) {
  const i = fala(t), L = loc(t, i);
  const monta = i === 0 ? seg(t, 0, 0, .3) : 1, senta = i === 0 ? seg(t, 0, .32, .58) : 1;
  const coroa = i < 2 ? 0 : i === 2 ? seg(t, 2, .05, .4) : 1;
  const corrente = i < 3 ? 0 : i === 3 ? seg(t, 3, .02, .4) : 1, catraca = i < 3 ? 0 : i === 3 ? seg(t, 3, .3, .45) : 1;
  const cassete = i < 6 ? 0 : i === 6 ? seg(t, 6, .05, .35) : i <= 7 ? 1 : 1;
  const subida = i === 5 ? seg(t, 5, 0, .35) : i === 6 ? 1 : i === 7 ? 1 - seg(t, 7, 0, .25) : 0;
  let lean = 0, steer = 0;
  if (i === 8) lean = 1.25 * seg(t, 8, .3, .95) ** 1.6;
  if (i === 9) { const a = seg(t, 9, .12, .38), b = seg(t, 9, .4, .72), c = seg(t, 9, .75, .95); lean = .32 * a * (1 - b) - .06 * b * (1 - c); steer = -.55 * cl(a * 1.4 - .3) * (1 - b) + .1 * b * (1 - c); }
  const freio = i === 12 ? seg(t, 12, 0, .15) * (1 - seg(t, 12, .8, 1)) : 0;
  const bola = i === 11 ? seg(t, 11, .15, .6) : i === 12 ? 1 : i === 13 ? 1 - seg(t, 13, 0, .5) : 0;
  const eixo = i === 10 ? seg(t, 10, .2, .5) : 0;
  const fim = i >= 13 ? seg(t, 13, .2, .6) : 0;
  return { i, L, monta, senta, coroa, corrente, catraca, cassete, subida, lean, steer, freio, bola, eixo, fim };
}
// [x do foco, y do foco] — o cenário desliza para centralizar a peça
const FOCO = [[0, 0], [0, 0], [0, 0], [-.28, 0], [-.27, 0], [0, 0], [-.55, 0], [-.28, 0], [0, 0], [0, 0], [.5, 0], [1.6, 0], [1.25, 0], [0, 0], [0, 0]];
function aplica(t) {
  const E = estado(t), i = E.i, L = E.L;
  { const k0 = FOCO[Math.max(0, i - 1)], k1 = FOCO[i], f = i === 0 ? 1 : eio((t - T0[i]) / 2.2); RAIZ.position.set(-lerp(k0[0], k1[0], f), -lerp(k0[1], k1[1], f), 0); }
  RAIZ.rotation.z = .17 * eio(E.subida);
  const D = tab(t, 0), wa = tab(t, 1), ch = tab(t, 2), [rr, kc] = rrDe(t);
  TRECHOS.forEach((g, k) => { g.position.x = ((k - 2) * PER - D) % (PER * 5); if (g.position.x < -PER * 2.5) g.position.x += PER * 5; if (g.position.x > PER * 2.5) g.position.x -= PER * 5; });
  // montagem: rodas entram rolando dos lados, quadro desce, ciclista senta
  const m = eio(E.monta);
  RODA_T.position.set(RA.x - 3 * (1 - m), RA.y, 0); RODA_F.position.copy(rel(FA)).add(V(3 * (1 - m), 0, 0));
  RODA_T.rotation.z = -wa + (1 - m) * 9; RODA_F.rotation.z = -wa - (1 - m) * 9;
  QUADRO.position.y = .9 * (1 - eio(seg(t, 0, .05, .28) + (i > 0 ? 1 : 0))); GARFO.position.y = QUADRO.position.y; MESA.position.y = QUADRO.position.y; GUIDAO.visible = MESA.visible = true;
  GUIDAO.position.copy(rel(V(HT.x - .06, HT.y + .12 + QUADRO.position.y, 0)));
  const sv = eio(E.senta); PESSOA.visible = sv > .01; PESSOA.position.y = .6 * (1 - sv); PESSOA.scale.setScalar(Math.max(.01, sv));
  // inclinação (queda e correção) e direção
  BIKE.rotation.x = E.lean; FRENTE.quaternion.setFromAxisAngle(EIXO, E.steer);
  // transmissão
  const crank = ch / RF;
  COROA.visible = PEDIV.visible = E.coroa > .01; COROA.scale.setScalar(Math.max(.01, ebk(E.coroa))); PEDIV.scale.setScalar(Math.max(.01, ebk(E.coroa)));
  COROA.rotation.z = -crank; PEDIV.rotation.z = -crank;
  CASSETE.rotation.z = -wa;
  CATRACAS.forEach((c, k) => { c.visible = k === 0 ? E.catraca > .01 : E.cassete > .01; const f = k === 0 ? E.catraca : cl(E.cassete * 1.5 - k * .1); c.scale.setScalar(Math.max(.01, ebk(f))); });
  CAMBIO.visible = E.cassete > .01; CAMBIO.scale.setScalar(Math.max(.01, ebk(E.cassete)));
  const zr = ZT - kc * .011; CAMBIO.position.set(RA.x + .02, RA.y - rr - .05, zr + .012);
  const lc = laco(rr, zr), N = ELOS.length;
  ELOS.forEach((e, k) => { const [p, d] = noLaco(lc, ch + k * lc.tot / N); e.position.copy(p); e.rotation.set(0, 0, Math.atan2(d.y, d.x)); e.visible = E.corrente > .01 && k / N <= E.corrente; });
  // pernas: sem pedal elas empurram o chão; com pedal seguem os pedais
  PERNAS.forEach(P => { let alvo;
    if (E.coroa > .5) { const a = -crank + (P.s > 0 ? 0 : Math.PI); alvo = V(BB.x + Math.sin(a) * .17 * 1, BB.y - Math.cos(a) * .17, 0); }
    else { const ph = D / .55 * Math.PI + (P.s > 0 ? 0 : Math.PI); alvo = i === 0 ? V(.0, .05, 0) : V(.02 + .32 * Math.cos(ph), .04 + .1 * Math.max(0, Math.sin(ph)), 0); }
    perna(P, alvo); });
  { const close = [2, 3, 4, 6, 7].includes(i); [PERNAS[0].coxa, PERNAS[0].canela, PERNAS[0].pe, BRACOS[0]].forEach(m => { m.material.transparent = true; m.material.opacity = close ? .22 : 1; m.material.depthWrite = !close; }); }
  // esforço na subida: gotas de suor e corpo curvado
  GOTAS.forEach((g, k) => { g.visible = (i === 5 || (i === 6 && L < .5)) && L > .2; if (!g.visible) return; const q = (t * .9 + k / 6) % 1; g.position.set(.3 + q * .1 + hs(k) * .05, 1.72 - q * .5, (hs(k + 3) - .5) * .2); });
  PESSOA.rotation.z = (i === 5 || i === 6 ? -.06 * (1 + Math.sin(t * 6) * .5) : 0);
  // freio: manete apertada, sapatas encostam no aro
  MANETE.rotation.z = -.35 * eio(E.freio) * 0 ; MANETE.rotation.y = .5 * eio(E.freio);
  SAPATAS.forEach((s, k) => { s.position.z = (k ? -1 : 1) * lerp(.06, .03, eio(E.freio)); s.material.emissive.setHex(0xff3a1a); s.material.emissiveIntensity = E.freio > .5 && i === 12 && L < .62 ? .6 + .4 * Math.sin(t * 20) : 0; });
  // bola de praia rolando para a rua
  BOLA.visible = E.bola > .01; if (BOLA.visible) { const x = X_BOLA + Math.min(D_PARA - D, .7); BOLA.position.set(x, .22, lerp(-2.6, -.25, eio(cl(E.bola))) + (i === 13 ? 4 * seg(t, 13, 0, .6) : 0)); BOLA.rotation.set(t * 2, 0, t * 1.5); }
  LINHA_PARE.visible = false;
  // eixo de direção prolongado até o chão (garfo inclinado): o ponto onde o eixo toca o chão fica à frente do ponto onde a roda encosta
  MAT_EIXO.opacity = eio(E.eixo); PONTO_RODA.material.opacity = eio(E.eixo);
  { const a = HT.clone(), b = HB.clone().add(EIXO.clone().multiplyScalar(-(HB.y - .005) / EIXO.y)); TRACOS.forEach((m, k) => { const p = a.clone().lerp(b, (k + .5) / TRACOS.length); m.position.set(p.x, p.y, .07); m.lookAt(b.x, b.y, .07); m.rotateX(Math.PI / 2); m.visible = E.eixo > .01; });
    PONTO_EIXO.position.set(b.x, .01, .07); PONTO_RODA.position.set(FA.x, .012, .07); PONTO_EIXO.visible = PONTO_RODA.visible = E.eixo > .01; }
  GARFO.children.forEach(c => { c.material.emissive.setHex(0xffb000); c.material.emissiveIntensity = i === 10 && t > nome(10, 'garfo') ? .45 + .3 * Math.sin(t * 7) : 0; });
  // halo amarelo na peça apresentada
  let halo = null, hr = .1;
  if (i === 2 && t > nome(2, 'coroa')) halo = V(BB.x, BB.y, ZT + .02), hr = RF + .03;
  if (i === 3 && t > nome(3, 'catraca') && L < .7) halo = V(RA.x, RA.y, ZT + .02), hr = RCAT[0] + .03;
  if (i === 4) { const q = Math.floor(L * 4) % 2; halo = q ? V(RA.x, RA.y, ZT + .02) : V(BB.x, BB.y, ZT + .02); hr = q ? RCAT[0] + .03 : RF + .03; }
  if (i === 6 && t > nome(6, 'cambio')) halo = V(CAMBIO.position.x, CAMBIO.position.y - .02, CAMBIO.position.z + .02), hr = .09;
  if (i === 7) halo = V(RA.x, RA.y, zr + .02), hr = rr + .03;
  HALO.visible = !!halo; MAT_HALO.opacity = halo ? .75 + .25 * Math.sin(t * 7) : 0; if (halo) { HALO.position.copy(halo); HALO.scale.setScalar(hr); HALO.geometry.parameters; }
  RODA_T.marca.visible = i === 4 || i === 7;
  PEDAIS[0].p.material.emissive.setHex(0xffb000); PEDAIS[0].p.material.emissiveIntensity = i === 4 || i === 7 ? .8 : 0;
  // linhas de velocidade e brilhos finais
  const v = vel(t); LINHAS_VEL.forEach((m, k) => { m.material.opacity = cl((v - 2) * .4) * .6; const q = (t * 1.3 + hs(k)) % 1; m.position.set(1.5 - q * 4, .3 + hs(k + 2) * 1.4, .4 + hs(k + 5) * .6); m.scale.x = 1 + v * .3; });
  BRILHOS.forEach((m, k) => { m.visible = E.fim > .01; if (!m.visible) return; const f = (t * .6 + hs(k)) % 1; m.position.set((hs(k + 2) - .5) * 4, .2 + hs(k + 5) * 2, (hs(k + 7) - .5) * 2); m.scale.setScalar(Math.sin(f * Math.PI) * 1.6 * E.fim); m.rotation.set(t, t * 1.3, 0); });
  // setas de força
  SETAS_F.forEach(g => { g.visible = false; g.rotation.set(0, 0, 0); });
  const S2 = (k, x, y, z, esc, rz = 0) => { const g = SETAS_F[k]; g.visible = true; g.scale.setScalar(esc); g.position.set(x, y, z); g.rotation.set(0, 0, rz); };
  if (i === 1 && L > .15) [0, 1].forEach(k => S2(k, -.1 + k * .25 - ((t * .8 + k * .5) % 1) * .2, .35, .25, .22, -Math.PI / 2));
  if (i === 5 && L > .2) [0, 1].forEach(k => S2(k, -.4 + k * .8, 1.15 + Math.abs(Math.sin(t * 5 + k)) * .05, .2, .22, Math.PI * 0));
  if (i === 8 && L > .25 && L < .75) S2(0, 0, 1.9, .5, .3, -Math.PI / 2 * 0 + Math.PI * .5);
  // seta da peça apresentada (presa na bicicleta)
  let alvo = null, esc = .22;
  if (i === 2 && t > nome(2, 'coroa')) alvo = V(BB.x, BB.y + RF + .1, ZT);
  if (i === 3 && t > nome(3, 'catraca') && L < .7) alvo = V(RA.x, RA.y + RCAT[0] + .1, ZT);
  if (i === 6 && t > nome(6, 'cambio')) alvo = V(CAMBIO.position.x, CAMBIO.position.y + .12, CAMBIO.position.z), esc = .18;
  if (i === 10 && t > nome(10, 'garfo')) alvo = V(.52, .7, .08);
  if (i === 12 && t > nome(12, 'freio')) alvo = V(FA.x - .07, FA.y + RW + .1, .06);
  SETA_P.visible = !!alvo; if (alvo) { SETA_P.position.copy(alvo).add(V(0, Math.abs(Math.sin(t * 5)) * .04, 0)); SETA_P.scale.setScalar(esc); }
  return { E };
}
// [distância, altura, alvo y, giro]
const CAMK = [[5.3, 1.35, .8, .18], [4.2, .8, .5, -.32], [1.55, .5, .3, .38], [2.7, .75, .38, .22], [2.5, .62, .36, .08], [5.6, 2.2, 1.0, .55], [1.35, .45, .32, .3],
  [2.2, .62, .36, .12], [5.2, 1.5, .75, 1.2], [5.8, 1.5, .8, 1.38], [2.1, .75, .45, .85], [6.8, 2.2, .5, .25], [4.6, 1.3, .6, .4], [6.6, 1.9, .85, -.35], [8.2, 2.7, 1.0, .2]];
function fx(t, A) { }
