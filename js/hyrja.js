// Hyrja është demonstrim: ruhen vetëm emri dhe emaili, kurrë fjalëkalimi.

const loginForm = document.getElementById("login-form");

if (getUser() !== null) {
  location.replace("profili.html");
}

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const nameInput = document.getElementById("name");
  const passwordInput = document.getElementById("password");

  const nameOk = checkLength(nameInput, 3, "Emri duhet të ketë të paktën 3 karaktere.");
  const passwordOk = checkLength(passwordInput, 6, "Fjalëkalimi duhet të ketë të paktën 6 karaktere.");

  if (!nameOk || !passwordOk) {
    focusFirstError(loginForm);
    return;
  }

  saveData("verde-user", {
    name: nameInput.value.trim(),
    email: document.getElementById("email").value
  });
  location.href = "profili.html";
});
