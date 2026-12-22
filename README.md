# VERDE: dyqan i vogël imagjinar i modës së ngadaltë

Projekti përfundimtar, Programimi në WWW 2026.

> Pjesët me **[PLOTËSO]** duhet të plotësohen nga grupi para dorëzimit. Pastaj fshijeni këtë rresht.

## Tema dhe qëllimi

VERDE është një biznes i vogël imagjinar që paraqet veshje dhe aksesorë në ngjyrat e tokës. Website-i i ndihmon vizitorët të njohin idenë e dyqanit, të kërkojnë produkte, të ruajnë të preferuarat dhe të provojnë formularin e kontaktit.

**Autorët:**

- Lorika Zyrapi
- [PLOTËSO: emri i partnerit]

## Si hapet projekti

1. Shkarkoni ose klononi repository-n.
2. Hapeni `index.html` në shfletues (Chrome, Firefox ose Edge).

Nuk duhet instalim apo server. Fontet ngarkohen nga Google Fonts; pa internet përdoren Georgia dhe Arial.

## Struktura

```text
ProgramimiNeWWW2026_GrVerde/
├── index.html       ballina
├── katalogu.html    kërkimi, kartelat dhe të preferuarat
├── kontakti.html    formulari
├── css/style.css
├── js/script.js
├── images/
└── README.md
```

## Funksionalitetet JavaScript

**A. Kërkimi (`setupSearch`)**: gjatë shkrimit krahasohet teksti me titullin e secilës kartelë. Kartelat që nuk përputhen fshihen. Kur nuk ka rezultate shfaqet një mesazh, ndërsa butoni "Shfaq të gjitha" i rikthen kartelat. Kërkimi punon edhe pa ë dhe ç.

**B. Formulari (`setupForm`)**: përveç validimit të HTML-së, kontrollohet që emri të ketë së paku 3 karaktere dhe mesazhi së paku 10, pas `trim()`. Gabimet shfaqen poshtë fushës. Dërgimi ndalohet me `preventDefault()` dhe në faqe shfaqet një përmbledhje që tregon se është vetëm demonstrim.

**C. Të preferuarat (`setupFavorites`)**: produktet shtohen dhe hiqen nga kartela ose nga lista, dhe numëruesi përditësohet. Lista nuk ruhet pas rifreskimit të faqes.

## Ndarja e punës

| Autori | Puna | Commit-et |
|---|---|---|
| Lorika Zyrapi | [PLOTËSO] | [PLOTËSO: SHA] |
| [PLOTËSO: partneri] | [PLOTËSO] | [PLOTËSO: SHA] |
| Së bashku | [PLOTËSO] | [PLOTËSO: SHA] |

## Burimet

**Imazhet:** të gjitha janë prerë nga katër imazhe të gjeneruara me AI, me mjetin [PLOTËSO: konfirmoni mjetin, p.sh. Google Gemini]. Skedarët origjinalë përmbajnë shënim origjine (C2PA) nga Google. Licenca/kushtet: [PLOTËSO: kushtet e përdorimit të mjetit].

| Imazhi origjinal | Skedarët në projekt |
|---|---|
| Gruaja në pyll | `ballina-pylli.jpg`, `xhaketa-pylli.jpg`, `canta-hije.jpg` |
| Kardigani në serrë | `atelieja-sera.jpg`, `kardigani-rera.jpg` |
| Kostumi në ngjyrë terrakote | `kostumi-argjila.jpg` |
| Bizhuteritë mbi liri | `seti-livadhi.jpg`, `varesja-gur.jpg` |

**Dizajni:** emri, ngjyrat, fontet dhe motivi oval janë përshtatur nga projekti i mëparshëm i Lorika Zyrapit, [Verde](https://github.com/Lorika04/Verde) (React dhe Laravel). Kodi i këtij projekti është shkruar nga fillimi në HTML, CSS dhe JavaScript.

**Fontet:** Cormorant Garamond dhe Jost nga Google Fonts (SIL Open Font License).

## Përdorimi i AI-së

- **Mjeti:** Claude (Anthropic).
- **Ku është përdorur:** versioni fillestar i HTML-së, CSS-së, JavaScript-it, teksteve dhe i këtij README; prerja e imazheve. Edhe projekti i mëparshëm Verde është ndërtuar me ndihmën e Claude Code.
- **Imazhet:** të gjeneruara me AI (shih Burimet).
- **Çfarë kemi verifikuar ose ndryshuar ne:** [PLOTËSO: shkruani vetëm atë që keni bërë vërtet, p.sh. testimin në 360 px dhe 1000 px, ndryshimet në tekste ose kod]
