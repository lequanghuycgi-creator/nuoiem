/* Chủ đề Tết Đinh Mùi 2027 – phần chuyển động. Không đụng tới code thanh toán, key hay link tải.
   Đêm giao thừa cho tới 0 giờ 06/02/2027, sau đó tự chuyển sang sáng mùng Một, hết rằm tháng Giêng (20/02) thì tắt.
   Xem thử: thêm ?tet=dem, ?tet=sang hoặc ?tet=0 vào cuối địa chỉ. */
(function () {
  'use strict';
  const root = document.documentElement, V = window.TETVE;
  if (!root.classList.contains('tet') || !V) return;

  const $ = (s, c) => (c || document).querySelector(s), $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, small = matchMedia('(max-width: 960px)').matches, fine = matchMedia('(pointer: fine)').matches;
  const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const html = s => { const t = document.createElement('template'); t.innerHTML = s.trim(); return t.content.firstChild; };
  const GT = Date.UTC(2027, 1, 5, 17);                       // 0 giờ mùng 1 Tết, giờ Việt Nam
  const ep = new URLSearchParams(location.search).get('tet'); // chế độ xem thử
  let dem = root.classList.contains('tet-dem');
  let live = !reduce && store.get('tet-fx') !== '0';
  root.classList.toggle('tet-lang', !live);

  document.head.appendChild(html('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Charm:wght@700&family=Yeseva+One&display=swap">'));
  document.body.appendChild(html(`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${V.DEFS}</svg>`));

  const hero = $('.hero'), heroWrap = hero && $('.wrap', hero), isHome = !!$('#top.hero');

  /* ============ Menu: hoa đào trên logo, dây đèn lồng sáng dần theo cuộn trang ============ */
  const nav = $('.nav'), brand = $('.brand', nav);
  if (brand) brand.appendChild(html(`<svg class="t-hoalogo" viewBox="-60 -60 150 120" aria-hidden="true">${V.u('la', 34, 20, .8, 100)}${V.u('dao', 0, 0, 1, 10)}${V.u('mai', 48, -14, .66, 30)}</svg>`));
  const day = html('<div class="t-day" aria-hidden="true"></div>'); nav.appendChild(day);
  let den = [], sang = -1;
  function veDay() {
    const w = nav.offsetWidth, span = small ? 104 : 168, n = Math.ceil(w / span), s = w / n, sag = small ? 11 : 16, per = small ? 1 : 3, k = small ? .3 : .27; let wire = 'M0 0', b = '';
    for (let i = 0; i < n; i++) {
      wire += `Q${(i + .5) * s} ${sag * 2} ${(i + 1) * s} 0`;
      for (let j = 0; j < per; j++) {
        const t = (j + .5) / per, x = (i + t) * s, y = 4 * sag * t * (1 - t), hoa = per > 1 && j !== 1;
        b += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="t-den${hoa ? ' hoa' : ''}">${hoa ? `<use href="#t-${(i + j) % 2 ? 'mai' : 'dao'}" transform="translate(0 4) scale(.17)"/>` : `<circle class="quang" cy="17" r="21"/><g transform="translate(0 15) scale(${k})">${V.LONG}</g>`}</g></g>`;
      }
    }
    day.innerHTML = `<svg><path class="wire" d="${wire}"/>${b}</svg>`; den = $$('.t-den', day); sang = -1; thapDen();
  }
  function thapDen() { const max = root.scrollHeight - innerHeight, n = Math.round(clamp(.14 + .86 * (max > 0 ? scrollY / max : 1), 0, 1) * den.length); if (n === sang) return; den.forEach((b, i) => b.classList.toggle('sang', i < n)); sang = n; }

  /* ============ Đầu trang ============ */
  let troi = null, phao = null, troiThay = true, urls = [];
  const LOC = [['An', 43, 48, 0], ['Lộc', 87, 44, .8]], LOCS = [['An', 77, 50, 0], ['Lộc', 92, 58, .8]], LOCP = [['An', 80, 46, 0], ['Lộc', 93, 38, .8]];
  function dungHero() {
    if (!heroWrap) return;
    if (troi) troi.remove(); $$('.t-chan', hero).forEach(e => e.remove()); urls.forEach(URL.revokeObjectURL); urls = [];
    const im = (vb, h) => { const u = V.anh(vb, h); urls.push(u); return u; };
    const co = (seed, y, g, dai, tranh) => V.canh(seed, 556, y, g, dai, 17, 3, { ...V.LD, dot: 50, co: .4, nhanh: .92, hoaTu: 13, tranh });
    const dao = im('0 0 520 380', !isHome ? co(28, 70, 3.0, 460, [[-99, 176, 262, 900], [-99, 300, 900, 900], [-99, -99, 90, 900]])
      : dem ? V.canh(23, 556, 70, 3.02, 500, 20, 3, { ...V.LD, co: .42, nhanh: .7, tranh: [[-99, 300, 700, 900], [-99, -900, 60, 900]] }) : co(11, 60, 3.1, 520, [[-99, 112, 384, 900], [-99, 270, 900, 900], [-999, -999, 26, 900]]));
    const mai = im('0 0 170 520', V.canh(9, -24, 560, -1.36, 430, 15, 2, { ...V.LM, dot: 58, nhanh: .82, co: .46, tranh: [[136, -99, 900, 900], [-99, -900, 900, 26]] }));
    const xa = dem ? `<svg class="t-xa" viewBox="0 0 1440 420" preserveAspectRatio="none"><path d="M0 170Q180 90 380 145T780 130T1130 115T1440 160V420H0Z" fill="#4a1428" opacity=".7"/><path d="M0 232Q240 172 520 212T1020 192T1440 222V420H0Z" fill="#371122"/><path d="M0 322Q360 286 720 306T1440 294V420H0Z" fill="var(--t-dat)"/></svg>`
      : `<svg class="t-xa" viewBox="0 0 1440 420" preserveAspectRatio="none"><path d="M0 200Q240 120 520 172T1020 150T1440 190V420H0Z" fill="#fde0b4" opacity=".6"/><path d="M0 312Q360 270 720 296T1440 284V420H0Z" fill="var(--t-dat)"/></svg>`;
    V.hat(77); const saoT = dem ? `<svg class="t-sao" viewBox="0 0 1440 460" preserveAspectRatio="xMidYMin slice">${Array.from({ length: 80 }, (_, i) => `<circle class="${i % 5 ? '' : 'nh'}" style="animation-delay:${-(i % 7)}s" cx="${V.R(0, 1440).toFixed(0)}" cy="${V.R(30, 440).toFixed(0)}" r="${V.R(.7, 1.8).toFixed(1)}"/>`).join('')}</svg>` : '';
    const lx = (!isHome ? LOCP : dem ? LOC : LOCS).map((l, i) => `<button type="button" class="t-lx" style="left:${l[1]}%;top:${l[2]}%;animation-delay:${-l[3] * 2}s" aria-label="Hái lộc: mở bao lì xì chữ ${l[0]}"><i></i><svg viewBox="-54 -80 108 160" aria-hidden="true">${V.LIXI(l[0])}</svg></button>`).join('');
    troi = html(`<div class="t-troi${isHome ? ' nha' : ''}"><div class="t-nen" aria-hidden="true">${saoT}${dem ? '<canvas class="t-phao"></canvas>' : ''}${xa}</div>
      <img class="t-mai" src="${mai}" alt="" aria-hidden="true">${isHome ? `<div class="t-canh">${dem ? V.canhDem() : V.canhSang()}</div>` : ''}
      <div class="t-cd"><img class="t-dao" src="${dao}" alt="" aria-hidden="true">${lx}</div></div>`);
    hero.prepend(troi); hero.appendChild(html('<div class="t-chan t-vien" aria-hidden="true"></div>'));
    $$('.t-lx', troi).forEach(b => b.addEventListener('click', () => haiLoc(b)));
    phao = dem ? phaoHoa($('.t-phao', troi)) : null;
    if (isHome) demNguoc();
    coTroi(); hero.classList.add('t-xong');
    new IntersectionObserver(e => { troiThay = e[0].isIntersecting; }).observe(troi);
  }
  function coTroi() {
    if (!troi) return; const st = $('.hero-stage', hero), h = st ? st.offsetTop + (small ? 70 : 104) : hero.offsetHeight; troi.style.height = h + 'px'; const c = $('.t-chan', hero); if (c) c.style.top = h - c.offsetHeight + 1 + 'px';
    if (phao) phao.co();
  }

  /* ============ Đếm ngược tới giao thừa ============ */
  let dong = 0;
  function demNguoc() {
    clearInterval(dong); $$('.t-dem', hero).forEach(e => e.remove()); if (!dem) return;
    const o = html('<div class="t-dem" role="timer" aria-label="Đếm ngược tới giao thừa Đinh Mùi"><span>Giao thừa <br>Đinh Mùi còn</span><b><i>0</i><small>ngày</small></b><b><i>0</i><small>giờ</small></b><b><i>0</i><small>phút</small></b><b><i>0</i><small>giây</small></b></div>');
    $('.cta', heroWrap).before(o); const I = $$('i', o);
    const ve = () => { const c = Math.floor((GT - Date.now()) / 1000); if (c <= 0) { if (ep === 'dem') { I.forEach(i => { i.textContent = '0'; }); return; } clearInterval(dong); giaoThua(); return; } [Math.floor(c / 86400), Math.floor(c / 3600) % 24, Math.floor(c / 60) % 60, c % 60].forEach((v, i) => { const t = i ? String(v).padStart(2, '0') : String(v); if (I[i].textContent !== t) I[i].textContent = t; }); };
    ve(); dong = setInterval(ve, 1000);
  }
  /* Đúng 0 giờ: bắn pháo hoa liên tiếp rồi trời sáng dần thành mùng Một */
  function giaoThua() {
    if (phao && live) for (let i = 0; i < 16; i++) setTimeout(() => phao && phao.ban(), i * 420);
    setTimeout(() => { root.classList.add('tet-chuyen'); setTimeout(() => { dem = false; root.classList.remove('tet-dem'); root.classList.add('tet-sang'); dungHero(); setTimeout(() => root.classList.remove('tet-chuyen'), 80); }, 900); }, live ? 7600 : 0);
  }

  /* ============ Pháo hoa ============ */
  const MAU = [['#ffc53d', '#ffe7a3'], ['#ff5c8f', '#ffc2d4'], ['#ff6a3d', '#ffcf5c'], ['#ffd766', '#ff9a3c'], ['#ff4f55', '#ffd36b']];
  function phaoHoa(c) {
    const x = c.getContext('2d'); let W = 0, H = 0, d = 1, ten = [], hat = [], cho = .3, mo = 0;
    const co = () => { const w = c.clientWidth, h = c.clientHeight; if (!w || (w === W && h === H)) return; W = w; H = h; d = Math.min(devicePixelRatio || 1, 1.5); c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); if (!live) tinh(); };
    const no = (px, py, R, m) => { const n = small ? 46 : 84, k = Math.random() < .4, g = x.createRadialGradient(px, py, 0, px, py, R * .55); g.addColorStop(0, 'rgba(255,240,205,.85)'); g.addColorStop(.25, 'rgba(255,205,130,.3)'); g.addColorStop(1, 'rgba(255,170,90,0)'); x.globalAlpha = 1; x.fillStyle = g; x.beginPath(); x.arc(px, py, R * .55, 0, 7); x.fill(); for (let i = 0; i < n; i++) { const a = i / n * 6.283 + rnd(-.04, .04), v = R * (k && i % 2 ? .55 : rnd(.86, 1.04)); hat.push({ x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, d: rnd(1.6, 2.4), c: m[i % 3 ? 0 : 1], r: rnd(1.6, 2.8) }); } if (hat.length > 700) hat.splice(0, hat.length - 700); };
    const vung = () => small || !isHome ? [rnd(.1, .9) * W, rnd(.12, .34) * H] : Math.random() < .8 ? [rnd(.54, .76) * W, rnd(.2, .46) * H] : [rnd(.08, .5) * W, rnd(.16, .3) * H];
    const ban = (tx, ty) => { const p = tx === undefined ? vung() : [tx, ty]; ten.push({ x: p[0] + rnd(-40, 40), y: H * .92, tx: p[0], ty: p[1], t: 0, m: MAU[Math.floor(rnd(0, MAU.length))], R: rnd(170, small ? 230 : 340) }); };
    const tinh = () => { x.clearRect(0, 0, W, H); small ? [[.2, .16, 90, 0], [.84, .3, 60, 1]] : isHome ? [[.6, .36, 118, 0], [.79, .5, 56, 1]] : [[.2, .3, 90, 0], [.72, .5, 60, 1]].forEach(q => { const n = 48; for (let i = 0; i < n; i++) { const a = i / n * 6.283, r = q[2] * (i % 2 ? 1 : .84) * (small ? .55 : 1), X = q[0] * W, Y = q[1] * H, ex = X + Math.cos(a) * r, ey = Y + Math.sin(a) * r + r * .14; x.globalAlpha = .85; x.strokeStyle = MAU[q[3]][i % 3 ? 0 : 1]; x.lineWidth = 1.8; x.beginPath(); x.moveTo(X + Math.cos(a) * r * .2, Y + Math.sin(a) * r * .2); x.quadraticCurveTo(X + Math.cos(a) * r * .6, Y + Math.sin(a) * r * .6, ex, ey); x.stroke(); x.fillStyle = '#fff6d5'; x.beginPath(); x.arc(ex, ey, 2.2, 0, 7); x.fill(); } }); x.globalAlpha = 1; };
    co();
    return { co, ban, tinh, ve(dt) {
      if (!W) return;
      if ((mo += dt) > .06) { x.globalCompositeOperation = 'destination-out'; x.globalAlpha = 1; x.fillStyle = `rgba(0,0,0,${clamp(mo * 3.6, .2, .4)})`; x.fillRect(0, 0, W, H); mo = 0; }   // làm mờ từng nhịp mạnh để không để lại vệt
      x.globalCompositeOperation = 'source-over';
      if ((cho -= dt) < 0) { ban(); if (Math.random() < .35) setTimeout(ban, 260); cho = rnd(.9, 2); }
      for (let i = ten.length - 1; i >= 0; i--) { const t = ten[i], a = t.t; t.t += dt / .95; const e = k => 1 - (1 - k) * (1 - k), y0 = t.y + (t.ty - t.y) * e(Math.min(1, a)), y1 = t.y + (t.ty - t.y) * e(Math.min(1, t.t)), x1 = t.x + (t.tx - t.x) * t.t; x.globalAlpha = .8; x.strokeStyle = t.m[1]; x.lineWidth = 2; x.beginPath(); x.moveTo(x1, y0); x.lineTo(x1, y1); x.stroke(); if (t.t >= 1) { no(t.tx, t.ty, t.R, t.m); ten.splice(i, 1); } }
      for (let i = hat.length - 1; i >= 0; i--) { const h = hat[i]; h.l -= dt / h.d; if (h.l <= 0) { hat.splice(i, 1); continue; } const ox = h.x, oy = h.y; h.vx *= 1 - 1.7 * dt; h.vy = h.vy * (1 - 1.7 * dt) + 46 * dt; h.x += h.vx * dt; h.y += h.vy * dt; x.globalAlpha = Math.min(1, h.l * 1.6) * (h.l < .3 ? rnd(.4, 1) : 1); x.strokeStyle = h.c; x.lineWidth = h.r * (.5 + h.l * .6); x.beginPath(); x.moveTo(ox, oy); x.lineTo(h.x, h.y); x.stroke(); if (h.l < .5 && Math.random() < .3) { x.fillStyle = '#fff3cf'; x.beginPath(); x.arc(h.x, h.y, h.r * .6, 0, 7); x.fill(); } }
      x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    } };
  }

  /* ============ Hái lộc: bấm bao lì xì để mở một câu chúc ============ */
  const CHUC = ['Hồ sơ gọn gàng,\nsố liệu khớp ngay lần đầu.', 'Chiều nào cũng về\nkịp bữa cơm nhà.', 'TMS chạy êm cả năm,\nmạng không chập chờn.', 'Tờ trình ký một lần\nlà xong.', 'Sức khỏe dồi dào,\ntâm an, việc thuận.', 'Mỗi ngày nhẹ hơn một chút,\nvui hơn một chút.', 'Tiếng cười nhiều hơn\ntiếng chuông điện thoại.', 'File không lỗi, máy không treo,\nlòng không vội.', 'Gia đình đủ đầy,\ntrong ấm ngoài êm.', 'Người nộp thuế hài lòng,\nngười làm thuế thảnh thơi.', 'Năm Đinh Mùi vững vàng,\nvạn sự hanh thông.', 'Việc khó hóa dễ,\nviệc nhiều hóa ít.'];
  let bai = [], hop = null, tu = null;
  const rut = () => { if (!bai.length) bai = CHUC.slice().sort(() => Math.random() - .5); return bai.pop(); };
  function haiLoc(nut) {
    tu = nut; if (hop) hop.remove();
    hop = html(`<div class="t-hop" role="dialog" aria-modal="true" aria-label="Lời chúc năm mới"><div class="t-bao"><div class="t-the"><small>Chúc anh chị</small><p></p><em>Đinh Mùi 2027</em></div><svg class="t-truoc" viewBox="0 0 300 210" aria-hidden="true"><path d="M0 0L150 78L300 0V196Q300 210 286 210H14Q0 210 0 196Z" fill="url(#t-lax)"/><path d="M0 0L150 78L300 0" fill="none" stroke="#f0c14a" stroke-width="3"/><g transform="translate(150 134) scale(.62)"><use href="#t-mai"/></g><path d="M20 190H280" stroke="#f0c14a" stroke-width="2.500"/></svg></div><div class="t-nut"><button type="button" class="btn btn-gold t-nua">Hái thêm lộc</button><button type="button" class="btn t-dong">Đóng</button></div></div>`);
    document.body.appendChild(hop); const p = $('p', hop), dat = () => { p.textContent = rut(); }; dat();
    $('.t-nua', hop).addEventListener('click', () => { const b = $('.t-bao', hop); b.classList.remove('mo'); setTimeout(() => { dat(); b.classList.add('mo'); }, 260); if (live) tung(innerWidth / 2, innerHeight * .4, 26, 330); });
    $('.t-dong', hop).addEventListener('click', dongHop); hop.addEventListener('click', e => { if (e.target === hop) dongHop(); });
    requestAnimationFrame(() => { hop.classList.add('hien'); $('.t-bao', hop).classList.add('mo'); $('.t-nua', hop).focus({ preventScroll: true }); });
    if (live) tung(innerWidth / 2, innerHeight * .4, 34, 360);
    try { if (typeof gtag === 'function') gtag('event', 'hai_loc_tet'); } catch (e) {}
  }
  function dongHop() { if (!hop) return; const h = hop; hop = null; h.classList.remove('hien'); setTimeout(() => h.remove(), 260); if (tu && tu.isConnected) tu.focus({ preventScroll: true }); }
  document.addEventListener('keydown', e => { if (!hop) return; if (e.key === 'Escape') { e.stopPropagation(); dongHop(); } else if (e.key === 'Tab') { const b = $$('button', hop), i = b.indexOf(document.activeElement); e.preventDefault(); b[(i + (e.shiftKey ? b.length - 1 : 1)) % b.length].focus(); } }, true);

  /* ============ Trang trí các phần ============ */
  let lac = null;
  function trangTri() {
    const secs = $$('.section'), toi = s => s.matches('.dark, .cross, .t-khuya'), cuoi = $('.contact') || $('.section.final'); if (cuoi) cuoi.classList.add('t-khuya');
    const mau = el => { const c = getComputedStyle(el).backgroundColor; return c === 'rgba(0, 0, 0, 0)' ? 'var(--bg)' : c; };
    secs.forEach((s, i) => { if (!i) return; const p = secs[i - 1]; if (toi(p) && !toi(s)) s.appendChild(html(`<div class="t-vien tren" style="background:${mau(s)}" aria-hidden="true"></div>`)); else if (!toi(p) && toi(s)) s.appendChild(html(`<div class="t-vien duoi" style="background:${mau(p)}" aria-hidden="true"></div>`)); });

    // Câu chuyện một ngày: mỗi mốc giờ là một chùm hoa mai, cuộn tới đâu nở tới đó
    const no = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('t-nora'); no.unobserve(e.target); } }), { threshold: .35, rootMargin: '0px 0px -12% 0px' });
    $$('.timeline .scene').forEach((s, i) => { s.classList.add('t-moc'); s.appendChild(html(`<svg class="t-mocmai" viewBox="-70 -70 140 140" aria-hidden="true"><path d="M-6 60C-14 30 4 14 0 0M-2 24C16 20 26 8 34 -8M-6 40C-24 34 -34 24 -40 12" stroke="#7a5432" stroke-width="7" stroke-linecap="round" fill="none"/>${V.u('la', -4, 34, .7, 60)}${V.u('la', 8, 30, .6, -70)}<g class="h1"><use href="#t-mai"/></g><g class="h2" transform="translate(38 -14)"><g><use href="#t-${i % 2 ? 'maib' : 'mai'}" transform="scale(.6)"/></g></g><g class="h3" transform="translate(-42 8)"><g><use href="#t-${i % 2 ? 'mai' : 'maib'}" transform="scale(.62)"/></g></g></svg>`)); no.observe(s); });

    const af = $('.after'); if (af) af.appendChild(html(`<svg class="t-goc" viewBox="0 0 190 130" aria-hidden="true">${V.canh(19, 206, 22, 3.0, 170, 9, 2, { ...V.LD, dot: 34, co: .34, hoaTu: 12, tranh: [[-99, 74, 900, 900]] })}</svg>`));
    const pl = $('.plan'); if (pl) { pl.appendChild(html('<svg class="t-nap" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H1000V8Q500 128 0 8Z" fill="#c8202a"/><path d="M0 8Q500 128 1000 8" fill="none" stroke="#f0c14a" stroke-width="4" vector-effect="non-scaling-stroke"/></svg>')); pl.appendChild(html(`<svg class="t-an" viewBox="-60 -60 120 120" aria-hidden="true"><circle r="52" fill="#f3c64f" stroke="#a87d14" stroke-width="3"/><use href="#t-mai" transform="scale(.78)"/></svg>`)); }
    const fw = $('footer'); if (fw) fw.prepend(html('<div class="t-hoavan" aria-hidden="true"></div>'));
    const cta = $('.hero .btn-primary'); if (cta) { cta.classList.add('t-cohoa'); cta.appendChild(html(`<svg class="t-hoanut" viewBox="-60 -50 150 100" aria-hidden="true">${V.u('mai', 0, 0, .72, 10)}${V.u('dao', 42, 10, .56, 40)}${V.u('la', -26, 20, .6, -120)}</svg>`)); }
    const am = $('.section.dark.warm .wrap'); if (am) cayLoc(am);
    if (cuoi) xom(cuoi);
    const nums = $$('.num'); if (nums.length && !reduce) denLong(nums);
  }

  // Cành đào hái lộc ở phần "Những buổi chiều được trả lại"
  function cayLoc(wrap) {
    const u = V.anh('0 -56 620 306', V.canh(12, -30, 84, .04, 690, 16, 3, { ...V.LD, dot: 54, co: .4, nhanh: .86, hoaTu: 15, tranh: [[-99, 158, 900, 900], [596, -900, 900, 900], [-99, -900, 900, -32]] }));
    const g = html(`<div class="t-cay"><img src="${u}" alt="" aria-hidden="true">${[['Phúc', 13, 55], ['An', 31, 63], ['Lộc', 50, 58], ['Tài', 69, 64], ['Vui', 87, 54]].map((l, i) => `<button type="button" class="t-lx" style="left:${l[1]}%;top:${l[2]}%;animation-delay:${-i * .7}s" aria-label="Hái lộc: mở bao lì xì chữ ${l[0]}"><i></i><svg viewBox="-54 -80 108 160" aria-hidden="true">${V.LIXI(l[0])}</svg></button>`).join('')}</div>`);
    wrap.prepend(g); g.after(html('<span class="t-loi">Hái lộc đầu xuân: chạm vào một bao lì xì</span>')); $$('.t-lx', g).forEach(b => b.addEventListener('click', () => haiLoc(b)));
  }

  // Con số treo như đèn lồng, đung đưa theo nhịp cuộn
  function denLong(nums) {
    const st = nums.map(() => ({ a: 0, v: 0 })); let thay = false, py = scrollY; new IntersectionObserver(e => { thay = e[0].isIntersecting; }).observe(nums[0].parentNode);
    nums.forEach((n, i) => n.addEventListener('pointerenter', e => { st[i].v += (e.movementX >= 0 ? 1 : -1) * 34; }));
    lac = dt => { const sv = clamp(scrollY - py, -60, 60); py = scrollY; if (!thay) return; st.forEach((s, i) => { s.v += (-26 * s.a - 1.1 * s.v) * dt + sv * .11 * (i % 2 ? -1 : 1); s.a = clamp(s.a + s.v * dt, -13, 13); nums[i].style.setProperty('--sw', s.a.toFixed(2) + 'deg'); }); };
  }

  // Cuối trang: phố nhỏ đêm Tết, cơ quan Thuế ở giữa, đèn cửa sổ sáng dần
  function xom(sec) {
    let w = 0; const cs = (x, y, a, b) => `<rect class="w" style="transition-delay:${w++ * 80}ms" x="${x}" y="${y}" width="${a}" height="${b}" rx="1.500"/>`;
    const nha = (x, y, W, H, c, m) => `<path d="M${x - 16} ${y - H}Q${x - 2} ${y - H - 5} ${x + W * .2} ${y - H - W * .34}H${x + W * .8}Q${x + W + 2} ${y - H - 5} ${x + W + 16} ${y - H}Z" fill="${m}"/><rect x="${x}" y="${y - H}" width="${W}" height="${H}" fill="${c}"/>${cs(x + W * .14, y - H + 12, W * .2, 20)}${cs(x + W * .66, y - H + 12, W * .2, 20)}<rect x="${x + W * .42}" y="${y - H * .62}" width="${W * .17}" height="${H * .62}" fill="${m}"/><g transform="translate(${x + 4} ${y - H + 9}) scale(.13)">${V.LONG}</g><g transform="translate(${x + W - 4} ${y - H + 9}) scale(.13)">${V.LONG}</g>`;
    const tre = (x, y, h) => [0, 1, 2].map(i => `<path d="M${x + i * 7} ${y}Q${x + i * 7 + 2} ${y - h * .6} ${x + i * 16 - 6 + (i - 1) * 14} ${y - h + i * 8}" stroke="#2d4a2a" stroke-width="3.500" fill="none"/>${[.45, .6, .75, .9].map(t => `<path d="M${x + i * 7 + (i - 1) * 14 * t * t} ${y - h * t}q${i % 2 ? 14 : -14}-3 ${i % 2 ? 22 : -22} 7" stroke="#3d6436" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}`).join('');
    const v = html(`<svg class="t-xom" viewBox="0 0 1440 330" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 170C160 120 320 150 480 130S820 80 1000 128s320 0 440 26v176H0Z" fill="#54182e"/>${nha(120, 196, 92, 44, '#6d2b34', '#3b1220')}${nha(1220, 190, 96, 46, '#6d2b34', '#3b1220')}${tre(60, 214, 120)}${tre(1380, 210, 130)}<path d="M0 214c140-44 300-6 460-22s280-52 470-24 330-8 510 12v150H0Z" fill="#3f1124"/>${nha(270, 246, 128, 62, '#8a3c34', '#4a1622')}${nha(1040, 240, 126, 60, '#8f4a30', '#4a1c1a')}${V.coquan(560, 22, .68, 1)}${tre(470, 268, 130)}${tre(950, 262, 120)}<path d="M0 262c200-50 380-14 560-20s340-14 520-4 260-10 360 8v98H0Z" fill="#2b0c18"/>${nha(60, 300, 140, 64, '#a24a34', '#561c1c')}${nha(1246, 298, 138, 62, '#a24a34', '#561c1c')}${V.cayneu(446, 306, .74)}<path d="M0 306c240-26 460 0 720-10s480-14 720 8v30H0Z" fill="#1c0711"/></svg>`);
    sec.appendChild(v); new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { v.classList.add('in'); o.disconnect(); } }, { threshold: .35 }).observe(v);
  }

  /* ============ Cánh đào, cánh mai rơi ============ */
  const cv = html('<canvas id="t-roi" aria-hidden="true"></canvas>'); document.body.appendChild(cv); const sx = cv.getContext('2d');
  let SW = 0, SH = 0, sdp = 1, canhRoi = [], bui = [], gio = 0, px = -999, py = -999, pvx = 0, lo = null;
  const mieng = (d, c1, c2) => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createLinearGradient(0, 58, 0, 4); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.translate(32, 60); g.fillStyle = gr; g.fill(new Path2D(d)); return c; };
  const MI = [mieng(V.CDAO, '#ee5f8c', '#ffc9d9'), mieng(V.CDAO, '#e8487a', '#fba6c0'), mieng(V.CMAI, '#ffb41c', '#ffe58a')];
  const taoCanh = (x, y) => ({ x, y, z: Math.random(), k: Math.random() < .62 ? (Math.random() < .5 ? 0 : 1) : 2, p: rnd(0, 6.28), q: rnd(0, 6.28), w: rnd(.7, 1.8) * (Math.random() < .5 ? -1 : 1), vx: 0, vy: 0 });
  function coRoi() { SW = innerWidth; SH = innerHeight; sdp = Math.min(devicePixelRatio || 1, 1.5); cv.width = SW * sdp; cv.height = SH * sdp; const n = Math.round(clamp(SW * SH / 46000, 11, 28)); canhRoi = canhRoi.slice(0, n); while (canhRoi.length < n) canhRoi.push(taoCanh(rnd(0, SW), rnd(0, SH))); timLo(); }
  function timLo() { const q = $('#qr-img'), b = q && q.offsetParent ? q.getBoundingClientRect() : null; lo = b ? [b.top + scrollY - 14, b.bottom + scrollY + 14, b.left - 14, b.right + 14] : null; }   // chừa mã QR
  const trongLo = (x, y) => lo && x > lo[2] && x < lo[3] && y + scrollY > lo[0] && y + scrollY < lo[1];
  function tung(x, y, n, p) { for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), v = rnd(.3, 1) * p, c = taoCanh(x, y); c.vx = Math.cos(a) * v; c.vy = Math.sin(a) * v - p * .4; c.l = 1; c.d = rnd(1.1, 2); bui.push(c); } if (bui.length > 160) bui.splice(0, bui.length - 160); }
  function veCanh(f, t, al) { if (trongLo(f.x, f.y)) return; const s = (6 + f.z * 8) / 32 * sdp, a = t * f.w + f.p, l = Math.cos(t * f.w * 1.7 + f.q), co = Math.cos(a), si = Math.sin(a); sx.globalAlpha = al; sx.setTransform(co * s, si * s, -si * s * l, co * s * l, f.x * sdp, f.y * sdp); sx.drawImage(MI[f.k], -32, -34); }
  function veRoi(dt, t) {
    sx.setTransform(1, 0, 0, 1, 0, 0); sx.clearRect(0, 0, cv.width, cv.height); gio += (Math.sin(t * .21) * 22 - 12 + clamp(pvx, -40, 40) * 1.5 - gio) * dt * 1.1; pvx *= .92;
    for (const f of canhRoi) {
      const dx = f.x - px, dy = f.y - py, d2 = dx * dx + dy * dy; if (d2 < 8100) { const d = Math.sqrt(d2) || 1, k = (90 - d) * 5 * dt; f.vx += dx / d * k; f.vy += dy / d * k; }
      f.vx *= 1 - 1.6 * dt; f.vy *= 1 - 1.6 * dt; f.x += (gio * (.5 + f.z) + Math.sin(t * 1.1 + f.p) * 26 + f.vx) * dt; f.y += (24 + f.z * 40 + Math.cos(t * 1.4 + f.q) * 12 + f.vy) * dt;
      if (f.y > SH + 20) { f.y = -20; f.x = rnd(0, SW); } if (f.x > SW + 20) f.x = -18; else if (f.x < -20) f.x = SW + 18; veCanh(f, t, .5 + f.z * .45);
    }
    for (let i = bui.length - 1; i >= 0; i--) { const s = bui[i]; s.l -= dt / s.d; if (s.l <= 0) { bui.splice(i, 1); continue; } s.vy += 210 * dt; s.vx *= 1 - 1.5 * dt; s.vy *= 1 - 1.4 * dt; s.x += s.vx * dt; s.y += s.vy * dt; veCanh(s, t, Math.min(1, s.l * 1.5)); }
    sx.setTransform(1, 0, 0, 1, 0, 0); sx.globalAlpha = 1;
  }

  /* ============ Vòng lặp chính ============ */
  let prev = 0, raf = 0, chieu = false;   // đang phát video thì ngừng hoa rơi và pháo hoa cho nhẹ máy, khỏi che hình
  function loop(now) { raf = 0; const dt = Math.min(.05, (now - prev) / 1000 || .016); prev = now; if (phao && troiThay) phao.ve(dt); if (lac) lac(dt); veRoi(dt, now / 1000); start(); }
  function start() { if (live && !chieu && !raf && !document.hidden) raf = requestAnimationFrame(loop); }
  function stop() { cancelAnimationFrame(raf); raf = 0; sx.setTransform(1, 0, 0, 1, 0, 0); sx.clearRect(0, 0, cv.width, cv.height); }
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else { prev = performance.now(); start(); } });

  /* ============ Nút bật/tắt hiệu ứng và nhạc xuân ============ */
  const ctl = html(`<div class="t-ctl" role="group" aria-label="Hiệu ứng ngày Tết"><button type="button" id="t-fx" aria-pressed="${live}" aria-label="Hoa rơi và pháo hoa" title="Bật/tắt hoa rơi và hiệu ứng"><svg viewBox="-62 -62 124 124" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => `<path d="${V.CMAI}" fill="none" stroke="currentColor" stroke-width="8" stroke-linejoin="round" transform="rotate(${i * 72})"/>`).join('')}</svg></button><button type="button" id="t-nhac" aria-pressed="false" aria-label="Nhạc xuân" title="Bật/tắt nhạc xuân"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg></button></div>`);
  document.body.appendChild(ctl);
  $('#t-fx').addEventListener('click', e => { live = !live; store.set('tet-fx', live ? '1' : '0'); e.currentTarget.setAttribute('aria-pressed', live); root.classList.toggle('tet-lang', !live); if (live) { prev = performance.now(); start(); } else { stop(); if (phao) phao.tinh(); } });

  // Khúc xuân ngắn tự soạn trên thang năm âm, tiếng gảy tổng hợp kiểu đàn tranh – không tải file nào
  const KHUC = 'E5 1 G5 1 A5 1 G5 1 E5 2 D5 1 E5 1 G5 2 E5 1 D5 1 C5 4 D5 1 E5 1 G5 1 E5 1 D5 2 C5 1 A4 1 C5 2 D5 1 E5 1 D5 4 E5 1 G5 1 A5 1 C6 1 A5 2 G5 1 E5 1 G5 2 A5 1 G5 1 E5 4 D5 1 E5 1 G5 1 A5 1 G5 1 E5 1 D5 1 E5 1 C5 6 R 2 A5 2 C6 1 A5 1 G5 2 E5 2 G5 1 A5 1 G5 1 E5 1 D5 4 E5 2 G5 1 E5 1 D5 2 C5 2 D5 1 E5 1 D5 1 C5 1 A4 4 C5 1 D5 1 E5 1 G5 1 A5 2 G5 2 C6 2 A5 1 G5 1 E5 4 D5 1 E5 1 G5 1 E5 1 D5 1 C5 1 D5 1 E5 1 C5 6 R 2'.split(' ');
  const TRAM = 'C3 A2 C3 G2 C3 A2 G2 C3 A2 G2 C3 A2 C3 A2 G2 C3'.split(' '), NEN = { C3: ['G3', 'E4'], A2: ['E3', 'C4'], G2: ['D3', 'D4'] };
  const hz = n => 440 * Math.pow(2, ({ C: -9, D: -7, E: -5, G: -2, A: 0 })[n[0]] / 12 + (+n[1] - 4));
  let ac = null, bus, hen = 0, day2 = {};
  function gay(n, at, v, vang) {
    const f = hz(n), key = n + vang; let b = day2[key];
    if (!b) { const sr = ac.sampleRate, N = Math.round(sr * vang), p = Math.max(2, Math.round(sr / f + .48)), d = new Float32Array(p); let l = 0; for (let i = 0; i < p; i++) { l = l * .35 + (Math.random() * 2 - 1) * .65; d[i] = l; } b = ac.createBuffer(1, N, sr); const o = b.getChannelData(0), g = Math.pow(.001, 1 / (vang * f)); let k = 0; for (let i = 0; i < N; i++) { const j = (k + 1) % p; o[i] = d[k] * Math.min(1, (N - i) / 2000); d[k] = (d[k] * .52 + d[j] * .48) * g; k = j; } b.nhip = f * (p - .48) / sr; day2[key] = b; }
    const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; g.gain.value = v; s.playbackRate.value = b.nhip; if (vang > 1.5 && f > 500) { s.playbackRate.setValueAtTime(b.nhip * .985, at); s.playbackRate.linearRampToValueAtTime(b.nhip, at + .07); } s.connect(g).connect(bus); s.start(at);
  }
  function trong(at, v) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(150, at); o.frequency.exponentialRampToValueAtTime(62, at + .14); g.gain.setValueAtTime(v, at); g.gain.exponentialRampToValueAtTime(.0006, at + .26); o.connect(g).connect(bus); o.start(at); o.stop(at + .3); }
  function khuc(at) { const b = .25; let t = at; for (let i = 0; i < KHUC.length; i += 2) { const d = +KHUC[i + 1]; if (KHUC[i] !== 'R') { gay(KHUC[i], t, .5, 1.7); if (d >= 4) gay(KHUC[i], t + 2 * b, .2, 1.3); } t += d * b; } TRAM.forEach((n, i) => { const o = at + i * 8 * b; gay(n, o, .5, 2.2); NEN[n].forEach((q, j) => { gay(q, o + (2 + j * 2) * b, .2, 1.2); gay(q, o + (3 + j * 2.0) * b + b, .13, 1.1); }); trong(o, .26); trong(o + 4 * b, .15); trong(o + 6 * b, .1); }); return at + TRAM.length * 8 * b; }
  $('#t-nhac').addEventListener('click', e => {
    const on = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', on); clearTimeout(hen);
    if (!on) { if (ac) { ac.close(); ac = null; day2 = {}; } return; }
    ac = new (window.AudioContext || window.webkitAudioContext)(); bus = ac.createGain(); bus.gain.value = .72; const nen = ac.createDynamicsCompressor(); bus.connect(nen).connect(ac.destination);
    let at = ac.currentTime + .15; const next = () => { if (!ac) return; at = khuc(at); hen = setTimeout(next, (at - ac.currentTime - 1) * 1000); }; next();
  });

  document.addEventListener('dang-chieu', e => { chieu = !!e.detail; if (!chieu) { prev = performance.now(); start(); return; } stop(); const m = $('#t-nhac'); if (m.getAttribute('aria-pressed') === 'true') m.click(); });

  /* ============ Khởi động ============ */
  dungHero(); trangTri(); veDay(); coRoi();
  addEventListener('load', () => { coTroi(); timLo(); });
  const topNav = () => nav.classList.toggle('t-tren', scrollY < innerHeight * .45); topNav();
  let sc = 0; addEventListener('scroll', () => { if (!sc) sc = requestAnimationFrame(() => { sc = 0; thapDen(); topNav(); }); }, { passive: true });
  let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { veDay(); coRoi(); coTroi(); }, 180); });
  if ('ResizeObserver' in window) { new ResizeObserver(() => { timLo(); thapDen(); }).observe(document.body); if (heroWrap) new ResizeObserver(coTroi).observe(heroWrap); }
  if (fine) addEventListener('pointermove', e => { pvx = Math.abs(e.clientX - px) > 500 ? 0 : e.clientX - px; px = e.clientX; py = e.clientY; }, { passive: true });
  addEventListener('pointerdown', e => { if (!live || (hop && hop.contains(e.target))) return; tung(e.clientX, e.clientY, 9, 190); if (phao && troiThay && e.target.closest && !e.target.closest('a, button, input, select, .device') && e.target.closest('.hero')) { const r = troi.getBoundingClientRect(), y = e.clientY - r.top; if (y < r.height * .6) phao.ban(e.clientX - r.left, y); } }, { passive: true });
  if (live) { prev = performance.now(); start(); } else if (phao) phao.tinh();
  root.dataset.tet = dem ? 'dem' : 'sang';
  window.TETTHU = { giaoThua };   // để kiểm thử
})();
