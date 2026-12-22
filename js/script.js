// Shared functions. This file is loaded first on every page.
// Data is saved only in the browser, with localStorage.

const MAX_QUANTITY = 10;


// ---------- Saving data ----------

// Reads a value. If it doesn't exist, returns "fallback".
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
    console.warn("The browser doesn't allow saving.", error);
  }
  updateHeader();
}

function getUser() { return loadData("verde-account", null); }
function getWishlist() { return loadData("verde-wishlist", []); }
function getCart() { return loadData("verde-basket", []); }


// ---------- Header ----------

function updateHeader() {
  document.getElementById("wishlist-count").textContent = getWishlist().length;

  let count = 0;
  getCart().forEach(function (item) {
    count += item.quantity;
  });
  document.getElementById("cart-count").textContent = count;

  if (getUser() !== null) {
    const profileLink = document.getElementById("profile-link");
    profileLink.href = "profile.html";
    profileLink.textContent = "Profile";
  }
}


// ---------- Wishlist and cart ----------
// A product looks like this: { title, price, image }

// Adds the product if it's missing, removes it if it's already saved.
function toggleWishlist(product) {
  let wishlist = getWishlist();
  const exists = wishlist.some(function (item) {
    return item.title === product.title;
  });

  if (exists) {
    wishlist = wishlist.filter(function (item) {
      return item.title !== product.title;
    });
  } else {
    wishlist.push(product);
  }
  saveData("verde-wishlist", wishlist);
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
    showNotice("You can add up to " + MAX_QUANTITY + " of each piece.");
    return;
  }

  saveData("verde-basket", cart);
  showNotice(product.title + " was added to your cart.");
}

function getTotal(cart) {
  let total = 0;
  cart.forEach(function (item) {
    total += item.price * item.quantity;
  });
  return total;
}


// ---------- Page helpers ----------

let noticeTimer;

// Shows a short notice at the bottom of the screen.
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

// "label" is what screen readers say, e.g. "Remove Forest Bag".
function makeButton(text, label, onClick) {
  const button = makeElement("button", text);
  button.type = "button";
  button.className = "small-btn";
  button.setAttribute("aria-label", label);
  button.addEventListener("click", onClick);
  return button;
}

// Builds a row with photo, title and price, for the profile and the cart.
function makeRow(product) {
  const row = document.createElement("li");
  const image = document.createElement("img");
  image.src = product.image;
  image.alt = "";
  row.append(image, makeElement("h3", product.title), makeElement("p", "€" + product.price));
  return row;
}


// ---------- Form helpers ----------

// Shows the error under the field. Empty text means "no error".
function showError(input, text) {
  document.getElementById(input.id + "-error").textContent = text;
  input.classList.toggle("invalid", text !== "");
}

// Checks the length after trim(). Returns true when the field is fine.
function checkLength(input, min, errorText) {
  const isValid = input.value.trim().length >= min;
  showError(input, isValid ? "" : errorText);
  return isValid;
}

// Moves the user to the first field with an error.
function focusFirstError(form) {
  form.querySelector(".invalid").focus();
}


updateHeader();
