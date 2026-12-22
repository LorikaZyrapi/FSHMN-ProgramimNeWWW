# VERDE: Platformë E-commerce

Projekti përfundimtar, Programimi në WWW 2026.

> Pjesët me **[PLOTËSO]** duhet të plotësohen nga grupi para dorëzimit. Pastaj fshijeni këtë rresht.

## Tema dhe qëllimi

VERDE është një biznes i vogël imagjinar që paraqet veshje dhe aksesorë në ngjyrat e tokës. Website-i i ndihmon vizitorët të njohin idenë e dyqanit, të kërkojnë produkte, të ruajnë të preferuarat në profil dhe të provojnë shportën, porosinë dhe formularin e kontaktit. Hyrja dhe porosia janë vetëm demonstrim.

**Autorët:**

- Lorika Zyrapi
- Liberta Gashi

## Si hapet projekti

1. Shkarkoni ose klononi repository-n.
2. Hapeni `index.html` në shfletues (Chrome, Firefox ose Edge).

Nuk duhet instalim apo server. Fontet ngarkohen nga Google Fonts; pa internet përdoren Georgia dhe Arial.

## Struktura

```text
ProgramimiNeWWW2026_GrVerde/
├── index.html       ballina
├── katalogu.html    kërkimi, produktet, zemrat
├── kontakti.html    formulari i kontaktit
├── hyrja.html       hyrja (demonstrim)
├── profili.html     të preferuarat
├── shporta.html     sasitë dhe totali
├── porosia.html     dërgesa dhe përmbledhja
├── css/style.css
├── js/
│   ├── script.js    funksionet e përbashkëta
│   ├── katalogu.js
│   ├── kontakti.js
│   ├── hyrja.js
│   ├── profili.js
│   ├── shporta.js
│   └── porosia.js
├── images/
└── README.md
```

## Funksionalitetet JavaScript

**A. Kërkimi (`filterCards` te `katalogu.js`)**: gjatë shkrimit krahasohet teksti me titullin e secilës kartelë. Kartelat që nuk përputhen fshihen. Kur nuk ka rezultate shfaqet një mesazh, ndërsa butoni "Shfaq të gjitha" i rikthen kartelat. Kërkimi punon edhe pa ë dhe ç.

**B. Formulari (`kontakti.js`, me `checkLength` te `script.js`)**: përveç validimit të HTML-së, kontrollohet që emri të ketë së paku 3 karaktere dhe mesazhi së paku 10, pas `trim()`. Gabimet shfaqen poshtë fushës. Dërgimi ndalohet me `preventDefault()` dhe në faqe shfaqet një përmbledhje që tregon se është vetëm demonstrim.

**C. Të preferuarat (`toggleFavorite` te `script.js`, `showFavorites` te `profili.js`)**: zemra te kartela e shton ose e heq produktin dhe numëruesi në header përditësohet. Lista shihet në profil, ku produktet mund të hiqen.

**Shtesë jashtë kërkesave:** hyrja, shporta dhe porosia. Emri, emaili, të preferuarat dhe shporta ruhen vetëm në shfletues me `localStorage`. Fjalëkalimi nuk kontrollohet dhe nuk ruhet. Nuk ka pagesa reale.

## Ndarja e punës

| Autori | Puna | Commit-et |
|---|---|---|
| Lorika Zyrapi | [PLOTËSO] | [PLOTËSO: SHA] |
| Liberta Gashi | [PLOTËSO] | [PLOTËSO: SHA] |
| Së bashku | [PLOTËSO] | [PLOTËSO: SHA] |

## Burimet

**Imazhet:** të gjitha janë prerë nga katër imazhe të gjeneruara me AI, me mjetin [PLOTËSO: konfirmoni mjetin, p.sh. Google Gemini]. Skedarët origjinalë përmbajnë shënim origjine (C2PA) nga Google. Licenca/kushtet: [PLOTËSO: kushtet e përdorimit të mjetit].

| Imazhi origjinal | Skedarët në projekt |
|---|---|
| Gruaja në pyll | `hero-pylli.jpg`, `ballina-pylli.jpg`, `xhaketa-pylli.jpg`, `canta-hije.jpg` |
| Kardigani në serrë | `atelieja-sera.jpg`, `kardigani-rera.jpg` |
| Kostumi në ngjyrë terrakote | `kostumi-argjila.jpg` |
| Bizhuteritë mbi liri | `seti-livadhi.jpg`, `varesja-gur.jpg` |

**Dizajni:** emri, ngjyrat, fontet dhe motivi oval janë përshtatur nga projekti i mëparshëm i Lorika Zyrapit, [Verde](https://github.com/Lorika04/Verde) (React dhe Laravel). Kodi i këtij projekti është shkruar nga fillimi në HTML, CSS dhe JavaScript.

**Fontet:** Cormorant Garamond dhe Jost nga Google Fonts (SIL Open Font License).

## Përdorimi i AI-së

- **Mjeti:** Claude (Anthropic).
- **Ku është përdorur:** HTML-ja, CSS-ja, JavaScript-i (përfshirë hyrjen, profilin, shportën dhe porosinë), tekstet dhe ky README; prerja e imazheve. Edhe projekti i mëparshëm Verde është ndërtuar me ndihmën e Claude Code.
- **Imazhet:** të gjeneruara me AI (shih Burimet).
- **Çfarë kemi verifikuar ose ndryshuar ne:** [PLOTËSO: shkruani vetëm atë që keni bërë vërtet, p.sh. testimin në 360 px dhe 1000 px, ndryshimet në tekste ose kod]
