// Checkout: the cart summary and the delivery form.

const orderForm = document.getElementById("order-form");
const checkout = document.getElementById("checkout");
const orderCart = getCart();
const orderUser = getUser();

document.getElementById("order-empty").hidden = orderCart.length > 0;
checkout.hidden = orderCart.length === 0;

orderCart.forEach(function (item) {
  const row = document.createElement("li");

  // A small photo next to the name of the piece.
  const image = document.createElement("img");
  image.src = item.image;
  image.alt = "";
  const name = document.createElement("span");
  name.className = "order-item";
  name.append(image, makeElement("span", item.quantity + " × " + itemName(item)));

  row.append(name, makeElement("span", "€" + item.price * item.quantity));
  document.getElementById("order-list").append(row);
});
document.getElementById("order-total").textContent = "€" + getTotal(orderCart);

// Logged-in users don't have to type these again.
if (orderUser !== null) {
  document.getElementById("name").value = orderUser.name;
  document.getElementById("email").value = orderUser.email;
  document.getElementById("city").value = orderUser.city || "";
}

// The phone needs at least 8 digits. Spaces and "+" are not counted.
function checkPhone(input) {
  const digits = input.value.replace(/[^0-9]/g, "");
  const isValid = digits.length >= 8;
  showError(input, isValid ? "" : "The phone must have at least 8 digits.");
  return isValid;
}

// Returns an error for the first piece without enough stock, or "" when all is fine.
function findStockError() {
  const missing = orderCart.find(function (item) {
    return item.quantity > getStock(item.title, item.size);
  });
  if (missing === undefined) {
    return "";
  }
  return "Not enough stock for " + itemName(missing) + ": " +
    getStock(missing.title, missing.size) + " left. Please change your cart.";
}

orderForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stops the real submit

  const nameInput = document.getElementById("name");
  const addressInput = document.getElementById("address");

  const nameOk = checkLength(nameInput, 3, "The name must have at least 3 characters.");
  const phoneOk = checkPhone(document.getElementById("phone"));
  const addressOk = checkLength(addressInput, 5, "The address must have at least 5 characters.");

  if (!nameOk || !phoneOk || !addressOk) {
    focusFirstError(orderForm);
    return;
  }

  const stockError = findStockError();
  document.getElementById("stock-error").textContent = stockError;
  if (stockError !== "") {
    return;
  }

  // Saved in this browser, so it appears on the admin page.
  placeOrder({
    name: nameInput.value.trim(),
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value.trim(),
    address: addressInput.value.trim(),
    city: document.getElementById("city").value,
    payment: document.getElementById("payment").value
  }, orderCart);

  const confirmation = document.getElementById("confirmation");
  confirmation.textContent =
    "Thank you, " + nameInput.value.trim() + "! " +
    "Total: €" + getTotal(orderCart) + ". " +
    "Delivery: " + addressInput.value.trim() + ", " + document.getElementById("city").value + ". " +
    "Payment: " + document.getElementById("payment").value + ". " +
    "This is only a demonstration: the order is saved only in this browser and nothing was paid.";
  confirmation.hidden = false;
  checkout.hidden = true;

  saveData("verde-basket", []);
  confirmation.focus();
});
