/*drag 3 */
/**
 * Ändra det som syns.
 */
export function renderForm(form, state) {
  form.querySelectorAll("[data-js-error]").forEach((errorElement) => {
    const errorText = state.errors[errorElement.dataset.jsError] ?? "";
    errorElement.textContent = errorText;

    const field = form.querySelector(`[aria-describedby="${errorElement.id}"]`);
    field.setAttribute("aria-invalid", errorText !== "");
  });
  const message = form.querySelector('[data-js-target="form-message"]');
  message.textContent = state.message;
  message.classList.toggle(
    "form-card__message--error",
    state.status === "error",
  );

  const button = form.querySelector('[type="submit"]');
  button.setAttribute("aria-disabled", state.status === "sending");
}

/**
 * Ritar meddelandet och ett kort per anmälan på adminsidan.
 * @param {string} message - Texten under knappen.
 * @param {object[]} applications - Anmälningarna från backend.
 */
export function renderApplications(message, applications) {
  document.querySelector('[data-js-target="admin-message"]').textContent =
    message;

  const list = document.querySelector('[data-js-target="applications"]');
  list.replaceChildren(); // tömmer listan innan den ritas om

  applications.forEach((application) => {
    const card = document.createElement("article");
    card.className = "form-card";

    const heading = document.createElement("h2");
    heading.textContent = application.username;
    card.append(heading);

    const rows = [
      `Skickad: ${application.submitted_at}`,
      `Förnamn: ${application.first_name}`,
      `Ålder: ${application.age}`,
      `E-post: ${application.email}`,
      `Intresse: ${application.playstyle}`,
      `Motivering: ${application.motivation}`,
    ];
    rows.forEach((text) => {
      const row = document.createElement("p");
      row.className = "admin-card__row";
      row.textContent = text;
      card.append(row);
    });

    list.append(card);
  });
}
