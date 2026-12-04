// Kiểm tra nền xen kẽ trắng/xám giữa các khối của mọi trang đã build (dist/).
// Quy tắc màu giống CSS (src/styles/layout.css): .band đếm từ cuối lên – khối cuối trắng, rồi xám, trắng…
// Đầu trang .phead xám, hero navy, dải số liệu/mục lục trắng, footer xám.
// Báo lỗi khi 2 khối liền nhau cùng màu. Chạy: npm run check:bands (sau npm run build).
import fs from 'node:fs';
import path from 'node:path';

const DIST = 'dist';
if (!fs.existsSync(DIST)) {
  console.error('Chưa có dist/ – chạy npm run build trước.');
  process.exit(1);
}
const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : [],
  );

const fixed = { phead: 'xám', hero: 'navy', stats: 'trắng', toc: 'trắng' };
let bad = 0, pages = 0;
for (const file of walk(DIST)) {
  const html = fs.readFileSync(file, 'utf8');
  const main = html.split(/<main[^>]*>/)[1]?.split('</main>')[0];
  if (!main) continue;
  pages++;
  // Khối cấp trên cùng trong <main>, theo thứ tự xuất hiện.
  const blocks = [...main.matchAll(/<(?:section|nav|div) class="([^"]*)"/g)]
    .map((m) => m[1].split(/\s+/))
    .map((cls) => cls.find((c) => c in fixed) ?? (cls.includes('band') ? 'band' : null))
    .filter(Boolean);
  const nBands = blocks.filter((b) => b === 'band').length;
  let k = 0;
  const colors = blocks.map((b) => (b === 'band' ? ((nBands - k++) % 2 === 1 ? 'trắng' : 'xám') : fixed[b]));
  colors.push('xám'); // footer
  const names = [...blocks, 'footer'];
  for (let i = 1; i < colors.length; i++) {
    if (colors[i] === colors[i - 1]) {
      bad++;
      console.log(`✗ ${file.split(path.sep).join('/')}: ${names[i - 1]} và ${names[i]} cùng nền ${colors[i]}`);
    }
  }
}
console.log(bad ? `${bad} chỗ lặp màu nền trên ${pages} trang.` : `✓ ${pages} trang: nền các khối xen kẽ đúng.`);
process.exit(bad ? 1 : 0);
