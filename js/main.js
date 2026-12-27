import { loadApplications, submitApplication } from "./modules/controller.js";
import { EVENTS } from "./modules/events.js";
import { renderForm } from "./modules/render.js";

const applicationForm = document.querySelector("#application-form");

/**
 * En lista med vilka etiketter (submit-form) som
 * hör ihop med funktioner (submitApplication)
 */
const actions = {
  "submit-form": submitApplication,
  "show-applications": loadApplications,
};

/**
 * Denna funktion körs när formulär skickas. Tar det
 * nyaste formuläret, och finns inget så avslutar
 * den processen.
 * dataset.jsAction läser från submit-form (data-js-action)
 * preventDefault stoppar omladdning av sidan.
 * Sedan kör den submitApplication.
 */
document.addEventListener("submit", (event) => {
  const form = event.target.closest("form[data-js-action]");
  if (!form) return;

  const actionName = form.dataset.jsAction;
  if (typeof actions[actionName] === "function") {
    event.preventDefault();
    actions[actionName](form);
  }
});

/**
 * Anropet från state och event när formuläret skickats
 * Formuläret ritas om och blir blankt!
 */
document.addEventListener(EVENTS.FORM_CHANGED, (event) => {
  renderForm(applicationForm, event.detail);
});

/*Till knappen som kopierar IP-adressen*/
const ipButton = document.querySelector(".server-card__text--adress");

ipButton?.addEventListener("click", async () => {
  await navigator.clipboard.writeText(ipButton.dataset.ip);
  ipButton.title = "Adress kopierad";
  setTimeout(() => (ipButton.title = "Kopiera adress"), 2000);
});

/*Markerar aktiv länk när man scrollar*/
const links = document.querySelectorAll('.main-nav__link[href^="#"]');
const targets = [...document.querySelectorAll("article[id]")];

window.addEventListener(
  "scroll",
  () => {
    const current = targets.findLast(
      (el) => el.getBoundingClientRect().top <= 160
    );
    if (!current) return;

    links.forEach((link) => {
      const active = link.getAttribute("href") === `#${current.id}`;
      link.classList.toggle("main-nav__link--active", active);
    });
  },
);
