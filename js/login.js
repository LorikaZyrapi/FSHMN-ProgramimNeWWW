// The login is a demonstration: only the name, email and city are saved, never the password.

const loginForm = document.getElementById("login-form");

if (getUser() !== null) {
  location.replace("profile.html");
}

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const nameInput = document.getElementById("name");
  const passwordInput = document.getElementById("password");

  const nameOk = checkLength(nameInput, 3, "The name must have at least 3 characters.");
  const passwordOk = checkLength(passwordInput, 6, "The password must have at least 6 characters.");

  if (!nameOk || !passwordOk) {
    focusFirstError(loginForm);
    return;
  }

  saveData("verde-account", {
    name: nameInput.value.trim(),
    email: document.getElementById("email").value,
    city: document.getElementById("city").value
  });
  location.href = "profile.html";
});
