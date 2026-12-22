// Cart: quantities, removing products and the total.

const cartList = document.getElementById("cart-list");

// step is 1 or -1.
function changeQuantity(title, step) {
  const cart = getCart();
  const item = cart.find(function (product) {
    return product.title === title;
  });

  item.quantity += step;
  saveData("verde-basket", cart);
  showCart();
}

function removeFromCart(title) {
  const cart = getCart().filter(function (product) {
    return product.title !== title;
  });
  saveData("verde-basket", cart);
  showCart();
}

function showCart() {
  const cart = getCart();

  // The list is rebuilt from scratch, so we remember the focused button.
  const focusedLabel = document.activeElement.getAttribute("aria-label");

  document.getElementById("cart-empty").hidden = cart.length > 0;
  document.getElementById("cart-summary").hidden = cart.length === 0;
  document.getElementById("cart-total").textContent = "€" + getTotal(cart);
  cartList.innerHTML = "";

  cart.forEach(function (item) {
    const row = makeRow(item);

    const minus = makeButton("−", "One less " + item.title, function () {
      changeQuantity(item.title, -1);
    });
    const plus = makeButton("+", "One more " + item.title, function () {
      changeQuantity(item.title, 1);
    });
    minus.disabled = item.quantity === 1;
    plus.disabled = item.quantity === MAX_QUANTITY;

    const quantity = document.createElement("div");
    quantity.className = "quantity";
    quantity.append(minus, makeElement("span", item.quantity), plus);

    const remove = makeButton("Remove", "Remove " + item.title, function () {
      removeFromCart(item.title);
    });

    row.append(quantity, remove);
    cartList.append(row);
  });

  cartList.querySelectorAll("button").forEach(function (button) {
    if (button.getAttribute("aria-label") === focusedLabel) {
      button.focus();
    }
  });
}

showCart();
