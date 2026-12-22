// Sign in with email and password. The account decides which page opens:
// admin.html, delivery.html or profile.html.
// New customers can create an account with the button under the form.

const loginForm = document.getElementById("login-form");
const newFields = document.getElementById("new-account-fields");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

// Only a demonstration: these passwords can be read by anyone who opens this file.
// A real shop would check them on a server.
const STAFF_ACCOUNTS = [
  { name: "Admin", email: ADMIN_EMAIL, password: "admin12345" },
  { name: "Courier", email: COURIER_EMAIL, password: "delivery12345" }
];

let isNewAccount = false; // true while the form creates an account

// Customers are saved without the password.
function getCustomers() { return loadData("verde-customers", []); }

function findByEmail(accounts, email) {
  return accounts.find(function (account) {
    return account.email.toLowerCase() === email.toLowerCase();
  });
}

function openStartPage() {
  if (isAdmin()) {
    location.replace("admin.html");
  } else if (isCourier()) {
    location.replace("delivery.html");
  } else {
    location.replace("profile.html");
  }
}

function signIn(account) {
  saveData("verde-account", { name: account.name, email: account.email, city: account.city || "" });
  openStartPage();
}

// Changes the form between "Sign in" and "Create account".
function showForm(isNew) {
  isNewAccount = isNew;
  newFields.hidden = !isNew;
  newFields.disabled = !isNew; // the browser doesn't check disabled fields
  document.getElementById("submit").textContent = isNew ? "Create account" : "Sign in";
  document.getElementById("change-text").textContent = isNew ? "Already have an account?" : "New here?";
  document.getElementById("change-form").textContent = isNew ? "Sign in" : "Create an account";
  loginForm.querySelectorAll(".invalid").forEach(function (input) {
    showError(input, "");
  });
}

function checkSignIn() {
  const email = emailInput.value.trim();
  const staff = findByEmail(STAFF_ACCOUNTS, email);
  const account = staff || findByEmail(getCustomers(), email);

  showError(emailInput, account === undefined ? "There is no account with this email. Create one first." : "");
  const passwordOk = staff === undefined || staff.password === passwordInput.value;
  showError(passwordInput, passwordOk ? "" : "The password is not correct.");

  if (account === undefined || !passwordOk) {
    focusFirstError(loginForm);
    return;
  }
  signIn(account);
}

function createAccount() {
  const nameInput = document.getElementById("name");
  const email = emailInput.value.trim();
  const customers = getCustomers();

  const nameOk = checkLength(nameInput, 3, "The name must have at least 3 characters.");
  const passwordOk = checkLength(passwordInput, 6, "The password must have at least 6 characters.");
  const exists = findByEmail(STAFF_ACCOUNTS.concat(customers), email) !== undefined;
  showError(emailInput, exists ? "This email already has an account." : "");

  if (!nameOk || !passwordOk || exists) {
    focusFirstError(loginForm);
    return;
  }

  const customer = { name: nameInput.value.trim(), email: email, city: document.getElementById("city").value };
  customers.push(customer);
  saveData("verde-customers", customers);
  signIn(customer);
}

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  if (isNewAccount) {
    createAccount();
  } else {
    checkSignIn();
  }
});

document.getElementById("change-form").addEventListener("click", function () {
  showForm(!isNewAccount);
});

if (getUser() !== null) {
  openStartPage();
}
