// Porosia: përmbledhja e shportës dhe formulari i dërgesës.

const orderForm = document.getElementById("order-form");
const checkout = document.getElementById("checkout");
const orderCart = getCart();
const orderUser = getUser();

document.getElementById("order-empty").hidden = orderCart.length > 0;
checkout.hidden = orderCart.length === 0;

orderCart.forEach(function (item) {
  const row = document.createElement("li");
  row.append(
    makeElement("span", item.quantity + " × " + item.title),
    makeElement("span", item.price * item.quantity + " €")
  );
  document.getElementById("order-list").append(row);
});
document.getElementById("order-total").textContent = getTotal(orderCart) + " €";

// Kush ka hyrë në profil nuk ka nevojë t'i shkruajë përsëri këto.
if (orderUser !== null) {
  document.getElementById("name").value = orderUser.name;
  document.getElementById("email").value = orderUser.email;
}

// Telefoni duhet të ketë të paktën 8 shifra. Hapësirat dhe "+" nuk numërohen.
function checkPhone(input) {
  const digits = input.value.replace(/[^0-9]/g, "");
  const isValid = digits.length >= 8;
  showError(input, isValid ? "" : "Telefoni duhet të ketë të paktën 8 shifra.");
  return isValid;
}

orderForm.addEventListener("submit", function (event) {
  event.preventDefault(); // ndalon dërgimin real

  const nameInput = document.getElementById("name");
  const addressInput = document.getElementById("address");

  const nameOk = checkLength(nameInput, 3, "Emri duhet të ketë të paktën 3 karaktere.");
  const phoneOk = checkPhone(document.getElementById("phone"));
  const addressOk = checkLength(addressInput, 5, "Adresa duhet të ketë të paktën 5 karaktere.");

  if (!nameOk || !phoneOk || !addressOk) {
    focusFirstError(orderForm);
    return;
  }

  const confirmation = document.getElementById("confirmation");
  confirmation.textContent =
    "Faleminderit, " + nameInput.value.trim() + "! " +
    "Totali: " + getTotal(orderCart) + " €. " +
    "Dërgesa: " + addressInput.value.trim() + ", " + document.getElementById("city").value + ". " +
    "Pagesa: " + document.getElementById("payment").value + ". " +
    "Ky është vetëm demonstrim: asnjë porosi nuk u dërgua dhe asgjë nuk u pagua.";
  confirmation.hidden = false;
  checkout.hidden = true;

  saveData("verde-cart", []);
  confirmation.focus();
});
