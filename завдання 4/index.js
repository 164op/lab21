var stored = localStorage.getItem('products');
var products = stored ? JSON.parse(stored) : [];

var grid = document.getElementById('products-grid');
var editOverlay = document.getElementById('editOverlay');
var editForm = document.getElementById('editForm');
var currentEditIndex = null;
document.getElementById('editCloseBtn').onclick = closeEditModal;

editOverlay.onclick = function (e) {
  if (e.target === editOverlay) closeEditModal();
};

function closeEditModal() {
  editOverlay.classList.remove('active');
  editForm.reset();
  document.querySelectorAll('#editForm .error').forEach(function (el) { el.textContent = ''; });
  currentEditIndex = null;
}

function openEditModal(index) {
  var p = products[index];
  currentEditIndex = index;

  document.getElementById('editTitle').value       = p.title || '';
  document.getElementById('editDescription').value = p.description || '';
  document.getElementById('editPrice').value        = p.price || '';
  document.getElementById('editDiscount').value     = p.discount || p.discountPercentage || '';
  document.getElementById('editInstock').value      = p.instock || p.stock || '';
  document.getElementById('editBrand').value        = p.brand || '';
  document.getElementById('editPicture').value      = p.picture || p.thumbnail || '';

  var select = document.getElementById('editCategory');
  for (var i = 0; i < select.options.length; i++) {
    if (select.options[i].value.toLowerCase() === (p.category || '').toLowerCase()) {
      select.selectedIndex = i;
      break;
    }
  }

  editOverlay.classList.add('active');
}
editForm.onsubmit = function (e) {
  e.preventDefault();

  document.querySelectorAll('#editForm .error').forEach(function (el) { el.textContent = ''; });

  var valid = true;

  ['editTitle', 'editDescription', 'editPrice', 'editPicture'].forEach(function (id) {
    if (!document.getElementById(id).value.trim()) {
      document.getElementById(id + 'Error').textContent = "Поле обов'язкове";
      valid = false;
    }
  });

  ['editPrice', 'editDiscount', 'editInstock'].forEach(function (id) {
    var val = document.getElementById(id).value;
    if (val && Number(val) < 0) {
      document.getElementById(id + 'Error').textContent = "Не може бути від'ємним";
      valid = false;
    }
  });

  if (!valid) return;
  products[currentEditIndex] = {
    title:       document.getElementById('editTitle').value.trim(),
    description: document.getElementById('editDescription').value.trim(),
    price:       Number(document.getElementById('editPrice').value),
    discount:    Number(document.getElementById('editDiscount').value) || 0,
    instock:     Number(document.getElementById('editInstock').value) || 0,
    brand:       document.getElementById('editBrand').value.trim(),
    category:    document.getElementById('editCategory').value,
    picture:     document.getElementById('editPicture').value.trim()
  };

  localStorage.setItem('products', JSON.stringify(products));
  closeEditModal();
  renderCards();
};
function renderCards() {
  grid.innerHTML = '';

  if (products.length === 0) {
    var msg = document.createElement('p');
    msg.textContent = 'Продуктів поки немає. Додайте перший продукт!';
    msg.style.cssText = 'grid-column:1/-1; text-align:center; color:#8892a0; font-size:16px; padding:40px 0;';
    grid.appendChild(msg);
    return;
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
    editBtn.innerHTML = '<i class="fas fa-pen"></i>';

    (function (index) {
      editBtn.addEventListener('click', function () {
        openEditModal(index);
      });
    })(i);
    var deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.title = 'Видалити продукт';
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';

    (function (index) {
      deleteBtn.addEventListener('click', function () {
        var confirmed = confirm('Do you really want to remove ' + products[index].title + ' element');
        if (confirmed) {
          products.splice(index, 1);
          localStorage.setItem('products', JSON.stringify(products));
          renderCards();
        }
      });
    })(i);

    footer.appendChild(price);
    footer.appendChild(editBtn);
    footer.appendChild(deleteBtn);

    card.appendChild(discount);
    card.appendChild(imgWrap);
    card.appendChild(body);
    card.appendChild(footer);

    grid.appendChild(card);
  });
}
renderCards();