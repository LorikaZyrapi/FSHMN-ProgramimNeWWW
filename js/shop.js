// Shop: search, hearts and cart buttons.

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

// Collects the product data from the card.
function readProduct(card) {
  return {
    title: card.querySelector("h3").textContent,
    price: Number(card.dataset.price),
    image: card.querySelector("img").getAttribute("src")
  };
}

// Fills the hearts of the saved products.
function showHearts() {
  const wishlist = getWishlist();

  cards.forEach(function (card) {
    const title = card.querySelector("h3").textContent;
    const isSaved = wishlist.some(function (item) {
      return item.title === title;
    });
    card.querySelector(".wish-btn").setAttribute("aria-pressed", isSaved);
  });
}

cards.forEach(function (card) {
  const product = readProduct(card);

  card.querySelector(".wish-btn").addEventListener("click", function () {
    toggleWishlist(product);
    showHearts();
  });

  card.querySelector(".cart-btn").addEventListener("click", function () {
    addToCart(product);
  });
});

showHearts();
