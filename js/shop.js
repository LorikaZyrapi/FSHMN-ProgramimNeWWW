// Shop: search, hearts, cart buttons and the product details.

const cards = document.querySelectorAll(".card");
const searchInput = document.getElementById("search");
const noResults = document.getElementById("no-results");


// ---------- Search by title ----------

function filterCards() {
  const searchText = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  cards.forEach(function (card) {
    const title = card.querySelector("h3").textContent.toLowerCase();
    const matches = title.includes(searchText);

    card.hidden = !matches;
    if (matches) {
      visibleCount++;
    }
  });

  // The message is hidden when there is at least one result.
  noResults.hidden = visibleCount > 0;
}

searchInput.addEventListener("input", filterCards);

document.getElementById("show-all").addEventListener("click", function () {
  searchInput.value = "";
  filterCards();
});


// ---------- Wishlist and cart ----------

// Collects the product data from the card. The details window uses it too,
// and it is saved like this in the wishlist.
function readProduct(card) {
  const image = card.querySelector("img");
  return {
    title: card.querySelector("h3").textContent,
    price: Number(card.dataset.price),
    image: image.getAttribute("src"),
    alt: image.alt,
    category: card.querySelector(".category").textContent,
    description: card.dataset.description,
    material: card.dataset.material,
    // "XS, S, M" becomes ["XS", "S", "M"]
    sizes: card.dataset.sizes.split(",").map(function (size) {
      return size.trim();
    })
  };
}

// Fills the hearts of the saved products.
function showHearts() {
  cards.forEach(function (card) {
    const title = card.querySelector("h3").textContent;
    card.querySelector(".wish-btn").setAttribute("aria-pressed", isSaved(title));
  });
}


// The details window (openDetails in script.js) refreshes the hearts.
afterWishlistChange = showHearts;


// ---------- Card buttons ----------

cards.forEach(function (card) {
  const product = readProduct(card);

  card.querySelector(".wish-btn").addEventListener("click", function () {
    toggleWishlist(product);
    showHearts();
  });

  // A piece with one size goes straight to the cart.
  // For the others, the details open so the size can be chosen first.
  card.querySelector(".cart-btn").addEventListener("click", function () {
    if (product.sizes.length === 1) {
      addToCart(product, product.sizes[0]);
    } else {
      openDetails(product);
      document.querySelector("#dialog-sizes input").focus();
      showNotice("Choose a size, then add it to your cart.");
    }
  });

  card.querySelector(".details-btn").addEventListener("click", function () {
    openDetails(product);
  });

  // The photo opens the details too (the button above is for the keyboard).
  card.querySelector(".arch img").addEventListener("click", function () {
    openDetails(product);
  });
});

showHearts();
