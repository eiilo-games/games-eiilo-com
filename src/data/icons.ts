// The icons of this site. <Icon name="..." /> draws one, and
// src/scripts/components.js registers them all with empty-tortilla.
import logo from "../assets/logo-eiilo.svg?raw";
import { iconFrom, type Icon } from "./svg";

export const icons: Record<string, Icon> = {
  // The eiilo logo in the top bar. (src/assets/logo.svg is the eiilo games
  // logo, drawn in 3D in the hero.)
  logo: iconFrom(logo),
  // The way down from the hero.
  down: {
    width: 24,
    height: 24,
    body: '<path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  // Pause and play, on the hero's button.
  pause: { width: 24, height: 24, body: '<path fill="currentColor" d="M6 4.5h4v15H6zM14 4.5h4v15h-4z"/>' },
  play: { width: 24, height: 24, body: '<path fill="currentColor" d="M7 4l13 8-13 8z"/>' },
  // Next to the name of a game that has a website.
  visit: { width: 24, height: 24, body: '<path d="M7.5 16.5l9-9M9 7.5h7.5V15"/>' },
  // The stores' marks on the store buttons (from Simple Icons, CC0): the
  // Apple logo, and the Google Play triangle as its four parts, each in its
  // own colour. In one colour the triangle reads as a button that plays
  // something.
  "app-store": {
    width: 24,
    height: 24,
    body: '<path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/>',
  },
  "google-play": {
    width: 24,
    height: 24,
    body: '<path fill="#fbbc04" d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594z"/><path fill="#4285f4" d="M1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924z"/><path fill="#34a853" d="M13.544 10.989l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973z"/><path fill="#ea4335" d="M13.544 13.056l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z"/>',
  },
};
