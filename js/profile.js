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

if (user === null) {
  // There is no profile without a login.
  location.replace("login.html");
} else {
  document.getElementById("greeting").textContent = "Welcome, " + user.name;
  document.getElementById("user-email").textContent = user.email;
  showWishlist();
}

document.getElementById("logout").addEventListener("click", function () {
  saveData("verde-account", null);
  location.href = "index.html";
});
