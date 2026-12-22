// Profile: the user's details and the wishlist.

const user = getUser();
const wishlistElement = document.getElementById("wishlist");

function showWishlist() {
  const wishlist = getWishlist();
  document.getElementById("wishlist-empty").hidden = wishlist.length > 0;
  wishlistElement.innerHTML = "";

  wishlist.forEach(function (product) {
    const row = makeRow(product);

    row.append(
      makeButton("Add to cart", "Add to cart " + product.title, function () {
        addToCart(product);
      }),
      makeButton("Remove", "Remove " + product.title, function () {
        toggleWishlist(product);
        showWishlist();
      })
    );
    wishlistElement.append(row);
  });
}

const logoutButton = document.getElementById("logout");

if (user === null) {
  // Without a login the wishlist is still shown, with a link to log in.
  document.getElementById("greeting").textContent = "Your wishlist";
  document.getElementById("user-email").textContent = "Log in to see your profile details.";
  logoutButton.hidden = true;
  document.getElementById("login-link").hidden = false;
} else {
  document.getElementById("greeting").textContent = "Welcome, " + user.name;
  document.getElementById("user-email").textContent = user.email;
}

showWishlist();

logoutButton.addEventListener("click", function () {
  saveData("verde-account", null);
  location.href = "index.html";
});
