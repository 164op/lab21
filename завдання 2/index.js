var stored = localStorage.getItem('products');
var products = stored ? JSON.parse(stored) : [];

var grid = document.getElementById('products-grid');

if (products.length === 0) {
  var msg = document.createElement('p');
  msg.textContent = 'Продуктів поки немає. Додайте перший продукт!';
  msg.style.cssText = 'grid-column:1/-1; text-align:center; color:#8892a0; font-size:16px; padding:40px 0;';
  grid.appendChild(msg);
}
products.forEach(function (p, i) {
  var card = document.createElement('div');
  card.className = 'card';
  card.style.animationDelay = i * 0.05 + 's';

  var discount = document.createElement('span');
  discount.className = 'discount-badge';
  discount.textContent = (p.discount || p.discountPercentage || 0) + '%';

  var imgWrap = document.createElement('div');
  imgWrap.className = 'card-img-wrap';

  var img = document.createElement('img');
  img.src = p.picture || p.thumbnail || '';
  img.alt = p.title;
  img.loading = 'lazy';

  var category = document.createElement('span');
  category.className = 'category-badge';
  category.textContent = p.category;

  imgWrap.appendChild(img);
  imgWrap.appendChild(category);

  var body = document.createElement('div');
  body.className = 'card-body';

  var title = document.createElement('div');
  title.className = 'card-title';
  title.textContent = p.title;

  var desc = document.createElement('div');
  desc.className = 'card-desc';
  desc.textContent = p.description;

  body.appendChild(title);
  body.appendChild(desc);

  var footer = document.createElement('div');
  footer.className = 'card-footer';

  var price = document.createElement('div');
  price.className = 'price';
  price.textContent = p.price + ' ';

  var currency = document.createElement('span');
  currency.textContent = '$';
  price.appendChild(currency);

  var editBtn = document.createElement('button');
  editBtn.className = 'edit-btn';
  editBtn.title = 'Редагувати продукт';
  editBtn.dataset.id = i;
  editBtn.innerHTML = '<i class="fas fa-pen"></i>';

  editBtn.addEventListener('click', function () {
    console.log('edit', this.dataset.id);
  });
  var deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.title = 'Видалити продукт';
  deleteBtn.dataset.id = i;
  deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';

  deleteBtn.addEventListener('click', function () {
    console.log('delete', this.dataset.id);
  });

  footer.appendChild(price);
  footer.appendChild(editBtn);
  footer.appendChild(deleteBtn);

  card.appendChild(discount);
  card.appendChild(imgWrap);
  card.appendChild(body);
  card.appendChild(footer);

  grid.appendChild(card);
});