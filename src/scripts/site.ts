// Hành vi chung mọi trang: menu mobile, scroll-spy, điền sẵn "Nhu cầu", toast.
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
