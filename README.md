# Fuad & Semiah — Walimah & Nikah Invitation

A single-page animated wedding invitation (`index.html`, no build step).

Live page: https://abumraj.github.io/semiah-fuad/

## Personalised guest links

The invited guest's name is read from the end of the link, after `#`:

- `https://abumraj.github.io/semiah-fuad/` → "Dear AbumRaj"
- `https://abumraj.github.io/semiah-fuad/#Samiah` → "Dear Samiah"
- `https://abumraj.github.io/semiah-fuad/#Aisha%20Bello` → "Dear Aisha Bello"

Guests can also change the name on the opening envelope screen.

## Editing

Event details, names, dates, venue and contacts are plain text in `index.html`.
The wedding date used by the countdown is set in the `START` / `END` constants near the bottom of the file.
