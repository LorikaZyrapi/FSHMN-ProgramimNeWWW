// Katalogu: kërkimi, zemrat dhe butonat e shportës.

const cards = document.querySelectorAll(".card");
const searchInput = document.getElementById("search");
const noResults = document.getElementById("no-results");


// ---------- Kërkimi sipas titullit ----------

// Kthen tekstin në shkronja të vogla dhe pa ë/ç,
// që "canta" ta gjejë edhe "Çanta".
function simplify(text) {
  return text.trim().toLowerCase().replaceAll("ë", "e").replaceAll("ç", "c");
}

function filterCards() {
  const searchText = simplify(searchInput.value);
  let visibleCount = 0;

  cards.forEach(function (card) {
    const title = simplify(card.querySelector("h3").textContent);
    const matches = title.includes(searchText);

    card.hidden = !matches;
    if (matches) {
      visibleCount++;
    }
  });

  // Mesazhi fshihet kur ka të paktën një rezultat.
  noResults.hidden = visibleCount > 0;
}

searchInput.addEventListener("input", filterCards);

document.getElementById("show-all").addEventListener("click", function () {
  searchInput.value = "";
  filterCards();
});


// ---------- Të preferuarat dhe shporta ----------

// Mbledh të dhënat e produktit nga kartela.
function readProduct(card) {
  return {
    title: card.querySelector("h3").textContent,
    price: Number(card.dataset.price),
    image: card.querySelector("img").getAttribute("src")
  };
}

// Mbush zemrat e produkteve që janë të ruajtura.
function showHearts() {
  const favorites = getFavorites();

  cards.forEach(function (card) {
    const title = card.querySelector("h3").textContent;
    const isFavorite = favorites.some(function (item) {
      return item.title === title;
    });
    card.querySelector(".fav-btn").setAttribute("aria-pressed", isFavorite);
  });
}

cards.forEach(function (card) {
  const product = readProduct(card);

  card.querySelector(".fav-btn").addEventListener("click", function () {
    toggleFavorite(product);
    showHearts();
  });

  card.querySelector(".cart-btn").addEventListener("click", function () {
    addToCart(product);
  });
});

showHearts();
