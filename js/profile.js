// Profile: the user's details. The wishlist has its own page (wishlist.js).

const user = getUser();

if (user === null) {
  // There is no profile without a login.
  location.replace("login.html");
} else {
  document.getElementById("greeting").textContent = "Welcome, " + user.name;
  document.getElementById("user-name").textContent = user.name;
  document.getElementById("user-email").textContent = user.email;
  // Accounts saved before the city field existed have no city.
  document.getElementById("user-city").textContent = user.city || "Not given";

  const cart = getCart();
  let items = 0;
  cart.forEach(function (item) {
    items += item.quantity;
  });

  document.getElementById("user-wishlist").textContent = getWishlist().length + " pieces";
  document.getElementById("user-cart").textContent = items + " items · €" + getTotal(cart);
}

document.getElementById("logout").addEventListener("click", function () {
  saveData("verde-account", null);
  location.href = "index.html";
});
