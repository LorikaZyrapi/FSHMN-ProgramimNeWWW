// Shared functions. This file is loaded first on every page.
// Data is saved only in the browser, with localStorage.

const MAX_QUANTITY = 10;
const ADMIN_EMAIL = "admin@verde.test";
const COURIER_EMAIL = "delivery@verde.test";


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

// Only a demonstration: a real shop would check the roles on a server, with a password.
function hasEmail(email) {
  const user = getUser();
  return user !== null && user.email.toLowerCase() === email;
}

function isAdmin() { return hasEmail(ADMIN_EMAIL); }
function isCourier() { return hasEmail(COURIER_EMAIL); }


// ---------- Header ----------

function updateHeader() {
  // The admin page has its own menu, without these counters.
  if (document.getElementById("wishlist-count") === null) {
    return;
  }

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

    // The admin also gets a link to the admin page (only once).
    if (isAdmin() && document.getElementById("admin-link") === null) {
      const adminLink = makeElement("a", "Admin");
      adminLink.id = "admin-link";
      adminLink.href = "admin.html";
      profileLink.before(adminLink);
    }

    // The courier's profile is the delivery page.
    if (isCourier()) {
      profileLink.href = "delivery.html";
    }
  }
}


// ---------- Wishlist and cart ----------
// A product looks like this: { title, price, image, sizes, category, description, material, alt }
// A cart item also has the chosen size and the quantity: { title, price, image, size, quantity }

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

// The same piece in two sizes is kept as two separate items.
function addToCart(product, size) {
  size = size || "";
  const max = getMaxQuantity(product.title, size); // in products.js
  const cart = getCart();
  const existing = cart.find(function (item) {
    return item.title === product.title && (item.size || "") === size;
  });

  if (max === 0) {
    showNotice(itemName({ title: product.title, size: size }) + " is sold out.");
    return;
  }

  if (existing === undefined) {
    cart.push({ title: product.title, price: product.price, image: product.image, size: size, quantity: 1 });
  } else if (existing.quantity < max) {
    existing.quantity++;
  } else {
    showNotice("You can add up to " + max + " of this piece.");
    return;
  }

  saveData("verde-basket", cart);
  showNotice(itemName({ title: product.title, size: size }) + " was added to your cart.");
}

// "Verdant Jacket (M)", or only the title when there is no size.
function itemName(item) {
  return item.size ? item.title + " (" + item.size + ")" : item.title;
}

// Shows every size as a button inside "container". Only one can be chosen.
// With a single size, that size is already chosen.
// "name" must be different for every picker on the page.
// "title" is the product, to find which sizes are sold out.
function makeSizePicker(container, sizes, name, title) {
  container.innerHTML = "";
  sizes.forEach(function (size) {
    const label = document.createElement("label");
    label.className = "size-option";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = name;
    radio.value = size;
    radio.disabled = getStock(title, size) === 0;
    radio.checked = sizes.length === 1 && !radio.disabled;

    label.append(radio, makeElement("span", size));
    container.append(label);
  });
}

// Returns the chosen size, or "" when none is chosen yet.
function getChosenSize(container) {
  const checked = container.querySelector("input:checked");
  return checked === null ? "" : checked.value;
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

// Builds a row with photo, title and price, for the wishlist and the cart.
// In the cart the title also has the size, e.g. "Verdant Jacket (M)".
function makeRow(product) {
  const row = document.createElement("li");
  const image = document.createElement("img");
  image.src = product.image;
  image.alt = "";
  row.append(image, makeElement("h3", itemName(product)), makeElement("p", "€" + product.price));
  return row;
}


// ---------- Product details ----------
// The details window (<dialog id="product-dialog">) of the shop and the wishlist.

let openProduct = null; // the product shown in the window
let afterWishlistChange = function () {}; // each page says what to refresh

function isSaved(title) {
  return getWishlist().some(function (item) {
    return item.title === title;
  });
}

function showDialogWish() {
  const button = document.getElementById("dialog-wish");
  const saved = isSaved(openProduct.title);
  button.setAttribute("aria-pressed", saved);
  button.textContent = saved ? "Remove from wishlist" : "Add to wishlist";
}

// Fills the window with the product's data and opens it.
// Pieces saved to the wishlist before the details existed may miss some fields.
function openDetails(product) {
  openProduct = product;
  const dialog = document.getElementById("product-dialog");
  const sizes = product.sizes || [];

  document.getElementById("dialog-image").src = product.image;
  document.getElementById("dialog-image").alt = product.alt || "";
  document.getElementById("dialog-category").textContent = product.category || "";
  document.getElementById("dialog-title").textContent = product.title;
  document.getElementById("dialog-description").textContent = product.description || "";
  document.getElementById("dialog-material").textContent = product.material || "";
  document.querySelector(".dialog-facts").hidden = !product.material;
  makeSizePicker(document.getElementById("dialog-sizes"), sizes, "dialog-size", product.title);

  // Sold out when no size can be chosen (or, without sizes, when the piece is gone).
  const soldOut = sizes.length > 0
    ? document.querySelector("#dialog-sizes input:enabled") === null
    : getStock(product.title, "") === 0;
  const cartButton = document.getElementById("dialog-cart");
  cartButton.disabled = soldOut;
  cartButton.textContent = soldOut ? "Sold out" : "Add to cart";

  document.querySelector(".product-dialog .size-picker").hidden = sizes.length === 0;
  document.getElementById("dialog-price").textContent = "€" + product.price;
  showDialogWish();

  // The open window covers the page, so the cart notice moves into it.
  dialog.append(document.getElementById("notice"));
  dialog.showModal();
}

function setUpDetails() {
  const dialog = document.getElementById("product-dialog");
  const dialogSizes = document.getElementById("dialog-sizes");

  dialog.addEventListener("close", function () {
    document.querySelector("main").append(document.getElementById("notice"));
  });

  document.getElementById("dialog-close").addEventListener("click", function () {
    dialog.close();
  });

  // A click on the dark area outside the box closes it too.
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  document.getElementById("dialog-cart").addEventListener("click", function () {
    const size = getChosenSize(dialogSizes);
    const hasSizes = dialogSizes.querySelector("input") !== null;
    if (size === "" && hasSizes) {
      showNotice("Choose a size first.");
      dialogSizes.querySelector("input:enabled").focus();
      return;
    }
    addToCart(openProduct, size);
  });

  document.getElementById("dialog-wish").addEventListener("click", function () {
    toggleWishlist(openProduct);
    showDialogWish();
    afterWishlistChange();
  });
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

// Only the shop and the wishlist have the details window.
if (document.getElementById("product-dialog") !== null) {
  setUpDetails();
}
