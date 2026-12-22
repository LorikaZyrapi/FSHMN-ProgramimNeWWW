// Ky skedar përdoret nga katalogu.html dhe kontakti.html.
// Me "if" kontrollojmë cila faqe është hapur, sepse elementet nuk janë në të dyja.

const searchInput = document.getElementById("search");
const contactForm = document.getElementById("contact-form");

if (searchInput) {
  setupSearch();
  setupFavorites();
}

if (contactForm) {
  setupForm();
}


// ---------- A. Kërkimi sipas titullit ----------

// Kthen tekstin në shkronja të vogla dhe pa ë/ç,
// që "canta" ta gjejë edhe "Çanta".
function simplify(text) {
  return text.trim().toLowerCase().replaceAll("ë", "e").replaceAll("ç", "c");
}

function setupSearch() {
  const cards = document.querySelectorAll(".card");
  const noResults = document.getElementById("no-results");
  const showAllButton = document.getElementById("show-all");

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

  showAllButton.addEventListener("click", function () {
    searchInput.value = "";
    filterCards();
  });
}


// ---------- B. Formulari i kontaktit ----------

function setupForm() {
  const nameInput = document.getElementById("name");
  const messageInput = document.getElementById("message");
  const confirmation = document.getElementById("confirmation");

  // Shfaq gabimin poshtë fushës. Teksti bosh do të thotë "nuk ka gabim".
  function showError(input, text) {
    document.getElementById(input.id + "-error").textContent = text;
    input.classList.toggle("invalid", text !== "");
  }

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault(); // ndalon dërgimin real
    confirmation.hidden = true;

    const name = nameInput.value.trim();
    const message = messageInput.value.trim();

    const nameError = name.length < 3 ? "Emri duhet të ketë të paktën 3 karaktere." : "";
    const messageError = message.length < 10 ? "Mesazhi duhet të ketë të paktën 10 karaktere." : "";

    showError(nameInput, nameError);
    showError(messageInput, messageError);

    if (nameError !== "") {
      nameInput.focus();
      return;
    }
    if (messageError !== "") {
      messageInput.focus();
      return;
    }

    const email = document.getElementById("email").value;
    const topic = document.getElementById("topic").value;

    confirmation.textContent =
      "Faleminderit, " + name + "! Arsyeja: " + topic + ". Email: " + email + ". " +
      "Ky është vetëm demonstrim: mesazhi nuk u dërgua dhe nuk u ruajt askund.";
    confirmation.hidden = false;
    contactForm.reset();
  });
}


// ---------- C. Lista e të preferuarave ----------

function setupFavorites() {
  const cards = document.querySelectorAll(".card");
  const list = document.getElementById("fav-list");
  const count = document.getElementById("fav-count");
  const emptyMessage = document.getElementById("fav-empty");

  let favorites = []; // titujt e produkteve të ruajtura

  // Shton titullin nëse mungon, e heq nëse është tashmë në listë.
  function toggleFavorite(title) {
    if (favorites.includes(title)) {
      favorites = favorites.filter(function (item) {
        return item !== title;
      });
    } else {
      favorites.push(title);
    }
    showFavorites();
  }

  // Rifreskon numëruesin, listën dhe butonat sipas vargut "favorites".
  function showFavorites() {
    count.textContent = favorites.length;
    emptyMessage.hidden = favorites.length > 0;
    list.innerHTML = "";

    favorites.forEach(function (title) {
      const item = document.createElement("li");
      item.textContent = title;

      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "btn btn-outline";
      removeButton.textContent = "Hiqe";
      removeButton.setAttribute("aria-label", "Hiqe " + title);
      removeButton.addEventListener("click", function () {
        toggleFavorite(title);
      });

      item.appendChild(removeButton);
      list.appendChild(item);
    });

    cards.forEach(function (card) {
      const title = card.querySelector("h3").textContent;
      const button = card.querySelector(".fav-btn");
      const isFavorite = favorites.includes(title);

      button.textContent = isFavorite ? "Hiqe nga të preferuarat" : "Shto te të preferuarat";
      button.classList.toggle("selected", isFavorite);
    });
  }

  cards.forEach(function (card) {
    const title = card.querySelector("h3").textContent;
    card.querySelector(".fav-btn").addEventListener("click", function () {
      toggleFavorite(title);
    });
  });
}
