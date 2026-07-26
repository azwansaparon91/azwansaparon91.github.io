const PHONE = '60175099983';
const modal = document.getElementById('packageModal');
const modalTitle = document.getElementById('modalTitle');
const modalWhatsapp = document.querySelector('.modal-whatsapp');
const toast = document.getElementById('toast');

function openModal(name) {
  modalTitle.textContent = `Pakej ${name}`;
  const text = encodeURIComponent(`Hai MAS Shop, saya ingin bertanya tentang pakej ${name}.`);
  modalWhatsapp.href = `https://wa.me/${PHONE}?text=${text}`;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.package-btn').forEach(button => {
  button.addEventListener('click', () => openModal(button.dataset.name));
});

document.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });

document.getElementById('year').textContent = new Date().getFullYear();

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 3200);
}

document.getElementById('qrInfoBtn').addEventListener('click', () => {
  showToast('Gantikan fail assets/qr-placeholder.svg dengan gambar QR pembayaran customer.');
});

document.querySelectorAll('.telegram-link').forEach(link => {
  link.addEventListener('click', () => {
    window.setTimeout(() => showToast('Jika Telegram tidak terbuka, gunakan username Telegram customer dalam script.js.'), 500);
  });
});
