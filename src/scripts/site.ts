// Hành vi chung mọi trang: mega menu desktop, menu mobile, bóng header khi cuộn, hiện dần khi cuộn tới.
const header = document.getElementById('hd');
const toggle = header?.querySelector<HTMLButtonElement>('.nav__toggle');
const mobile = document.getElementById('mobile-menu');
const drops = [...document.querySelectorAll<HTMLDetailsElement>('.nav__dropdown')];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- mega menu ---------- */
/** Đóng panel có hiệu ứng (panel mờ dần rồi mới bỏ [open]). */
const closeDrop = (d: HTMLDetailsElement) => {
  if (!d.open || d.hasAttribute('data-closing')) return;
  const panel = d.querySelector<HTMLElement>('.nav__panel');
  if (reduce.matches || !panel) {
    d.open = false;
    return;
  }
  d.setAttribute('data-closing', '');
  const done = () => {
    clearTimeout(t);
    panel.removeEventListener('animationend', done);
    if (!d.hasAttribute('data-closing')) return; // đã được mở lại giữa chừng
    d.removeAttribute('data-closing');
    d.open = false;
  };
  // animationend là chính; hẹn giờ dự phòng khi tab ẩn/animation không chạy.
  const t = setTimeout(done, 200);
  panel.addEventListener('animationend', done);
};
const isOpen = (d: HTMLDetailsElement) => d.open && !d.hasAttribute('data-closing');

for (const d of drops) {
  d.querySelector('summary')!.addEventListener('click', (e) => {
    e.preventDefault();
    if (isOpen(d)) return closeDrop(d);
    d.removeAttribute('data-closing');
    for (const o of drops) if (o !== d) closeDrop(o);
    d.open = true;
  });
  // Bấm một mục trong panel: đóng ngay (tránh panel còn mở khi trang chuyển hoặc nhảy anchor).
  d.addEventListener('click', (e) => {
    if ((e.target as Element).closest('.nav__panel a')) d.open = false;
  });
}
document.addEventListener('click', (e) => {
  for (const d of drops) if (isOpen(d) && !d.contains(e.target as Node)) closeDrop(d);
});

/* ---------- menu mobile ---------- */
let closeTimer = 0;
const setMobile = (open: boolean) => {
  if (!toggle || !mobile) return;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', (open ? toggle.dataset.close : toggle.dataset.open) ?? '');
  document.documentElement.classList.toggle('menu-open', open);
  clearTimeout(closeTimer);
  if (open) {
    mobile.removeAttribute('data-closing');
    mobile.hidden = false;
  } else if (!mobile.hidden) {
    // đóng: mờ dần (mm-out, 0.2s) rồi mới ẩn. Hẹn giờ thay vì chờ animationend để không bao giờ kẹt
    // (tab nền / trình duyệt dừng hiệu ứng thì animationend không tới). Giảm chuyển động → ẩn ngay.
    const hide = () => {
      mobile.removeAttribute('data-closing');
      mobile.hidden = true;
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !mobile.getClientRects().length) hide();
    else {
      mobile.setAttribute('data-closing', '');
      closeTimer = window.setTimeout(hide, 200);
    }
  }
};
toggle?.addEventListener('click', () => setMobile(toggle.getAttribute('aria-expanded') !== 'true'));
mobile?.addEventListener('click', (e) => {
  if ((e.target as Element).closest('a')) setMobile(false);
});
matchMedia('(min-width: 1025px)').addEventListener('change', (e) => e.matches && setMobile(false));

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const open = drops.find(isOpen);
  if (open) {
    closeDrop(open);
    open.querySelector('summary')?.focus();
  } else if (mobile && !mobile.hidden) {
    setMobile(false);
    toggle?.focus();
  }
});

/* ---------- bóng header khi đã cuộn ---------- */
const root = document.documentElement;
const onScroll = () => root.classList.toggle('scrolled', scrollY > 48);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- hiện dần khi cuộn tới ----------
   html.rv-on do script đầu trang (Base.astro) gắn khi có IntersectionObserver và không bật giảm chuyển động.
   Danh sách phần tử ở REVEAL phải khớp selector trong styles/base.css (CSS ẩn sẵn trước khi vẽ – không nháy).
   Xong hiệu ứng thì đổi .in → .shown để thẻ dùng lại transition hover của chính nó. */
const REVEAL = ['main .head', 'main .card', 'main [data-reveal]'].join(',');
if (root.classList.contains('rv-on')) {
  const els = [...document.querySelectorAll<HTMLElement>(REVEAL)];
  const io = new IntersectionObserver(
    (entries) => {
      let i = 0;
      for (const e of entries) {
        const el = e.target as HTMLElement;
        // Phần tử đã nằm phía trên màn hình (vào trang qua #anchor, nút Back khôi phục vị trí cuộn):
        // hiện ngay, không chạy hiệu ứng – tránh khoảng trống rồi "bật" ra khi người dùng cuộn ngược lên.
        if (!e.isIntersecting && e.boundingClientRect.bottom < 0) {
          io.unobserve(el);
          el.classList.add('shown');
          continue;
        }
        if (!e.isIntersecting) continue;
        io.unobserve(el);
        el.style.setProperty('--i', String(Math.min(i++, 6)));
        el.classList.add('in');
        const clean = () => {
          el.classList.add('shown');
          el.classList.remove('in');
          el.style.removeProperty('--i');
        };
        el.addEventListener('transitionend', (ev) => ev.target === el && ev.propertyName === 'opacity' && clean());
        setTimeout(clean, 1600); // dự phòng khi transitionend không bắn (tab ẩn)
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  for (const el of els) io.observe(el);
}

/* ---------- dừng hiệu ứng chạy vô tận khi không nhìn thấy (logo đối tác) – đỡ tốn CPU/pin trên điện thoại ---------- */
const loops = document.querySelectorAll<HTMLElement>('[data-loop]');
if (loops.length && 'IntersectionObserver' in window) {
  const lo = new IntersectionObserver((entries) => {
    for (const e of entries) (e.target as HTMLElement).toggleAttribute('data-off', !e.isIntersecting);
  });
  loops.forEach((el) => lo.observe(el));
}
