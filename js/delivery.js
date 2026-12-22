// Delivery profile: the orders that the courier has to deliver.
// The admin gives an order to the courier by changing its status to "shipped".
// The data functions (getOrders, setOrderStatus) are in products.js.

const cityFilter = document.getElementById("city-filter");

function getOrdersByStatus(status) {
  return getOrders().filter(function (order) {
    return order.status === status;
  });
}

// Only these orders are paid at the door.
function isCash(order) {
  return order.customer.payment === "Cash on delivery";
}

function getCash(orders) {
  let total = 0;
  orders.filter(isCash).forEach(function (order) {
    total += order.total;
  });
  return total;
}

// Moves the order to the other list and shows the page again.
function moveOrder(order, status, text) {
  setOrderStatus(order.number, status);
  showDeliveries();
  document.getElementById("greeting").focus(); // the clicked button is gone
  showNotice("Order " + order.number + " " + text);
}

function makeOrderRow(order) {
  const customer = order.customer;
  const delivered = order.status === "delivered";
  const row = document.createElement("li");

  const who = document.createElement("div");
  who.className = "order-who";
  const phone = makeElement("a", customer.phone);
  phone.href = "tel:" + customer.phone.replace(/[^0-9+]/g, "");
  who.append(
    makeElement("h3", customer.name),
    makeElement("p", customer.address + ", " + customer.city),
    phone,
    makeElement("p", order.number)
  );

  let paymentText = "Nothing to collect";
  if (isCash(order)) {
    paymentText = (delivered ? "Collected €" : "Collect €") + order.total;
  }
  const payment = makeElement("strong", paymentText);
  payment.className = "price";

  const button = delivered
    ? makeButton("Undo", "Undo the delivery of " + order.number, function () {
        moveOrder(order, "shipped", "is back in the list.");
      })
    : makeButton("Mark as delivered", "Mark " + order.number + " as delivered", function () {
        moveOrder(order, "delivered", "was delivered.");
      });

  const items = document.createElement("ul");
  order.items.forEach(function (item) {
    items.append(makeElement("li", item.quantity + " × " + itemName(item)));
  });
  const details = document.createElement("details");
  details.append(makeElement("summary", "Pieces in the package"), items);

  row.append(who, payment, button, details);
  return row;
}

function fillList(id, orders) {
  const list = document.getElementById(id);
  list.innerHTML = "";
  list.hidden = orders.length === 0;
  document.getElementById(id + "-empty").hidden = orders.length > 0;
  orders.forEach(function (order) {
    list.append(makeOrderRow(order));
  });
}

// The filter has only the cities that have something to deliver.
function fillCities(orders) {
  const chosen = cityFilter.value;
  const cities = new Set(orders.map(function (order) {
    return order.customer.city;
  }));

  cityFilter.innerHTML = "";
  const all = makeElement("option", "All cities");
  all.value = "";
  cityFilter.append(all);
  cities.forEach(function (city) {
    cityFilter.append(makeElement("option", city));
  });
  cityFilter.value = cities.has(chosen) ? chosen : "";
}

function showDeliveries() {
  // New orders are saved first, so reverse() puts the oldest at the top.
  const toDeliver = getOrdersByStatus("shipped").reverse();
  const delivered = getOrdersByStatus("delivered");

  document.getElementById("count-to-deliver").textContent = toDeliver.length;
  document.getElementById("count-delivered").textContent = delivered.length;
  document.getElementById("cash-to-collect").textContent = "€" + getCash(toDeliver);

  fillCities(toDeliver);
  fillList("to-deliver", toDeliver.filter(function (order) {
    return cityFilter.value === "" || order.customer.city === cityFilter.value;
  }));
  fillList("delivered", delivered);
}

function startDelivery() {
  document.getElementById("greeting").textContent = "Welcome, " + getUser().name;
  cityFilter.addEventListener("change", showDeliveries);
  document.getElementById("logout").addEventListener("click", function () {
    saveData("verde-account", null);
    location.href = "index.html";
  });
  document.getElementById("delivery").hidden = false;
  showDeliveries();
}

// Only the courier can stay on this page.
if (isCourier()) {
  startDelivery();
} else {
  location.replace(getUser() === null ? "login.html" : "index.html");
}
