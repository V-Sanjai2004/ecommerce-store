const apiUrl = 'http://localhost:5000/api/products';

document.getElementById('productForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const price = document.getElementById('price').value;
  const description = document.getElementById('description').value;

  const newProduct = { name, price, description };

  try {
    const res = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newProduct)
    });

    const data = await res.json();
    alert('Product Added!');
    loadProducts(); // Reload product list
    document.getElementById('productForm').reset();
  } catch (err) {
    alert('Error adding product');
  }
});

async function loadProducts() {
  try {
    const res = await fetch(apiUrl);
    const products = await res.json();

    const productList = document.getElementById('productList');
    if (!productList) return;

    productList.innerHTML = '';
    products.forEach(product => {
      const productCard = document.createElement('div');
      productCard.className = 'product-card';

      productCard.innerHTML = `
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
        <p>${product.description}</p>
        <button class="add-to-cart" onclick="addToCart('${product._id}', '${product.name}', ${product.price})">Add to Cart</button>
        <button class="delete-btn" onclick="deleteProduct('${product._id}')">Delete</button>
      `;

      productList.appendChild(productCard);
    });
  } catch (err) {
    console.error('Error fetching products');
  }
}

async function deleteProduct(id) {
  try {
    const res = await fetch(`${apiUrl}/${id}`, {
      method: 'DELETE'
    });

    const data = await res.json();
    alert('Product deleted');
    loadProducts();
  } catch (err) {
    console.error('Error deleting product');
    alert('Failed to delete');
  }
}

function addToCart(id, name, price) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id, name, price, quantity: 1 });
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const count = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartCountEl = document.getElementById('cart-count');
  if (cartCountEl) cartCountEl.textContent = count;
}

// Call load and update count on page load
loadProducts();
updateCartCount();
