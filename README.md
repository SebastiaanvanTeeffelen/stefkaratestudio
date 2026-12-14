# Stef Karate Studio — website

Gewone statische site (HTML/CSS/JS), geen server of database nodig → gratis hosten, je betaalt alleen het domein bij TransIP.

## Bestanden
- `config.js` — **alles wat je aanpast**: toernooien, prijzen, galerijfoto's, e-mail, PayPal.
- `i18n.js` — teksten in EN / IT / NL.
- `img/thumb` (klein, voor de galerij) en `img/full` (groot, voor de lightbox). Nieuwe foto: zelfde bestandsnaam in beide mappen, en een regel toevoegen in `config.js → gallery`.

## Ingesteld
- `bookingEmail`: stefano.frigo@outlook.com. Boekingen gaan gratis via FormSubmit.co. De **eerste** echte boeking stuurt een activatiemail naar dat adres: één keer op de link klikken, daarna komt alles binnen.
- `paypalMe`: stefkaratestudio. Na het boeken krijgt de klant een knop naar paypal.me/stefkaratestudio/<bedrag>EUR.
- `hero`: welke foto(s) bovenaan staan en hoe (`full`, `split`, `slideshow`). Voorbeelden staan in `hero-opties.html`. Haal die pagina weg vóór je live gaat (hij doet geen kwaad, maar is alleen om te kiezen).
- Logo: `img/logo-white.png` en `img/logo-black.png`, het oude logo met "KARATE STUDIO" in plaats van "PHOTO SPORT".

## Live zetten (gratis, GitHub Pages)
1. Staat al online: repo `SebastiaanvanTeeffelen/stefkaratestudio`, GitHub Pages vanaf branch `main`.
2. Wijzigingen: bestanden aanpassen, committen en pushen; binnen een minuut live.
3. Pas als de DNS hieronder staat: repo → Settings → Pages → Custom domain `stefkaratestudio.com` invullen, daarna *Enforce HTTPS* aanvinken.
4. TransIP → Domein → DNS, zet:

| Naam | Type  | Waarde |
|------|-------|--------|
| @    | A     | 185.199.108.153 |
| @    | A     | 185.199.109.153 |
| @    | A     | 185.199.110.153 |
| @    | A     | 185.199.111.153 |
| www  | CNAME | `<github-gebruikersnaam>.github.io.` |

Haal bestaande A/AAAA-records van TransIP-webhosting op `@` en `www` weg. DNS kan een paar uur duren.

Alternatief: Cloudflare Pages of Netlify (ook gratis, map slepen en klaar).
