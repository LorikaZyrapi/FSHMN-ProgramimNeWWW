// Admin page: dashboard, orders and inventory.
// The data functions (getProducts, getOrders, ...) are in products.js.

const STATUSES = ["pending", "paid", "shipped", "delivered", "cancelled"];
const LOW_STOCK = 3;

const orderList = document.getElementById("order-list");
const statusFilter = document.getElementById("status-filter");
const productList = document.getElementById("product-list");
const productForm = document.getElementById("product-form");
const newProductButton = document.getElementById("new-product");
const sizeRows = document.getElementById("size-rows");
const imageInput = document.getElementById("image");
const imagePreview = document.getElementById("image-preview");

let editedId = null; // the product in the form, null for a new one

// "pending" becomes "Pending"
function capitalize(text) {
  return text[0].toUpperCase() + text.slice(1);
}

function makeOption(value, text) {
  const option = makeElement("option", text);
  option.value = value;
  return option;
}


// ---------- Sections ----------

// The part after # in the address says which section is open: admin.html#orders
function showSection() {
  let name = location.hash.slice(1);
  if (name !== "orders" && name !== "inventory") {
    name = "dashboard";
  }

  document.querySelectorAll(".admin-section").forEach(function (section) {
    section.hidden = section.id !== "section-" + name;
  });

  document.querySelectorAll(".admin-nav a").forEach(function (link) {
    if (link.getAttribute("href") === "#" + name) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  if (name === "dashboard") {
    showDashboard();
  } else if (name === "orders") {
    showOrders();
  } else {
    showProducts();
  }
  window.scrollTo(0, 0);
}


// ---------- Dashboard ----------

function showDashboard() {
  const hour = new Date().getHours();
  let greeting = "Good evening";
  if (hour < 12) {
    greeting = "Good morning";
  } else if (hour < 18) {
    greeting = "Good afternoon";
  }
  document.getElementById("admin-greeting").textContent = greeting + ".";

  showStats();
  showLowStock();
}

// One box for each status, with the number of orders.
function showStats() {
  const stats = document.getElementById("stats");
  const orders = getOrders();
  stats.innerHTML = "";

  STATUSES.forEach(function (status) {
    const count = orders.filter(function (order) {
      return order.status === status;
    }).length;

    const link = makeElement("a", "View orders");
    link.href = "#orders";
    link.setAttribute("aria-label", "View orders: " + status);
    link.addEventListener("click", function () {
      statusFilter.value = status;
    });

    const label = makeElement("span", capitalize(status));
    label.className = "admin-label";

    const box = document.createElement("li");
    box.append(label, makeElement("strong", count), link);
    stats.append(box);
  });
}

// The sizes with 3 pieces or less, the emptiest first.
function showLowStock() {
  const list = document.getElementById("low-stock");
  const lowSizes = [];

  getProducts().forEach(function (product) {
    product.stock.forEach(function (entry) {
      if (entry.quantity <= LOW_STOCK) {
        lowSizes.push({ product: product, size: entry.size, quantity: entry.quantity });
      }
    });
  });
  lowSizes.sort(function (a, b) {
    return a.quantity - b.quantity;
  });

  document.getElementById("low-stock-empty").hidden = lowSizes.length > 0;
  list.innerHTML = "";

  lowSizes.forEach(function (low) {
    const name = itemName({ title: low.product.title, size: low.size });
    const left = makeElement("span", low.quantity === 0 ? "Sold out" : low.quantity + " left");
    left.className = "price";

    const edit = makeButton("Edit stock", "Edit the stock of " + name, function () {
      location.hash = "inventory";
      openForm(low.product);
    });

    const row = document.createElement("li");
    row.append(makeElement("span", name), left, edit);
    list.append(row);
  });
}


// ---------- Orders ----------

function changeStatus(number, status) {
  setOrderStatus(number, status); // in products.js
  showNotice("Order " + number + " is now " + status + ".");
}

function makeBadge(status) {
  const badge = makeElement("span", status);
  badge.className = "badge badge-" + status;
  return badge;
}

// The part that opens under the order: the pieces and the delivery.
function makeOrderDetails(order) {
  const details = document.createElement("details");
  const items = document.createElement("ul");

  order.items.forEach(function (item) {
    const row = document.createElement("li");
    row.append(
      makeElement("span", item.quantity + " × " + itemName(item)),
      makeElement("span", "€" + item.price * item.quantity)
    );
    items.append(row);
  });

  const customer = order.customer;
  details.append(
    makeElement("summary", "View items and delivery"),
    items,
    makeElement("p", "Delivery: " + customer.address + ", " + customer.city),
    makeElement("p", "Contact: " + customer.email + ", " + customer.phone),
    makeElement("p", "Payment: " + customer.payment)
  );
  return details;
}

function showOrders() {
  const allOrders = getOrders();
  const orders = allOrders.filter(function (order) {
    return statusFilter.value === "" || order.status === statusFilter.value;
  });

  const empty = document.getElementById("orders-empty");
  empty.hidden = orders.length > 0;
  empty.textContent = allOrders.length === 0
    ? "No orders yet. Orders placed at the checkout in this browser appear here."
    : "No orders match this filter.";
  orderList.innerHTML = "";
  orderList.hidden = orders.length === 0;

  orders.forEach(function (order) {
    const who = document.createElement("div");
    who.className = "order-who";
    who.append(
      makeElement("h2", order.customer.name),
      makeElement("p", order.number + " · " + new Date(order.date).toLocaleDateString("en-GB"))
    );

    const total = makeElement("span", "€" + order.total);
    total.className = "price";
    const badge = makeBadge(order.status);

    const select = document.createElement("select");
    select.setAttribute("aria-label", "Status of order " + order.number);
    STATUSES.forEach(function (status) {
      select.append(makeOption(status, capitalize(status)));
    });
    select.value = order.status;
    select.addEventListener("change", function () {
      changeStatus(order.number, select.value);
      badge.textContent = select.value;
      badge.className = "badge badge-" + select.value;
    });

    const row = document.createElement("li");
    row.append(who, total, badge, select, makeOrderDetails(order));
    orderList.append(row);
  });
}


// ---------- Inventory: the list ----------

function toggleActive(id, active) {
  const products = getProducts();
  products.forEach(function (product) {
    if (product.id === id) {
      product.active = active;
    }
  });
  saveData("verde-products", products);
}

// The orders keep their own copy of the title and price, so they don't change.
function deleteProduct(product) {
  if (!confirm("Delete \"" + product.title + "\" permanently? This can't be undone.")) {
    return;
  }
  saveData("verde-products", getProducts().filter(function (item) {
    return item.id !== product.id;
  }));
  if (editedId === product.id) {
    closeForm();
  }
  showProducts();
  showNotice(product.title + " was deleted.");
}

function showProducts() {
  const products = getProducts();
  document.getElementById("products-empty").hidden = products.length > 0;
  productList.hidden = products.length === 0;
  productList.innerHTML = "";

  products.forEach(function (product) {
    const image = document.createElement("img");
    image.src = product.image;
    image.alt = "";

    const stockText = product.stock.map(function (entry) {
      return entry.size + ": " + entry.quantity;
    }).join(" · ");
    const info = document.createElement("div");
    info.className = "product-info";
    info.append(makeElement("h2", product.title), makeElement("p", stockText));

    const price = makeElement("span", "€" + product.price);
    price.className = "price";

    // The switch shows or hides the piece in the shop, without deleting it.
    const active = document.createElement("input");
    active.type = "checkbox";
    active.className = "switch";
    active.checked = product.active;
    active.setAttribute("aria-label", "Show " + product.title + " in the shop");
    active.addEventListener("change", function () {
      toggleActive(product.id, active.checked);
      showNotice(product.title + (active.checked ? " is shown in the shop." : " is hidden from the shop."));
    });
    const activeLabel = document.createElement("label");
    activeLabel.className = "switch-label";
    activeLabel.append(active, "In shop");

    const remove = makeButton("Delete", "Delete " + product.title, function () {
      deleteProduct(product);
    });
    remove.classList.add("danger");

    const row = document.createElement("li");
    row.append(
      image,
      info,
      price,
      activeLabel,
      makeButton("Edit", "Edit " + product.title, function () {
        openForm(product);
      }),
      remove
    );
    productList.append(row);
  });
}


// ---------- Inventory: the form ----------

function addSizeRow(size, quantity) {
  const sizeInput = document.createElement("input");
  sizeInput.type = "text";
  sizeInput.className = "size-name";
  sizeInput.placeholder = "e.g. M";
  sizeInput.value = size;
  sizeInput.setAttribute("aria-label", "Size");

  const quantityInput = document.createElement("input");
  quantityInput.type = "number";
  quantityInput.className = "size-quantity";
  quantityInput.min = 0;
  quantityInput.step = 1;
  quantityInput.required = true;
  quantityInput.value = quantity;
  quantityInput.setAttribute("aria-label", "Pieces in stock");

  const row = document.createElement("div");
  row.className = "size-row";
  row.append(sizeInput, quantityInput, makeButton("×", "Remove this size", function () {
    row.remove();
    document.getElementById("add-size").focus();
  }));
  sizeRows.append(row);
  return sizeInput;
}

function showPreview() {
  const path = imageInput.value.trim();
  showError(imageInput, "");
  imagePreview.hidden = path === "";
  if (path !== "") {
    imagePreview.src = path;
  }
}

// Opens the form. Without a product it is empty, for a new piece.
function openForm(product) {
  const isNew = product === undefined;
  editedId = isNew ? null : product.id;
  productForm.reset();
  productForm.querySelectorAll(".invalid").forEach(function (input) {
    showError(input, "");
  });
  document.getElementById("sizes-error").textContent = "";
  sizeRows.innerHTML = "";

  document.getElementById("form-title").textContent = isNew ? "New piece" : "Edit " + product.title;
  document.getElementById("save-product").textContent = isNew ? "Create piece" : "Save changes";

  if (isNew) {
    addSizeRow("", 0);
  } else {
    document.getElementById("title").value = product.title;
    document.getElementById("price").value = product.price;
    document.getElementById("category").value = product.category;
    document.getElementById("description").value = product.description;
    document.getElementById("material").value = product.material;
    document.getElementById("alt").value = product.alt;
    document.getElementById("active").checked = product.active;
    imageInput.value = product.image;
    product.stock.forEach(function (entry) {
      addSizeRow(entry.size, entry.quantity);
    });
  }
  showPreview();

  productForm.hidden = false;
  newProductButton.hidden = true;
  // Waits a moment, because the inventory may still be opening.
  setTimeout(function () {
    productForm.scrollIntoView();
    document.getElementById("title").focus();
  }, 50);
}

function closeForm() {
  productForm.hidden = true;
  newProductButton.hidden = false;
  editedId = null;
}

// The titles must be different, because the cart and the wishlist find pieces by title.
function checkTitle(input) {
  if (!checkLength(input, 3, "The title must have at least 3 characters.")) {
    return false;
  }
  const title = input.value.trim().toLowerCase();
  const exists = getProducts().some(function (product) {
    return product.title.toLowerCase() === title && product.id !== editedId;
  });
  showError(input, exists ? "Another piece already has this title." : "");
  return !exists;
}

// Reads the size rows: [{ size, quantity }, ...]
function readSizes() {
  const stock = [];
  sizeRows.querySelectorAll(".size-row").forEach(function (row) {
    stock.push({
      size: row.querySelector(".size-name").value.trim(),
      quantity: Number(row.querySelector(".size-quantity").value)
    });
  });
  return stock;
}

// Returns the error text, or "" when the sizes are fine.
function findSizeError(stock) {
  if (stock.length === 0) {
    return "Add at least one size.";
  }
  const names = stock.map(function (entry) {
    return entry.size.toLowerCase();
  });
  if (names.includes("")) {
    return "Every size needs a name, e.g. M or One size.";
  }
  // The shop keeps the sizes as "XS, S, M", so a comma would split one in two.
  if (names.join("").includes(",")) {
    return "A size can't contain a comma.";
  }
  if (new Set(names).size < names.length) {
    return "The same size is written twice.";
  }
  return "";
}

// "Moss Coat" becomes "moss-coat". A number is added if the id is already used.
function makeId(title, products) {
  const base = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "piece";
  let id = base;
  let number = 2;
  while (products.some(function (product) { return product.id === id; })) {
    id = base + "-" + number;
    number++;
  }
  return id;
}

// The wishlist and the cart have their own copy of the piece, so they are updated too.
function updateSavedCopies(oldTitle, product) {
  const wishlist = getWishlist().map(function (item) {
    if (item.title !== oldTitle) {
      return item;
    }
    return {
      title: product.title,
      price: product.price,
      image: product.image,
      alt: product.alt,
      category: product.category,
      description: product.description,
      material: product.material,
      sizes: product.stock.map(function (entry) { return entry.size; })
    };
  });
  saveData("verde-wishlist", wishlist);

  const cart = getCart();
  cart.forEach(function (item) {
    if (item.title === oldTitle) {
      item.title = product.title;
      item.price = product.price;
      item.image = product.image;
    }
  });
  saveData("verde-basket", cart);
}

function saveProduct(event) {
  event.preventDefault();

  const titleInput = document.getElementById("title");
  const stock = readSizes();
  const sizeError = findSizeError(stock);
  document.getElementById("sizes-error").textContent = sizeError;

  const titleOk = checkTitle(titleInput);
  const imageOk = checkLength(imageInput, 1, "Write the path of the photo.");

  if (!titleOk || !imageOk) {
    focusFirstError(productForm);
    return;
  }
  if (sizeError !== "") {
    document.getElementById("add-size").focus();
    return;
  }

  const products = getProducts();
  const product = {
    id: editedId === null ? makeId(titleInput.value.trim(), products) : editedId,
    title: titleInput.value.trim(),
    price: Number(document.getElementById("price").value),
    category: document.getElementById("category").value,
    image: imageInput.value.trim(),
    alt: document.getElementById("alt").value.trim(),
    description: document.getElementById("description").value.trim(),
    material: document.getElementById("material").value.trim(),
    active: document.getElementById("active").checked,
    stock: stock
  };

  const index = products.findIndex(function (item) {
    return item.id === product.id;
  });
  if (index === -1) {
    products.push(product);
  } else {
    updateSavedCopies(products[index].title, product);
    products[index] = product;
  }

  saveData("verde-products", products);
  closeForm();
  showProducts();
  newProductButton.focus();
  showNotice(product.title + " was saved.");
}


// ---------- Start ----------

function startAdmin() {
  const admin = getUser();
  document.getElementById("admin-name").textContent = admin.name;
  document.getElementById("admin-letter").textContent = admin.name[0].toUpperCase();

  STATUSES.forEach(function (status) {
    statusFilter.append(makeOption(status, capitalize(status)));
  });

  statusFilter.addEventListener("change", showOrders);
  newProductButton.addEventListener("click", function () { openForm(); });
  productForm.addEventListener("submit", saveProduct);
  imageInput.addEventListener("input", showPreview);
  imagePreview.addEventListener("error", function () {
    imagePreview.hidden = true;
    document.getElementById("image-error").textContent = "This photo was not found.";
  });
  document.getElementById("cancel-product").addEventListener("click", function () {
    closeForm();
    newProductButton.focus();
  });
  document.getElementById("add-size").addEventListener("click", function () {
    addSizeRow("", 0).focus();
  });
  document.getElementById("logout").addEventListener("click", function () {
    saveData("verde-account", null);
    location.href = "index.html";
  });

  window.addEventListener("hashchange", showSection);
  document.getElementById("admin").hidden = false;
  showSection();
}

// Only the admin can stay on this page.
if (isAdmin()) {
  startAdmin();
} else {
  location.replace(getUser() === null ? "login.html" : "index.html");
}
