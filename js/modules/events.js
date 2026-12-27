/*drag 5 */
/**
 * Namnet på applikationens händelser
 */
export const EVENTS = { FORM_CHANGED: "form:changed" };

/**
 *
 */
export function emit(name, detail) {
  document.dispatchEvent(new CustomEvent(name, { detail }));
}
