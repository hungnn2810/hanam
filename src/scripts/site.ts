// Hành vi chung mọi trang: menu mobile, header khi cuộn, scroll-spy, hiệu ứng hiện dần, đếm số, điền sẵn "Nhu cầu".
const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s);

const burger = $('#burger');
const menu = $('#menu');
if (burger && menu) {
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  menu.addEventListener('click', (e) => {
    if ((e.target as Element).tagName === 'A') {
      menu.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });
}

const hd = $('#hd');
const onScroll = () => hd?.classList.toggle('sc', scrollY > 20);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Scroll-spy: chỉ có tác dụng ở trang chủ (nơi có các section).
if (menu) {
  const links = [...menu.querySelectorAll<HTMLAnchorElement>('a')];
  const spy = new IntersectionObserver(
    (es) =>
      es.forEach((en) => {
        if (en.isIntersecting) links.forEach((l) => l.classList.toggle('on', l.hash === '#' + en.target.id));
      }),
    { rootMargin: '-45% 0px -50% 0px' },
  );
  links.forEach((l) => {
    const s = l.hash && document.getElementById(l.hash.slice(1));
    if (s) spy.observe(s);
  });
}

const rv = new IntersectionObserver(
  (es) =>
    es.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        rv.unobserve(en.target);
      }
    }),
  { threshold: 0.12 },
);
document.querySelectorAll('.rv').forEach((el) => rv.observe(el));

const stats = $('#stats');
if (stats) {
  const cnt = new IntersectionObserver((es) => {
    if (!es.some((en) => en.isIntersecting)) return;
    cnt.disconnect();
    stats.querySelectorAll<HTMLElement>('[data-n]').forEach((b) => {
      const n = Number(b.dataset.n);
      const s = b.dataset.s ?? '';
      let t0: number | null = null;
      const f = (t: number) => {
        t0 ??= t;
        const k = Math.min((t - t0) / 1200, 1);
        b.textContent = Math.round(n * (1 - (1 - k) ** 3)) + s;
        if (k < 1) requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    });
  });
  cnt.observe(stats);
}

// Nút "Yêu cầu báo giá" có data-need: chọn sẵn nhu cầu trong form liên hệ.
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLElement>('[data-need]');
  const sel = $<HTMLSelectElement>('#f-need');
  if (a && sel) {
    const opt = [...sel.options].find((o) => o.text === a.dataset.need);
    if (opt) sel.value = opt.value;
  }
});

export function toast(msg: string, bad = false) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.toggle('bad', bad);
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 4200);
}
