// Products and orders: the data shared by the shop, the checkout, the admin and the delivery page.
// Loaded after script.js. Everything is saved only in the browser, with localStorage.

// The starting products, the same six as the cards in shop.html.
// They are used until the admin (or an order) changes something.
// If you change a card in shop.html by hand, change it here too.
const START_PRODUCTS = [
  {
    id: "verdant-jacket",
    title: "Verdant Jacket",
    price: 210,
    category: "Outerwear",
    image: "images/verdant-jacket.jpg",
    alt: "Green wool jacket with gold buttons",
    description: "Wool jacket with a raised collar, made for cool days.",
    material: "Wool with a cotton lining",
    active: true,
    stock: [
      { size: "XS", quantity: 4 },
      { size: "S", quantity: 8 },
      { size: "M", quantity: 10 },
      { size: "L", quantity: 6 },
      { size: "XL", quantity: 2 }
    ]
  },
  {
    id: "clay-suit",
    title: "Clay Suit",
    price: 240,
    category: "Outerwear",
    image: "images/clay-suit.jpg",
    alt: "Woman wearing a terracotta jacket and pleated skirt",
    description: "Belted jacket and pleated skirt in the color of baked clay.",
    material: "Linen and cotton",
    active: true,
    stock: [
      { size: "XS", quantity: 5 },
      { size: "S", quantity: 7 },
      { size: "M", quantity: 7 },
      { size: "L", quantity: 3 }
    ]
  },
  {
    id: "sand-robe",
    title: "Sand Robe",
    price: 145,
    category: "Knitwear",
    image: "images/sand-robe.jpg",
    alt: "Long beige knitted robe with a belt and two pockets",
    description: "Long knitted robe with a belt and two deep pockets.",
    material: "Soft cotton knit",
    active: true,
    stock: [
      { size: "S/M", quantity: 9 },
      { size: "L/XL", quantity: 6 }
    ]
  },
  {
    id: "forest-bag",
    title: "Forest Bag",
    price: 190,
    category: "Leather",
    image: "images/forest-bag.jpg",
    alt: "Dark green leather handbag",
    description: "Leather handbag with room for a book and a scarf.",
    material: "Vegetable-tanned leather, 32 × 24 × 12 cm",
    active: true,
    stock: [{ size: "One size", quantity: 5 }]
  },
  {
    id: "oak-fay-set",
    title: "Oak Fay Set",
    price: 76,
    category: "Jewellery",
    image: "images/oak-fay-set.jpg",
    alt: "Woven bracelets and earrings with green stones on linen",
    description: "Woven bracelets with a matching pair of earrings.",
    material: "Cotton cord, green stones, gold-tone clasps",
    active: true,
    stock: [{ size: "One size", quantity: 12 }]
  },
  {
    id: "green-stone-pendant",
    title: "Green Stone Pendant",
    price: 54,
    category: "Jewellery",
    image: "images/green-stone-pendant.jpg",
    alt: "Gold chain pendant with a row of green stones",
    description: "Fine chain with a row of raw green stones.",
    material: "Gold-plated chain, raw green stones",
    active: true,
    stock: [
      { size: "40 cm", quantity: 6 },
      { size: "45 cm", quantity: 10 },
      { size: "50 cm", quantity: 3 }
    ]
  }
];

function getProducts() { return loadData("verde-products", START_PRODUCTS); }
function getOrders() { return loadData("verde-orders", []); }


// ---------- Stock ----------

// How many pieces are left in this size.
// 0 when the product was deleted, hidden, or no longer has the size.
function getStock(title, size) {
  const product = getProducts().find(function (item) {
    return item.title === title;
  });
  if (product === undefined || !product.active) {
    return 0;
  }
  // Items saved before the sizes existed have no size, so they are not limited.
  if (!size) {
    return MAX_QUANTITY;
  }
  const entry = product.stock.find(function (item) {
    return item.size === size;
  });
  return entry === undefined ? 0 : entry.quantity;
}

// The most a customer can put in the cart.
function getMaxQuantity(title, size) {
  return Math.min(MAX_QUANTITY, getStock(title, size));
}


// ---------- Orders ----------

// Used by the admin and by the courier.
function setOrderStatus(number, status) {
  const orders = getOrders();
  orders.forEach(function (order) {
    if (order.number === number) {
      order.status = status;
    }
  });
  saveData("verde-orders", orders);
}

// "customer" has: name, email, phone, address, city, payment.
// The order keeps its own copy of the titles and prices,
// so it stays correct even if the product is changed or deleted later.
function placeOrder(customer, cart) {
  const orders = getOrders();
  orders.unshift({
    number: "VRD-" + Date.now().toString(36).toUpperCase(),
    date: new Date().toISOString(),
    status: "pending",
    customer: customer,
    items: cart,
    total: getTotal(cart)
  });
  saveData("verde-orders", orders);

  // The ordered pieces leave the stock.
  const products = getProducts();
  cart.forEach(function (item) {
    products.forEach(function (product) {
      if (product.title === item.title) {
        product.stock.forEach(function (entry) {
          if (entry.size === item.size) {
            entry.quantity -= item.quantity;
          }
        });
      }
    });
  });
  saveData("verde-products", products);
}
