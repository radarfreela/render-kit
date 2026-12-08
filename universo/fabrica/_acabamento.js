// ---------- acabamento (08/12) · kit OPCIONAL de direção de arte. Só existe com window.VISUAL_ALTO; sem ele ACAB = null e a cena fica idêntica ----------
// Uso na cena:  if (ACAB) { ... }  ou  ACAB ? ACAB.mat.pedra(cor, k) : M(cor)
//   ACAB.tex.{pedra, madeira, couro, barro, metal, reboco}(opções) -> { map, bump, rough }  (texturas procedurais em canvas, neutras: a cor vem do material)
//   ACAB.mat.{pedra, lajota, madeira, couro, barro, metal, liquido}(cor, ...) -> material pronto (sombreamento suave, relevo)
//   ACAB.clima(nome)  -> preset de luz: 'adega' | 'dia' | 'noite'     ACAB.pratica(pai, pos, cor, forca) -> luz de lamparina/lâmpada com halo
//   ACAB.raio(de, para, r0, r1, cor, forca) -> feixe de luz na poeira   ACAB.poeira(n, centro, tamanho, cor) -> poeira flutuando
//   ACAB.contato(obj, raio, forca) -> sombra de contato macia sob o objeto   ACAB.suavizar(obj) -> tira o facetado
//   ACAB.ambiente(pos, esconder) -> reflexo da própria cena (vinho/poça refletem a adega)   ACAB.foco(f) -> distância de foco (função de t)
//   O _tail.js chama ACAB.render(t) no lugar de R.render(S, C).
const ACAB = window.VISUAL_ALTO ? await (async () => {
  const AD = 'three/addons/';
  const [{ EffectComposer }, { RenderPass }, { GTAOPass }, { UnrealBloomPass }, { OutputPass }, { ShaderPass }, { BokehPass }] = await Promise.all(
    ['postprocessing/EffectComposer', 'postprocessing/RenderPass', 'postprocessing/GTAOPass', 'postprocessing/UnrealBloomPass', 'postprocessing/OutputPass', 'postprocessing/ShaderPass', 'postprocessing/BokehPass'].map(f => import(AD + f + '.js')));
  const K = { ticks: [], cfg: { ao: 0, msaa: 2, bloom: [.35, .5, .85], dof: 0, vinheta: .8, grao: .03, contraste: 1.08, quente: 0 } };
  // ---- ruído fBm que fecha nas bordas (textura repete sem emenda) ----
  const sm = t => t * t * (3 - 2 * t);
  function ruido(w, h, px, py, oct, sem) {
    const out = new Float32Array(w * h); let amp = 1, tot = 0;
    for (let o = 0; o < oct; o++) { const ax = px << o, ay = py << o, g = new Float32Array(ax * ay); for (let i = 0; i < g.length; i++) g[i] = hs(i * 1.731 + sem * 97.13 + o * 13.7);
      for (let y = 0; y < h; y++) { const fy = y / h * ay, y0 = fy | 0, sy = sm(fy - y0), y1 = (y0 + 1) % ay, r0 = y0 * ax, r1 = y1 * ax;
        for (let x = 0; x < w; x++) { const fx = x / w * ax, x0 = fx | 0, sx = sm(fx - x0), x1 = (x0 + 1) % ax;
          const a = g[r0 + x0] + (g[r0 + x1] - g[r0 + x0]) * sx, b = g[r1 + x0] + (g[r1 + x1] - g[r1 + x0]) * sx; out[y * w + x] += amp * (a + (b - a) * sy); } }
      tot += amp; amp *= .5; }
    for (let i = 0; i < out.length; i++) out[i] /= tot; return out; }
  const pinta = (w, h, f, srgb) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), im = x.createImageData(w, h);
    for (let i = 0, n = w * h; i < n; i++) { const v = f(i, i % w, (i / w) | 0); im.data[i * 4] = v[0]; im.data[i * 4 + 1] = v[1]; im.data[i * 4 + 2] = v[2]; im.data[i * 4 + 3] = 255; }
    x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
  const cinza = v => { v = cl(v) * 255; return [v, v, v]; };
  const borda = (x, y, w, h, e) => { const u = x / w, v = y / h; return cl(Math.min(u, 1 - u, v, 1 - v) / e); };   // 0 na quina, 1 no miolo
  // ---- texturas (tamanho 512; a cor do material dá o tom, a textura dá variação, grão e relevo) ----
  const T = {
    pedra({ sem = 1, quina = .06, w = 512 } = {}) {   // bloco de pedra/arenito: manchas, grão, quinas gastas (cada face do bloco = UV 0..1)
      const a = ruido(w, w, 4, 4, 5, sem), b = ruido(w, w, 32, 32, 3, sem + 5), c = ruido(w, w, 9, 9, 4, sem + 9);
      const E = i => { const x = i % w, y = (i / w) | 0; return sm(borda(x, y, w, w, quina)) * (.85 + .15 * c[i]); };
      return { map: pinta(w, w, i => { const v = .8 + .3 * (a[i] - .5) + .22 * (b[i] - .5) - (c[i] > .62 ? .07 : 0); const e = E(i); return cinza(v * (.7 + .3 * e) * 1.12); }, true),
        bump: pinta(w, w, i => cinza(.55 * E(i) + .3 * a[i] + .2 * b[i] - (c[i] > .62 ? .1 : 0)), false),
        rough: pinta(w, w, i => cinza(.75 + .25 * a[i]), false) };
    },
    lajota({ sem = 3, w = 512 } = {}) {   // piso: pedra com poças/brilho úmido nas manchas baixas
      const p = T.pedra({ sem, quina: .04, w }), a = ruido(w, w, 3, 3, 4, sem + 40);
      p.rough = pinta(w, w, i => cinza(a[i] < .42 ? .18 : .2 + 1.4 * (a[i] - .42)), false); return p;
    },
    madeira({ sem = 2, anel = 22, tabuas = 0, w = 512 } = {}) {   // veio ao longo de U; 'tabuas' > 0 desenha emendas ao longo de V
      const d = ruido(w, w, 2, 8, 4, sem), f = ruido(w, w, 64, 4, 2, sem + 3), n = ruido(w, w, 4, 4, 3, sem + 7);
      const veio = i => { const x = i % w, y = (i / w) | 0; const s = Math.sin((y / w + d[i] * .35) * anel * 6.283); return .5 + .5 * Math.sign(s) * Math.abs(s) ** .45; };
      const tab = i => { if (!tabuas) return 1; const y = ((i / w) | 0) / w * tabuas; const fr = y - Math.floor(y); return cl(Math.min(fr, 1 - fr) / .025); };
      return { map: pinta(w, w, i => { const v = .55 + .22 * veio(i) + .25 * (f[i] - .5) + .2 * (n[i] - .5); return cinza(v * (.35 + .65 * tab(i)) * 1.1); }, true),
        bump: pinta(w, w, i => cinza(.3 + .35 * veio(i) + .3 * f[i] - .5 * (1 - tab(i))), false),
        rough: pinta(w, w, i => cinza(.6 + .3 * f[i]), false) };
    },
    couro({ sem = 4, w = 1024 } = {}) {   // couro: manchas, rugas (vales finos), poros
      const a = ruido(w, w, 5, 5, 5, sem), r1 = ruido(w, w, 10, 14, 4, sem + 1), r2 = ruido(w, w, 26, 20, 3, sem + 2), p = ruido(w, w, 128, 128, 1, sem + 3);
      const vale = i => { const k1 = 1 - Math.abs(2 * r1[i] - 1), k2 = 1 - Math.abs(2 * r2[i] - 1); return Math.max(k1 ** 6, .7 * k2 ** 8); };
      return { map: pinta(w, w, i => { const v = .8 + .3 * (a[i] - .5) - .16 * vale(i) - (p[i] > .8 ? .04 : 0); return cinza(v * 1.1); }, true),
        bump: pinta(w, w, i => cinza(.75 - .6 * vale(i) + .15 * a[i] - (p[i] > .8 ? .12 : 0)), false),
        rough: pinta(w, w, i => cinza(.55 + .3 * vale(i) + .15 * a[i]), false) };
    },
    barro({ sem = 5, aneis = 40, w = 512 } = {}) {   // terracota de torno: pintas, marcas do torno ao longo de V
      const a = ruido(w, w, 4, 4, 5, sem), b = ruido(w, w, 64, 64, 2, sem + 1), d = ruido(w, w, 3, 3, 3, sem + 2);
      const torno = i => .5 + .5 * Math.sin((((i / w) | 0) / w + d[i] * .05) * aneis * 6.283);
      return { map: pinta(w, w, i => cinza((.8 + .3 * (a[i] - .5) + .2 * (b[i] - .5) - .05 * torno(i) - (b[i] > .82 ? .15 : 0)) * 1.1), true),
        bump: pinta(w, w, i => cinza(.5 + .25 * torno(i) + .2 * b[i]), false),
        rough: pinta(w, w, i => cinza(.7 + .25 * a[i]), false) };
    },
    metal({ sem = 6, w = 256 } = {}) {   // ferro velho: ferrugem em manchas
      const a = ruido(w, w, 4, 4, 5, sem), b = ruido(w, w, 40, 40, 2, sem + 1);
      return { map: pinta(w, w, i => { const f = cl((a[i] - .5) * 4); return [lerp(70, 140, f) * (.8 + .3 * b[i]), lerp(70, 80, f) * (.8 + .3 * b[i]), lerp(72, 45, f) * (.8 + .3 * b[i])]; }, true),
        bump: pinta(w, w, i => cinza(.4 + .6 * b[i] * a[i]), false), rough: pinta(w, w, i => cinza(.45 + .5 * a[i]), false) };
    },
    reboco({ sem = 7, w = 512 } = {}) {   // parede rebocada: manchas de umidade e trincas finas
      const a = ruido(w, w, 3, 3, 5, sem), b = ruido(w, w, 48, 48, 2, sem + 1), r = ruido(w, w, 6, 6, 4, sem + 2);
      const trinca = i => (1 - Math.abs(2 * r[i] - 1)) ** 30;
      return { map: pinta(w, w, i => cinza((.8 + .35 * (a[i] - .5) + .15 * (b[i] - .5) - .3 * trinca(i)) * 1.1), true),
        bump: pinta(w, w, i => cinza(.6 + .3 * b[i] - .5 * trinca(i)), false), rough: pinta(w, w, i => cinza(.85 + .15 * b[i]), false) };
    },
  };
  const cache = {}, pega = (nome, o = {}) => cache[nome + JSON.stringify(o)] ||= T[nome](o);
  const rep = (tx, ru, rv) => { if (ru === 1 && rv === 1) return tx; const o = {}; for (const k in tx) { o[k] = tx[k].clone(); o[k].repeat.set(ru, rv); } return o; };
  const std = (cor, tx, o = {}) => new THREE.MeshStandardMaterial({ color: cor, map: tx.map, bumpMap: tx.bump, roughnessMap: tx.rough, roughness: 1, bumpScale: 3, flatShading: false, ...o });
  // ---- materiais prontos ----
  const MAT = {
    pedra: (cor, k = 0) => std(cor, pega('pedra', { sem: 1 + (k % 4) }), { bumpScale: 4 }),
    lajota: (cor, k = 0) => std(cor, pega('lajota', { sem: 11 + (k % 3) }), { bumpScale: 3, roughness: 1 }),
    madeira: (cor, ru = 1, rv = 1, o = {}) => std(cor, rep(pega('madeira', { tabuas: o.tabuas || 0, anel: o.anel || 22 }), ru, rv), { bumpScale: 2 }),
    couro: (cor, o = {}) => std(cor, pega('couro'), { bumpScale: 2, ...o }),
    barro: (cor, o = {}) => std(cor, pega('barro'), { bumpScale: 1.5, ...o }),
    metal: (cor = 0xffffff, o = {}) => std(cor, pega('metal'), { metalness: .6, bumpScale: 2, ...o }),
    reboco: (cor, ru = 1, rv = 1) => std(cor, rep(pega('reboco'), ru, rv), { bumpScale: 2 }),
    liquido: (cor, o = {}) => new THREE.MeshPhysicalMaterial({ color: cor, roughness: .12, metalness: 0, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: 1.6, ...o }),
  };
  const suavizar = obj => obj.traverse(o => [].concat(o.material || []).forEach(m => { if (m.flatShading) { m.flatShading = false; m.needsUpdate = true; } }));
  // ---- halo (sprite aditivo) ----
  const halo = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.18, 'rgba(255,255,255,.55)'); g.addColorStop(.5, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
  // ---- luz prática: lamparina, lâmpada, vela (ponto + halo + spot com sombra para o objeto principal) ----
  function pratica(pai, pos, cor = 0xffa040, forca = 1, alvo = null) {
    const g = new THREE.Group(); g.position.copy(pos); pai.add(g);
    const p = new THREE.PointLight(cor, 16 * forca, 14, 1.7); p.position.y = .5; g.add(p);   // ponto um pouco acima da chama: sem mancha estourada no apoio
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, color: cor, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .55, fog: false })); sp.scale.setScalar(.8 * forca); g.add(sp);
    let s = null; if (alvo) { s = new THREE.SpotLight(cor, 30 * forca, 18, .9, .8, 1.6); s.castShadow = true; s.shadow.mapSize.set(1024, 1024); s.shadow.radius = 6; s.shadow.bias = -.0006; s.shadow.normalBias = .02; g.add(s); pai.add(s.target); s.target.position.copy(alvo); }
    const base = { p: p.intensity, s: s ? s.intensity : 0, h: sp.scale.x };
    return { g, p, s, sp, tremula(t, k = 1) { const f = 1 + k * (.1 * Math.sin(t * 13) * Math.sin(t * 7.3) + .05 * Math.sin(t * 31)); p.intensity = base.p * f; if (s) s.intensity = base.s * f; sp.scale.setScalar(base.h * (.95 + .08 * f)); } };
  }
  // ---- feixe de luz (volume falso: cone aditivo que some nas bordas e ao longo do comprimento) ----
  function raio(de, para, r0 = .3, r1 = 2.5, cor = 0xffe0b0, forca = .25, pai = S) {
    const d = para.clone().sub(de), L = d.length(), geo = new THREE.CylinderGeometry(r0, r1, L, 48, 1, true); geo.translate(0, -L / 2, 0);
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { cor: { value: new THREE.Color(cor) }, f: { value: forca }, t: { value: 0 } },
      vertexShader: 'varying vec3 vN;varying vec3 vV;varying float vY;void main(){vY=-position.y;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
      fragmentShader: `uniform vec3 cor;uniform float f;uniform float t;varying vec3 vN;varying vec3 vV;varying float vY;
        void main(){float e=pow(abs(dot(normalize(vN),normalize(vV))),2.5);float l=${L.toFixed(3)};float a=smoothstep(0.,.15*l,vY)*(1.-smoothstep(.45*l,l,vY));
        float n=.75+.25*sin(vY*3.1+t*.4)*sin(vY*1.3-t*.3);gl_FragColor=vec4(cor*e*a*f*n,1.);}` });
    const me = new THREE.Mesh(geo, m); me.position.copy(de); me.quaternion.setFromUnitVectors(V(0, -1, 0), d.normalize()); me.renderOrder = 5; pai.add(me);
    K.ticks.push(t => m.uniforms.t.value = t); return me;
  }
  // ---- poeira em suspensão (pontos que brilham onde há luz) ----
  function poeira(n = 300, centro = V(0, 0, 0), tam = V(6, 5, 4), cor = 0xffe6c0, pai = S) {
    const geo = new THREE.BufferGeometry(), P = new Float32Array(n * 3); geo.setAttribute('position', new THREE.BufferAttribute(P, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: halo, color: cor, size: .05, transparent: true, opacity: .7, depthWrite: false, blending: THREE.AdditiveBlending })); pai.add(pts);
    K.ticks.push(t => { for (let k = 0; k < n; k++) { const a = hs(k + 500), b = hs(k + 900), c = hs(k + 1300);
      P[k * 3] = centro.x + (a - .5) * tam.x + Math.sin(t * .3 + k) * .15; P[k * 3 + 1] = centro.y + (((b + t * (.01 + .02 * c)) % 1) - .5) * tam.y; P[k * 3 + 2] = centro.z + (c - .5) * tam.z + Math.cos(t * .23 + k) * .15; }
      geo.attributes.position.needsUpdate = true; });
    return pts;
  }
  // ---- sombra de contato (mancha macia multiplicada no apoio) ----
  const manchaTx = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.5, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
  function contato(pai, pos, rx = 1, rz = 1, forca = .6) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: manchaTx, transparent: true, opacity: forca, depthWrite: false, fog: false }));
    m.rotation.x = -Math.PI / 2; m.position.copy(pos); m.scale.set(rx, rz, 1); m.renderOrder = 2; pai.add(m); return m;
  }
  // ---- presets de clima (mexem nas luzes do _head: hemi, sol, R, S.fog) ----
  function clima(nome) {
    R.shadowMap.type = THREE.PCFSoftShadowMap; sol.shadow.radius = 5; sol.shadow.normalBias = .02; sol.shadow.bias = -.0004;
    if (nome === 'adega') {   // interior escuro: luz fria e dura de janela alta, prática quente, ar com poeira
      hemi.intensity = .55; hemi.color.setHex(0xbcc8ff); hemi.groundColor.setHex(0x2a1e16); sol.intensity = 3.2; sol.color.setHex(0xdfe6ff);
      S.fog = new THREE.FogExp2(S.background.getHex(), .028); R.toneMappingExposure = 1.25; Object.assign(K.cfg, { bloom: [.5, .6, .85], vinheta: .7, quente: .06 });
    } else if (nome === 'noite') {
      hemi.intensity = .2; sol.intensity = .6; sol.color.setHex(0x8aa0ff); S.fog = new THREE.FogExp2(S.background.getHex(), .035); R.toneMappingExposure = 1.3; Object.assign(K.cfg, { bloom: [.8, .6, .6], vinheta: .65 });
    } else { hemi.intensity *= .7; sol.intensity *= 1.2; Object.assign(K.cfg, { bloom: [.25, .5, .9], vinheta: .85 }); }
  }
  // ---- reflexo da própria cena (uma captura no 1º quadro) ----
  let capt = null; const ambiente = (pos, esconder = [], forca = 1) => { capt = { pos, esconder, forca }; };
  // ---- pós: AO de contato, foco (DOF), brilho, cor/vinheta/grão ----
  let cp = null, bokeh = null, acab = null, focoF = null, prim = true;
  function montaPos() {
    Object.assign(K.cfg, window.ACAB_CFG || {});   // ajuste fino/medição: window.ACAB_CFG = { ao: 0, dof: 0, msaa: 0 }
    const rt = new THREE.WebGLRenderTarget(W, H, { samples: K.cfg.msaa ?? 4, type: THREE.HalfFloatType });
    cp = new EffectComposer(R, rt); cp.setSize(W, H); cp.addPass(new RenderPass(S, C));
    if (K.cfg.ao) { const ao = new GTAOPass(S, C, W, H); ao.updateGtaoMaterial({ radius: .8, distanceExponent: 1.5, thickness: 1.5, scale: 1.4, samples: 12 }); ao.blendIntensity = K.cfg.ao; cp.addPass(ao); }
    if (K.cfg.dof) { bokeh = new BokehPass(S, C, { focus: 10, aperture: K.cfg.dof, maxblur: .006 }); cp.addPass(bokeh); }
    cp.addPass(new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), ...K.cfg.bloom));
    cp.addPass(new OutputPass());
    acab = new ShaderPass({ uniforms: { tDiffuse: { value: null }, sem: { value: 0 }, vin: { value: K.cfg.vinheta }, grao: { value: K.cfg.grao }, con: { value: K.cfg.contraste }, q: { value: K.cfg.quente } },
      vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform sampler2D tDiffuse;uniform float sem,vin,grao,con,q;varying vec2 vUv;float r(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+sem)*43758.5453);}
        void main(){vec4 c=texture2D(tDiffuse,vUv);vec2 d=vUv-.5;d.x*=.7;float v=smoothstep(.8,.2,length(d));c.rgb*=mix(vin,1.,v);
        float y=dot(c.rgb,vec3(.299,.587,.114));c.rgb=mix(vec3(y),c.rgb,1.06);c.rgb=(c.rgb-.5)*con+.5;
        c.rgb+=vec3(q,q*.35,-q*.6)*smoothstep(.15,.7,y)+vec3(-q*.4,0.,q*.5)*(1.-smoothstep(0.,.3,y));c.rgb+=(r(vUv*1000.)-.5)*grao;gl_FragColor=c;}` });
    cp.addPass(acab);
  }
  function primeiro() {
    if (capt) { const was = capt.esconder.map(o => o.visible); capt.esconder.forEach(o => o.visible = false);
      const crt = new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType }), cc = new THREE.CubeCamera(.1, 80, crt); cc.position.copy(capt.pos); S.add(cc); cc.update(R, S); S.remove(cc);
      capt.esconder.forEach((o, k) => o.visible = was[k]); S.environment = new THREE.PMREMGenerator(R).fromCubemap(crt.texture).texture; }
    S.traverse(o => [].concat(o.material || []).forEach(m => { if ('envMapIntensity' in m && !(m.isMeshPhysicalMaterial)) m.envMapIntensity = capt ? capt.forca : .3; }));
    montaPos();
  }
  return {
    tex: T, mat: MAT, ruido, pinta, suavizar, pratica, raio, poeira, contato, clima, ambiente, cfg: K.cfg,
    tick: f => K.ticks.push(f), foco: f => { focoF = f; },
    render(t) { if (prim) { prim = false; primeiro(); } K.ticks.forEach(f => f(t)); acab.uniforms.sem.value = (t * 30 | 0) % 97;
      if (bokeh) bokeh.uniforms.focus.value = focoF ? focoF(t) : C.position.length(); cp.render(); },
  };
})() : null;
