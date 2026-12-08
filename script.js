const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();

const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.character-card');
filters.forEach(filter => filter.addEventListener('click', () => {
  filters.forEach(item => item.classList.remove('active'));
  filter.classList.add('active');
  const category = filter.dataset.filter;
  cards.forEach(card => {
    card.hidden = category !== 'all' && card.dataset.category !== category;
  });
}));

const modal = document.getElementById('characterModal');
const modalName = document.getElementById('modalName');
const modalRole = document.getElementById('modalRole');
const modalDesc = document.getElementById('modalDesc');
const modalDetail = document.getElementById('modalDetail');
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}
cards.forEach(card => card.addEventListener('click', () => {
  modalName.textContent = card.dataset.name;
  modalRole.textContent = card.dataset.role;
  modalDesc.textContent = card.dataset.desc;
  modalDetail.textContent = card.dataset.detail;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.getElementById('modalClose').focus();
}));
document.getElementById('modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', event => {
  if (event.target.dataset.close === 'true') closeModal();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeModal();
});
