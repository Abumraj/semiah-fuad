# Fuad & Semiah — Walimah & Nikah Invitation

A single-page animated wedding invitation (`index.html`, no build step).

Live page: https://abumraj.github.io/semiah-fuad/

## Personalised guest links

The invited guest's name is read from the end of the link, after `#`:

- `https://abumraj.github.io/semiah-fuad/` → "Dear AbumRaj"
- `https://abumraj.github.io/semiah-fuad/#Samiah` → "Dear Samiah"
- `https://abumraj.github.io/semiah-fuad/#Aisha%20Bello` → "Dear Aisha Bello"

Guests can also change the name on the opening envelope screen.

## Bridesmaid letters

`bridesmaid.html` is a sealed-envelope letter from Semiah that ends with
"Will you be my bridesmaid?" and a Yes button. The name comes from the link:

- `https://abumraj.github.io/semiah-fuad/bridesmaid.html?name=Ajokemi`
- `https://abumraj.github.io/semiah-fuad/bridesmaid.html?name=Aisha+Bello`

With no name it says "Dear You". Odd characters are removed and the name is
shown as text only. A name listed in `PERSONAL` inside the page gets its own
fuller letter (Ajokemi has one).

`bridesmaid-links.html` makes one link per name: type the names, one per line,
then copy each link or send it on WhatsApp.

The Yes button opens WhatsApp with a ready reply. Put Semiah's number in
`SEMIAH_WHATSAPP` (international format, digits only, e.g. `2348012345678`);
while it is empty, WhatsApp asks the bridesmaid which chat to send it to.

## RSVPs

Replies go to a Google Sheet once `RSVP_ENDPOINT` in `index.html` is set.
Setup steps: `apps-script/README.md`.

## Editing

Event details, names, dates, venue and contacts are plain text in `index.html`.
The wedding date used by the countdown is set in the `START` / `END` constants near the bottom of the file.
