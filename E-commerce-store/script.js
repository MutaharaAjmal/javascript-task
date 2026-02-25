let allProducts = [];
// let cart = [];
let cart = JSON.parse(localStorage.getItem("myStoreCart")) || [];

async function loadStore() {
  try {
    const res = await fetch("https://dummyjson.com/products");
    const data = await res.json();
    allProducts = data.products;
    displayProducts(allProducts);
  } catch (error) {
    console.error("Error loading products:", error);
  }
}

function displayProducts(products) {
  const container = document.getElementById("productContainer");
  container.innerHTML = products
    .map(
      (p) => `
            <div class="product-card">
              <img src="${p.thumbnail}">
              <h3>${p.title}</h3>
              <p>$${p.price}</p>
              <button class="add-btn" onclick="addToCart(${p.id})">ADD TO CART</button>
            </div>
          `,
    )
    .join("");
}

document.getElementById("searchBar").addEventListener("input", (e) => {
  const filtered = allProducts.filter((p) =>
    p.title.toLowerCase().includes(e.target.value.toLowerCase()),
  );
  displayProducts(filtered);
});

function addToCart(productId) {
  const existingItem = cart.find((p) => p.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    const item = allProducts.find((p) => p.id === productId);
    console.log(cart);

    cart.push({ ...item, quantity: 1 });
  }

  updateCartUI();
  fetch("https://dummyjson.com/carts/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId: 1,
      products: [{ id: productId, quantity: 1 }],
    }),
  })
    .then((res) => res.json())
    .then((data) => console.log("API Response:", data))
    .catch((err) => console.error("API failed:", err));
}

loadStore();
// Cart Panel Toggle
function toggleCart() {
  document.getElementById("cartSidebar").classList.toggle("active");
  document.getElementById("overlay").classList.toggle("active");
}

// Update Cart UI

function updateCartUI() {
  const cartContainer = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const grandTotalDisplay = document.getElementById("grandTotal");

  // Quantity ka total sum nikalna (cart count)
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  console.log(cart);

  cartCount.innerText = totalItemsCount;

  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div style="text-align:center; margin-top:50px; color:#888;">
        <i class="fas fa-shopping-bag" style="font-size:40px; margin-bottom:15px; opacity:0.3;"></i>
        <p>Your bag is empty</p>
      </div>`;
    grandTotalDisplay.innerText = "$0.00";
    return;
  }

  // Cart list with Quantity display
  cartContainer.innerHTML = cart
    .map((item, index) => {
      console.log(item);

      return `
    <div class="cart-item">
        <img src="${item.thumbnail}">
        <div style="flex-grow:1">
            <h4 style="font-size:14px">${item.title}</h4>
            <div style="display:flex; align-items:center; gap:10px; margin-top:5px;">
                <button onclick="changeQty(${index}, -1)" style="cursor:pointer; width:25px; border:1px solid #ddd;">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQty(${index}, 1)" style="cursor:pointer; width:25px; border:1px solid #ddd;">+</button>
            </div>
            <p style="color:var(--accent); margin-top:5px;">$${(item.price * item.quantity).toFixed(2)}</p>
        </div>
        <i class="fas fa-trash" style="cursor:pointer; color:#ff4d4d" onclick="removeFromCart(${index})"></i>
    </div>
`;
    })
    .join("");

  // Final Price Calculation (Price * Quantity)
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const totalWithTax = subtotal * 1.05; // 5% Tax include kar ke

  grandTotalDisplay.innerText = `$${totalWithTax.toFixed(2)}`;
  localStorage.setItem("myStoreCart", JSON.stringify(cart));
}

function changeQty(index, delta) {
  const item = cart[index];
  item.quantity += delta;
  if (item.quantity < 1) {
    removeFromCart(index);
  } else {
    updateCartUI();
  }
}

// Remove from Cart
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert(
    "Thank you for your purchase! Total: " +
      document.getElementById("grandTotal").innerText,
  );
  cart = [];
  localStorage.removeItem("myStoreCart"); // Memory se cart khatam
  updateCartUI();
  toggleCart();
}
// Navbar cart icon click trigger change
document.querySelector(".cart-trigger").onclick = toggleCart;
