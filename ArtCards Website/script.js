const buttons = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('.card');
const search = document.querySelector('#search');
let selected = 'All';
function filterCards() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  cards.forEach(card => {
    const show = (selected === 'All' || card.dataset.category === selected) && card.dataset.search.includes(query);
    card.hidden = !show;
    if (show) count++;
  });
  document.querySelector('#no-results').hidden = count > 0;
}
buttons.forEach(button => button.addEventListener('click', () => {
  selected = button.dataset.filter;
  buttons.forEach(item => { item.classList.toggle('active', item === button); item.setAttribute('aria-pressed', String(item === button)); });
  filterCards();
}));
search.addEventListener('input', filterCards);
