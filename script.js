// Yehova Mart — Product List with JPEG Images
const products = [
  {
    id: 1,
    name: "Men's T-Shirt",
    category: "Men",
    price: 799,
    image: "https://images.pexels.com/photos/428340/pexels-photo-428340.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 2,
    name: "Men's Casual Shirt",
    category: "Men",
    price: 999,
    image: "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 3,
    name: "Women's Floral Dress",
    category: "Women",
    price: 1299,
    image: "https://images.pexels.com/photos/20448164/pexels-photo-20448164.jpeg"
  },
  {
    id: 4,
    name: "Women's Kurti",
    category: "Women",
    price: 1199,
    image: "https://images.pexels.com/photos/20702676/pexels-photo-20702676.jpeg"
  },
  {
    id: 5,
    name: "Kids Hoodie",
    category: "Kids",
    price: 699,
    image: "https://images.pexels.com/photos/3934038/pexels-photo-3934038.jpeg"
  },
  {
    id: 6,
    name: "Kids Party Dress",
    category: "Kids",
    price: 899,
    image: "https://images.pexels.com/photos/33359528/pexels-photo-33359528.jpeg"
  },
  {
    id: 7,
    name: "Fresh Milk 1L",
    category: "Dairy",
    price: 65,
    image: "https://images.pexels.com/photos/248412/pexels-photo-248412.jpeg"
  },
  {
    id: 8,
    name: "Cheddar Cheese",
    category: "Dairy",
    price: 250,
    image: "https://images.pexels.com/photos/416471/pexels-photo-416471.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 9,
    name: "Chocolate Bar",
    category: "Chocolates",
    price: 120,
    image: "https://images.pexels.com/photos/918327/pexels-photo-918327.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 10,
    name: "Chocolate Gift Box",
    category: "Chocolates",
    price: 499,
    image: "https://images.pexels.com/photos/32397282/pexels-photo-32397282.jpeg"
  }
];


let filteredProducts = products;
let cart = [];

const grid = document.getElementById("productGrid");
const resultCount = document.getElementById("resultCount");
const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");
const catChecks = document.querySelectorAll(".cat");
const priceRadios = document.querySelectorAll("input[name='price']");
const clearFiltersBtn = document.getElementById("clearFilters");
const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const modalBackdrop = document.getElementById("modalBackdrop");
const closeModal = document.getElementById("closeModal");
const confirmOrder = document.getElementById("confirmOrder");
const yearEl = document.getElementById("year");

yearEl.textContent = new Date().getFullYear();

function renderProducts() {
  grid.innerHTML = "";
  resultCount.textContent = filteredProducts.length;

  filteredProducts.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <div class="product-info">
        <h4>${p.name}</h4>
        <p class="price">₹${p.price}</p>
        <button class="add" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function applyFilters() {
  const searchTerm = searchInput.value.toLowerCase();
  const selectedCats = Array.from(catChecks)
    .filter((c) => c.checked)
    .map((c) => c.value);
  const priceRange = document.querySelector("input[name='price']:checked").value;

  filteredProducts = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(searchTerm);
    const matchCat = selectedCats.length === 0 || selectedCats.includes(p.category);

    let matchPrice = true;
    if (priceRange !== "all") {
      if (priceRange === "1500+") matchPrice = p.price >= 1500;
      else {
        const [min, max] = priceRange.split("-").map(Number);
        matchPrice = p.price >= min && p.price <= max;
      }
    }

    return matchSearch && matchCat && matchPrice;
  });

  const sortValue = sortSelect.value;
  if (sortValue === "price-asc") filteredProducts.sort((a, b) => a.price - b.price);
  else if (sortValue === "price-desc") filteredProducts.sort((a, b) => b.price - a.price);

  renderProducts();
}

function clearFilters() {
  searchInput.value = "";
  catChecks.forEach((c) => (c.checked = false));
  priceRadios.forEach((r) => (r.checked = r.value === "all"));
  sortSelect.value = "popular";
  filteredProducts = products;
  renderProducts();
}

function addToCart(id) {
  const item = products.find((p) => p.id === id);
  const existing = cart.find((c) => c.id === id);
  if (existing) existing.qty++;
  else cart.push({ ...item, qty: 1 });
  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter((c) => c.id !== id);
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item) => {
    total += item.price * item.qty;
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div style="flex:1">
        <div>${item.name}</div>
        <div class="muted">₹${item.price} × ${item.qty}</div>
      </div>
      <button class="btn danger" onclick="removeFromCart(${item.id})">Remove</button>
    `;
    cartItems.appendChild(row);
  });
  cartCount.textContent = cart.length;
  cartTotal.textContent = `₹${total}`;
}

cartBtn.addEventListener("click", () => {
  const isHidden = cartDrawer.getAttribute("aria-hidden") === "true";
  cartDrawer.setAttribute("aria-hidden", !isHidden);
});

clearFiltersBtn.addEventListener("click", clearFilters);
searchInput.addEventListener("input", applyFilters);
sortSelect.addEventListener("change", applyFilters);
catChecks.forEach((c) => c.addEventListener("change", applyFilters));
priceRadios.forEach((r) => r.addEventListener("change", applyFilters));

document.getElementById("checkoutBtn").addEventListener("click", () => {
  modalBackdrop.classList.add("active");
});

closeModal.addEventListener("click", () => {
  modalBackdrop.classList.remove("active");
});

confirmOrder.addEventListener("click", () => {
  alert("✅ Order placed successfully! Thank you for shopping with Yehova Mart.");
  modalBackdrop.classList.remove("active");
  cart = [];
  updateCart();
});

renderProducts();
function renderProducts() {
  grid.innerHTML = "";
  resultCount.textContent = filteredProducts.length;

  filteredProducts.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}" class="product-image" data-img="${p.image}">
      <div class="product-info">
        <h4>${p.name}</h4>
        <p class="price">₹${p.price}</p>
        <button class="add" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
    grid.appendChild(card);
  });

  // Add image click listeners for lightbox
  const productImages = document.querySelectorAll(".product-image");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");

  productImages.forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.dataset.img;
      lightbox.classList.add("active");
    });
  });

  // Close lightbox on click
  lightbox.addEventListener("click", () => {
    lightbox.classList.remove("active");
  });
}
