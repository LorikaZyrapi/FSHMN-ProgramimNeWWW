# VERDE: a small slow-fashion shop

Final project, Programimi në WWW 2026.

> The parts marked **[FILL IN]** must be completed by the group before submission. Then delete this line.

## Topic and purpose

VERDE is a small imaginary business that presents clothing and accessories in earth tones. Visitors can learn about the shop, search for pieces, save favorites to a wishlist and try the cart, checkout and contact form. The login and checkout are demonstrations only.

**Authors:**

- Lorika Zyrapi
- Liberta Gashi

## How to open the project

1. Download or clone the repository.
2. Open `index.html` in a browser (Chrome, Brave, Firefox or Edge).

No installation or server is needed. The fonts load from Google Fonts; without internet, Georgia and Arial are used.

## Structure

```text
ProgramimiNeWWW2026_GrVerde/
├── index.html       home page
├── shop.html        search, products, hearts
├── contact.html     contact form
├── login.html       login (demonstration)
├── profile.html     user details
├── wishlist.html    saved pieces
├── cart.html        quantities and total
├── checkout.html    delivery and summary
├── css/style.css
├── js/
│   ├── script.js    shared functions
│   ├── shop.js
│   ├── contact.js
│   ├── login.js
│   ├── profile.js
│   ├── wishlist.js
│   ├── cart.js
│   └── checkout.js
├── images/
└── README.md
```

## JavaScript features

**A. Search (`filterCards` in `shop.js`)**: while typing, the text is compared with the title of each card. Cards that don't match are hidden. A message appears when there are no results, and the "Show all" button brings every card back.

**B. Form (`contact.js`, with `checkLength` in `script.js`)**: besides the HTML validation, the name must have at least 3 characters and the message at least 10, after `trim()`. Errors appear under the field. The real submit is stopped with `preventDefault()`, and the page shows a summary that says it is only a demonstration.

**C. Wishlist (`toggleWishlist` in `script.js`, `showWishlist` in `wishlist.js`)**: the heart on a card adds or removes the product, and the counter in the header updates. The list is shown on `wishlist.html` (the heart in the header), where products can be removed or added to the cart.

**Extras beyond the requirements:** login, cart, checkout and a product details window in the shop and the wishlist (`openDetails` in `script.js`, with a `<dialog>`), where the size is chosen. The same piece in two sizes is kept as two items in the cart. The name, email, city, wishlist and cart are saved only in the browser with `localStorage`. The password is not checked or saved. There are no real payments.

## Division of work

| Author | Work | Commits |
|---|---|---|
| Lorika Zyrapi | [FILL IN] | [FILL IN: SHA] |
| Liberta Gashi | [FILL IN] | [FILL IN: SHA] |
| Together | [FILL IN] | [FILL IN: SHA] |

## Sources

**Images:** AI-generated images, made with Google Gemini and some sourced from Pinterest. The original files contain an origin record (C2PA) from Google. License/terms: [FILL IN: the tool's terms of use].

| Original image | Files in the project |
|---|---|
| Woman in the forest | `verdant-portrait.jpg`, `verdant-jacket.jpg`, `forest-bag.jpg` |
| Robe in the greenhouse | `sand-robe.jpg` |
| Terracotta outfit | `clay-suit.jpg` |
| Jewellery on linen | `oak-fay.jpg`, `oak-fay-set.jpg`, `green-stone-pendant.jpg` |

**Design:** the name, colors, fonts, home page sections and part of the text are adapted from Lorika's earlier project, [Verde](https://github.com/Lorika04/Verde) (React and Laravel). The code of this project was written from scratch in HTML, CSS and JavaScript, with some CSS values taken from Verde.

**Fonts:** Cormorant Garamond and Jost from Google Fonts (SIL Open Font License).

## Use of AI

- **Tool:** Claude (Anthropic).
