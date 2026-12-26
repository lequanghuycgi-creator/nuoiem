/* Trang TaxConnect: câu chuyện + cửa sổ mô phỏng bản 0.5.0, tìm chức năng, tải về.
   Mọi dữ liệu trong cửa sổ mô phỏng là dữ liệu mẫu, không gửi đi đâu. */
(function () {
  'use strict';
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
  const nf = n => Math.round(n).toLocaleString('vi-VN');
  const rnd = (a, b) => a + Math.random() * (b - a);
  const SHOT = 'img/v05/';
  // Chỉ gửi tên hành động, không gửi nội dung người dùng gõ.
  function track(name, params) { try { if (typeof gtag === 'function') gtag('event', name, params || {}); } catch (e) {} }

  /* ============ Bộ biểu tượng ============ */
  const I = {
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.500"/><rect x="13" y="4" width="7" height="7" rx="1.500"/><rect x="4" y="13" width="7" height="7" rx="1.500"/><rect x="13" y="13" width="7" height="7" rx="1.500"/>',
    msg: '<path d="M21 14.500a2 2 0 0 1-2 2H8l-4.500 4V5.500a2 2 0 0 1 2-2H19a2 2 0 0 1 2 2zM8 8.500h9M8 12h6"/>',
    cal: '<rect x="3.500" y="5" width="17" height="16" rx="2"/><path d="M3.500 10h17M8 2.500V6M16 2.500V6"/>',
    folder: '<path d="M21 18.500a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h4.500l2 3H19a2 2 0 0 1 2 2z"/>',
    users: '<path d="M16 20.500v-2a3.500 3.500 0 0 0-3.500-3.500h-6A3.500 3.500 0 0 0 3 18.500v2M21 20.500v-2a3.500 3.500 0 0 0-2.600-3.400M15.500 4.600a3.500 3.500 0 0 1 0 6.800"/><circle cx="9.500" cy="8" r="3.500"/>',
    search: '<circle cx="11" cy="11" r="6.500"/><path d="m20 20-4.300-4.300"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>',
    check: '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
    checks: '<path d="m2.500 12.500 4.500 4.500 9-9.500M11.500 16l1 1 9-9.500"/>',
    clip: '<path d="m20.500 11.500-8.600 8.600a5.500 5.500 0 0 1-7.800-7.800l8.600-8.600a3.700 3.700 0 0 1 5.200 5.200l-8.600 8.600a1.800 1.800 0 0 1-2.600-2.600l7.900-7.900"/>',
    task: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1M9 13l2 2 4-4.500"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.500 14.500s1.200 2 3.500 2 3.500-2 3.500-2M9 9.500h.01M15 9.500h.01"/>',
    scan: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3"/>',
    chart: '<path d="M5 20v-8M12 20V5M19 20v-5"/>',
    table: '<rect x="3.500" y="4" width="17" height="16" rx="2"/><path d="M3.500 9.500h17M3.500 14.500h17M9.500 9.500V20"/>',
    bell: '<path d="M6 9a6 6 0 0 1 12 0c0 6 2.500 7.500 2.500 7.500h-17S6 15 6 9M10 20a2.200 2.200 0 0 0 4 0"/>',
    send: '<path d="M21 3 10.500 13.500M21 3l-6.500 18-4-7.500L3 9.500z"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    more: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>',
    down: '<path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 20h14"/>',
    shield: '<path d="M12 21.500s8-3.500 8-9.500V5.500l-8-3-8 3V12c0 6 8 9.500 8 9.500zM8.500 12l2.500 2.500 4.500-5"/>',
    timer: '<circle cx="12" cy="13.500" r="7.500"/><path d="M12 9.500v4l2.500 1.500M9.500 2.500h5"/>',
    redo: '<path d="M20 11a8 8 0 1 0-2.300 6.300M20 4.500V11h-6.500"/>',
    heart: '<path d="M12 20.500S3.500 15.500 3.500 9.300A4.800 4.800 0 0 1 12 6.300a4.800 4.800 0 0 1 8.500 3c0 6.200-8.500 11.200-8.500 11.200z"/>',
    rect: '<rect x="4" y="6" width="16" height="12" rx="1.500"/>',
    arrow: '<path d="M6 18 18 6M9 6h9v9"/>',
    text: '<path d="M5 6.500V5h14v1.500M12 5v14M9.500 19h5"/>',
    blur: '<path d="M5 5h.01M12 5h.01M19 5h.01M5 12h.01M12 12h.01M19 12h.01M5 19h.01M12 19h.01M19 19h.01" stroke-width="2.800"/>',
    pen: '<path d="m4 20 1-4.500L16.500 4a2.100 2.100 0 0 1 3 3L8 18.500z"/>'
  };
  const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
  const tile = (n, a, b) => `<span class="tl" style="background:linear-gradient(160deg,${a},${b})">${ic(n)}</span>`;

  /* ============ Mười người trong Tổ ============ */
  const TO = 'Tổ Quản lý hỗ trợ doanh nghiệp số 1';
  const P = {
    QM: ['Lê Quang Minh', '#e5ab31', '#c98411', 'QM'], MQ: ['Lê Minh Quân', '#6a96f3', '#3b66d6', 'MQ'], HN: ['Nguyễn Thị Hồng Nhung', '#45b4e8', '#1c86c4', 'HN'],
    QB: ['Đặng Quốc Bảo', '#35bda5', '#17907b', 'QB'], TH: ['Phạm Thu Hà', '#a58af0', '#7c5bd6', 'TH'], VN: ['Hoàng Văn Nam', '#e0932f', '#bd6c10', 'VN'],
    TT: ['Bùi Thanh Tâm', '#4aa7d9', '#2577ad', 'TT'], DT: ['Trần Đức Thắng', '#7d8ba0', '#56647a', 'ĐT'], NA: ['Vũ Ngọc Ánh', '#5dbb63', '#3a9742', 'NÁ'], KL: ['Đỗ Khánh Linh', '#f07a94', '#d64a69', 'KL']
  };
  const av = (k, s, c) => `<span class="av ${c || ''}" style="--a:${P[k][1]};--b:${P[k][2]}${s ? `;--s:${s}px` : ''}">${P[k][3]}</span>`;
  const gav = s => `<span class="av sq" style="--a:#3cb0dc;--b:#1c7fb5;--s:${s || 36}px">TQ</span>`;
  const two = k => P[k][0].split(' ').slice(-2).join(' ');
  const last = k => P[k][0].split(' ').pop();

  /* Việc mẫu trong sổ: w = còn mấy ngày (âm là quá hạn), s = tiến độ */
  const V = [
    [1236, 'Rà soát hồ sơ khai thuế', 'Công ty B', 'HN', '18/12', -7, 0], [1240, 'Trả lời văn bản của NNT', 'Công ty A', 'MQ', '20/12', -5, 1], [1228, 'Xử lý hồ sơ hoàn thuế', 'Công ty C', 'KL', '21/12', -4, 1],
    [1237, 'Rà soát quyết toán TNDN', 'Công ty D', 'VN', '23/12', -2, 1], [1244, 'Kiểm tra hóa đơn đầu vào', 'DNTN H', 'MQ', '24/12', -1, 0], [1251, 'Đôn đốc thu nợ thuế quý 4', 'Công ty E', 'TH', '25/12', 0, 1],
    [1255, 'Xác minh hóa đơn theo đề nghị', 'Công ty G', 'QB', '28/12', 3, 1], [1258, 'Đóng mã số thuế, chuyển địa điểm', 'DNTN I', 'DT', '28/12', 3, 0], [1262, 'Hướng dẫn DN nộp tờ khai', 'Công ty K', 'NA', '31/12', 6, 0], [1264, 'Trả lời văn bản của NNT', 'Công ty L', 'TT', '04/01', 10, 0]
  ];
  const ST = ['Chưa thực hiện', 'Đang thực hiện', 'Đã hoàn thành'];
  const warn = (w, s) => s === 2 ? '<span></span>' : `<span class="wr ${w < 0 ? 'r' : w <= 3 ? 'a' : ''}">${w < 0 ? `Quá hạn ${-w} ngày` : w === 0 ? 'Hạn hôm nay' : `Còn ${w} ngày`}</span>`;
  const row = (v, c, i) => `<div class="tr ${c || ''} pop" style="animation-delay:${(i || 0) * 55}ms"><span class="id">${v[0]}</span><span class="n"><b>${v[1]}</b><small>${v[2]}</small></span><span class="u">${av(v[3], 24)}<span>${two(v[3])}</span></span><span class="d">${v[4]}</span>${warn(v[5], v[6])}<span class="pg"><span class="sp s${v[6]}">${ST[v[6]]}</span></span></div>`;
  const TH = '<div class="tr h"><span>ID</span><span>Công việc</span><span>Người giải quyết</span><span>Hạn</span><span>Cảnh báo</span><span>Tiến độ</span></div>';

  const head = (tab, sub) => `<div class="hd">${gav()}<div><b>${TO}</b><small>${sub || '10 thành viên · <u>9 đang hoạt động</u>'}</small></div><span class="seg"><span class="${tab ? '' : 'on'}">Trò chuyện</span><span class="${tab ? 'on' : ''}">Sổ công việc</span></span></div>`;
  const chatHead = (k, on) => `<div class="hd">${av(k, 36, on ? 'on' : 'off')}<div><b>${P[k][0]}</b><small>${on ? '<u>Đang hoạt động</u>' : 'Ngoại tuyến'}</small></div></div>`;
  const from = (k, h, t, c) => `<div class="ms pop ${c || ''}">${av(k, 28)}<div class="bb"><span class="w">${P[k][0]}</span>${h}<span class="t">${t}</span></div></div>`;
  const mine = (h, t, c) => `<div class="ms me pop ${c || ''}"><div class="bb">${h}<span class="t">${t}</span></div></div>`;
  const comp = (h, c) => `<div class="cp"><span>${h || 'Nhắn tin…'}</span>${ic('clip')}${ic('scan')}${ic('task')}${c || ''}${ic('send')}</div>`;
  const toast = (i, b, s) => el(`<div class="toast">${i}<div><b>${b}</b><small>${s}</small></div></div>`);

  function count(n, a, b, ms) {
    if (reduce) { n.textContent = nf(b); return; }
    const t0 = performance.now(); (function f(t) { const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3); n.textContent = nf(a + (b - a) * e); if (k < 1 && n.isConnected) requestAnimationFrame(f); })(t0);
  }
  // Trình tự của một cảnh. auto(): tự diễn, dừng lại nếu người xem đã tự bấm.
  function Seq() {
    let T = [], touched = false;
    return { at(ms, f) { if (reduce) f(); else T.push(setTimeout(f, ms)); }, auto(ms, f) { this.at(ms, () => { if (!touched) f(); }); }, touch() { touched = true; }, kill() { T.forEach(clearTimeout); T = []; } };
  }
  const once = f => { let d = false; return (...a) => { if (!d) { d = true; f(...a); } }; };
  const say = (v, h) => { const c = $('.bg', v); c.insertAdjacentHTML('beforeend', h); c.scrollTop = c.scrollHeight; return c.lastElementChild; };

  /* ============ 13 cảnh, đúng thứ tự các đoạn truyện ============ */
  const SC = [
    /* 7:45 – chuyển sổ cũ */
    { me: 'QM', tab: 'tin', shot: 'chuyen-so-cu', cap: 'Sổ cũ có bao nhiêu dòng, sổ mới có bấy nhiêu.',
      html: head(1) + `<div class="imp"><span class="xf pop">X</span><div><h5>So tay cong viec cua To.xlsx</h5><p>Tải về từ Google Sheets</p></div><button type="button" class="bt p hint go">Chuyển sổ tay cũ vào đây</button></div>`,
      run(v, q) {
        const go = once(() => {
          const m = $('.imp', v); m.innerHTML = '<div class="big">0</div><h5>việc đã vào sổ mới</h5><div class="br"><i></i></div><p>Giữ nguyên số ID, người phụ trách, hạn xử lý, tiến độ</p>';
          count($('.big', m), 0, 20781, 1900); q.at(40, () => { $('.br i', m).style.width = '100%'; });
          q.at(2700, () => {
            m.remove();
            v.insertAdjacentHTML('beforeend', `<div class="tlb"><span class="fc on">Chưa xong<b>206</b></span><span class="fc r">Quá hạn<b>95</b></span><span class="fc a">Sắp đến hạn<b>40</b></span><span class="fc g">Đã xong<b>20.575</b></span></div><div class="tb">${TH}${V.map((x, i) => row(x, '', i)).join('')}</div>`);
          });
        });
        $('.go', v).onclick = go; q.auto(2000, go);
      } },

    /* 8:00 – giao việc */
    { me: 'HN', tab: 'tin', shot: 'giao-viec', cap: 'Bấm vào <b>tên bị báo đỏ</b> để chọn lại người, rồi bấm Giao 3 việc.',
      html: head(0) + `<div class="bg"></div><div class="ov"><div class="dg"><h5>${tile('task', '#7b86ff', '#4d5ef0')}Giao việc trong Tổ</h5><div class="gv"><div class="gr h"><span></span><span>Tên công việc</span><span class="d">Hạn xử lý</span><span>Người giải quyết</span></div></div><div class="dgf"><span></span><button type="button" class="bt p" disabled>Giao 3 việc</button></div></div></div>`,
      run(v, q) {
        const g = $('.gv', v), b = $('.dgf .bt', v), er = $('.dgf span', v);
        const R = [['Rà soát hồ sơ khai thuế GTGT', '29/12', 'TH'], ['Kiểm tra hóa đơn đầu vào', '30/12', 0], ['Đôn đốc thu nợ thuế quý 4', '31/12', 'NA']];
        let who = null;
        q.at(500, () => {
          const t = toast('<span class="fi">X</span>', 'Đã dán 3 dòng từ Excel', 'Kiểm tra lại rồi bấm Giao việc'); v.appendChild(t); q.at(3200, () => t.remove());
          R.forEach((r, i) => g.insertAdjacentHTML('beforeend', `<div class="gr pop ${r[2] ? '' : 'bad'}" style="animation-delay:${i * 120}ms"><span style="color:#8b92a0">${i + 1}</span><b style="font-weight:600">${r[0]}</b><span class="d">${r[1]}/2026</span><span>${r[2] ? `<span class="nm">${two(r[2])}</span>` : '<button type="button" class="nm x hint">Nguyễn Văn Bình</button>'}</span>${r[2] ? '' : '<span class="er">“Nguyễn Văn Bình” không có trong nhóm</span>'}</div>`));
          er.textContent = '1 dòng cần sửa trước khi giao';
          const x = $('.nm.x', g);
          const pick = k => { who = k; const p = $('.pk', v); if (p) p.remove(); const r = x.closest('.gr'); r.classList.remove('bad'); $('.er', r).remove(); x.outerHTML = `<span class="nm pop">${two(k)}</span>`; er.textContent = ''; b.disabled = false; b.classList.add('hint'); };
          const open = () => {
            if (who || $('.pk', v)) return; const d = $('.dg', v), a = x.getBoundingClientRect(), o = d.getBoundingClientRect();
            const p = el(`<div class="pk">${['VN', 'TT', 'KL'].map(k => `<button type="button" data-k="${k}">${av(k, 24)}${P[k][0]}</button>`).join('')}</div>`);
            d.style.position = 'relative'; d.style.overflow = 'visible'; p.style.right = Math.max(8, o.right - a.right - 40) + 'px'; p.style.top = (a.bottom - o.top + 6) + 'px'; d.appendChild(p);
            $$('button', p).forEach(n => n.onclick = () => pick(n.dataset.k));
          };
          x.onclick = open; q.auto(2300, open); q.auto(3600, () => pick('VN'));
        });
        const give = once(() => {
          $('.ov', v).remove();
          say(v, mine(`<div class="jc"><header>${tile('task', '#7b86ff', '#4d5ef0')}<div><b>Giao 3 việc</b><small>Ghi vào Sổ công việc của nhóm</small></div></header>${R.map(r => `<p><span>${r[0]}<small>${P[r[2] || who][0]}</small></span><span class="wr">${r[1]}</span></p>`).join('')}</div>`, '08:02 ' + ic('checks')));
          q.at(1100, () => say(v, from(who, 'Dạ em nhận việc.', '08:03'))); q.at(1900, () => say(v, from('TH', 'Em thấy trên lịch rồi ạ.', '08:03')));
        });
        b.onclick = () => { if (!b.disabled) give(); }; q.auto(5400, () => { if (who) give(); });
      } },

    /* 8:10 – Tổng quan của Quân */
    { me: 'MQ', tab: 'tq', shot: 'tong-quan', cap: 'Bấm vào <b>dòng màu đỏ</b> để xem việc bị quên.',
      html: `<div class="tq"><h5>Xin chào, Lê Minh Quân<small>Thứ sáu, 25/12/2026 · Ngày 17 tháng 11, năm Bính Ngọ</small></h5><div class="st">${[['timer', '#f4727a', '#dc3a44', 23, 'Việc quá hạn', 'hotb'], ['cal', '#ffa64a', '#f07f14', 1, 'Đến hạn hôm nay'], ['timer', '#f5c04a', '#df9b12', 3, 'Hạn trong 3 ngày'], ['task', '#7b86ff', '#4d5ef0', 42, 'Việc chưa xong'], ['cal', '#f7729a', '#e2487a', 1, 'Lịch họp hôm nay'], ['msg', '#5aa2f7', '#2b77e6', 2, 'Tin chưa đọc']].map(s => `<div class="${s[5] || ''}">${tile(s[0], s[1], s[2])}<b data-n="${s[3]}">0</b>${s[4]}</div>`).join('')}</div><div class="cd"><header>Việc của tôi<small>Xem cả 42 việc</small></header>${[['Trả lời văn bản của NNT', 'Công ty A', '20/12', -5], ['Rà soát quyết toán TNDN', 'Công ty M', '21/12', -4], ['Xử lý hồ sơ hoàn thuế', 'Công ty N', '23/12', -2], ['Kiểm tra hóa đơn đầu vào', 'DNTN H', '24/12', -1], ['Xác minh hóa đơn theo đề nghị', 'Công ty P', '25/12', 0], ['Đôn đốc thu nợ thuế quý 4', 'Công ty Q', '28/12', 3], ['Hướng dẫn DN nộp tờ khai', 'Công ty R', '31/12', 6]].map((t, i) => `<div class="tk ${i ? '' : 'hot'}"><i></i><span class="n">${t[0]}<small>${t[1]}</small></span><span class="d">${t[2]}</span>${warn(t[3], 0)}</div>`).join('')}</div></div>`,
      run(v, q) {
        $$('.st b', v).forEach(b => count(b, 0, +b.dataset.n, 1100));
        q.at(700, () => { const t = toast(tile('bell', '#ffa64a', '#f07f14'), 'Bản tin đầu ngày', '23 việc quá hạn, 1 việc đến hạn hôm nay, họp giao ban lúc 14:30'); v.appendChild(t); q.at(3400, () => t.remove()); });
        const open = once(() => v.appendChild(el(`<div class="dw"><h5>Việc số 1240 <span class="wr r">Quá hạn 5 ngày</span></h5><div class="fd"><small>Công việc</small><div><b>Trả lời văn bản của NNT</b></div></div><div class="f2"><div class="fd"><small>Ngày giao</small><div>16/12/2026</div></div><div class="fd"><small>Hạn xử lý</small><div>20/12/2026</div></div></div><div class="fd"><small>Người giao</small><div>${av('QM', 24)} Lê Quang Minh</div></div><div class="fd"><small>Lịch sử</small><p class="lg"><b>16/12</b> Lê Quang Minh giao việc cho Lê Minh Quân</p></div></div>`)));
        $('.tk.hot', v).onclick = open; q.auto(4400, open);
      } },

    /* 9:30 – đổi tiến độ, hai máy */
    { me: 'QM', bare: 1, shot: 'quyen-sua', cap: '<b>Đổi tiến độ</b> trên máy của Quân, xem máy anh Minh đổi theo.',
      html: `<div class="two"><div class="pc"><header>${av('MQ', 24)}Máy của Quân</header><div class="in"><span class="wr r">Quá hạn 5 ngày</span><h5 style="font-size:15px;margin:8px 0 1px">Trả lời văn bản của NNT</h5><small style="color:#69707d">Việc số 1240 · Công ty A</small><div class="sg3">${ST.map((s, i) => `<button type="button" data-i="${i}" class="${i === 1 ? 'on' : ''}">${s}</button>`).join('')}</div></div></div><div class="wv"><i></i></div><div class="pc"><header>${av('QM', 24)}Máy của anh Minh</header><div class="in"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>Việc số 1240</b><span class="sp s1">Đang thực hiện</span></div><div style="display:flex;gap:8px;align-items:center;margin:8px 0 14px;color:#69707d">${av('MQ', 24)}Lê Minh Quân</div><small style="font-weight:600;color:#69707d">Lịch sử</small><div class="his"><p class="lg"><b>16/12</b> Lê Quang Minh giao việc</p><p class="lg"><b>25/12, 09:05</b> Quân: Đang thực hiện</p></div></div></div></div>`,
      run(v, q) {
        const B = $$('.sg3 button', v), w = $('.wv', v), sp = $('.pc:last-child .sp', v), his = $('.his', v), wr = $('.pc .wr', v); let cur = 1;
        B[2].classList.add('hint');
        const set = n => {
          if (n === cur) return; cur = n; B.forEach((b, i) => { b.className = i === n ? 'on' + (n === 2 ? ' k' : '') : ''; });
          wr.className = n === 2 ? 'sp s2 pop' : 'wr r'; wr.textContent = n === 2 ? 'Xong' : 'Quá hạn 5 ngày'; w.classList.remove('go'); void w.offsetWidth; w.classList.add('go');
          q.at(620, () => { sp.className = 'sp pop s' + n; sp.textContent = ST[n]; const l = $$('.lg', his); if (l.length > 3) l[2].remove(); his.insertAdjacentHTML('beforeend', `<p class="lg nw pop"><b>25/12, 09:30</b> Quân: ${ST[n]}</p>`); });
        };
        B.forEach((b, i) => b.onclick = () => set(i)); q.auto(3000, () => set(2));
      } },

    /* 10:00 – Tổng hợp, giao lại */
    { me: 'QM', tab: 'tin', shot: 'tong-hop', cap: 'Bấm <b>Giao lại</b> để chia bớt việc cho Quân.',
      html: `<div class="tlb"><span class="seg"><span>Danh sách</span><span class="on">Tổng hợp</span></span><b style="font-size:13.5px;margin-left:4px">Khối lượng việc theo người</b></div><div class="th"><div class="lgd"><span><i class="c1"></i>Quá hạn</span><span><i class="c2"></i>Sắp đến hạn</span><span><i class="c3"></i>Còn hạn</span></div></div>`,
      run(v, q) {
        const D = { MQ: [22, 3, 16], VN: [11, 4, 6], KL: [10, 3, 8], QB: [9, 2, 9], DT: [6, 5, 8], TT: [8, 5, 5], QM: [9, 5, 3], TH: [6, 3, 7], NA: [8, 4, 4], HN: [5, 6, 5] };
        const sum = a => a[0] + a[1] + a[2], box = $('.th', v), nar = v.closest('.nar'), R = {};
        Object.keys(D).forEach(k => { R[k] = el(`<div class="bx ${k === 'MQ' ? 'q' : ''}"><span>${av(k, 22)}${nar ? two(k) : P[k][0].replace('Nguyễn Thị ', '')}</span><div class="bars"><i class="c1" style="width:0"></i><i class="c2" style="width:0"></i><i class="c3" style="width:0"></i></div><b>0</b></div>`); box.appendChild(R[k]); });
        const draw = (k, a) => { $$('.bars i', R[k]).forEach((b, j) => { b.style.width = D[k][j] / 43 * 100 + '%'; }); const n = $('b', R[k]); count(n, a || 0, sum(D[k]), 700); };
        q.at(60, () => Object.keys(D).forEach(k => draw(k)));
        const bar = el('<div class="sel"><span></span><button type="button" class="bt p hint"></button></div>'); box.appendChild(bar);
        const N = ['QM', 'HN', 'TH', 'NA', 'TT']; let s = 0; const lab = () => { $('span', bar).textContent = 'Đã chọn 4 việc của Quân'; $('button', bar).textContent = 'Giao lại cho ' + last(N[s]); }; lab();
        const step = () => {
          if (s >= N.length) return; const k = N[s++], a = sum(D[k]), m = sum(D.MQ);
          D.MQ[0] -= 3; D.MQ[2] -= 1; D[k][0] += 3; D[k][2] += 1; draw('MQ', m); draw(k, a); R[k].classList.add('up');
          if (s < N.length) lab(); else q.at(650, () => { R.MQ.classList.remove('q'); bar.className = 'sel ok pop'; bar.innerHTML = '<span>Quân: từ 41 còn 21 việc. Mỗi người thêm bốn.</span>'; });
        };
        $('button', bar).onclick = step; N.forEach((_, i) => q.auto(3600 + i * 1000, step));
      } },

    /* 10:30 – lọc, xuất Excel */
    { me: 'QM', tab: 'tin', shot: 'so-cong-viec', cap: 'Bấm <b>Quá hạn</b>, rồi bấm dấu ⋯ để xuất Excel.',
      html: `<div class="ask">${ic('msg')}<span>Cấp trên hỏi: <b>“Tổ còn bao nhiêu việc quá hạn?”</b></span></div><div class="tlb"><button type="button" class="fc on" data-f="0">Chưa xong<b>205</b></button><button type="button" class="fc r" data-f="1">Quá hạn<b>94</b></button><button type="button" class="fc a" data-f="2">Sắp đến hạn<b>40</b></button><button type="button" class="fc g" data-f="3">Đã xong<b>20.576</b></button><button type="button" class="fc mo" aria-label="Xem thêm">${ic('more')}</button></div><div class="tb"></div>`,
      run(v, q) {
        const L = V.map(x => x[0] === 1240 ? [...x.slice(0, 6), 2] : x);
        const EX = [[1231, 'Rà soát hồ sơ khai thuế', 'Công ty S', 'QB', '15/12', -10, 1], [1233, 'Đôn đốc thu nợ thuế quý 4', 'Công ty T', 'VN', '16/12', -9, 1], [1235, 'Xử lý hồ sơ hoàn thuế', 'Công ty U', 'TT', '17/12', -8, 0]];
        const F = [L.filter(x => x[6] < 2), [...EX, ...L.filter(x => x[5] < 0 && x[6] < 2)], L.filter(x => x[5] >= 0 && x[5] <= 3), [L[1], [1219, 'Hướng dẫn DN nộp tờ khai', 'Công ty X', 'NA', '22/12', 0, 2], [1217, 'Trả lời văn bản của NNT', 'Công ty Y', 'TH', '21/12', 0, 2], [1214, 'Kiểm tra hóa đơn đầu vào', 'Công ty Z', 'HN', '19/12', 0, 2]]];
        const tb = $('.tb', v), show = f => { $$('.tlb .fc[data-f]', v).forEach(b => b.classList.toggle('on', +b.dataset.f === f)); tb.innerHTML = TH + F[f].map((x, i) => row(x, '', i)).join(''); };
        show(0); $('[data-f="1"]', v).classList.add('hint');
        const pick = f => { $$('.hint', v).forEach(h => h.classList.remove('hint')); show(f); if (f === 1) $('.mo', v).classList.add('hint'); };
        $$('[data-f]', v).forEach(b => b.onclick = () => pick(+b.dataset.f));
        const exp = () => { const m = $('.mn', v); if (m) m.remove(); const t = toast('<span class="fi">X</span>', 'Viec qua han 25-12-2026.xlsx', 'Đã lưu, đúng danh sách đang lọc'); t.classList.add('lo'); v.appendChild(t); $('.ask', v).innerHTML = `<span style="color:#137040">${ic('check')}</span><span>Trả lời: <b>94 việc</b>, danh sách trong file Excel. Không phải gọi cho ai.</span>`; };
        const menu = () => { if ($('.mn', v)) return; $('.mo', v).classList.remove('hint'); const m = el(`<div class="mn"><button type="button" class="on">${ic('table')}Xuất Excel danh sách đang lọc</button><button type="button">${ic('task')}Xem thùng rác</button></div>`); m.style.top = ($('.tlb', v).offsetTop + $('.tlb', v).offsetHeight - 2) + 'px'; v.appendChild(m); $('.on', m).onclick = exp; m.lastElementChild.onclick = () => m.remove(); };
        $('.mo', v).onclick = menu; q.auto(2400, () => pick(1)); q.auto(4200, menu); q.auto(5700, exp);
      } },

    /* 11:00 – cần xác nhận */
    { me: 'QM', tab: 'tin', list: 1, act: 'g', shot: 'can-xac-nhan', cap: 'Bấm vào <b>“Đã xác nhận”</b> để xem ai chưa nắm.',
      html: head(0, '10 thành viên · <u>8 đang hoạt động</u>') + `<div class="bg"></div>` + comp('Nhắn tới nhóm… (gõ / để chèn mẫu trả lời)'),
      run(v, q) {
        q.at(400, () => {
          const m = say(v, mine(`<span class="c">${ic('check')} Cần xác nhận</span>Báo cáo tháng nộp trước <b>17 giờ</b> hôm nay. Mọi người đọc xong bấm xác nhận giúp anh nhé.<br><button type="button" class="cf">Đã xác nhận <b>0</b>/9</button>`, '11:00 ' + ic('checks')));
          const n = $('.cf b', m), sn = say(v, '<div class="sn"><span style="margin-right:12px">Đã xem</span></div>'), O = ['HN', 'QB', 'TH', 'MQ', 'KL', 'VN', 'NA', 'TT'];
          O.forEach((k, i) => q.at(700 + i * 330, () => { n.textContent = i + 1; sn.insertAdjacentHTML('beforeend', av(k, 22, 'pop')); }));
          const tog = () => { const w = $('.who', v); if (w) { w.remove(); return; } v.appendChild(el(`<div class="who">${+n.textContent > 7 ? `<div class="no"><small>Chưa nắm · 1</small><div class="gd"><span>${av('DT', 22, 'off')}<b>Đức Thắng</b></span><span style="color:#8b92a0">máy đang tắt</span></div></div>` : ''}<small>Đã nắm · ${n.textContent}</small><div class="gd">${O.slice(0, +n.textContent).map(k => `<span>${av(k, 22)}${two(k)}</span>`).join('')}</div></div>`)); };
          $('.cf', m).onclick = tog; q.auto(700 + O.length * 330 + 700, () => { if (!$('.who', v)) tog(); });
        });
      } },

    /* 13:45 – gửi hồ sơ, file có dấu mật */
    { me: 'TH', tab: 'tin', shot: 'dau-mat', cap: 'Bấm từng thẻ để xem ở <b>máy gửi</b>, <b>máy nhận</b> và khi file có dấu MẬT.',
      html: '<div class="tlb up"><span class="seg"><button type="button" data-i="0">Máy của Hà</button><button type="button" data-i="1">Máy anh Minh</button><button type="button" data-i="2">File dấu MẬT</button></span></div><div class="bg"></div>',
      run(v, q) {
        const bg = $('.bg', v), Z = '<span class="fi z">ZIP</span>', fc = (i, n, s, x) => `<div class="fcard">${i}<div><b>${n}</b>${s}${x || ''}</div></div>`;
        const clear = () => { bg.innerHTML = ''; $$('.drop,.ov,.pv', v).forEach(n => n.remove()); };
        const A = [
          () => {
            say(v, mine('Em gửi cả bộ hồ sơ sang anh nhé.', '13:45 ' + ic('checks')));
            v.appendChild(el('<div class="drop"><div class="fd1"><svg viewBox="0 0 96 72"><path d="M4 12a6 6 0 0 1 6-6h24l8 9h44a6 6 0 0 1 6 6v41a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z" fill="#e9a52c"/><path d="M4 26h88v36a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z" fill="#ffc957"/></svg></div>Thả thư mục vào đây để gửi</div>'));
            q.at(1500, () => { const d = $('.drop', v); if (d) d.remove(); if (cur) return; const m = say(v, mine(fc(Z, 'Ho so kiem tra.zip', '<small>Đang nén thư mục…</small>', '<div class="pw"><i></i></div>'), '13:45')); const s = $('small', m); q.at(1100, () => { s.textContent = 'Đang quét virus ở máy gửi…'; }); q.at(2300, () => { s.className = 'g'; s.textContent = '18 MB · Đã quét virus'; const p = $('.pw', m); if (p) p.remove(); $('.t', m).innerHTML = '13:46 ' + ic('checks'); }); });
          },
          () => {
            say(v, from('TH', 'Em gửi cả bộ hồ sơ sang anh nhé.', '13:45'));
            const m = say(v, from('TH', fc(Z, 'Ho so kiem tra.zip', '<small>18 MB · Chưa tải về</small>', '<div><button type="button" class="lk">Tải về</button></div>'), '13:46')), s = $('small', m);
            const get = once(() => { s.textContent = 'Đang quét virus ở máy nhận…'; const p = $('.lk', m).parentNode; p.className = 'pw'; p.innerHTML = '<i></i>'; q.at(1200, () => { s.className = 'g'; s.textContent = '18 MB · Đã quét virus'; p.className = ''; p.innerHTML = '<button type="button" class="lk">Xem</button><button type="button" class="lk">Mở</button><button type="button" class="lk">Thư mục</button>'; $$('.lk', p).forEach(b => b.onclick = view); }); });
            $('.lk', m).onclick = get; q.auto(1100, get);
            q.at(2700, () => { if (cur === 1) say(v, from('TH', fc('<span class="fi">X</span>', 'Bang ke hoa don.xls', '<small class="g">Đã diệt virus macro, giao bản sạch</small>'), '13:47')); });
            q.at(3300, () => { if (cur === 1) say(v, from('TH', fc('<span class="fi e">EXE</span>', 'cai_dat.exe', '<small class="r">Đã chặn: file chạy được</small>'), '13:47')); });
          },
          () => { v.appendChild(el(`<div class="ov lo"><div class="dg" style="max-width:430px"><h5>${tile('shield', '#4cc079', '#1f9a55')}File có dấu hiệu MẬT</h5><div class="mb"><span class="fi w">W</span><div><b>Cong van mau 125.docx</b><small>Trong file có dấu “MẬT”</small></div></div><p style="margin:12px 0 0;font-size:13.5px">Quy định bảo vệ bí mật nhà nước không cho phép gửi tài liệu MẬT qua ứng dụng nhắn tin. File này <b>chưa được gửi</b>.</p><div class="dgf"><span></span><button type="button" class="bt k">Không phải tài liệu mật, vẫn gửi</button><button type="button" class="bt p hint">Không gửi</button></div></div></div>`));
            $('.dgf .p', v).onclick = () => { $('.ov', v).remove(); say(v, `<div class="lap" style="margin-bottom:auto">${ic('shield')} File chưa được gửi đi đâu cả.</div>`); };
            $('.dgf .k', v).onclick = () => { $('.dgf span', v).textContent = 'Chỉ bấm khi chắc phần mềm nhận nhầm'; }; }
        ];
        const view = () => { const p = el(`<div class="pv"><header><span class="fi" style="height:28px;width:24px;font-size:11px">X</span><span>Danh sach hoa don.xlsx</span><button type="button" aria-label="Đóng">${ic('x')}</button></header><div class="xs"><div class="xr h"><span></span><span>Ngày</span><span>Tên đơn vị</span><span>Số HĐ</span><span>Tiền thuế</span></div>${[['26/10', 'Công ty A', 1200, 4500000], ['28/10', 'Công ty B', 1237, 5810000], ['30/10', 'Công ty C', 1274, 7120000], ['01/11', 'DNTN H', 1311, 8430000], ['03/11', 'Công ty E', 1348, 9740000], ['05/11', 'Công ty G', 1385, 11050000]].map((r, i) => `<div class="xr"><span>${i + 1}</span><span>${r[0]}/2026</span><span>${r[1]}</span><span class="nb">${r[2]}</span><span class="nb">${nf(r[3])}</span></div>`).join('')}</div></div>`); v.appendChild(p); $('button', p).onclick = () => p.remove(); };
        let cur = -1; const go = i => { cur = i; clear(); $$('.seg button', v).forEach((b, j) => b.classList.toggle('on', i === j)); const a = $('.tx-rail .av', v.parentNode); if (a) a.outerHTML = av(['TH', 'QM', 'NA'][i], 40, 'on'); A[i](); };
        $$('.seg button', v).forEach((b, i) => b.onclick = () => go(i));
        if (reduce) go(2); else { go(0); q.auto(5000, () => go(1)); q.auto(9800, () => go(2)); }
      } },

    /* 14:00 – người nhận tắt máy */
    { me: 'QM', tab: 'tin', list: 1, act: 'DT', shot: 'hen-gio-nhac-hen', cap: 'Bấm <b>Mở máy</b> của Thắng, xem tin tự sang.',
      html: chatHead('DT', 0) + `<div class="bg"></div>` + comp('Nhắn tới Trần Đức Thắng…', ic('clock')),
      run(v, q) {
        q.at(250, () => say(v, mine('Thắng ơi, báo cáo tháng nộp trước 17 giờ. Về tới cơ quan bấm “Đã nắm” giúp anh nhé.', ic('clock') + ' Đang chờ gửi', 'wait')));
        q.at(900, () => {
          const lap = say(v, '<div class="lap pop"><svg viewBox="0 0 34 28"><rect class="sc" x="5" y="2" width="24" height="17" rx="2.500"/><path d="M1 22h32l-2.500 4h-27z" fill="#9aa1ae"/></svg><span>Máy của Thắng đang tắt</span><button type="button" class="bt p hint">Mở máy</button></div>');
          const on = once(() => {
            lap.classList.add('up'); $('span', lap).textContent = 'Máy của Thắng đã mở'; $('button', lap).remove(); $('.hd', v).outerHTML = chatHead('DT', 1);
            const t = $('.wait .t', v);
            q.at(600, () => { t.innerHTML = '14:02 ' + ic('check'); }); q.at(1300, () => { t.innerHTML = '14:02 ' + ic('checks'); });
            q.at(2000, () => { lap.remove(); say(v, `<div class="ms pop">${av('DT', 28)}<div class="bb">Em vừa về. Em nắm rồi anh ạ.<span class="t">14:03</span></div></div>`); });
            q.at(3300, () => { $('.cp', v).insertAdjacentHTML('beforebegin', `<div class="sch pop">${ic('clock')}<span>Hẹn <b>8:00 thứ Hai</b> gửi Thắng: “Em nhớ mang hồ sơ sang phòng họp nhé.”</span></div>`); });
          });
          $('button', lap).onclick = on; q.auto(3800, on);
        });
      } },

    /* 14:15 – lịch */
    { me: 'HN', tab: 'lich', shot: 'lich', cap: 'Bấm vào <b>một ngày</b> để xem ngày âm. Trả lời lịch họp ngay trên thẻ.',
      html: `<div class="tlb"><b style="font-size:15px">Tháng 12, 2026</b><span style="flex:1;color:#69707d;font-size:12px">Năm Bính Ngọ</span><span class="seg"><span class="on">Tháng</span><span>Tuần</span></span></div><div class="cal"><div class="cg">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(d => `<b>${d}</b>`).join('')}</div><div class="ag"></div></div>`,
      run(v, q) {
        const W = ['thứ hai', 'thứ ba', 'thứ tư', 'thứ năm', 'thứ sáu', 'thứ bảy', 'chủ nhật'], g = $('.cg', v), ag = $('.ag', v), C = [];
        const E = { 22: '<span class="ev">Xác minh</span>', 23: '<span class="ev y">Rằm</span>', 24: '<span class="ev">Rà soát</span>', 25: '<span class="ev h">14:30 Họp</span><span class="ev v">Hồ sơ</span>', 29: '<span class="ev v">Tờ khai</span>', 30: '<span class="ev">Kiểm tra</span>', 31: '<span class="ev c">Báo cáo</span>', 32: '<span class="ev y">Tết</span>' };
        for (let i = 0; i < 35; i++) {
          const n = i, d = n === 0 ? 30 : n > 31 ? n - 31 : n, o = n === 0 || n > 31;             // ô 0 = 30/11, ô 1..31 = tháng 12
          const l = n < 9 ? 22 + n : n - 8, m = n < 9 ? 10 : 11;                                   // 9/12/2026 là mùng 1 tháng 11 âm
          const b = el(`<button type="button" class="dy ${o ? 'o' : ''} ${i % 7 > 4 ? 'we' : ''} ${n === 25 ? 'td' : ''}" aria-label="Ngày ${d}, âm lịch ${l} tháng ${m}"><strong>${d}</strong><small class="${l === 1 || l === 15 ? 'm' : ''}">${l === 1 ? '1/' + m : l}</small>${E[n] || ''}</button>`);
          b.onclick = () => sel(n); g.appendChild(b); C.push({ b, d, l, m, w: W[i % 7], mo: n === 0 ? 11 : n > 31 ? 1 : 12 });
        }
        let rs = 0, gio = false;
        const meet = () => { const x = `<div class="ai"><b>Họp giao ban Tổ</b><small>14:30 · Phòng họp tầng 3</small><div class="rs">${['Tham gia', 'Chưa chắc', 'Không dự'].map((t, i) => `<button type="button" class="${i === rs ? 'on' : ''}">${t}</button>`).join('')}</div></div>`; return x; };
        function sel(n) {
          const c = C[n]; C.forEach((x, i) => x.b.classList.toggle('dsel', i === n));
          ag.innerHTML = `<div class="dh"><strong>${c.d}</strong><div><b>${n === 25 ? 'Hôm nay, ' : ''}${n === 25 ? c.w : c.w[0].toUpperCase() + c.w.slice(1)}</b>${c.l} tháng ${c.m} âm lịch</div></div>` + (n === 28 && gio ? '<div class="ai pop" style="border-color:#e0a312"><b>Giỗ ông</b><small>Lặp hằng năm theo ngày âm, nhắc trước 1 ngày</small></div>' : '') + (n === 25 ? `${meet()}<small class="ex" style="color:#69707d">Ngày Quý Dậu, tháng Canh Tý, tiết Đông chí</small>` : '');
          $$('.rs button', ag).forEach((b, i) => b.onclick = () => { rs = i; sel(25); });
        }
        sel(25);
        q.at(700, () => { const t = toast(tile('cal', '#f7729a', '#e2487a'), 'Họp giao ban Tổ', 'Còn 15 phút · Phòng họp tầng 3'); v.appendChild(t); q.at(3000, () => t.remove()); });
        q.at(4000, () => { gio = true; C[28].b.insertAdjacentHTML('beforeend', '<span class="ev y pop">Giỗ ông</span>'); });
        q.auto(4100, () => sel(28));
      } },

    /* 15:15 – thu thập số liệu */
    { me: 'HN', tab: 'tin', shot: 'so-lieu', cap: 'Gõ thử <b>một con số</b> rồi bấm Nộp, xem cột tổng tự cộng.',
      html: `<div class="sl"><h5>${tile('table', '#4cc079', '#1f9a55')}<span>Số thu nợ tháng 12<small>Hạn nộp 16:00 hôm nay</small></span></h5><div class="st2"><div><span>Người nộp</span><span class="nb">Số tiền thu (đồng)</span><span class="nb">Số NNT</span></div><div><span>Lê Minh Quân</span><span class="nb">1.250.000.000</span><span class="nb">14</span></div><div><span>Phạm Thu Hà</span><span class="nb">845.300.000</span><span class="nb">9</span></div><div class="sum"><span>Cộng</span><span class="nb s">2.095.300.000</span><span class="nb n">23</span></div></div><form class="fm"><label>Phần của anh chị</label><input inputmode="numeric" autocomplete="off" placeholder="320.000.000" aria-label="Số tiền thu"><button type="submit" class="bt p">Nộp</button></form><div class="un"><b>Chưa nộp</b><span data-k="VN" data-v="612400000" data-n="8">Hoàng Văn Nam</span><span data-k="KL" data-v="438900000" data-n="6">Đỗ Khánh Linh</span><button type="button" class="bt s">${ic('bell')} Nhắc</button></div></div>`,
      run(v, q) {
        let S = 2095300000, N = 23; const sum = $('.sum', v), inp = $('input', v), sn = $('.s', sum);
        const add = (n, x, k, c) => { sum.insertAdjacentHTML('beforebegin', `<div class="pop ${c || ''}"><span>${n}</span><span class="nb">${nf(x)}</span><span class="nb">${k}</span></div>`); const a = S; S += x; N += +k || 0; count(sn, a, S, 800); $('.n', sum).textContent = N; };
        inp.oninput = () => { const d = inp.value.replace(/\D/g, '').slice(0, 12); inp.value = d ? nf(+d) : ''; };
        const f = $('.fm', v), put = once(x => { add('Anh chị', x, 5, 'yo'); f.remove(); });
        f.onsubmit = e => { e.preventDefault(); put(+(inp.value || inp.placeholder).replace(/\D/g, '')); };
        const nhac = once(() => { const b = $('.un .bt', v); b.innerHTML = ic('check') + ' Đã nhắc'; b.disabled = true; $$('.un span', v).forEach((s, i) => q.at(1000 + i * 900, () => { s.classList.add('bye'); add(P[s.dataset.k][0], +s.dataset.v, s.dataset.n); q.at(400, () => { s.remove(); if (!$('.un span', v)) $('.un', v).innerHTML = '<b style="color:#137040">Cả Tổ đã nộp đủ.</b>'; }); })); });
        $('.un .bt', v).onclick = nhac; q.auto(3000, () => { inp.value = '320.000.000'; }); q.auto(3900, () => put(320000000)); q.auto(5200, nhac);
      } },

    /* 15:40 – chụp màn hình */
    { me: 'KL', bare: 1, shot: 'chup-man-hinh', cap: 'Bấm vào <b>một ô bất kỳ</b> để khoanh đỏ.',
      html: `<div class="cap"><div class="xs"><div class="xr h"><span></span><span>Mã số thuế</span><span>Tên đơn vị</span><span>Số HĐ</span><span>Tiền thuế</span></div>${[['Công ty A', 1200, 4500000], ['Công ty B', 1237, 5810000], ['Công ty C', 1274, 71200000], ['DNTN H', 1311, 8430000], ['Công ty E', 1348, 9740000], ['Công ty G', 1385, 11050000]].map((r, i) => `<div class="xr"><span>${i + 1}</span><span class="mst">0000000000</span><span class="cell">${r[0]}</span><span class="nb cell">${r[1]}</span><span class="nb cell">${nf(r[2])}</span></div>`).join('')}</div><div class="tlx"><span class="on">${ic('rect')}</span><span>${ic('arrow')}</span><span>${ic('pen')}</span><span>${ic('text')}</span><span>${ic('blur')}</span><span><u></u></span><span class="bt p">Gửi</span></div></div>`,
      run(v, q) {
        const xs = $('.xs', v), r = el('<div class="rect"><i></i></div>'), k = el('<div class="kb"><span>Ctrl</span><span>Alt</span><span>S</span></div>');
        if (!reduce) { $('.cap', v).appendChild(k); q.at(1900, () => k.remove()); }
        const mark = c => { const dy = $$('.xr', v)[6].offsetTop + $$('.xr', v)[6].offsetHeight - c.offsetTop - c.offsetHeight + 26; r.style.setProperty('--dy', dy + 'px'); r.style.left = c.offsetLeft - 3 + 'px'; r.style.top = c.offsetTop - 3 + 'px'; r.style.width = c.offsetWidth + 6 + 'px'; r.style.height = c.offsetHeight + 6 + 'px'; if (!r.isConnected) xs.appendChild(r); };
        $$('.cell', v).forEach(c => c.onclick = () => { k.remove(); mark(c); });
        q.at(2300, () => $$('.mst', v).forEach(m => m.classList.add('bl')));
        q.auto(3100, () => mark($$('.xr', v)[3].lastElementChild));
      } },

    /* 16:50 – em cảm ơn anh */
    { me: 'QM', tab: 'tin', list: 1, act: 'MQ', shot: 'tro-chuyen', cap: '<b>Thả tim</b> giúp anh Minh nhé.',
      html: chatHead('MQ', 1) + `<div class="bg" style="justify-content:flex-end;padding-bottom:34px"></div>` + comp('Nhắn tới Lê Minh Quân…'),
      run(v, q) {
        q.at(500, () => say(v, `<div class="ms pop">${av('MQ', 28)}<div class="bb"><div class="vc"><span class="wr">Việc số 1240</span><b style="margin-top:7px">Trả lời văn bản của NNT</b><span class="sp s2">Đã hoàn thành</span></div><span class="t">16:50</span></div></div>`));
        q.at(1700, () => {
          const m = say(v, `<div class="ms pop">${av('MQ', 28)}<div class="bb" style="position:relative;font-size:16px;padding:11px 15px">Em cảm ơn anh.<span class="t">16:50</span><button type="button" class="rx hint" aria-label="Thả tim">${ic('heart')}</button></div></div>`), b = $('.rx', m);
          const love = () => { b.classList.remove('hint', 'on'); void b.offsetWidth; b.classList.add('on'); if (reduce) return; const o = v.getBoundingClientRect(), r = b.getBoundingClientRect(); for (let i = 0; i < 9; i++) { const s = rnd(14, 30), f = el(`<span class="fly" style="left:${r.left - o.left + 8}px;top:${r.top - o.top}px;width:${s}px;height:${s}px;--dx:${rnd(-70, 110)}px;--ro:${rnd(-30, 30)}deg;animation-delay:${i * 90}ms"><svg viewBox="0 0 24 24">${I.heart}</svg></span>`); v.appendChild(f); setTimeout(() => f.remove(), 2700); } };
          b.onclick = love; q.auto(4600, love);
        });
      } }
  ];

  /* ============ Khung cửa sổ ============ */
  const RAIL = [['tq', 'grid', 'Tổng quan'], ['tin', 'msg', 'Tin nhắn', 2], ['lich', 'cal', 'Lịch', 9], ['file', 'folder', 'Kho file'], ['db', 'users', 'Danh bạ']];
  const CV = [['g', gav(36), 'Tổ Quản lý hỗ trợ DN số 1', 'Nhung: Báo cáo tháng mình chốt…'], ['MQ', av('MQ', 36, 'on'), 'Lê Minh Quân', 'Em cảm ơn anh.'], ['DT', av('DT', 36), 'Trần Đức Thắng', 'Thắng ơi, báo cáo tháng…'], ['rs', '<span class="av sq" style="--a:#6a96f3;--b:#3b66d6;--s:36px">RS</span>', 'Rà soát hóa đơn quý 4', 'Tâm: Tuần này chốt danh sách'], ['tc', tile('bell', '#f4727a', '#dc3a44').replace('class="tl"', 'class="tl" data-l'), 'Toàn cơ quan', 'Văn phòng: Thông báo lịch trực'], ['gc', tile('pen', '#f0c04a', '#dc9b12'), 'Ghi chú của tôi', 'Mang con dấu đi họp']];

  function Win(nar) {
    const root = el(`<div class="tx${nar ? ' nar' : ''}" role="group" aria-label="Cửa sổ mô phỏng TaxConnect"><div class="tx-bar"><i></i><i></i><i></i><img src="${SHOT}logo.webp" alt="" width="18" height="18"><span>TaxConnect</span><time></time><button type="button" aria-label="Xem lại cảnh này" title="Xem lại cảnh này">${ic('redo')}</button></div><div class="tx-main"></div></div>`);
    const cap = el('<div class="tx-cap"><span></span><button type="button">Xem ảnh chụp thật</button></div>');
    const main = $('.tx-main', root); let q = null, cur = -1;
    function show(i) {
      if (q) q.kill(); q = Seq(); cur = i; const s = SC[i];
      $('time', root).textContent = CH[i].dataset.t; $('span', cap).innerHTML = s.cap;
      main.innerHTML = (s.bare || nar ? '' : `<div class="tx-rail">${av(s.me, 40, 'on')}${RAIL.map(r => `<div class="rt ${r[0] === s.tab ? 'on' : ''}">${ic(r[1])}${r[2]}${r[3] ? `<em>${r[3]}</em>` : ''}</div>`).join('')}</div>`) +
        (s.list && !nar ? `<div class="tx-list"><div class="sr">${ic('search')}Tìm người, nhóm, tin nhắn</div>${CV.map(c => `<div class="cv ${c[0] === s.act ? 'on' : ''}">${c[1]}<div><b>${c[2]}</b><small>${c[3]}</small></div></div>`).join('')}<p class="mat">Không gửi tài liệu MẬT qua ứng dụng</p></div>` : '') + `<div class="tx-view">${s.html}</div>`;
      const v = $('.tx-view', main), mine = q; let seen = false;
      v.addEventListener('pointerdown', () => { mine.touch(); if (!seen) { seen = true; track('thu_taxconnect', { canh: i + 1 }); } }, { passive: true });
      s.run(v, q);
    }
    $('.tx-bar button', root).onclick = () => show(cur);
    $('button', cap).onclick = () => openShot(SC[cur].shot);
    return { root, cap, show, stop() { if (q) q.kill(); } };
  }

  /* ============ Câu chuyện: cuộn tới đâu, cửa sổ diễn tới đó ============ */
  const CH = $$('.ch'), read = new Set();
  const note = i => { if (!read.has(i)) { read.add(i); if ([0, 4, 6, 9, 12].includes(i)) track('doc_truyen_taxconnect', { doan: i + 1 }); } };
  let tear = null;
  function build() {
    if (tear) tear();
    if (matchMedia('(min-width: 961px)').matches) {
      const st = $('#stage'), w = Win(false), n = CH.length;
      const day = el(`<div class="day" role="navigation" aria-label="Các mốc trong ngày"><span class="sun"></span>${CH.map((c, i) => `<button type="button" style="left:${i / (n - 1) * 100}%" title="${$('time', c).textContent} · ${$('h4', c).textContent}" aria-label="${$('time', c).textContent}: ${$('h4', c).textContent}"></button>`).join('')}</div>`), sun = $('.sun', day), B = $$('button', day);
      st.replaceChildren(day, w.root, w.cap); let cur = -1;
      B.forEach((b, i) => b.onclick = () => CH[i].scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }));
      const go = i => { if (i === cur) return; cur = i; CH.forEach((c, j) => c.classList.toggle('on', i === j)); sun.style.left = i / (n - 1) * 100 + '%'; B.forEach((b, j) => b.classList.toggle('done', j < i)); w.show(i); note(i); };
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) go(CH.indexOf(e.target)); }), { rootMargin: '-48% 0px -48% 0px' });
      // Chưa cuộn tới thì chưa diễn, để người xem không bỏ lỡ cảnh đầu
      const first = new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); if (cur < 0) { const d = CH.map(c => { const r = c.getBoundingClientRect(); return Math.abs(r.top + r.height / 2 - innerHeight / 2); }); go(d.indexOf(Math.min(...d))); } } }, { threshold: .3 }); first.observe(st);
      CH.forEach(c => io.observe(c));
      tear = () => { io.disconnect(); first.disconnect(); w.stop(); st.replaceChildren(); };
    } else {
      const all = [];
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const i = +e.target.dataset.i; io.unobserve(e.target); all[i].show(i); note(i); } }), { threshold: .3 });
      CH.forEach((c, i) => { const w = Win(true), s = el(`<div class="slot" data-i="${i}"></div>`); s.append(w.root, w.cap); $('time', w.root).textContent = c.dataset.t; $('span', w.cap).innerHTML = SC[i].cap; c.insertBefore(s, $('.fx', c)); all.push(w); io.observe(s); });
      tear = () => { io.disconnect(); all.forEach(w => w.stop()); $$('.slot').forEach(s => s.remove()); };
    }
  }

  /* ============ Mở đầu: việc đến từ sáu phía, rồi một việc rơi xuống ============ */
  function mess() {
    const box = $('#mess'), desk = $('.desk', box), src = $$('.src li', box); if (!box) return;
    const D = [['hop', 'Nhắc DN nộp tờ khai', 'dặn miệng'], ['chat', 'Em xem giúp anh hồ sơ này nhé', '21:07'], ['goi', 'Gọi lại cho kế toán Công ty C', 'qua điện thoại'], ['note', 'Lấy số liệu cho chị Nhung'], ['cv', 'V/v rà soát hóa đơn', 'Đ/c Quân xử lý'], ['bang', 'Đôn đốc nợ quý 4', 'dòng 14.302'],
      ['chat', 'Mai nộp báo cáo tuần nha', '20:40'], ['cv', 'Trả lời kiến nghị DN', 'hạn 28/12'], ['note', 'Họp 14h30!'], ['hop', 'Rà lại danh sách hoàn thuế', 'dặn miệng'], ['bang', 'Xác minh hóa đơn', 'dòng 14.310'], ['goi', 'Hướng dẫn Công ty E', 'qua điện thoại'], ['cv', 'Báo cáo thu nợ', 'Gấp'], ['note', 'Gọi chị Hoa kho bạc'], ['bang', 'Đóng mã số thuế', 'dòng 14.316'], ['hop', 'Chuẩn bị số liệu quý', 'dặn miệng'], ['chat', 'Việc hôm trước xong chưa em?', '22:15']];
    const run = () => {
      const o = box.getBoundingClientRect(), d = desk.getBoundingClientRect(), top = d.top - o.top, cx = d.left - o.left + d.width / 2, small = o.width < 700, half = d.width / 2 - (small ? 50 : 76), H = small ? 120 : 150;
      const start = k => { const r = src.find(l => l.dataset.k === k).querySelector('svg').getBoundingClientRect(); return [r.left - o.left + r.width / 2, r.top - o.top + r.height / 2]; };
      const fly = (s, k, x, y, rot, delay) => {
        const w = s.offsetWidth, h = s.offsetHeight, a = start(k), X = x - w / 2, Y = y - h; s.style.zIndex = Math.round(10 + delay / 100);
        if (reduce) { s.style.opacity = 1; s.style.transform = `translate(${X}px,${Y}px) rotate(${rot}deg)`; return; }
        setTimeout(() => { const l = src.find(n => n.dataset.k === k); l.classList.add('pop'); setTimeout(() => l.classList.remove('pop'), 260); }, delay);
        s.animate([{ opacity: 0, transform: `translate(${a[0] - w / 2}px,${a[1] - h / 2}px) scale(.3) rotate(0deg)` }, { opacity: 1, transform: `translate(${(a[0] - w / 2) * .55 + X * .45}px,${Math.min(a[1] + 40, Y - 60)}px) scale(1) rotate(${-rot * 1.6}deg)`, offset: .45 }, { opacity: 1, transform: `translate(${X}px,${Y}px) rotate(${rot}deg)` }], { duration: 950, delay, easing: 'cubic-bezier(.35,.1,.3,1)', fill: 'both' });
      };
      D.forEach((t, i) => {
        const s = el(`<div class="slip k-${t[0]}">${t[1]}${t[2] ? `<small>${t[2]}</small>` : ''}</div>`); box.appendChild(s);
        const n = D.length, lane = (i * 7 % n) / (n - 1) * 2 - 1, x = cx + lane * half * .88 + rnd(-8, 8), lift = (1 - Math.pow(Math.abs(lane), 1.5)) * H * Math.min(1, .12 + i / n);
        fly(s, t[0], x, top - lift, rnd(-12, 12), 300 + i * 165);
      });
      // Tờ giấy nhớ màu vàng: rơi khỏi mép bàn, trôi vào gầm
      const L = el('<div class="slip lost">Trả lời văn bản của NNT<small>hạn 20/12</small></div>'); box.appendChild(L);
      const w = L.offsetWidth, h = L.offsetHeight, a = start('note'), ex = cx + d.width / 2 - w * .5, ey = top - h, fy = o.height - h * .98, T0 = 300 + D.length * 165 + 200;
      const f = [[a[0] - w / 2, a[1] - h / 2, 0, 0, .3, 0], [(a[0] + ex) / 2, a[1] + 60, 8, 1, 1, .12], [ex, ey, 7, 1, 1, .24], [ex + 4, ey, 9, 1, 1, .52], [ex + w * .42, ey + 18, 34, 1, 1, .62], [ex + w * .18, ey + (fy - ey) * .45, -16, 1, 1, .75], [ex - w * .1, ey + (fy - ey) * .8, 12, 1, 1, .87], [cx + d.width * .2, fy, -4, 1, 1, 1]];
      if (small) f.forEach(p => { p[0] = Math.min(p[0], o.width - w * .8); });
      const kf = p => ({ transform: `translate(${p[0]}px,${p[1]}px) rotate(${p[2]}deg) scale(${p[4]})`, opacity: p[3], offset: p[5] });
      if (reduce) { Object.assign(L.style, { transform: kf(f[7]).transform, opacity: 1 }); return; }
      L.animate(f.map(kf), { duration: 4600, delay: T0, easing: 'ease-in-out', fill: 'both' });
    };
    new IntersectionObserver((e, ob) => { if (e[0].isIntersecting) { ob.disconnect(); run(); } }, { threshold: .4 }).observe(box);
  }

  /* ============ Ảnh chụp thật + phóng to ============ */
  const CAP = { 'tong-quan': 'Trang Tổng quan', 'so-cong-viec': 'Sổ công việc, đang chọn nhiều việc để sửa một lúc', 'tong-hop': 'Tổng hợp khối lượng việc theo người', 'giao-viec': 'Bảng giao việc: dòng đỏ phải sửa, dòng vàng nên xem lại', 'the-giao-viec': 'Thẻ giao việc trong nhóm chat', 'quyen-sua': 'Cùng một việc, trên máy trưởng nhóm và máy người làm (ô xám là không sửa được)', 'chuyen-so-cu': 'Ghép người phụ trách trong sổ cũ với thành viên nhóm', 'menu-tin': 'Bấm chuột phải vào một tin nhắn', 'tro-chuyen': 'Khung chat của nhóm', 'danh-ba': 'Danh bạ xếp theo phòng', 'tao-nhom': 'Chọn cả phòng vào nhóm', 'can-xac-nhan': 'Phía người nhận và phía người gửi', 'bang-chuc-nang': 'Bảng chức năng cạnh ô soạn tin', 'so-lieu': 'Phiếu số liệu tự cộng', 'nhan-file': 'Trước và sau khi tải về', 'dau-mat': 'File bị giữ lại vì có dấu MẬT', 'xem-truoc': 'Xem trước file Excel ngay trong TaxConnect', 'chup-man-hinh': 'Ảnh chụp đã che mã số thuế, đóng khung và ghi chú', 'lich': 'Lịch tháng, có ngày âm', 'lich-hop': 'Thẻ lịch họp trong nhóm', 'ghi-chu-lich': 'Ghi chú của riêng mình, lặp hằng tuần', 'hen-gio-nhac-hen': 'Hẹn giờ gửi và Nhắc tôi', 'cai-dat': 'Trang Cài đặt', 'tim-nhanh': 'Hộp Tìm nhanh' };
  const lb = $('#lightbox'), li = $('#lightbox-img'); let back = null;
  function openShot(n) { back = document.activeElement; li.src = SHOT + n + '.webp'; li.alt = 'Ảnh chụp bản 0.5.0: ' + (CAP[n] || ''); lb.classList.add('active'); document.body.style.overflow = 'hidden'; $('.lb-close').focus(); track('xem_anh_taxconnect', { anh: n }); }
  function closeShot() { if (!lb.classList.contains('active')) return; lb.classList.remove('active'); document.body.style.overflow = ''; if (back) back.focus({ preventScroll: true }); }
  lb.addEventListener('click', e => { if (e.target !== li) closeShot(); });
  $$('[data-shot]').forEach(i => i.addEventListener('click', () => openShot(i.dataset.shot)));

  /* ============ Danh sách chức năng: xem ảnh + tìm không dấu ============ */
  const flat = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  const FG = $$('.fg');
  FG.forEach(g => {
    const im = $('.fs img', g), cp = $('.fs figcaption', g), items = $$('.fl li', g);
    const set = (n, l) => { if (g.dataset.cur !== n) { g.dataset.cur = n; im.src = SHOT + n + '.webp'; im.alt = CAP[n]; cp.textContent = CAP[n]; im.classList.remove('swap'); void im.offsetWidth; im.classList.add('swap'); } items.forEach(x => x.classList.toggle('on', x === l)); };
    g.pick = l => set(l.dataset.img, l);
    items.forEach(l => {
      l.txt = flat(l.textContent + ' ' + $('h3', g).textContent);
      if (!l.dataset.img) return; l.tabIndex = 0; l.setAttribute('role', 'button'); l.setAttribute('aria-label', $('b', l).textContent + ', xem ảnh');
      const f = () => { if (getComputedStyle($('.fs', g)).display === 'none') openShot(l.dataset.img); else { g.pick(l); track('xem_chuc_nang', { ten: $('b', l).textContent }); } };
      l.addEventListener('click', f); l.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } });
    });
    im.addEventListener('click', () => openShot(g.dataset.cur));
    new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); if (!g.dataset.cur) g.pick(items.find(x => x.dataset.img === g.dataset.first)); } }, { rootMargin: '400px' }).observe(g);
  });
  FG.forEach((g, i) => {
    const h = $('header', g), b = el(`<button type="button" class="fold" aria-expanded="${i ? 'false' : 'true'}"><span>${$$('.fl li', g).length} chức năng</span></button>`);
    h.appendChild(b); if (i) g.classList.add('shut');
    h.addEventListener('click', () => { const s = g.classList.toggle('shut'); b.setAttribute('aria-expanded', !s); });
  });
  const total = $$('.fl li').length, find = $('#find'); let tf = 0;
  find.placeholder = innerWidth < 600 ? `Tìm trong ${total} chức năng` : `Tìm trong ${total} chức năng, không cần gõ dấu`;
  function search() {
    const w = flat(find.value).split(/\s+/).filter(Boolean); let n = 0; $('#chuc-nang').classList.toggle('dang-tim', w.length > 0);
    FG.forEach(g => { let c = 0, f = null; $$('.fl li', g).forEach(l => { const ok = w.every(x => l.txt.includes(x)); l.hidden = !ok; if (ok) { c++; if (!f && l.dataset.img) f = l; } }); g.hidden = !c; n += c; if (w.length && f) g.pick(f); });
    $('#find-none').hidden = n > 0; clearTimeout(tf); if (w.length) tf = setTimeout(() => track('tim_chuc_nang', { so_ket_qua: n }), 1200);
  }
  find.addEventListener('input', search);
  $$('#find-hint button').forEach(b => b.addEventListener('click', () => { find.value = b.textContent; search(); find.focus({ preventScroll: true }); }));

  /* ============ Tải về: nhận ra Windows, rủ cả Tổ ============ */
  const ua = navigator.userAgent, phone = /Android|iPhone|iPad|Mobile/i.test(ua);
  const os = /Windows NT 10/.test(ua) ? '10' : /Windows NT 6\.1/.test(ua) ? '7' : '';
  if (os && !phone) { const c = $(`.os-c[data-os="${os}"]`); if (c) c.classList.add('me'); }
  if (phone) $('#phone-note').hidden = false;
  async function copy(t) { try { await navigator.clipboard.writeText(t); } catch (e) { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); } }
  const flash = (b, t) => { const o = b.textContent; b.textContent = t; setTimeout(() => { b.textContent = o; }, 2200); };
  $('#copy-invite').addEventListener('click', async e => { const b = e.currentTarget; await copy($('#invite-text').textContent.trim()); flash(b, 'Đã sao chép'); track('sao_chep_loi_ru'); });
  $('#share').addEventListener('click', async e => { const b = e.currentTarget, u = 'https://kiemtrathue.vn/taxconnect/'; track('gui_link_sang_may_tinh'); if (navigator.share) { try { await navigator.share({ title: 'TaxConnect 0.5.0', text: 'Sổ công việc và nhắn tin trong mạng nội bộ', url: u }); } catch (x) {} } else { await copy(u); flash(b, 'Đã sao chép link'); } });

  /* ============ Video giới thiệu ============ */
  (function () {
    const v = $('#video'), box = $('#phim'); if (!v || !v.canPlayType) return;
    const nut = el('<button type="button" class="phim-nut" aria-label="Xem video giới thiệu, 3 phút"><i><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.200v13.600a.8.800 0 0 0 1.200.7l11-6.800a.8.800 0 0 0 0-1.400l-11-6.800a.8.800 0 0 0-1.200.7z"/></svg></i><span>Xem video, 3 phút</span></button>');
    v.controls = false; box.appendChild(nut); const moc = new Set(), ghi = m => { if (!moc.has(m)) { moc.add(m); track('xem_video_taxconnect', { moc: m }); } };
    const mo = () => { nut.remove(); v.controls = true; const p = v.play(); if (p && p.catch) p.catch(() => {}); };
    nut.addEventListener('click', () => { mo(); v.focus({ preventScroll: true }); });
    $('#xem-video').addEventListener('click', e => { e.preventDefault(); $('#hero-device').classList.add('dang-chieu'); box.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }); mo(); });
    // Báo cho giao diện Tết tạm dừng hoa rơi, pháo hoa và nhạc trong lúc video phát
    const bao = d => { $('#hero-device').classList.toggle('dang-chieu', d || v.currentTime > 0 && !v.ended); document.dispatchEvent(new CustomEvent('dang-chieu', { detail: d })); };
    v.addEventListener('play', () => { bao(true); ghi('bat_dau'); }); v.addEventListener('pause', () => bao(false));
    v.addEventListener('timeupdate', () => { if (v.duration && v.currentTime > v.duration / 2) ghi('nua'); }); v.addEventListener('ended', () => { bao(false); ghi('het'); });
  })();

  /* ============ Đo lường ============ */
  $$('a.dl').forEach(a => a.addEventListener('click', () => track('tai_taxconnect', { vi_tri: a.dataset.vt || '', phien_ban: '0.5.0' })));
  $$('a.zl').forEach(a => a.addEventListener('click', () => track('nhan_tin_taxconnect_zalo', { vi_tri: a.dataset.vt || '' })));
  $('#to-main').addEventListener('click', () => track('tu_taxconnect_sang_trang_chu'));
  $('#to-dve').addEventListener('click', () => track('tu_taxconnect_sang_diet_virus'));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeShot();
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); find.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }); find.focus({ preventScroll: true }); }
  });

  // Ảnh đầu trang nghiêng rồi dựng thẳng khi cuộn
  (function () {
    const dev = $('#hero-device'); if (!dev || reduce || innerWidth < 960) return; let tick = false;
    const upd = () => { const r = dev.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * .9))); dev.style.transform = `rotateX(${(12 * (1 - p)).toFixed(2)}deg) scale(${(.92 + .08 * p).toFixed(3)})`; tick = false; };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true }); upd();
  })();

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.reveal').forEach(n => io.observe(n));
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); $('#epi-art').classList.add('go'); } }, { threshold: .6 }).observe($('#epi-art'));

  build(); mess();
  matchMedia('(min-width: 961px)').addEventListener('change', build);
})();
