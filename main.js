// your code goes here
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu
  const btn = document.querySelector('.mobile-btn');
  const nav = document.querySelector('.mobile-nav');
  if (btn && nav) {
    btn.addEventListener('click', () => nav.classList.toggle('open'));
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  // Modal
  const overlay = document.querySelector('.modal-overlay');
  const openBtns = document.querySelectorAll('[data-modal]');
  const closeBtn = document.querySelector('.modal-close');

  const openModal = () => {
    if (overlay) {
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  };
  const closeModal = () => {
    if (overlay) {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  };

  openBtns.forEach(b => b.addEventListener('click', e => { e.preventDefault(); openModal(); }));
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (overlay) overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // Forms
  document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      if (btn) { btn.textContent = 'Отправляем...'; btn.disabled = true; }
      setTimeout(() => {
        alert('Спасибо! Мы свяжемся с вами для записи на бесплатный пробный урок.');
        form.reset();
        if (btn) { btn.textContent = 'Записаться бесплатно'; btn.disabled = false; }
        closeModal();
      }, 900);
    });
  });

  // FAQ
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    if (q) q.addEventListener('click', () => {
      const open = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!open) item.classList.add('open');
    });
  });
});
