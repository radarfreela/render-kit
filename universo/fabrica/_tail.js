// ---------- legenda ----------
const O = document.getElementById('h').getContext('2d');
function legenda(t) { let k = -1; for (let j = 0; j < PAL.length; j++) if (PAL[j][1] <= t + .02) k = j; if (k < 0) return; const [w0, s, e] = PAL[k], prox = PAL[k + 1]; if (t > e + .3 && (!prox || t < prox[1])) return;
  let w = w0.replace(/[.,!?;:]+$/g, ''); if (!w) return; w = w.charAt(0).toUpperCase() + w.slice(1); const rev = REV.has(k), a = eo((t - s) / .08);
  O.save(); O.globalAlpha = a; O.translate(W / 2, 1560); if (rev) { const sc = .6 + .55 * ebk((t - s) / .35); O.scale(sc * 1.45, sc * 1.45); }
  O.font = '900 92px Int'; O.textAlign = 'center'; O.textBaseline = 'middle'; O.lineJoin = 'round'; O.lineWidth = 16; O.strokeStyle = '#000'; O.strokeText(w, 0, 0); O.fillStyle = rev ? '#ffd21f' : '#fff'; O.fillText(w, 0, 0); O.restore(); }
function rotulo(t) { for (const j of REV) { if (REV.has(j - 1)) continue; let k = j; while (REV.has(k + 1)) k++;   // nomes de várias palavras viram um rótulo só
  const s = PAL[j][1], e = PAL[k][2] + 1.6; if (t < s || t > e) continue;
  const w = PAL.slice(j, k + 1).map(p => p[0].replace(/[.,!?;:]+$/g, '')).join(' ').toUpperCase(), a = Math.min(eo((t - s) / .15), eo((e - t) / .25)), sc = .7 + .3 * ebk((t - s) / .3);
  O.save(); O.globalAlpha = a; O.translate(W / 2, 330); O.rotate(-.035); O.scale(sc, sc); O.font = '900 74px Int'; O.textAlign = 'center'; O.textBaseline = 'middle'; O.lineJoin = 'round';
  O.lineWidth = 14; O.strokeStyle = '#000'; O.strokeText(w, 0, 0); O.fillStyle = '#ffd21f'; O.fillText(w, 0, 0); O.restore(); } }
function gancho(t) { const G = window.GANCHO; if (!G || t > 3.2) return;   // 01/12: pergunta escrita no 1º segundo (teste de retenção)
  const a = Math.min(eo(t / .12), eo((3.2 - t) / .35)), sc = .85 + .15 * ebk(t / .3); O.save(); O.globalAlpha = a; O.translate(W / 2, 400); O.scale(sc, sc);
  O.font = '900 86px Int'; O.textAlign = 'center'; O.textBaseline = 'middle'; O.lineJoin = 'round';
  const L = []; let cur = ''; for (const w of G.split(' ')) { const tt = cur ? cur + ' ' + w : w; if (O.measureText(tt).width > 940 && cur) { L.push(cur); cur = w; } else cur = tt; } L.push(cur);
  L.forEach((l, i) => { const y = (i - (L.length - 1) / 2) * 104; O.lineWidth = 18; O.strokeStyle = '#000'; O.strokeText(l, 0, y); O.fillStyle = i === L.length - 1 ? '#ffd21f' : '#fff'; O.fillText(l, 0, y); }); O.restore(); }
window.render = t => {
  camera(t); const A = aplica(t); fx(t, A);
  NUVENS.forEach((g, k) => g.position.x = -25 + k * 8 + t * .15);
  (typeof ACAB !== 'undefined' && ACAB) ? ACAB.render(t) : R.render(S, C); O.clearRect(0, 0, W, H);
  const rv = [...REV].some(j => t >= PAL[j][1] - .05 && t <= PAL[j][2] + .5); if (rv) { O.save(); const g = O.createRadialGradient(W / 2, 800, 50, W / 2, 800, 760); g.addColorStop(0, 'rgba(255,225,110,.22)'); g.addColorStop(1, 'rgba(255,225,110,0)'); O.fillStyle = g; O.fillRect(0, 0, W, H); O.restore(); }
  legenda(t); rotulo(t); gancho(t);
};
await document.fonts.load('800 40px Int'); window.render(0); window.__pronto = true; window.PRONTO = true;
</script></body></html>
