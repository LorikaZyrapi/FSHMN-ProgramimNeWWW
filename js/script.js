// Funksionet e përbashkëta. Ky skedar ngarkohet i pari në çdo faqe.
// Të dhënat ruhen vetëm në shfletues, me localStorage.

const MAX_QUANTITY = 10;


// ---------- Ruajtja ----------

// Lexon një vlerë. Nëse nuk ekziston, kthen "fallback".
function loadData(key, fallback) {
  try {
    const text = localStorage.getItem(key);
    return text === null ? fallback : JSON.parse(text);
  } catch (error) {
    return fallback;
  }
}

function saveData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("Shfletuesi nuk e lejon ruajtjen.", error);
  }
  updateHeader();
}

function getUser() { return loadData("verde-user", null); }
function getFavorites() { return loadData("verde-favorites", []); }
function getCart() { return loadData("verde-cart", []); }


// ---------- Header-i ----------

function updateHeader() {
  document.getElementById("fav-count").textContent = getFavorites().length;

  let count = 0;
  getCart().forEach(function (item) {
    count += item.quantity;
  });
  document.getElementById("cart-count").textContent = count;

  if (getUser() !== null) {
    document.getElementById("profile-link").href = "profili.html";
    document.getElementById("profile-text").textContent = "Profili";
  }
}


// ---------- Të preferuarat dhe shporta ----------
// Një produkt ka këtë formë: { title, price, image }

// Shton produktin nëse mungon, e heq nëse është tashmë në listë.
function toggleFavorite(product) {
  let favorites = getFavorites();
  const exists = favorites.some(function (item) {
    return item.title === product.title;
  });

  if (exists) {
    favorites = favorites.filter(function (item) {
      return item.title !== product.title;
    });
  } else {
    favorites.push(product);
  }
  saveData("verde-favorites", favorites);
}

function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(function (item) {
    return item.title === product.title;
  });

  if (existing === undefined) {
    cart.push({ title: product.title, price: product.price, image: product.image, quantity: 1 });
  } else if (existing.quantity < MAX_QUANTITY) {
    existing.quantity++;
  } else {
    showNotice("Mund të shtosh më së shumti " + MAX_QUANTITY + " copë: " + product.title + ".");
    return;
  }

  saveData("verde-cart", cart);
  showNotice("U shtua në shportë: " + product.title + ".");
}

function getTotal(cart) {
  let total = 0;
  cart.forEach(function (item) {
    total += item.price * item.quantity;
  });
  return total;
}


// ---------- Ndihmës për faqen ----------

let noticeTimer;

// Shfaq një njoftim të shkurtër në fund të ekranit.
function showNotice(text) {
  const notice = document.getElementById("notice");
  notice.textContent = text;
  notice.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(function () {
    notice.hidden = true;
  }, 3000);
}

function makeElement(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

// "label" lexohet nga lexuesit e ekranit, p.sh. "Hiqe Çanta Hije".
function makeButton(text, label, onClick) {
  const button = makeElement("button", text);
  button.type = "button";
  button.className = "small-btn";
  button.setAttribute("aria-label", label);
  button.addEventListener("click", onClick);
  return button;
}

// Krijon një rresht me foto, titull dhe çmim, për profilin dhe shportën.
function makeRow(product) {
  const row = document.createElement("li");
  const image = document.createElement("img");
  image.src = product.image;
  image.alt = "";
  row.append(image, makeElement("h3", product.title), makeElement("p", product.price + " €"));
  return row;
}


// ---------- Ndihmës për formularët ----------

// Shfaq gabimin poshtë fushës. Teksti bosh do të thotë "nuk ka gabim".
function showError(input, text) {
  document.getElementById(input.id + "-error").textContent = text;
  input.classList.toggle("invalid", text !== "");
}

// Kontrollon gjatësinë pas trim(). Kthen true kur fusha është në rregull.
function checkLength(input, min, errorText) {
  const isValid = input.value.trim().length >= min;
  showError(input, isValid ? "" : errorText);
  return isValid;
}

// E çon përdoruesin te fusha e parë me gabim.
function focusFirstError(form) {
  form.querySelector(".invalid").focus();
}


updateHeader();
