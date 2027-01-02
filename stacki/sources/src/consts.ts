/** Site name. Appended to every page title and used as `og:site_name`. */
export const SITE_NAME = "Alkemy Digital";
/** Fallback meta description for pages that don't set their own. */
export const SITE_DESCRIPTION =
  "Assistant téléphonique pour les entreprises du bâtiment : il décroche quand vous ne pouvez pas, note la demande et vous l'envoie. Vous validez.";
/** Canonical origin. Resolves canonical URLs, social images, and the sitemap. */
export const SITE_URL = "https://alkemydigital.fr";
/** BCP 47 locale tag used to format dates and numbers. */
export const SITE_LOCALE = "fr-FR";
/** Routes excluded from search and the sitemap. Surrounding slashes are ignored. */
export const NOINDEX_ROUTES: string[] = [
  "/404",
  "/accueil-v7",
  "/conseil-strategie-ia",
  "/example-components",
];
/** Contact address. */
export const CONTACT_EMAIL = "contact@alkemydigital.fr";
/** Alexia's live demo. */
export const DEMO_URL = "https://voice.alkemydigital.fr/client/?src=site";
/** Offers page. Change here when the final address is set. */
export const OFFERS_URL = "/Offres";
/** Consulting page. */
export const ADVICE_URL = "/conseil-strategie-ia";
/** Address of the page that holds `#calcul` and `#demo`. Set to `/` once it replaces the home page. */
export const HOME_URL = "/accueil-v7";
/** Consulting topics, in order. Used by the checklist and the booking form. */
export const SUJETS_CONSEIL: string[] = [
  "Faire le point : où l'IA peut aider, où elle n'apporte rien",
  "Relire un devis ou une proposition d'IA déjà reçus",
  "Les données : ce qui peut partir, ce qui doit rester",
  "Louer, acheter ou faire construire",
  "Choisir ses modèles d'IA et ses fournisseurs",
  "Par quoi commencer, et quoi mesurer",
  "Tirer davantage de vos outils actuels",
];
