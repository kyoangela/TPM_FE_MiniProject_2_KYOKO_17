let products = JSON.parse(localStorage.getItem("products")) || [
  {
    id: Date.now() + 1,
    name: "Wireless Earbuds",
    category: "Electronics",
    price: 108,
    desc: "Compact wireless earbuds with crisp audio and Bluetooth connectivity."
  },
  {
    id: Date.now() + 2,
    name: "Yoga Mat",
    category: "Fitness",
    price: 30,
    desc: "Durable non-slip mat designed for stability and comfort."
  },
  {
    id: Date.now() + 3,
    name: "Leather Backpack",
    category: "Accessories",
    price: 64,
    desc: "Stylish leather backpack with multiple compartments."
  }
];

localStorage.setItem("products", JSON.stringify(products));

function loadProducts() {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";

  products.forEach((p) => {
    const card = `
      <div class="product-card">

        <div class="category-badge">${p.category}</div>

        <div class="card-content">
          <h3>${p.name}</h3>
          <p><b>Category:</b> ${p.category}</p>
          <p><b>Price:</b> $${p.price}</p>
          <p class="desc"><b>Desc:</b> ${p.desc}</p>

          <div class="actions">
            <button class="edit" onclick="editProduct(${p.id})">✏️</button>
            <button class="delete" onclick="deleteProduct(${p.id})">🗑️</button>
          </div>
        </div>

      </div>
    `;
    grid.innerHTML += card;
  });
}

function editProduct(id) {
  window.location.href = `update.html?id=${id}`;
}

function deleteProduct(id) {
  products = products.filter(p => p.id !== id);
  localStorage.setItem("products", JSON.stringify(products));
  loadProducts();
}

loadProducts();





