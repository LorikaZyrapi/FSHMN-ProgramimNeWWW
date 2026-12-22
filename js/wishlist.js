// Wishlist: the pieces saved with the heart. It works without a login.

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

showWishlist();
