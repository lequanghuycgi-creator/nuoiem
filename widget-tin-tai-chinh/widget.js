// Bản tin tài chính, thuế: tin Kinh doanh của VnExpress, lọc tin thuế và tài chính, chốt bản tin lúc 7:00 sáng mỗi ngày.
const FEED = "https://vnexpress.net/rss/kinh-doanh.rss", HOUR = 3600000, EDITION_HOUR = 7, MOST = 20;
const TAX = /thuế|hải quan|hoá đơn|hóa đơn|quyết toán|VAT/i;
const FIN = /tài chính|ngân hàng|lãi suất|tín dụng|chứng khoán|cổ phiếu|trái phiếu|vàng|tỷ giá|USD|nợ|vốn|bảo hiểm|bitcoin|tiền|lạm phát|ngân sách|giá dầu|đầu tư/i;
const KIND = { tax: { word: "Thuế", icon: "receipt" }, fin: { word: "Tài chính", icon: "coins" }, biz: { word: "Kinh doanh", icon: "briefcase" } };

const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
// the zone's offset from UTC at a moment, in ms
const offsetOf = (ms, zone) => { const p = {};
  for (const { type, value } of formatOf("en-US", { timeZone: zone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" }).formatToParts(new Date(ms))) p[type] = +value;
  return Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute) - Math.floor(ms / 60000) * 60000; };
// the moment of the last 7:00 edition, by the iPhone's own zone
const editionAt = (now, zone) => { let t = dayOf(now, zone) * DAY + EDITION_HOUR * HOUR; t -= offsetOf(t, zone); return t > now ? t - DAY : t; };
const MONTHS = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
const parseDate = s => { const m = /(\d{1,2}) (\w{3}) (\d{4}) (\d{2}):(\d{2}):?(\d{2})? ?([+-]\d{4}|GMT|Z)?/.exec(s || ""); if (!m) return NaN;
  const off = m[7] && /\d/.test(m[7]) ? (m[7][0] === "-" ? -1 : 1) * (+m[7].slice(1, 3) * 60 + +m[7].slice(3)) * 60000 : 0;
  return Date.UTC(+m[3], MONTHS[m[2]] ?? 0, +m[1], +m[4], +m[5], +(m[6] || 0)) - off; };
const decode = s => String(s || "").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&amp;/g, "&")
  .replace(/&apos;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
const tag = (xml, name) => { const m = new RegExp("<" + name + "[^>]*>([\\s\\S]*?)</" + name + ">").exec(xml); return m ? m[1] : ""; };

const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o });
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    round: (icon, label, action, args, o = {}) => Button({ action, args }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o })),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };
const { ground, well, accent, muted, t, second, round, root } = system({ ground: { light: "#E0C8FE", dark: "#2E1C41" }, well: { light: "#D5B2FF", dark: "#3F2956" }, ink: { light: "#261736", dark: "#F5EEFF" }, gray: { light: "#261736BF", dark: "#F5EEFFB8" }, accent: { light: "#5D258B", dark: "#D7B6FF" }, muted: { light: "#261736B8", dark: "#F5EEFF9E" } });
const LEFT = { textAlign: "leading", maxWidth: "infinity", frameAlign: "leading" };
const need = (n, w, s) => Math.ceil(n * s * 0.52 / (w * 0.88)), room = (h, s) => Math.floor((h + 3) / (s * 1.2 + 3));
const fit = (n, w, h, sizes) => sizes.find(s => need(n, w, s) <= room(h, s)) || sizes[sizes.length - 1];

