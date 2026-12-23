# Hearth & Flow — website preview

Static site for Hearth & Flow, an Aufguss sauna and cold plunge experience on the shores of Lake Michigan.

- `index.html`: the site (no build step, plain HTML/CSS/JS)
- `logos.html`: logo systems presentation (E Emblem, F Flowing) with downloads
- `assets/logos/`: SVG logo files used by the pages
- `assets/downloads/`: zipped EPS / PDF / SVG / PNG files for each concept
- `assets/logos.js`: logo concept list and the default concept

## Before launch

- Pick the logo: set `DEFAULT` in `assets/logos.js` and delete the `.review` switcher block from `index.html`.
- Booking: set `BOOKING_EMAIL` in `index.html`, or connect the form to a form service or ticketing platform.
- Replace the sample prices and session lengths in the `tickets` list in `index.html`.

The logo files are generated from source in `../Artwork/logo_source` (`python systems.py`, then `python export_to_site.py`).

## Photos
`assets/photos/` holds two temporary stock photos from Wikimedia Commons (CC BY-SA 4.0, listed in `credits.json`).
They must stay credited (footer) while used. Replace them with the business's own photos before launch,
then remove the credits line in `index.html`.
