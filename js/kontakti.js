// Formulari i kontaktit. checkLength dhe focusFirstError janë te script.js.

const contactForm = document.getElementById("contact-form");
const confirmation = document.getElementById("confirmation");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault(); // ndalon dërgimin real
  confirmation.hidden = true;

  const nameInput = document.getElementById("name");
  const messageInput = document.getElementById("message");

  const nameOk = checkLength(nameInput, 3, "Emri duhet të ketë të paktën 3 karaktere.");
  const messageOk = checkLength(messageInput, 10, "Mesazhi duhet të ketë të paktën 10 karaktere.");

  if (!nameOk || !messageOk) {
    focusFirstError(contactForm);
    return;
  }

  confirmation.textContent =
    "Faleminderit, " + nameInput.value.trim() + "! " +
    "Arsyeja: " + document.getElementById("topic").value + ". " +
    "Email: " + document.getElementById("email").value + ". " +
    "Ky është vetëm demonstrim: mesazhi nuk u dërgua dhe nuk u ruajt askund.";
  confirmation.hidden = false;
  contactForm.reset();
});
