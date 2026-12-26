/* Chủ đề Giáng sinh – phần chuyển động. Không đụng tới code thanh toán, key hay link tải. */
(function () {
  'use strict';
  const root = document.documentElement;
  if (!root.classList.contains('noel')) return;

  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = matchMedia('(max-width: 960px)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const html = (s) => { const t = document.createElement('template'); t.innerHTML = s.trim(); return t.content.firstChild; };

  let live = !reduce && store.get('noel-fx') !== '0';   // hiệu ứng đang chạy?
  root.classList.toggle('noel-calm', !live);

  const font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Grenze+Gotisch:wght@600&display=swap';
  document.head.appendChild(font);

  // Lời chúc đổi theo ngày (giờ Việt Nam)
  const vn = new Date(Date.now() + 7 * 3600e3);
  const greet = vn.getUTCFullYear() >= 2027 ? 'Chúc mừng năm mới' : (vn.getUTCMonth() === 11 && vn.getUTCDate() > 26) ? 'Mùa lễ hội ấm áp' : 'Giáng sinh an lành';

  const hero = $('.hero');
  const heroWrap = hero && $('.wrap', hero);
  const isHome = !!$('#top.hero');

  /* ============ Hình vẽ dùng chung ============ */
  const BOW = '<svg class="n-bow" viewBox="0 0 200 120" aria-hidden="true"><path d="M92 58C70 74 52 96 40 118l22-5 10 7c10-22 20-40 34-54z" fill="#b98718"/><path d="M108 58c22 16 40 38 52 60l-22-5-10 7C118 98 108 80 94 66z" fill="#c9961f"/><path d="M98 54C76 10 30-2 14 14c-14 14-4 52 22 60 22 6 48-6 62-20z" fill="#e4b43c"/><path d="M98 54C80 34 50 26 38 34c-10 8-4 24 12 28 18 4 36-2 48-8z" fill="#a97911"/><path d="M102 54c22-44 68-56 84-40 14 14 4 52-22 60-22 6-48-6-62-20z" fill="#efc65b"/><path d="M102 54c18-20 48-28 60-20 10 8 4 24-12 28-18 4-36-2-48-8z" fill="#b98718"/><path d="M34 16c14-4 34 4 50 20M166 16c-14-4-34 4-50 20" stroke="#fbe7ad" stroke-width="4" stroke-linecap="round" fill="none"/><rect x="84" y="36" width="32" height="38" rx="12" fill="#f3cf73"/><path d="M92 42v26M108 42v26" stroke="#c9961f" stroke-width="3" stroke-linecap="round"/></svg>';

  const pine = (x, y, h, c, snow) => {
    const w = h * .46; let d = '', s = '';
    for (let i = 0; i < 4; i++) {
      const t = y - h + i * h * .21, b = t + h * .34, ww = w * (.36 + i * .213) / 1;
      d += `M${x} ${t}L${x + ww} ${b}Q${x} ${b - h * .05} ${x - ww} ${b}Z`;
      if (snow) s += `M${x} ${t}L${x + ww * .52} ${t + (b - t) * .5}Q${x + ww * .2} ${t + (b - t) * .4} ${x + ww * .06} ${t + (b - t) * .56}Q${x - ww * .2} ${t + (b - t) * .36} ${x - ww * .5} ${t + (b - t) * .49}Z`;
    }
    return `<rect x="${x - h * .025}" y="${y - h * .1}" width="${h * .05}" height="${h * .12}" fill="#2b1a12"/><path d="${d}" fill="${c}"/>${snow ? `<path d="${s}" fill="${snow}"/>` : ''}`;
  };

  // Mép tuyết đọng, sinh ngẫu nhiên theo bề rộng
  function capPath(w, amp, inset) {
    const x0 = inset, x1 = w - inset, n = Math.max(3, Math.round((x1 - x0) / 46)), step = (x1 - x0) / n, base = 20;
    let d = `M${x0} ${base + 2}Q${x0 - 5} ${base - 8} ${x0 + 9} ${base - 10}`;
    let py = base - 10;
    for (let i = 1; i <= n; i++) {
      const x = x0 + i * step, y = i === n ? base - 9 : base - rnd(6, amp);
      d += `C${x - step * .6} ${py} ${x - step * .45} ${y} ${i === n ? x - 9 : x} ${y}`; py = y;
    }
    d += `Q${x1 + 5} ${base - 8} ${x1} ${base + 2}`;
    let x = x1;
    while (x > x0 + 14) { const s = Math.min(rnd(16, 40), x - x0), dip = rnd(1, 7); d += `q${-s / 2} ${dip * 2} ${-s} 0`; x -= s; }
    return d + 'Z';
  }
  const caps = [];
  function addCap(el, amp, inset) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'n-cap'); svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = '<path fill="url(#n-snowfill)"/>';
    el.appendChild(svg); caps.push(svg);
    let last = 0;
    const draw = () => { const w = el.offsetWidth; if (!w || Math.abs(w - last) < 2) return; last = w; svg.setAttribute('viewBox', `0 0 ${w} 26`); svg.firstChild.setAttribute('d', capPath(w, amp, inset)); };
    draw(); if ('ResizeObserver' in window) new ResizeObserver(draw).observe(el);
  }
  document.body.appendChild(html('<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="n-snowfill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fbfefd"/><stop offset="1" stop-color="#cfe1da"/></linearGradient></defs></svg>'));

  /* ============ Menu: mũ Noel + dây đèn sáng dần theo cuộn trang ============ */
  const nav = $('.nav');
  const brand = $('.brand', nav);
  if (brand) brand.appendChild(html('<svg class="n-hat" viewBox="0 0 64 50" aria-hidden="true"><path d="M10 38C12 16 28 4 44 8c8 2 13 9 13 19-5-5-9-6-13-5 5 5 7 10 7 16z" fill="#cf2429"/><path d="M44 8c8 2 13 9 13 19-5-5-9-6-13-5-2-4-3-9 0-14z" fill="#8f1216"/><rect x="5" y="33" width="51" height="13" rx="6.5" fill="#fff"/><circle cx="57" cy="29" r="6.5" fill="#fff"/></svg>'));
  const lights = html('<div class="n-lights" aria-hidden="true"></div>');
  nav.appendChild(lights);
  const COL = ['#ffc93c', '#ff4b46', '#3fd08d', '#fff1c9'];
  let bulbs = [];
  function drawLights() {
    const w = nav.offsetWidth, span = small ? 92 : 148, n = Math.ceil(w / span), s = w / n, sag = small ? 13 : 19, per = small ? 2 : 3, k = small ? .72 : 1;
    let wire = 'M0 0', b = '', c = 0;
    for (let i = 0; i < n; i++) {
      wire += `Q${(i + .5) * s} ${sag * 2} ${(i + 1) * s} 0`;
      for (let j = 0; j < per; j++) {
        const t = (j + .5) / per, x = (i + t) * s, y = 4 * sag * t * (1 - t);
        b += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k})"><g class="n-bulb" style="--c:${COL[c++ % 4]}"><circle class="halo" cx="0" cy="11" r="15"/><rect x="-3" y="-1" width="6" height="5" rx="1.4" fill="#0d3a2f"/><path class="glass" d="M-3.4 3.6C-7 8-6 14 0 18.5 6 14 7 8 3.4 3.6z"/></g></g>`;
      }
    }
    lights.innerHTML = `<svg><path class="wire" d="${wire}"/>${b}</svg>`;
    bulbs = $$('.n-bulb', lights); litCount = -1; litUpdate();
  }
  let litCount = -1;
  function litUpdate() {
    const max = document.documentElement.scrollHeight - innerHeight;
    const n = Math.round(clamp(.12 + .88 * (max > 0 ? scrollY / max : 1), 0, 1) * bulbs.length);
    if (n === litCount) return;
    bulbs.forEach((b, i) => b.classList.toggle('lit', i < n)); litCount = n;
  }

  /* ============ Hero: cực quang, cây thông 3D, đồi tuyết ============ */
  let sky, treeSlots = [], drawSky = null;
  const PALETTES = [
    [[1, .74, .28], [1, .86, .5], [1, .66, .22], [1, .92, .7]],
    [[1, .72, .2], [1, .22, .2], [.24, .92, .55], [1, .94, .78]],
    [[.75, .95, 1], [1, 1, 1], [.5, .84, 1], [.86, 1, .96]]
  ];
  let palette = 1, spin = 0, spinV = .22, litAt = 0, mx = 0;

  function buildHero() {
    if (!heroWrap) return;
    sky = html('<div class="n-sky" aria-hidden="true"><canvas class="n-aurora"></canvas></div>');
    hero.prepend(sky);
    sky.insertAdjacentHTML('beforeend', `
      <svg class="n-sleigh" viewBox="0 0 380 100"><g fill="#fff3d6"><g id="n-deer"><path d="M252 52c10-3 26-4 38-2 4-7 8-14 12-19l9-3c5 0 9 3 13 7l-3 4-9 1c-2 8-5 16-10 21 4 7 11 12 18 15l-2 3c-9-2-18-7-23-14-8 2-18 2-25 0-4 6-11 11-20 13l-2-3c7-3 12-8 14-14-6-1-10-5-10-9z"/><path d="M305 29c-3-6-9-8-11-14M299 20l-8 0M308 27c0-7 4-10 4-17M311 18l7-4" stroke="#fff3d6" stroke-width="2.4" fill="none" stroke-linecap="round"/></g><use href="#n-deer" transform="translate(-92 6)"/><path d="M30 50c0-12 8-22 20-20 10 2 10 14 16 18 10 6 26 4 38 0 8-3 14-10 16-18l5 1c0 16-6 32-20 38H58c-16 0-28-8-28-19z"/><path d="M34 80h92c10 0 14-6 14-12" stroke="#fff3d6" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M58 70v10M102 70v10" stroke="#fff3d6" stroke-width="3"/><path d="M80 48c-3-14 0-26 10-28 1-6 5-9 10-8 5 0 7 4 6 8 8 4 9 16 6 27z"/><path d="M42 32c-6-14 6-26 18-22 9 3 12 16 8 32z"/><path d="M110 36C150 26 160 60 176 52M124 44c60-10 90 10 140 2" stroke="#fff3d6" stroke-width="1.6" fill="none"/></g></svg>
      <svg class="n-hills back" viewBox="0 0 1440 330" preserveAspectRatio="none">${backHills()}</svg>
      <canvas class="n-tree3d"></canvas>
      <svg class="n-hills front" viewBox="0 0 1440 230" preserveAspectRatio="none"><defs><linearGradient id="n-hf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4fbf8"/><stop offset=".22" stop-color="#dcebe5"/><stop offset=".72" stop-color="var(--snow)"/></linearGradient><linearGradient id="n-hm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9d3c9"/><stop offset="1" stop-color="#dcebe5"/></linearGradient></defs>
        ${small ? '<path d="M0 52C260 20 520 8 760 12s460 22 680 56V230H0Z" fill="url(#n-hm)"/><path d="M0 92C260 58 520 46 760 50s460 26 680 58V230H0Z" fill="url(#n-hf)"/>' : isHome ? '<path d="M0 140C180 112 360 120 560 138S960 66 1130 34s240 12 310 30V230H0Z" fill="url(#n-hm)"/><path d="M0 186C220 158 420 180 640 166S960 76 1120 66s230 34 320 56V230H0Z" fill="url(#n-hf)"/>'
                 : '<path d="M0 60C160 20 340 60 560 112s360 10 560-34 260-40 320-24V230H0Z" fill="url(#n-hm)"/><path d="M0 96C180 60 360 130 620 158s420-30 580-62 180-12 240 2V230H0Z" fill="url(#n-hf)"/>'}</svg>`);

    if (isHome) {
      const slot = html(`<button type="button" class="n-tree" aria-label="Đổi màu đèn cây thông">
        <svg class="n-gifts" viewBox="0 0 270 90" aria-hidden="true">
          <g><rect x="14" y="26" width="66" height="56" rx="4" fill="#b3161b"/><rect x="9" y="18" width="76" height="15" rx="4" fill="#cf2429"/><rect x="40" y="18" width="13" height="64" fill="#f0c65a"/><path d="M46 18C34 2 18 4 22 12c3 6 16 7 24 6zM47 18C59 2 75 4 71 12c-3 6-16 7-24 6z" fill="#f0c65a"/></g>
          <g><rect x="196" y="36" width="62" height="46" rx="4" fill="#14704f"/><rect x="191" y="29" width="72" height="14" rx="4" fill="#1a8a61"/><rect x="220" y="29" width="12" height="53" fill="#fdf6e6"/><path d="M226 29c-12-15-27-13-23-5 3 5 15 6 23 5zM226 29c12-15 27-13 23-5-3 5-15 6-23 5z" fill="#fdf6e6"/></g>
          <g><rect x="86" y="48" width="44" height="36" rx="4" fill="#e4b43c"/><rect x="82" y="42" width="52" height="11" rx="3" fill="#f3cf73"/><rect x="103" y="42" width="9" height="42" fill="#b3161b"/><path d="M107 42c-9-11-20-10-17-4 2 4 11 5 17 4zM108 42c9-11 20-10 17-4-2 4-11 5-17 4z" fill="#b3161b"/></g>
        </svg>
        <span class="n-greet">${greet}</span><span class="n-tip">Chạm vào cây thông để đổi màu đèn</span></button>`);
      heroWrap.appendChild(slot);
      slot.addEventListener('click', () => { palette = (palette + 1) % PALETTES.length; litAt = performance.now(); spinV = 2.6; if (!live) requestAnimationFrame(t => drawSky && drawSky(t, true)); });
      treeSlots = [{ el: slot, k: small ? .72 : .755, base: small ? 104 : 122 }];
    }
    hero.classList.add('n-ready');
    sizeSky();
    drawSky = initGL();
    if ('ResizeObserver' in window) new ResizeObserver(() => { sizeSky(); if (drawSky) drawSky.resize(); if (!live && drawSky) drawSky(1e5, true); }).observe(heroWrap);
  }
  function backHills() {
    let s = '<defs><linearGradient id="n-hb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c5c4a"/><stop offset="1" stop-color="#5b9583"/></linearGradient></defs>';
    const y = x => 150 - 46 * Math.sin(x / 210 + .6) - 26 * Math.sin(x / 90 + 2);
    let r = 7; const R = () => (r = (r * 16807) % 2147483647) / 2147483647;
    let back = '', x = -10;
    while (x < 1450) { const h = 46 + R() * 74; back += pine(x, y(x) + 14, h, R() > .5 ? '#0b2f26' : '#0e382d', R() > .35 ? 'rgba(214,236,228,.5)' : ''); x += 16 + R() * 44; }
    let d = 'M0 330'; for (let i = 0; i <= 1440; i += 40) d += `L${i} ${y(i).toFixed(1)}`;
    return s + back + `<path d="${d}V330Z" fill="url(#n-hb)"/>`;
  }
  function sizeSky() {
    const extra = isHome ? (small ? 40 : 34) : (small ? 200 : 184);
    sky.style.height = (heroWrap.offsetTop + heroWrap.offsetHeight + extra) + 'px';
  }

  function program(gl, vs, fs) {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([t, src]) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); });
    gl.linkProgram(p); return p;
  }

  function initGL() {
    const ca = $('.n-aurora', sky), ct = $('.n-tree3d', sky);
    let ga, gt, pa, pt;
    try {
      ga = ca.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
      gt = ct.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
      if (!ga || !gt) return null;
      pa = program(ga, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}', `
        precision highp float; uniform vec2 r; uniform float t; uniform float m; const float q0=${isHome && !small ? '.45' : '.6'};
        float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
        float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
        float cur(vec2 p,float s,float hgt){
          float w=(n(vec2(p.x*1.1+s,t*.05))-.5)*.5+(n(vec2(p.x*3.+s*2.,t*.09))-.5)*.14;
          float d=p.y-hgt-w;
          float ray=n(vec2(p.x*15.+w*24.+s,t*.22))*.6+n(vec2(p.x*38.+w*40.,t*.3+s))*.4;
          float up=exp(-max(d,0.)*(2.4+3.4*(1.-ray)));
          return up*smoothstep(-.05,.03,d)*(.32+.95*ray)*smoothstep(.12,.75,n(vec2(p.x*.9-t*.03+s,s)));
        }
        void main(){
          vec2 u=gl_FragCoord.xy/r; float asp=r.x/r.y; vec2 p=vec2((u.x-.5)*asp+m*.03,u.y);
          vec3 c=mix(vec3(.10,.33,.265),vec3(.012,.062,.05),smoothstep(.12,.95,u.y));
          float a=cur(p,3.1,.5), b=cur(p*vec2(1.2,1.)+vec2(1.7,0.),9.4,.62);
          float hh=smoothstep(.45,1.05,u.y); float side=${isHome && !small ? 'mix(q0,1.,smoothstep(.3,.62,u.x))' : 'q0'}; a*=side; b*=side;
          c+=a*mix(vec3(.10,.78,.50),vec3(.42,.20,.44),hh)*.72;
          c+=b*mix(vec3(.06,.60,.58),vec3(.66,.16,.26),hh)*.52;
          c+=vec3(.75,.42,.16)*exp(-pow((u.y-.12)*4.5,2.))*.16;
          c+=(h(gl_FragCoord.xy+t)-.5)*.014;
          gl_FragColor=vec4(c,1.);
        }`);
      pt = program(gt, `
        attribute vec3 p; attribute vec4 q; attribute vec3 c;
        uniform vec2 r; uniform vec3 o; uniform float a,t,dpr,on; uniform vec3 pal0,pal1,pal2,pal3;
        varying vec3 vc; varying float vk,vs;
        void main(){
          float k=q.x; vk=k; vs=1.;
          if(k>3.5){ // sao trời
            gl_Position=vec4(p.xy*2.-1.,.99,1.); gl_PointSize=q.y*dpr; vc=c; vs=.45+.55*sin(t*q.z*1.6+q.w*6.28); return; }
          float ca=cos(a),sa=sin(a);
          vec3 w=vec3(p.x*ca-p.z*sa,p.y,p.x*sa+p.z*ca);
          float per=1./(1.-w.z*.42);
          vec2 px=o.xy+vec2(w.x*per,(w.y-.03*w.z)*mix(1.,per,.25))*o.z;
          gl_Position=vec4(px/r*2.-1.,.5-w.z*.6,1.);
          gl_PointSize=q.y*o.z*per*dpr;
          float front=smoothstep(-.42,.42,w.z);
          vc=c*(.42+.72*front);
          if(k>1.5){
            float id=mod(q.z,4.); vec3 pc=id<.5?pal0:id<1.5?pal1:id<2.5?pal2:pal3;
            float lit=smoothstep(p.y-.02,p.y+.04,on);
            float tw=.62+.38*sin(t*2.1+q.w*6.28)+.35*smoothstep(.9,1.,sin(p.y*9.-t*1.7));
            vc=k>2.5?vec3(1.,.83,.42):pc; vs=(k>2.5?smoothstep(1.,1.15,on)*(1.+.1*sin(t*2.6)):lit*tw)*(.35+.75*front);
            if(k>2.5) vs=smoothstep(1.,1.15,on)*(1.+.08*sin(t*2.6));
          }
        }`, `
        precision mediump float; varying vec3 vc; varying float vk,vs;
        void main(){
          vec2 d=gl_PointCoord*2.-1.; float l=length(d);
          if(vk<.5){ if(l>1.) discard; gl_FragColor=vec4(vc*(1.1-.35*l),1.); }
          else if(vk<1.5){ if(l>1.) discard; float z=sqrt(1.-l*l); float df=clamp(dot(vec3(d.x,-d.y,z),normalize(vec3(-.5,.7,.75))),0.,1.); float sp=pow(df,26.); gl_FragColor=vec4(vc*(.3+.95*df)+sp*.9,1.); }
          else if(vk<2.5){ float g=exp(-l*l*5.5)*.55*(1.-smoothstep(.75,1.,l)); float core=smoothstep(.2,.1,l); gl_FragColor=vec4((vc*g+mix(vc,vec3(1.),.65)*core)*vs,core*min(vs,1.)); }
          else if(vk<3.5){ float an=atan(d.x,-d.y); float seg=6.28318/5.; float m=abs(mod(an+seg*.5,seg)-seg*.5); float R=.42*.4/(.4*cos(m)+.62*sin(m)*1.02)*1.02; float s=smoothstep(R+.02,R-.02,l); float g=exp(-l*l*4.2)*.75*(1.-smoothstep(.7,1.,l)); float ray=exp(-abs(d.x)*26.)*exp(-abs(d.y)*3.4)+exp(-abs(d.y)*26.)*exp(-abs(d.x)*3.4); ray*=1.-smoothstep(.75,1.,l); vec3 col=mix(vec3(1.,.72,.2),vec3(1.,.97,.8),smoothstep(.4,0.,l)); gl_FragColor=vec4((col*s+vc*g+vc*ray*.6)*vs,s*vs); }
          else { float g=(1.-smoothstep(.1,1.,l)); gl_FragColor=vec4(vc*g*vs,0.); }
        }`);
    } catch (e) { return null; }

    const qa = ga.createBuffer(); ga.bindBuffer(ga.ARRAY_BUFFER, qa);
    ga.bufferData(ga.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), ga.STATIC_DRAW);
    ga.useProgram(pa); ga.enableVertexAttribArray(0); ga.bindAttribLocation(pa, 0, 'a'); ga.linkProgram(pa); ga.useProgram(pa);
    ga.vertexAttribPointer(0, 2, ga.FLOAT, false, 0, 0);
    const ua = { r: ga.getUniformLocation(pa, 'r'), t: ga.getUniformLocation(pa, 't'), m: ga.getUniformLocation(pa, 'm') };

    /* Dựng cây: cành lá → quả châu → đèn → ngôi sao → sao trời */
    const solid = [], glow = [], stars = [];
    const R = y => .345 * Math.pow(1 - y, .82) + .012;
    const LV = small ? 15 : 19, DENS = small ? .62 : 1;
    for (let l = 0; l < LV; l++) {
      const y0 = .03 + .93 * Math.pow(l / (LV - 1), .94), rr = R(y0), nb = Math.round(8 + (1 - y0) * 17);
      for (let b = 0; b < nb; b++) {
        const an = (b + rnd(-.3, .3)) / nb * 6.283 + l * 1.7, len = rr * rnd(.86, 1.06), np = Math.round((16 + len * 95) * DENS);
        for (let i = 0; i < np; i++) {
          const s = Math.pow(rnd(.02, 1), .7), side = (Math.random() - .5) * .075 * (1.15 - s) * (.5 + rr * 3), rad = len * s;
          const x = Math.cos(an) * rad - Math.sin(an) * side, z = Math.sin(an) * rad + Math.cos(an) * side;
          const y = y0 + .035 * Math.sin(s * 2.6) - .062 * s * s * (.5 + rr * 2) + rnd(-.008, .008) - Math.abs(side) * .25;
          const frost = s > .72 && Math.random() < .3, g = .24 + .46 * s + rnd(-.08, .08);
          const col = frost ? [.74, .9, .84] : [g * .16, g * .66, g * .40];
          solid.push(x, y, z, 0, rnd(.0055, .0105), 0, 0, col[0], col[1], col[2]);
        }
      }
    }
    for (let i = 0; i < 90; i++) solid.push(rnd(-.014, .014), rnd(-.09, .06), rnd(-.014, .014), 0, .016, 0, 0, .3, .17, .1);
    const BC = [[.85, .1, .12], [.95, .72, .26], [.85, .1, .12], [.96, .92, .82]];
    for (let i = 0, n = 58; i < n; i++) {
      const y = .05 + .82 * Math.pow(i / n, 1.12), an = i * 2.39996, rr = R(y) * 1.0;
      solid.push(Math.cos(an) * rr, y - .03, Math.sin(an) * rr, 1, .036 - y * .014, 0, 0, ...BC[i % 4]);
    }
    const NL = small ? 190 : 270;
    for (let i = 0; i < NL; i++) {
      const f = i / (NL - 1), y = .035 + .9 * f, an = Math.sqrt(1 - .985 * f) * -62, rr = R(y) * 1.1 + .006;
      glow.push(Math.cos(an) * rr, y - .028 + .012 * Math.sin(an * 5), Math.sin(an) * rr, 2, .076 - .022 * f, i, Math.random(), 1, 1, 1);
    }
    glow.push(0, 1.03, 0, 3, .29, 0, 0, 1, .83, .42);
    for (let i = 0; i < (small ? 110 : 260); i++) { const b = Math.pow(Math.random(), 3); stars.push(Math.random(), rnd(.4, 1), 0, 4, 1.6 + b * 3.4, rnd(.4, 1.6), Math.random(), .95, .97, .86 + b * .14); }

    const gl = gt; const locs = {};
    ['p', 'q', 'c'].forEach((n, i) => gl.bindAttribLocation(pt, i, n)); gl.linkProgram(pt); gl.useProgram(pt);
    ['r', 'o', 'a', 't', 'dpr', 'on', 'pal0', 'pal1', 'pal2', 'pal3'].forEach(n => locs[n] = gl.getUniformLocation(pt, n));
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(stars.concat(solid, glow)), gl.STATIC_DRAW);
    [[0, 3, 0], [1, 4, 12], [2, 3, 28]].forEach(([i, n, o]) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 40, o); });
    const nS = stars.length / 10, nO = solid.length / 10, nG = glow.length / 10;
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthFunc(gl.LEQUAL);

    let W = 0, H = 0, dpr = 1, q = .4, slots = [];
    function resize() {
      W = sky.clientWidth; H = sky.clientHeight; dpr = Math.min(devicePixelRatio || 1, small ? 2 : 1.6);
      ca.width = Math.max(2, Math.round(W * q)); ca.height = Math.max(2, Math.round(H * q)); ga.viewport(0, 0, ca.width, ca.height);
      ct.width = Math.round(W * dpr); ct.height = Math.round(H * dpr); gl.viewport(0, 0, ct.width, ct.height);
      const sr = sky.getBoundingClientRect();
      slots = treeSlots.map(s => { const r = s.el.getBoundingClientRect(); return { x: r.left - sr.left + r.width / 2, y: H - (r.bottom - sr.top) + s.base, s: r.height * s.k }; });
      if (!isHome && W > 1080) slots = [{ x: W * .085, y: 176, s: Math.min(430, H * .6) }, { x: W * .925, y: 184, s: Math.min(380, H * .52) }];
    }
    resize();
    let slow = 0, frames = 0, lastT = 0, level = 0, skip = 0;
    const f = (now, force) => {
      if (!litAt) litAt = now;
      const t = now / 1000, dt = Math.min(.05, (now - lastT) / 1000 || .016);
      if (!force && level < 2 && lastT) {   // máy yếu: nấc 1 giảm độ nét, nấc 2 vẽ bầu trời thưa khung hình hơn
        frames++; if (now - lastT > 45) slow++;
        if (frames === 60) { if (slow > 38) { level++; if (level === 1) { q = .2; dpr = Math.min(dpr, 1); resize(); } } else if (level) level = 2.5; frames = slow = 0; }
      }
      if (!force && level === 2 && ++skip % 5) return;
      lastT = now;
      spinV += (.22 - spinV) * dt * 1.4; spin += spinV * dt;
      ga.uniform2f(ua.r, ca.width, ca.height); ga.uniform1f(ua.t, t + 40); ga.uniform1f(ua.m, mx); ga.drawArrays(ga.TRIANGLES, 0, 3);
      gl.clearColor(0, 0, 0, 0); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(locs.r, W, H); gl.uniform1f(locs.t, t); gl.uniform1f(locs.dpr, dpr);
      gl.uniform1f(locs.on, force ? 1.4 : clamp((now - litAt - 350) / 1900, 0, 1.4));
      PALETTES[palette].forEach((c, i) => gl.uniform3fv(locs['pal' + i], c));
      gl.disable(gl.DEPTH_TEST); gl.drawArrays(gl.POINTS, 0, nS); gl.enable(gl.DEPTH_TEST);
      slots.forEach((s, i) => {
        gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT);
        gl.uniform3f(locs.o, s.x, s.y, s.s); gl.uniform1f(locs.a, spin + mx * .5 + i * 1.3);
        gl.drawArrays(gl.POINTS, nS, nO); gl.depthMask(false); gl.drawArrays(gl.POINTS, nS + nO, nG);
      });
    };
    f.resize = resize;
    return f;
  }

  /* ============ Dải tuyết nối phần, tuyết đọng, nơ, quả châu ============ */
  function decorate() {
    const secs = $$('.section');
    const isDark = s => s.matches('.dark, .cross, .n-night');
    const last = $('.contact') || $('.section.final');
    if (last) last.classList.add('n-night');
    const drift = (el, down) => {
      const c = getComputedStyle(el).backgroundColor === 'rgba(0, 0, 0, 0)' ? 'var(--bg)' : getComputedStyle(el).backgroundColor;
      const pts = []; const n = 7; for (let i = 0; i <= n; i++) pts.push([i * 1440 / n, rnd(14, 50)]);
      let d = `M0 64V${pts[0][1]}`; for (let i = 1; i <= n; i++) { const m = (pts[i - 1][0] + pts[i][0]) / 2; d += `C${m} ${pts[i - 1][1]} ${m} ${pts[i][1]} ${pts[i][0]} ${pts[i][1]}`; }
      return html(`<svg class="n-drift${down ? ' down' : ''}" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden="true"><path d="${d}V64Z" fill="${c}"/></svg>`);
    };
    secs.forEach((s, i) => { if (!i) return; const p = secs[i - 1]; if (isDark(p) && !isDark(s)) s.appendChild(drift(s)); else if (!isDark(p) && isDark(s)) s.appendChild(drift(p, true)); });

    const dev = $('.device'); if (dev) addCap(dev, 17, 10);
    $$('.f-shot').forEach(e => addCap(e, 14, 8));
    $$('.panel-shot').forEach(e => addCap(e, 14, 8));
    $$('.feature, .p-card').forEach(e => addCap(e, 12, 14));
    const cta = $('.hero .btn-primary'); if (cta) { cta.classList.add('n-capped'); addCap(cta, 11, 20); }

    const af = $('.after'); if (af) af.insertAdjacentHTML('beforeend', BOW);
    const pl = $('.plan'); if (pl) pl.insertAdjacentHTML('beforeend', BOW);
    const fw = $('footer'); if (fw) fw.prepend(html('<div class="n-knit" aria-hidden="true"></div>'));

    // Nắp tuyết đang co về 0 nên quan sát phần tử cha
    caps.forEach(c => { const p = c.parentNode; new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { c.classList.add('in'); o.disconnect(); } }), { threshold: .05 }).observe(p); });

    if (last) village(last);
    const warm = $('.section.dark.warm .wrap'); if (warm) globe(warm);
    const nums = $$('.num'); if (nums.length && !reduce) baubles(nums);
  }

  // Quả châu đung đưa theo nhịp cuộn và con trỏ
  let swing = null;
  function baubles(nums) {
    const st = nums.map(() => ({ a: 0, v: 0 }));
    let seen = false, py = scrollY;
    new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(nums[0].parentNode);
    nums.forEach((n, i) => n.addEventListener('pointerenter', e => { st[i].v += (e.movementX >= 0 ? 1 : -1) * 34; }));
    swing = dt => {
      const sv = clamp(scrollY - py, -60, 60); py = scrollY; if (!seen) return;
      st.forEach((s, i) => { s.v += (-26 * s.a - 1.1 * s.v) * dt + sv * .11 * (i % 2 ? -1 : 1); s.a = clamp(s.a + s.v * dt, -13, 13); nums[i].style.setProperty('--sw', s.a.toFixed(2) + 'deg'); });
    };
  }

  /* ============ Quả cầu tuyết: chạm để lắc ============ */
  let globeDraw = null;
  function globe(wrap) {
    const tree = pine(84, 226, 92, '#14704f', '#eef8f4') + pine(222, 230, 74, '#0f5a40', '#eef8f4') + pine(60, 236, 56, '#0f5a40', '#eef8f4');
    const g = html(`<button type="button" class="n-globe" aria-label="Lắc quả cầu tuyết">
      <svg viewBox="0 0 300 330" aria-hidden="true"><defs><radialGradient id="n-gi" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#2b7a66"/><stop offset=".7" stop-color="#10463a"/><stop offset="1" stop-color="#062a22"/></radialGradient><clipPath id="n-gc"><circle cx="150" cy="142" r="126"/></clipPath><linearGradient id="n-gb" x1="0" x2="1"><stop offset="0" stop-color="#8a5a12"/><stop offset=".35" stop-color="#f4d27a"/><stop offset=".7" stop-color="#d9a521"/><stop offset="1" stop-color="#7a4f10"/></linearGradient></defs>
      <circle cx="150" cy="142" r="128" fill="url(#n-gi)"/>
      <g clip-path="url(#n-gc)"><path d="M0 214c60-26 120-20 170-6s90 4 130-6v90H0z" fill="#a9cabe"/>${tree}
        <path d="M108 236v-52l44-34 44 34v52z" fill="#8f3a22"/><path d="M152 150l44 34v52h-22z" fill="#6f2a18" opacity=".55"/><rect x="168" y="146" width="13" height="26" fill="#6f2a18"/><rect x="165" y="142" width="19" height="7" rx="3" fill="#fff"/><path d="M98 190l54-43 54 43c-5 6-12 5-15 1-4 5-10 5-13-1-4-2-22-19-26-22-4 3-22 20-26 22-3 6-9 6-13 1-3 4-10 5-15-1z" fill="#fff"/>
        <rect x="118" y="196" width="22" height="20" rx="2" fill="#ffd772"/><rect x="164" y="196" width="22" height="20" rx="2" fill="#ffd772"/><path d="M129 196v20M118 206h22M175 196v20M164 206h22" stroke="#8f3a22" stroke-width="2"/><path d="M144 236v-24a8 8 0 0 1 16 0v24z" fill="#4a1a0e"/><circle cx="152" cy="216" r="5" fill="none" stroke="#2f9d68" stroke-width="3"/>
        <ellipse cx="152" cy="242" rx="60" ry="9" fill="#ffd772" opacity=".35"/><path d="M0 238c50-16 100-4 150 0s100-8 150-4v60H0z" fill="#fff"/></g></svg>
      <canvas width="600" height="660"></canvas>
      <svg viewBox="0 0 300 330" aria-hidden="true"><circle cx="150" cy="142" r="127" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="2.5"/><path d="M52 112c8-34 34-62 66-72" stroke="rgba(255,255,255,.75)" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="44" cy="136" r="4.5" fill="rgba(255,255,255,.7)"/><path d="M252 190c-10 22-26 40-46 50" stroke="rgba(255,255,255,.28)" stroke-width="5" stroke-linecap="round" fill="none"/>
        <path d="M78 246h144l14 26H64z" fill="url(#n-gb)"/><path d="M58 270h184c8 0 12 6 12 12v24c0 8-5 12-12 12H58c-7 0-12-4-12-12v-24c0-6 4-12 12-12z" fill="#3b120c"/><rect x="46" y="284" width="208" height="5" fill="url(#n-gb)"/><path d="M150 292l3 7 8 .6-6 5 2 7.4-7-4-7 4 2-7.4-6-5 8-.6z" fill="#f4d27a"/></svg></button>`);
    wrap.prepend(g); g.after(html('<span class="n-globe-tip">Chạm để lắc quả cầu tuyết</span>'));
    const c = $('canvas', g), x = c.getContext('2d'); x.scale(2, 2);
    const N = 150, F = []; for (let i = 0; i < N; i++) { const a = rnd(0, 6.28), r = Math.sqrt(Math.random()) * 118; F.push({ x: 150 + Math.cos(a) * r, y: 142 + Math.sin(a) * r, vx: 0, vy: 0, s: rnd(1, 2.7), p: rnd(0, 6.28), rest: false }); }
    const ground = fx => 240 - 5 * Math.cos((fx - 150) / 45);
    const shake = () => { F.forEach(f => { f.rest = false; const a = rnd(0, 6.28), v = rnd(60, 330); f.vx = Math.cos(a) * v; f.vy = Math.sin(a) * v - 130; }); g.classList.remove('shake'); void g.offsetWidth; g.classList.add('shake'); };
    g.addEventListener('click', () => { shake(); if (!live) paint(.016); });
    let seen = false, first = true;
    new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen && first && live) { first = false; setTimeout(shake, 500); } }, { threshold: .5 }).observe(g);
    const paint = (dt, t) => {
      x.clearRect(0, 0, 300, 330); x.fillStyle = '#fff';
      F.forEach(f => {
        if (!f.rest) {
          f.vx += Math.sin((t || 0) * 1.3 + f.p) * 14 * dt; f.vy += (24 * f.s - f.vy) * dt * 1.1; f.vx *= 1 - 1.25 * dt; f.x += f.vx * dt; f.y += f.vy * dt;
          const dx = f.x - 150, dy = f.y - 142, d = Math.hypot(dx, dy); if (d > 122) { const nx = dx / d, ny = dy / d, vn = f.vx * nx + f.vy * ny; f.x = 150 + nx * 122; f.y = 142 + ny * 122; if (vn > 0) { f.vx -= 1.5 * vn * nx; f.vy -= 1.5 * vn * ny; } }
          if (f.y > ground(f.x)) { f.y = ground(f.x) + rnd(-1, 3); f.rest = true; f.wait = rnd(4, 26); }
        } else if ((f.wait -= dt) < 0) { const a = rnd(3.5, 5.9); f.x = 150 + Math.cos(a) * 112; f.y = 142 + Math.sin(a) * 112; f.vx = f.vy = 0; f.rest = false; }
        x.globalAlpha = f.s > 1.8 ? .95 : .7; x.beginPath(); x.arc(f.x, f.y, f.s, 0, 6.283); x.fill();
      });
    };
    paint(.016, 0);
    globeDraw = (dt, t) => { if (seen) paint(dt, t); };
  }

  /* ============ Xóm nhỏ cuối trang ============ */
  function village(sec) {
    let w = 0;
    const win = (x, y, ww, hh) => `<rect class="w" style="transition-delay:${(w++ * 90)}ms" x="${x}" y="${y}" width="${ww}" height="${hh}" rx="1.5"/>`;
    const house = (x, y, W, H, c, r, ch) => {
      const o = 11, rh = W * .52; let s = '';
      if (ch) s += `<rect x="${x + W * .68}" y="${y - H - rh * .82}" width="13" height="${rh * .6}" fill="${r}"/><rect x="${x + W * .68 - 3}" y="${y - H - rh * .82 - 5}" width="19" height="7" rx="3" fill="#fff"/><circle class="smoke" style="animation-delay:${-x % 6}s" cx="${x + W * .68 + 6}" cy="${y - H - rh * .82 - 14}" r="8" fill="#dcebe5"/>`;
      s += `<path d="M${x} ${y}V${y - H}L${x + W / 2} ${y - H - rh}L${x + W} ${y - H}V${y}Z" fill="${c}"/>`;
      s += `<path d="M${x - o} ${y - H + 6}L${x + W / 2} ${y - H - rh - 9}L${x + W + o} ${y - H + 6}q-6 8-13 1q-6 6-11-3L${x + W / 2} ${y - H - rh + 12}L${x + 13} ${y - H + 4}q-5 9-11 3q-7 7-13-1Z" fill="#fff"/>`;
      const n = W > 78 ? 3 : 2, gp = W / n; for (let i = 0; i < n; i++) if (!(n === 3 && i === 1)) s += win(x + gp * (i + .5) - 8, y - H + 12, 16, 17);
      s += win(x + W / 2 - 6, y - H - rh * .42, 12, 13);
      s += `<path d="M${x + W / 2 - 8} ${y}v-20a8 8 0 0 1 16 0v20z" fill="${r}"/>`;
      return s;
    };
    const v = html(`<svg class="n-village" viewBox="0 0 1440 330" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d="M0 170C160 120 320 150 480 130S820 80 1000 128s320 0 440 26v176H0Z" fill="#24614f"/>
      ${[40, 92, 150, 610, 664, 706, 1240, 1300, 1386].map((x, i) => pine(x, 168 - (i % 3) * 8, 74 + (i * 37) % 44, '#0d3a2e', 'rgba(230,244,238,.7)')).join('')}
      ${house(232, 190, 66, 40, '#7c2a22', '#4c1712', 1)}${house(800, 168, 62, 38, '#8a5a2b', '#55351a', 0)}${house(1080, 186, 70, 40, '#6d2430', '#43141d', 1)}
      <path d="M0 214c140-44 300-6 460-22s280-52 470-24 330-8 510 12v150H0Z" fill="#86b3a4"/>
      ${pine(214, 236, 104, '#125240', '#f4fbf8')}${pine(740, 208, 96, '#125240', '#f4fbf8')}${pine(1200, 222, 116, '#125240', '#f4fbf8')}
      ${house(330, 238, 96, 52, '#a2392b', '#5e1d15', 1)}${house(500, 232, 74, 46, '#c08a3a', '#6b4818', 0)}${house(872, 226, 104, 56, '#8f2f2a', '#541a17', 1)}${house(1016, 230, 76, 46, '#3a7a68', '#1c463a', 0)}
      <path d="M0 262c200-50 380-14 560-26s340-34 520-12 260-10 360 8v98H0Z" fill="#dcebe5"/>
      ${pine(96, 292, 150, '#14604a', '#fff')}${pine(168, 300, 104, '#0f5240', '#fff')}${pine(640, 276, 118, '#14604a', '#fff')}${pine(1290, 288, 158, '#14604a', '#fff')}${pine(1372, 298, 112, '#0f5240', '#fff')}
      ${house(1120, 284, 112, 60, '#b8432f', '#65210f', 1)}
      <path d="M0 304c240-34 460 0 720-12s480-22 720 8v30H0Z" fill="#fff"/></svg>`);
    sec.appendChild(v);
    new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { v.classList.add('in'); o.disconnect(); } }, { threshold: .35 }).observe(v);
  }

  /* ============ Tuyết rơi khắp trang ============ */
  const snow = document.createElement('canvas'); snow.id = 'n-snow'; snow.setAttribute('aria-hidden', 'true');
  document.body.appendChild(snow);
  const sx = snow.getContext('2d');
  let SW = 0, SH = 0, sd = 1, flakes = [], sparks = [], zones = [], wind = 0, px = -999, py = -999, pvx = 0;
  function dot(col, r) { const c = document.createElement('canvas'); c.width = c.height = r * 2; const g = c.getContext('2d'), gr = g.createRadialGradient(r, r, 0, r, r, r); gr.addColorStop(0, col(1)); gr.addColorStop(.45, col(.85)); gr.addColorStop(1, col(0)); g.fillStyle = gr; g.fillRect(0, 0, r * 2, r * 2); return c; }
  // Trên nền sáng: vẽ tinh thể 6 cánh màu ngọc nhạt để ra hình bông tuyết, không giống hạt bụi
  const CRYSTAL = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.translate(32, 32); g.strokeStyle = '#7fb8a6'; g.lineWidth = 3.4; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -28); g.moveTo(0, -16); g.lineTo(-7, -23); g.moveTo(0, -16); g.lineTo(7, -23); g.stroke(); g.rotate(Math.PI / 3); } return c; })();
  const WHITE = dot(a => `rgba(255,255,255,${a})`, 12), SHADE = dot(a => `rgba(122,164,150,${a})`, 12), GOLD = dot(a => `rgba(255,214,120,${a})`, 12);
  function sizeSnow() {
    SW = innerWidth; SH = innerHeight; sd = Math.min(devicePixelRatio || 1, 1.5); snow.width = SW * sd; snow.height = SH * sd; sx.setTransform(sd, 0, 0, sd, 0, 0);
    const n = Math.round(clamp(SW * SH / 9500, 45, 150)); flakes = flakes.slice(0, n);
    while (flakes.length < n) { const z = Math.pow(Math.random(), 1.8); flakes.push({ x: rnd(0, SW), y: rnd(0, SH), z, r: 1.6 + z * 4.6, p: rnd(0, 6.28), vx: 0, vy: 0 }); }
    findZones();
  }
  let hole = null;
  const inHole = (x, y) => hole && x > hole[2] && x < hole[3] && y + scrollY > hole[0] && y + scrollY < hole[1];
  function findZones() {
    const q = $('#qr-img'), qb = q && q.offsetParent ? q.getBoundingClientRect() : null;
    hole = qb ? [qb.top + scrollY - 8, qb.bottom + scrollY + 8, qb.left - 8, qb.right + 8] : null;
    zones = $$('.announce, .n-sky, .section.dark, .cross, .n-night, footer, .plan').map(e => { const r = e.getBoundingClientRect(); return [r.top + scrollY, r.bottom + scrollY - (e.classList.contains('n-sky') ? 150 : e.classList.contains('n-night') ? 110 : 0), r.left, r.right]; }); }
  const dark = (x, y) => { const Y = y + scrollY; for (const z of zones) if (Y > z[0] && Y < z[1] && x >= z[2] && x <= z[3]) return true; return false; };
  function burst(x, y, n, p) { for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), v = rnd(.2, 1) * p; sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - p * .35, r: rnd(2, 6), l: 1, d: rnd(.5, 1.1), g: i % 3 }); } if (sparks.length > 420) sparks.splice(0, sparks.length - 420); }
  function drawSnow(dt, t) {
    sx.clearRect(0, 0, SW, SH);
    wind += (Math.sin(t * .23) * 14 + clamp(pvx, -40, 40) * 1.6 - wind) * dt * 1.2; pvx *= .92;
    for (const f of flakes) {
      const dx = f.x - px, dy = f.y - py, d2 = dx * dx + dy * dy;
      if (d2 < 8100) { const d = Math.sqrt(d2) || 1, k = (90 - d) * 5 * dt; f.vx += dx / d * k; f.vy += dy / d * k; }
      f.vx *= 1 - 1.6 * dt; f.vy *= 1 - 1.6 * dt;
      f.x += (wind * (.4 + f.z) + Math.sin(t * .9 + f.p) * 13 + f.vx) * dt; f.y += (26 + f.z * 66 + f.vy) * dt;
      if (f.y > SH + 8) { f.y = -8; f.x = rnd(0, SW); } if (f.x > SW + 10) f.x = -8; else if (f.x < -10) f.x = SW + 8;
      if (inHole(f.x, f.y)) continue;   // chừa mã QR
      if (dark(f.x, f.y)) { sx.globalAlpha = .5 + f.z * .5; sx.drawImage(WHITE, f.x - f.r, f.y - f.r, f.r * 2, f.r * 2); }
      else if (f.z > .22) { const r = 4 + f.z * 6, a = t * (.2 + f.z * .5) + f.p, co = Math.cos(a) * sd, si = Math.sin(a) * sd; sx.globalAlpha = .2 + f.z * .28; sx.setTransform(co, si, -si, co, f.x * sd, f.y * sd); sx.drawImage(CRYSTAL, -r, -r, r * 2, r * 2); sx.setTransform(sd, 0, 0, sd, 0, 0); }
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i]; s.l -= dt / s.d; if (s.l <= 0) { sparks.splice(i, 1); continue; }
      s.vy += 190 * dt; s.vx *= 1 - 1.5 * dt; s.vy *= 1 - 1.2 * dt; s.x += s.vx * dt; s.y += s.vy * dt; if (inHole(s.x, s.y)) continue;
      sx.globalAlpha = s.l; const r = s.r * (.4 + s.l * .6); sx.drawImage(s.g ? GOLD : (dark(s.x, s.y) ? WHITE : SHADE), s.x - r, s.y - r, r * 2, r * 2);
    }
    sx.globalAlpha = 1;
  }

  /* ============ Vòng lặp chính ============ */
  let prev = 0, raf = 0, skySeen = true;
  function loop(now) {
    raf = 0; const dt = Math.min(.05, (now - prev) / 1000 || .016), t = now / 1000; prev = now;
    if (drawSky && skySeen) drawSky(now);
    if (globeDraw) globeDraw(dt, t);
    if (swing) swing(dt);
    drawSnow(dt, t);
    start();
  }
  let chieu = false;   // đang phát video thì ngừng tuyết và cực quang cho nhẹ máy, khỏi che hình
  function start() { if (live && !chieu && !raf && !document.hidden) raf = requestAnimationFrame(loop); }
  function stop() { cancelAnimationFrame(raf); raf = 0; sx.clearRect(0, 0, SW, SH); }
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else start(); });

  /* ============ Nút bật/tắt hiệu ứng và nhạc hộp ============ */
  const ctl = html(`<div class="n-ctl" role="group" aria-label="Hiệu ứng Giáng sinh">
    <button type="button" id="n-fx" aria-pressed="${live}" aria-label="Tuyết rơi và hiệu ứng" title="Bật/tắt tuyết và hiệu ứng"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17M9.5 3.6L12 6l2.5-2.4M9.5 20.4L12 18l2.5 2.4M3.5 10.4l3.3-.9-.9-3.3M20.5 13.6l-3.3.9.9 3.3M20.5 10.4l-3.3-.9.9-3.3M3.5 13.6l3.3.9-.9 3.3"/></svg></button>
    <button type="button" id="n-music" aria-pressed="false" aria-label="Nhạc Giáng sinh" title="Bật/tắt nhạc"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg></button></div>`);
  document.body.appendChild(ctl);
  $('#n-fx').addEventListener('click', e => { live = !live; store.set('noel-fx', live ? '1' : '0'); e.currentTarget.setAttribute('aria-pressed', live); root.classList.toggle('noel-calm', !live); if (live) { prev = performance.now(); start(); } else stop(); });

  // "Jingle Bells" (1857, đã hết bản quyền) chơi bằng tiếng hộp nhạc, tự tổng hợp – không tải file
  const S = 'E5 1 E5 1 E5 2 E5 1 E5 1 E5 2 E5 1 G5 1 C5 1.5 D5 .5 E5 4 F5 1 F5 1 F5 1.5 F5 .5 F5 1 E5 1 E5 1 E5 .5 E5 .5 E5 1 D5 1 D5 1 E5 1 D5 2 G5 2 E5 1 E5 1 E5 2 E5 1 E5 1 E5 2 E5 1 G5 1 C5 1.5 D5 .5 E5 4 F5 1 F5 1 F5 1.5 F5 .5 F5 1 E5 1 E5 1 E5 .5 E5 .5 G5 1 G5 1 F5 1 D5 1 C5 4 ' +
            'G4 1 E5 1 D5 1 C5 1 G4 3 G4 1 G4 1 E5 1 D5 1 C5 1 A4 4 A4 1 F5 1 E5 1 D5 1 B4 4 G5 1 G5 1 F5 1 D5 1 E5 4 G4 1 E5 1 D5 1 C5 1 G4 4 G4 1 E5 1 D5 1 C5 1 A4 3 A4 1 A4 1 F5 1 E5 1 D5 1 G5 1 G5 1 G5 1 G5 1 A5 1 G5 1 F5 1 D5 1 C5 2 G5 2';
  const CH = 'C C C C F C D G C C C C F C G C C C C F F G G C C C C F F G G C'.split(' ');
  const TRI = { C: ['C3', 'G3', 'E4'], F: ['F3', 'A3', 'C4'], G: ['G3', 'B3', 'D4'], D: ['D3', 'A3', 'F4'] };
  const hz = n => 440 * Math.pow(2, ({ C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 })[n[0]] / 12 + (+n[1] - 4));
  let ac = null, bus, timer = 0;
  function tine(f, at, v, len) { [[1, 1], [2, .3], [4.02, .13]].forEach(([m, a]) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f * m; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v * a, at + .006); g.gain.exponentialRampToValueAtTime(.0004, at + len / Math.sqrt(m)); o.connect(g).connect(bus); o.start(at); o.stop(at + len + .05); }); }
  function song(at) {
    const b = .335, s = S.split(' '); let t = at;
    for (let i = 0; i < s.length; i += 2) { tine(hz(s[i]) * 2, t, .15, 1.5); t += +s[i + 1] * b; }
    CH.forEach((c, i) => TRI[c].forEach((n, j) => tine(hz(n) * 2, at + (i * 4 + j) * b, .055, 1.8)));
    return t;
  }
  $('#n-music').addEventListener('click', e => {
    const on = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', on); clearTimeout(timer);
    if (!on) { if (ac) { ac.close(); ac = null; } return; }
    ac = new (window.AudioContext || window.webkitAudioContext)(); bus = ac.createGain(); bus.gain.value = .55; bus.connect(ac.destination);
    let at = ac.currentTime + .1; const next = () => { at = song(at) + .6; timer = setTimeout(next, (at - ac.currentTime - 1) * 1000); }; next();
  });

  document.addEventListener('dang-chieu', e => {
    chieu = !!e.detail; if (!chieu) { prev = performance.now(); start(); return; }
    stop(); const m = $('#n-music'); if (m.getAttribute('aria-pressed') === 'true') m.click();
  });

  /* ============ Khởi động ============ */
  buildHero(); decorate(); drawLights(); sizeSnow();
  addEventListener('load', () => { sizeSky && sky && sizeSky(); if (drawSky) drawSky.resize(); findZones(); if (!live && drawSky) drawSky(1e5, true); });
  if (sky) new IntersectionObserver(e => { skySeen = e[0].isIntersecting; }).observe(sky);
  const topNav = () => nav.classList.toggle('n-top', scrollY < innerHeight * .45); topNav();
  let sc = 0; addEventListener('scroll', () => { if (!sc) sc = requestAnimationFrame(() => { sc = 0; litUpdate(); topNav(); }); }, { passive: true });
  let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { drawLights(); sizeSnow(); }, 180); });
  if ('ResizeObserver' in window) new ResizeObserver(() => { findZones(); litUpdate(); }).observe(document.body);
  if (fine) addEventListener('pointermove', e => { pvx = e.clientX - px > 500 ? 0 : (px < 0 ? 0 : e.clientX - px); px = e.clientX; py = e.clientY; mx = e.clientX / innerWidth - .5; if (live && Math.random() < .35 && dark(px, py)) sparks.push({ x: px, y: py, vx: rnd(-20, 20), vy: rnd(-30, 10), r: rnd(1.6, 4), l: 1, d: rnd(.5, .9), g: 1 }); }, { passive: true });
  addEventListener('pointerdown', e => { if (live) burst(e.clientX, e.clientY, 14, 170); }, { passive: true });

  // Tạo được mã QR -> bung bụi vàng (chỉ quan sát, không sửa luồng thanh toán)
  const qr = $('#qr-container');
  if (qr) new MutationObserver(() => { if (qr.style.display === 'block' && live) setTimeout(() => { const r = qr.getBoundingClientRect(); for (let i = 0; i < 5; i++) setTimeout(() => burst(r.left + rnd(.1, .9) * r.width, clamp(r.top + rnd(0, .5) * r.height, 80, innerHeight - 80), 46, 420), i * 170); }, 700); }).observe(qr, { attributes: true, attributeFilter: ['style'] });

  if (live) start(); else if (drawSky) drawSky(1e5, true);
})();
