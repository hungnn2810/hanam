// Hành vi chung mọi trang: dropdown menu desktop + menu mobile.
const header = document.getElementById('hd');
const toggle = header?.querySelector<HTMLButtonElement>('.nav__toggle');
const mobile = document.getElementById('mobile-menu');
const drops = [...document.querySelectorAll<HTMLDetailsElement>('.nav__dropdown')];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

/** Đóng dropdown có hiệu ứng (panel mờ dần rồi mới bỏ [open]). */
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

/** Panel canh giữa nút; nếu tràn mép màn hình thì dịch vào trong (chừa lề 16px). */
const fit = (d: HTMLDetailsElement) => {
  const panel = d.querySelector<HTMLElement>('.nav__panel');
  if (!panel) return;
  const r = d.getBoundingClientRect();
  const w = panel.offsetWidth;
  const left = r.left + r.width / 2 - w / 2;
  const vw = document.documentElement.clientWidth;
  const dx = Math.max(16 - left, 0) - Math.max(left + w - (vw - 16), 0);
  panel.style.setProperty('--dx', `${Math.round(dx)}px`);
};

for (const d of drops) {
  const summary = d.querySelector('summary')!;
  summary.addEventListener('click', (e) => {
    e.preventDefault();
    if (isOpen(d)) return closeDrop(d);
    d.removeAttribute('data-closing');
    for (const o of drops) if (o !== d) closeDrop(o);
    d.open = true;
    fit(d);
  });
  // Bấm một mục trong panel: đóng ngay (tránh panel còn mở khi trang chuyển hoặc nhảy anchor).
  d.addEventListener('click', (e) => {
    if ((e.target as Element).closest('.nav__panel a')) d.open = false;
  });
}

document.addEventListener('click', (e) => {
  for (const d of drops) if (isOpen(d) && !d.contains(e.target as Node)) closeDrop(d);
});

const setMobile = (open: boolean) => {
  if (!toggle || !mobile) return;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
  mobile.hidden = !open;
  document.documentElement.classList.toggle('menu-open', open);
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
