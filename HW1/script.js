const products = document.querySelectorAll(".product");
const cartList = document.getElementById("cart-list");

let cart = {};

products.forEach(product => {
  const btn = product.querySelector(".add-cart");

  btn.addEventListener("click", () => {
    const name = product.querySelector(".product-name").textContent;
    const price = parseInt(product.querySelector(".product-price").textContent);
    const img = product.querySelector(".product-img").src;

    if (cart[name]) {
      cart[name].quantity++;
    } else {
      cart[name] = { price, quantity: 1, img};
    }

    renderCart();
  });
});

function renderCart() {
  cartList.innerHTML = "";

  let totalSum = 0;

  Object.keys(cart).forEach(name => {
    const item = cart[name];
    const itemTotal = item.price * item.quantity;
    totalSum += itemTotal;

    const div = document.createElement("div");
    div.classList.add("cart-item");

    const imgEl = document.createElement("img");
    imgEl.src = `${item.img}`;

    const nameEl = document.createElement("span");
    nameEl.textContent = name;

    const priceEl = document.createElement("span");
    priceEl.textContent = `Price: $${item.price}`;

    const qtyEl = document.createElement("span");
    qtyEl.textContent = `Qty: ${item.quantity}`;

    const totalEl = document.createElement("span");
    totalEl.textContent = `Total: $${itemTotal}`;

    const removeOneBtn = document.createElement("button");
    removeOneBtn.textContent = "Remove one";
    removeOneBtn.addEventListener("click", () => {
      cart[name].quantity--;

      if (cart[name].quantity <= 0) {
        delete cart[name];
      }

      renderCart();
    });

    const removeAllBtn = document.createElement("button");
    removeAllBtn.textContent = "Remove All";
    removeAllBtn.addEventListener("click", () => {
      delete cart[name];
      renderCart();
    });

    div.appendChild(imgEl);
    div.appendChild(nameEl);
    div.appendChild(priceEl);
    div.appendChild(qtyEl);
    div.appendChild(totalEl);
    div.appendChild(removeOneBtn);
    div.appendChild(removeAllBtn);

    cartList.appendChild(div);
  });

  const totalDiv = document.createElement("div");
  totalDiv.classList.add("cart-total");

  const totalText = document.createElement("h3");
  totalText.textContent = `Total: $${totalSum}`;

  totalDiv.appendChild(totalText);
  cartList.appendChild(totalDiv);
}