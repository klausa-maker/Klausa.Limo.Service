# Klausa Limo Service — radne napomene

## Stilske preference za sav tekst (sva 3 jezika: EN, SR, RU)

**NIKAD ne koristi em dash (—).** Long crta zvuči AI-jevski. Umesto njega koristi:
- tačku i novu rečenicu (najčešće)
- zarez ako je nabrajanje ili kratka pauza
- dvotačku ako je definicija/objašnjenje
- zagradu ako je dodatna informacija

Ovo važi za sav tekst koji ide u UI: hero, meta tagove, opise sekcija, footer, podnaslove, sve. Važi za sve buduće tekstove na ovom projektu (i, ako moguće, na ostalim Mario projektima).

## Druge preference

- Cene su u EUR (€).
- Aerodromski transfer = €35 (ne menjati bez izričite potvrde).
- U sekciji "Fleet" ne prikazivati boje vozila (samo naziv + opis).
- Sajt podržava EN (default), SR (latinica), RU. Switcher u headeru.
- LocalStorage ključ za jezik: `klausa.lang`.
- Em-dash izuzetak: dozvoljeno samo u TS/JS code komentarima (npr. u `vite.config.ts`, `server.ts`) jer ih korisnik ne vidi.

## Tehnički stack (za referencu pri budućim izmenama)

- TanStack Start + TanStack Router (TypeScript).
- Tailwind v4 + shadcn/ui komponente u `src/components/ui/`.
- Gold + dark luxury paleta definisana u `src/styles.css` (oklch).
- Asset import preko `@/assets/*.jpg` (Vite alias).
- i18n: `src/lib/translations.ts` + `src/lib/i18n.tsx` + `src/components/LanguageSwitcher.tsx`.

## Standalone preview

Fajl `limoKlausa.html` u korenu projekta je samostalan HTML pregled (otvara se dvoklikom). Pri promenama u React izvoru, treba ručno ažurirati i njega — koristi iste tekstove i strukture.

## Ideje za buducnost (sacuvane, nisu implementirane)

### Premium vizit karte (NFC metalne kartice) — diskutovano 15.05.2026.

Mario razmatra metalne vizit karte sa NFC cipom za premium klijente. Kad klijent prisloni telefon, otvara se sajt sa formom za rezervaciju i automatski primenjenim popustom od 10%.

Trigger fraza: kada Mario spomene "Premium vizit karte" ili "NFC kartice", podseti se ovog konteksta.

Hardverski deo:
- Metalne NFC kartice su standardan proizvod (Mobilo, Linq, V1CE, Popl, ili lokalna stamparija u Beogradu).
- Cena: 8 do 25 EUR po komadu.
- Metal blokira radio signal, pa se cip stavlja u izrez na poleđini ili koristi "on-metal" tag sa feritnim slojem.
- Cip je reprogramabilan, link nije zauvek zakljucan.

Tok skeniranja:
- Na cip se upise URL tipa `https://klausa.rs/book?promo=PREMIUM10&ref=card`.
- iOS 11+ i svi noviji Androidi citaju nativno (bez aplikacije).
- Sajt cita `?promo=` parametar i automatski primenjuje popust + prikazuje banner "Premium klijent, popust 10% primenjen".

Sta treba dodati na sajt (kad krenemo sa implementacijom):
- Stranica `/book` (ili modal) sa formom: datum, vreme, polazak, destinacija, broj putnika, ime, telefon.
- Logika za citanje `?promo=` parametra i primenu popusta.
- Backend ili integracija za prijem rezervacija (email, WhatsApp, Telegram bot, Cal.com).
- Baza validnih promo kodova (PREMIUM10, VIP15, itd.) da se ne moze pogoditi.
- Opciono: jedinstveni kod po kartici (umesto jedan za sve), pa se vidi koji klijent rezervise.

Faze:
1. MVP: jedan URL + promo parametar + prosta forma sa emailom/WhatsAppom.
2. Sledeca faza: kalendar dostupnosti vozila, online placanje (Stripe ili lokalni procesor), automatska potvrda, evidencija premium klijenata.

Otvorena pitanja za Maria pre implementacije:
- Jedan promo kod za sve kartice, ili jedinstveni po klijentu?
- Kako rezervacija stize do Maria: email, WhatsApp, oba?
- Sta sve forma treba da pita?
- Da li popust vazi samo za prvu voznju ili trajno za premium klijente?
