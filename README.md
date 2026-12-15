# IPI Akademija - Web programiranje, Projekat 1

Studentski projekat iz predmeta **Web programiranje** (IPI Akademija, 2026/2027). Aplikacija se sastoji od početne stranice i šest interaktivnih stranica koje se otvaraju unutar jedinstvenog IPI Akademija "frameworka" (zajednički header, meni i stil). 

 Autor: Mersad Džuzdanović

---

## Sadržaj

1. [Tehnologije](#tehnologije)
2. [Struktura projekta](#struktura-projekta)
3. [Setup (pokretanje)](#setup-pokretanje)
4. [Stranice i funkcije](#stranice-i-funkcije)
5. [Akvarijum - detaljno](#akvarijum---detaljno)
6. [Način korištenja akvarija](#način-korištenja-akvarija)
7. [Zajedničke funkcije](#zajedničke-funkcije)
8. [Bonus funkcionalnosti](#bonus-funkcionalnosti)
9. [Izvori resursa](#izvori-resursa)

---

## Tehnologije

- HTML5, CSS3, JavaScript (ES6+), bez frameworka (React, Vue, Angular, Bootstrap se ne koriste)
- Retro / pixel stil stranica, zajednički za cijeli projekat (`css/retro.css`)
- Male biblioteke za izvoz: **html2canvas** (PNG) i **jsPDF** (PDF)
- `localStorage` za pamćenje stanja
- Web Audio / HTML Audio za zvučni efekat

## Struktura projekta

```
ipi-akademija/
├── index.html            # početna stranica i "okvir" (header, meni, učitavanje stranica)
├── README.md
├── assets/
│   └── sounds/
│       └── patrik.mp3    # zvučni efekat (Patrik izlazi iz kuće)
├── css/
│   ├── shared.css        # zajednički stil (buttoni, pop-up, export)
│   ├── retro.css         # retro tema cijelog projekta
│   └── akvarijum.css     # stil stranice Akvarijum
├── js/
│   ├── shared.js         # zajedničko: PNG, PDF i "Pošalji mailom"
│   └── akvarijum.js      # logika stranice Akvarijum
└── pages/
    ├── akvarijum.html
    └── ...               # ostale stranice (Bingo, Kviz, Whiteboard, Visual Board, Kanban)
```

## Setup (pokretanje)

Projekat ne treba instalaciju ni server.

1. Kloniraj repozitorij ili preuzmi ZIP (Code > Download ZIP) i raspakuj ga:
   ```bash
   git clone <link-na-repozitorij>
   ```
2. Otvori `index.html` dvoklikom u pregledniku (Chrome, Edge ili Firefox).
3. Stranice se biraju iz menija, a Akvarijum je u submeniju **Student Fun Zone**.


## Stranice i funkcije

Sve stranice su u submeniju **Student Fun Zone** i otvaraju se unutar IPI Akademija stranice (ne kao zasebne).

| Stranica | Opis |
|---|---|
| Početna | Uvodna stranica projekta u retro stilu |
| Bingo | Igra bingo (auditorna vježba 6) |
| Kviz | Kviz s pitanjima (auditorna vježba 6) |
| Whiteboard | Crtanje olovkom i brisanje gumicom, vlastiti kursori olovke i gumice |
| Visual Board | Ploča sa elementima koji se dodaju i premještaju |
| Kanban | Kanban ploča (kolone i kartice), prilagođena laboratorijskoj vježbi |
| Akvarijum | Interaktivni akvarijum (opis ispod) |

Whiteboard, Visual Board, Kanban i Akvarijum imaju dugmad **Snimi kao PDF** i **Pošalji mailom**.

## Akvarijum - detaljno

**Ribe (6 vrsta, svaka u svojoj zoni staništa):**

| Zona | Vrste |
|---|---|
| Površina | Žuta leptirica, Plavi kirurg |
| Sredina | Klaun riba, Zebrasta riba |
| Dno | Zeleni anđeo, Napuhača |

**Biljke (3):** morska trava, alga, koral
**Dekoracije (3):** školjka, morska zvijezda, kamenje
**Pijesak** na dnu akvarija (SVG s zrncima pijeska).

**Upravljanje elementima:**
- dodavanje klikom na dugme u prozoru "Ribe" ili "Biljke i dekoracije"
- klik na element ga označava
- brisanje elemenata (dvoklik na element ili dugmad na postolju akvarija)

**Dugmad na postolju akvarija:**

| Dugme | Funkcija |
|---|---|
| Crveno | Pali i gasi svjetlo u akvariju |
| Plavo | Mijenja vodu: čista plava / prljava zeleno-smeđa |
| Zeleno | Hrani ribe: pada 6 crvića, ribe plivaju do njih i pojedu ih |
| Narandžasto | Uključuje i isključuje pumpu koja stvara mjehuriće |

**Patrikova kuća:** u donjem lijevom uglu je kamen. Klik ga podigne za 90 stepeni, ispod je rupa u pijesku, Patrik izađe i maše uz zvučni efekat. Ponovni klik zatvara kuću i Patrik nestaje.

## Način korištenja akvarija

1. Iz prozora **Ribe** izaberi ribu. Svaka se pojavi u zoni kojoj pripada.
2. Iz prozora **Biljke i dekoracije** dodaj biljke i dekoracije, koje se postave na pijesak.
3. Element ukloniš dvoklikom na njega (ili dugmadima za brisanje na postolju).
4. Plavim dugmetom mijenjaš boju vode, crvenim gasiš ili pališ svjetlo.
5. Zelenim dugmetom nahrani ribe, narandžastim uključi pumpu s mjehurićima.
6. Klikni na Patrikovu kuću da se otvori.
7. Akvarijum izvezi dugmadima **Snimi kao PNG**, **Snimi kao PDF** ili ga pošalji dugmetom **Pošalji mailom**.

## Zajedničke funkcije

Smještene su u `css/shared.css` i `js/shared.js`, a koriste ih sve četiri stranice (Whiteboard, Visual Board, Kanban, Akvarijum).

- **Snimi kao PNG** (Akvarijum): snima sadržaj akvarija pomoću html2canvas.
- **Snimi kao PDF**: generiše PDF dokument pomoću jsPDF.
- **Pošalji mailom** (mailto metoda): otvara pop-up s poljem za unos e-maila i dugmadima "Pošalji" i "Poništi". Pop-up je preuzet sa Kanban stranice. Za Akvarijum se u tekst maila upisuje sažetak (npr. stanje vode i broj elemenata).

## Bonus funkcionalnosti

- **Zone staništa:** svaka riba pripada svojoj zoni (površina, sredina, dno).
- **Animacije:** blago plutanje riba u mjestu, plivanje riba prema hrani, mjehurići iz pumpe.
- **Hranjenje riba:** crvići tonu, ribe ih jedu.
- **localStorage:** pamte se svjetlo, boja vode, pumpa i stanje Patrikove kuće.
- **Vlastiti prijedlog:** Patrikova kuća s animacijom otvaranja kamena i zvukom, pumpa za mjehuriće i paljenje i gašenje svjetla.

## Izvori resursa

- **Ribe, biljke, dekoracije, pijesak, Patrik i njegova kuća:** vlastiti SVG crteži izrađeni u kodu, inspirisani crtanim stilom.
- **Zvučni efekat** `assets/sounds/patrik.mp3`: [https://www.myinstants.com/en/instant/no-this-is-patrick/].
- **Biblioteke:** [html2canvas](https://html2canvas.hertzen.com/) i [jsPDF](https://github.com/parallax/jsPDF) (MIT licenca).
- **Laboratorijske i auditorne vježbe** (Bingo, Kviz, Whiteboard, Visual Board, Kanban): materijali predmeta Web programiranje, IPI Akademija.

Pomoć pri izradi: AI asistent Perplexity (prijedlozi koda i objašnjenja), uz samostalno testiranje i prilagođavanje." Tako je navedeno i na GitHubu.

---

