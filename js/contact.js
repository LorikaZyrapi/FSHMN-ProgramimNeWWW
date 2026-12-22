// Contact form. checkLength and focusFirstError are in script.js.

const contactForm = document.getElementById("contact-form");
const confirmation = document.getElementById("confirmation");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stops the real submit
  confirmation.hidden = true;

  const nameInput = document.getElementById("name");
  const messageInput = document.getElementById("message");

  const nameOk = checkLength(nameInput, 3, "The name must have at least 3 characters.");
  const messageOk = checkLength(messageInput, 10, "The message must have at least 10 characters.");

  if (!nameOk || !messageOk) {
    focusFirstError(contactForm);
    return;
  }

  confirmation.textContent =
    "Thank you, " + nameInput.value.trim() + "! " +
    "Reason: " + document.getElementById("topic").value + ". " +
    "Email: " + document.getElementById("email").value + ". " +
    "This is only a demonstration: the message was not sent or saved anywhere.";
  confirmation.hidden = false;
  contactForm.reset();
});
