// Lấy bản tin Tài chính & Thuế trong ngày từ các nguồn RSS, ghi ra data/ban-tin.json.
// Chạy bởi GitHub Actions mỗi sáng (xem .github/workflows/ban-tin.yml). Không cần thư viện ngoài.
//   node scripts/ban-tin.mjs
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const OUT = new URL('../data/ban-tin.json', import.meta.url);
const HOURS = 30;          // chỉ lấy tin đăng trong 30 giờ gần nhất
const PER_CAT = 15;        // tối đa số tin mỗi chuyên mục

const gnews = q =>
  `https://news.google.com/rss/search?q=${encodeURIComponent(q + ' when:1d')}&hl=vi&gl=VN&ceid=VN:vi`;

// cat: chuyên mục mặc định của nguồn; tin vẫn được xếp lại theo từ khóa ở dưới.
const FEEDS = [
  { url: gnews('thuế OR "hóa đơn điện tử" OR "quyết toán thuế" OR "hoàn thuế"'), cat: 'thue' },
  { url: gnews('"Cục Thuế" OR "thuế thu nhập" OR "thuế GTGT" OR "hộ kinh doanh"'), cat: 'thue' },
  { url: gnews('"Bộ Tài chính" OR "ngân sách nhà nước" OR "tỷ giá" OR "lãi suất"'), cat: 'taichinh' },
  { url: 'https://vnexpress.net/rss/kinh-doanh.rss', cat: 'taichinh', source: 'VnExpress' },
  { url: 'https://tuoitre.vn/rss/kinh-doanh.rss', cat: 'taichinh', source: 'Tuổi Trẻ' },
  { url: 'https://thanhnien.vn/rss/kinh-te.rss', cat: 'taichinh', source: 'Thanh Niên' },
  { url: 'https://vietnamnet.vn/rss/kinh-doanh.rss', cat: 'taichinh', source: 'VietNamNet' },
  { url: 'https://cafef.vn/tai-chinh-ngan-hang.rss', cat: 'taichinh', source: 'CafeF' },
];

const TAX_RE = /thuế|hóa đơn|hoá đơn|quyết toán|kê khai|hoàn thuế|lệ phí|TNCN|GTGT|VAT|hộ kinh doanh|nộp ngân sách|thu ngân sách/i;

const decode = s => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ').trim();

const tag = (xml, name) => {
  const m = xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i'));
  return m ? decode(m[1]) : '';
};

export function parseRss(xml, feed) {
  const items = [];
  for (const [, body] of xml.matchAll(/<item[\s>]([\s\S]*?)<\/item>/gi)) {
    let title = tag(body, 'title');
    let source = feed.source || tag(body, 'source');
    // Google News gắn " - Tên báo" vào cuối tiêu đề
    if (!feed.source && source && title.endsWith(' - ' + source)) title = title.slice(0, -(source.length + 3));
    const link = tag(body, 'link') || (body.match(/<guid[^>]*>(https?:[^<]+)<\/guid>/i) || [])[1] || '';
    const time = Date.parse(tag(body, 'pubDate') || tag(body, 'dc:date'));
    if (!title || !link || Number.isNaN(time)) continue;
    const cat = TAX_RE.test(title) ? 'thue' : feed.cat;
    items.push({ title, link: link.trim(), source: source || 'Tin tức', time: new Date(time).toISOString(), cat });
  }
  return items;
}

async function fetchFeed(feed) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 20000);
  try {
    const res = await fetch(feed.url, { signal: ctrl.signal, headers: { 'User-Agent': 'Mozilla/5.0 (ban-tin bot)' } });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const items = parseRss(await res.text(), feed);
    console.log(`✓ ${items.length.toString().padStart(3)} tin  ${feed.url}`);
    return items;
  } catch (e) {
    console.warn(`✗ ${feed.url}: ${e.message}`);
    return [];
  } finally {
    clearTimeout(timer);
  }
}

const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

async function main() {
  const now = Date.now();
  const all = (await Promise.all(FEEDS.map(fetchFeed))).flat()
    .filter(it => now - Date.parse(it.time) < HOURS * 3600e3 && Date.parse(it.time) <= now + 3600e3)
    .sort((a, b) => b.time.localeCompare(a.time));

  const seen = new Set();
  const out = { thue: [], taichinh: [] };
  for (const it of all) {
    const key = norm(it.title).slice(0, 80);
    if (seen.has(key)) continue;
    seen.add(key);
    if (out[it.cat].length < PER_CAT) out[it.cat].push(it);
  }

  const total = out.thue.length + out.taichinh.length;
  if (total === 0) {
    console.warn('Không lấy được tin nào: giữ nguyên bản tin cũ.');
    return;
  }
  let prev = null;
  try { prev = JSON.parse(await readFile(OUT, 'utf8')); } catch {}
  const data = { updated: new Date(now).toISOString(), items: [...out.thue, ...out.taichinh] };
  if (prev && JSON.stringify(prev.items) === JSON.stringify(data.items)) {
    console.log('Không có tin mới.');
    return;
  }
  await mkdir(new URL('.', OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(data, null, 1) + '\n');
  console.log(`Đã ghi ${total} tin (Thuế ${out.thue.length}, Tài chính ${out.taichinh.length}).`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
