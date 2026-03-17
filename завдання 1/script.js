var products = [];

var overlay = document.getElementById('overlay');

document.getElementById('openModalBtn').onclick = function () {
  overlay.classList.add('active');
};

document.getElementById('closeModalBtn').onclick = closeModal;

overlay.onclick = function (e) {
  if (e.target === overlay) closeModal();
};

function closeModal() {
  overlay.classList.remove('active');
  document.getElementById('productForm').reset();
  document.querySelectorAll('.error').forEach(function (el) { el.textContent = ''; });
}
document.getElementById('productForm').onsubmit = function (e) {
  e.preventDefault();

  document.querySelectorAll('.error').forEach(function (el) { el.textContent = ''; });

  var valid = true;
  ['title', 'description', 'price', 'picture'].forEach(function (id) {
    if (!document.getElementById(id).value.trim()) {
      document.getElementById(id + 'Error').textContent = "Поле обов'язкове";
      valid = false;
    }
  });
  ['price', 'discount', 'instock'].forEach(function (id) {
    var val = document.getElementById(id).value;
    if (val && Number(val) < 0) {
      document.getElementById(id + 'Error').textContent = "Не може бути від'ємним";
      valid = false;
    }
  });

  if (!valid) return;

  var product = {
    title:       document.getElementById('title').value.trim(),
    description: document.getElementById('description').value.trim(),
    price:       Number(document.getElementById('price').value),
    discount:    Number(document.getElementById('discount').value) || 0,
    instock:     Number(document.getElementById('instock').value) || 0,
    brand:       document.getElementById('brand').value.trim(),
    category:    document.getElementById('category').value,
    picture:     document.getElementById('picture').value.trim()
  };
  var stored = localStorage.getItem('products');
  products = stored ? JSON.parse(stored) : [];
  products.push(product);
  localStorage.setItem('products', JSON.stringify(products));

  closeModal();
};