widget = {
  layout: 2,
  initialState: { items: [], edition: null, from: null, checked: null },
  refreshMinutes: 60,
  async load(ctx) {
    const ed = editionAt(ctx.now, ctx.timeZone);
    if (ctx.state.edition === ed && ctx.state.items.length) { ctx.state.checked = ctx.now; return; }   // the 7:00 edition is already in
    const r = await fetch(FEED, { headers: { "User-Agent": "Mozilla/5.0 (iPhone)" } });
    if (!r.ok) throw new Error("HTTP " + r.status + " for VnExpress Kinh doanh RSS: " + (await r.text()).slice(0, 200));
    const xml = await r.text(), blocks = xml.split("<item>").slice(1);
    if (!/<rss|<channel/.test(xml)) throw new Error("bad feed: no rss channel");
    const all = blocks.map(b => { const title = decode(tag(b, "title")), desc = decode(tag(b, "description")), u = decode(tag(b, "link"));
      const k = TAX.test(title) || TAX.test(desc) ? "tax" : FIN.test(title) ? "fin" : "biz";
      return { t: title, u: /^https:\/\//.test(u) ? u : "https://vnexpress.net", at: parseDate(tag(b, "pubDate")), k }; })
      .filter(s => s.t && s.at <= ed).sort((a, b) => b.at - a.at);
    let pick = all.filter(s => s.at > ed - DAY);
    if (pick.length < 6) pick = all.slice(0, 12);
    const rank = { tax: 0, fin: 1, biz: 2 }, main = pick.filter(s => s.k !== "biz");
    if (main.length >= 5) pick = main;
    ctx.state.items = pick.sort((a, b) => rank[a.k] - rank[b.k] || b.at - a.at).slice(0, MOST);
    ctx.state.edition = ed; ctx.state.from = ed - DAY; ctx.state.checked = ctx.now;
  },
  leftOut: { small: ["refresh"] },
  actions: { async refresh(ctx) { ctx.state.edition = null; await widget.load(ctx); } },
  render(ctx) {
    const W = ctx.width, H = ctx.height, f = ctx.family, list = ctx.state.items, top = list[0], wide = f === "extraWide", xl = f === "extraLarge";
    const w = (wide ? (W - 72) / 2 : W - 40), tw = w - 44;
    const clock = ms => formatOf(ctx.locale, { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: ctx.timeZone }).format(new Date(ms));
    const date = ms => { const p = {}; for (const { type, value } of formatOf("en-US", { day: "numeric", month: "numeric", timeZone: ctx.timeZone }).formatToParts(new Date(ms))) p[type] = value; return p.day + "/" + p.month; };
    const base = { ...root, spacing: 0, align: "leading" }, headed = { ...base, padding: { horizontal: 4, bottom: 4 } };
    const head = list.length + " tin · sáng " + (ctx.state.edition ? date(ctx.state.edition) : "");
    const again = round("arrow-clockwise", "Làm mới", "refresh", {}, { frameAlign: "trailing" });
    if (!top) return VStack(base, Icon("newspaper", { font: f === "small" ? 34 : 40, style: "duotone", color: accent, fill: well }), Spacer(),
      t("Bản tin 7:00", f === "small" ? 17 : 20, "semibold", LEFT), second(ctx.loadError ? "Chưa có tin, thử lại sau" : "Đang tải tin tài chính, thuế", 15, { lineLimit: 2, ...LEFT, padding: { top: 4 } }));
    const nTax = list.filter(s => s.k === "tax").length, nFin = list.filter(s => s.k === "fin").length;
    const split = nTax + " thuế · " + nFin + " tài chính", stale = ctx.state.checked && ctx.now - ctx.state.checked > 2 * 60 * 60000;
    const meta = (s, size) => second(KIND[s.k].word + " · " + clock(s.at), size);
    const lines = (items, size, max) => Math.min(max, Math.max(1, ...items.map(s => need(s.t.length, w, size))));
    const row = (s, h, size, l, spread) => Link(s.u, VStack({ align: "leading", spacing: size > 13 ? 6 : 4, height: h, maxWidth: "infinity", frameAlign: "topLeading" },
      t(s.t, size, "semibold", { lineLimit: l, ...LEFT }), spread ? Spacer({ minLength: 0 }) : null, meta(s, size)));
    const news = (size, rowsOf) => ZStack({ align: "topTrailing", maxWidth: "infinity", maxHeight: "infinity" }, List({ id: "news", spacing: 0 },
      Header({ height: 32, padding: { trailing: 32 } }, t(head, size, "semibold", { minScale: 0.8, ...LEFT })), rowsOf), again);
    // the hero: how many finance and tax stories the 7:00 edition holds
    const hero = VStack({ align: "leading", spacing: 2, maxWidth: "infinity", frameAlign: "leading" },
      HStack({ spacing: 6 }, second("Bản tin 7:00", 15), stale ? Text({ date: ctx.state.checked, style: "relative", font: 15, color: muted, lineLimit: 1 }) : null),
      HStack({ align: "baseline", spacing: 12 }, t(list.length + " tin", 34, "bold", { accentable: true, contentTransition: "numericText" }), xl ? second(split, 15) : null),
      xl ? null : second(split, 15, { padding: { top: 4 } }));

    // small: 1 whole headline a page
    if (f === "small") { const h = H - 68;
      return VStack(headed, List({ id: "news", spacing: 0 }, Header({ height: 32 }, second("Bản tin", 15, LEFT)),
        list.map(s => { const size = fit(s.t.length, w, h, [17, 15, 13]);
          return VStack({ height: h, maxWidth: "infinity", frameAlign: "bottomLeading" }, t(s.t, size, "semibold", { lineLimit: room(h, size), ...LEFT })); }))); }

    // medium: 1 story a page, its whole title and its kind with the time
    if (f === "medium") { const size = need(Math.max(...list.map(s => s.t.length)), w, 15) <= 3 ? 15 : 13;
      return VStack(headed, news(15, list.map(s => row(s, H - 68, size, 3, true)))); }

    // hourly count of the edition's stories, from 7:00 yesterday to 7:00 today
    const from = ctx.state.from ?? (ctx.state.edition - DAY), counts = Array.from({ length: 24 }, (_, i) => list.filter(s => s.at > from + i * HOUR && s.at <= from + (i + 1) * HOUR).length);
    const most = Math.max(1, ...counts), bw = (w - 23 * 3) / 24;
    const bars = VStack({ spacing: 4, width: w },
      HStack({ align: "bottom", spacing: 3, height: 40, label: "Số tin theo giờ trong 24 giờ trước 7:00" }, counts.map(c => Capsule({ fill: c ? accent : { color: accent, opacity: 0.25 }, width: bw, height: Math.max(bw, c / most * 40), accentable: true }))),
      HStack({ width: w }, second("7:00 hôm qua", 13, { color: muted }), Spacer(), second("7:00 sáng nay", 13, { color: muted })));
    const bl = lines(list, 13, 3), minRow = bl * 18.6 + 4 + 18.6 + 10;
    const rowsIn = room => { const n = Math.max(1, Math.floor(room / minRow)); return list.map(s => row(s, room / n, 13, bl)); };
    if (wide) return HStack({ ...base, spacing: 32, align: "top", padding: { horizontal: 4, top: 4, bottom: 4 } },
      VStack({ align: "leading", spacing: 16, width: w, maxHeight: "infinity" }, hero, Spacer({ minLength: 0 }), bars), VStack({ width: w, maxHeight: "infinity" }, news(17, rowsIn(H - 76))));
    // extraLarge: the edition's 24 hours as bars over the rows
    if (xl) return VStack({ ...base, spacing: 16, padding: { horizontal: 4, top: 4, bottom: 4 } }, VStack({ align: "leading", spacing: 6 }, second("Bản tin 7:00 · " + split, 15, LEFT), bars),
      news(17, rowsIn(H - 40 - 32 - 8 - 102)));
    return VStack(headed, news(17, rowsIn(H - 72)));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => VStack({ spacing: 0 }, Icon("newspaper", { font: 17, label: "Bản tin" }), Text(String(ctx.state.items.length), { font: 20, weight: "semibold", lineLimit: 1, minScale: 0.6 })),
    rectangular: ctx => { const l = ctx.state.items, n = k => l.filter(s => s.k === k).length;
      return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, Text("Bản tin 7:00", { font: 15, weight: "semibold", lineLimit: 1 }),
        l.length ? Text(n("tax") + " tin thuế", { font: 15, lineLimit: 1, minScale: 0.6 }) : Text("Đang tải tin", { font: 15, color: "secondary", lineLimit: 1 }),
        l.length ? Text(n("fin") + " tin tài chính", { font: 15, lineLimit: 1, minScale: 0.6 }) : null); },
    inline: ctx => Text(ctx.state.items.length + " tin tài chính, thuế"),
  },
};
