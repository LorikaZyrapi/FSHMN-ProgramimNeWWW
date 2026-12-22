// Cart: quantities, removing products and the total.

const cartList = document.getElementById("cart-list");

// "index" is the item's place in the cart. step is 1 or -1.
function changeQuantity(index, step) {
  const cart = getCart();
  cart[index].quantity += step;
  saveData("verde-basket", cart);
  showCart();
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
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

  cart.forEach(function (item, index) {
    const row = makeRow(item);
    const name = itemName(item);

    const minus = makeButton("−", "One less " + name, function () {
      changeQuantity(index, -1);
    });
    const plus = makeButton("+", "One more " + name, function () {
      changeQuantity(index, 1);
    });
    minus.disabled = item.quantity === 1;
    plus.disabled = item.quantity >= getMaxQuantity(item.title, item.size);

    const quantity = document.createElement("div");
    quantity.className = "quantity";
    quantity.append(minus, makeElement("span", item.quantity), plus);

    const remove = makeButton("Remove", "Remove " + name, function () {
      removeFromCart(index);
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
