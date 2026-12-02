const filters = document.querySelectorAll('[data-filter]');
const products = document.querySelectorAll('[data-category]');
const details = document.querySelector('dialog');
const productTitle = document.querySelector('#product-title');

filters.forEach(filter => {
  filter.addEventListener('click', () => {
    filters.forEach(button => button.setAttribute('aria-pressed', String(button === filter)));
    products.forEach(product => {
      product.hidden = filter.dataset.filter !== 'todos' && product.dataset.category !== filter.dataset.filter;
    });
  });
});

products.forEach(product => {
  const button = product.querySelector('button');
  const name = product.querySelector('h3').textContent;
  button.hidden = false;
  button.setAttribute('aria-label', 'Ver detalhes de ' + name);
  button.addEventListener('click', () => {
    productTitle.textContent = name;
    details.showModal();
  });
});

document.querySelector('.filters').hidden = false;
