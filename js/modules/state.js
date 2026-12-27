/*drag 4 */
import { EVENTS, emit } from "./events.js";
/**
 * Formstate = formulärets minne med grundvärden.
 * Kan ändras tack vare let
 */
let formState = { status: "idle", message: "", errors: {} };

/**
 * getFormState = läser minnet
 */
export function getFormState() {
  return formState;
}

/**
 * setFormState = Byter ut värden i formState
 * emit = Berättar att värden har ändrats, skickar de nya värdena.
 */
export function setFormState(status, message, errors = {}) {
  formState = { status, message, errors };
  emit(EVENTS.FORM_CHANGED, formState);
}
