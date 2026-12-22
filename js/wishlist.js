// Wishlist: the pieces saved with the heart. It works without a login.
// A click on the photo or the title opens the details, the same window as in the shop.

const wishlistElement = document.getElementById("wishlist");

function showWishlist() {
  const wishlist = getWishlist();
  document.getElementById("wishlist-empty").hidden = wishlist.length > 0;
  wishlistElement.innerHTML = "";

  wishlist.forEach(function (product) {
    const row = makeRow(product);

    // The title becomes a button, so the details also open with the keyboard.
    const title = row.querySelector("h3");
    const titleButton = makeElement("button", product.title);
    titleButton.type = "button";
    titleButton.className = "title-btn";
    titleButton.addEventListener("click", function () {
      openDetails(product);
    });
    title.textContent = "";
    title.append(titleButton);

    const image = row.querySelector("img");
    image.classList.add("clickable");
    image.addEventListener("click", function () {
      openDetails(product);
    });

    // Like in the shop: one size goes straight to the cart,
    // otherwise the details open so the size can be chosen.
    const sizes = product.sizes || [];

    row.append(
      makeButton("Add to cart", "Add to cart " + product.title, function () {
        if (sizes.length > 1) {
          openDetails(product);
          const firstSize = document.querySelector("#dialog-sizes input:enabled");
          if (firstSize !== null) { // null when every size is sold out
            firstSize.focus();
            showNotice("Choose a size, then add it to your cart.");
          }
        } else {
          addToCart(product, sizes[0] || "");
        }
      }),
      makeButton("Remove", "Remove " + product.title, function () {
        toggleWishlist(product);
        showWishlist();
      })
    );
    wishlistElement.append(row);
  });
}

// Removing a piece in the details window takes it off the list too.
afterWishlistChange = showWishlist;

showWishlist();
