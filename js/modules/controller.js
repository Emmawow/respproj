/*drag 6 */
import { postJson } from "./api.js";
import { renderApplications } from "./render.js";
import { getFormState, setFormState } from "./state.js";
/**
 * Kontrollerar att formuläret faktiskt
 * kan skickas. Om något redan skickas så
 * avslutas processen för att undvika dubbelklick.
 * Annars blir status "skickar" och texten visas under knappen.
 * FormData samlar formulärdatan, Object.from gör till ett objekt.
 * Gick allt ok töms formuläret och tack visas, annars
 * visas felen.
 */
export async function submitApplication(form) {
  if (getFormState().status === "sending") return;

  setFormState("sending", "Skickar intresseanmälan...");

  try {
    const data = Object.fromEntries(new FormData(form));
    const result = await postJson(form.action, data);

    if (result.ok) {
      form.reset();
      setFormState("success", result.message);
    } else {
      setFormState("error", result.message, result.errors);
      focusFirstError(form);
    }
  } catch {
    setFormState(
      "error",
      "Anmälan kunde inte skickas. Försök igen om en stund.",
    );
  }
}

/**
 * Hoppar över till första fältet som har ett fel med find
 * focus = ställer markören på det fältet
 * ? = Bara om något hittas
 */
function focusFirstError(form) {
  const { errors } = getFormState();
  const firstField = [...form.elements].find((field) => field.name in errors);
  firstField?.focus();
}

/**
 * Hämtar anmälningarna till adminsidan, om lösenordet är rätt.
 * @param {HTMLFormElement} form - Formuläret med lösenordet.
 */
export async function loadApplications(form) {
  renderApplications("Hämtar anmälningar...", []);

  try {
    const data = Object.fromEntries(new FormData(form));
    const result = await postJson(form.action, data);
    renderApplications(result.message, result.applications ?? []);
  } catch {
    renderApplications(
      "Anmälningarna kunde inte hämtas. Försök igen om en stund.",
      [],
    );
  }
}
