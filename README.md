# VERDE: a small slow-fashion shop

Final project, Programimi në WWW 2026.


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
├── admin.html       admin page: orders and products
├── delivery.html    delivery profile: orders to deliver
├── css/
│   ├── style.css
│   └── admin.css
├── js/
│   ├── script.js    shared functions
│   ├── shop.js
│   ├── contact.js
│   ├── login.js
│   ├── profile.js
│   ├── wishlist.js
│   ├── cart.js
│   ├── checkout.js
│   ├── products.js  products, stock and orders
│   ├── admin.js
│   └── delivery.js
├── images/
└── README.md
```

## JavaScript features

**A. Search (`filterCards` in `shop.js`)**: while typing, the text is compared with the title of each card. Cards that don't match are hidden. A message appears when there are no results, and the "Show all" button brings every card back.

**B. Form (`contact.js`, with `checkLength` in `script.js`)**: besides the HTML validation, the name must have at least 3 characters and the message at least 10, after `trim()`. Errors appear under the field. The real submit is stopped with `preventDefault()`, and the page shows a summary that says it is only a demonstration.

**C. Wishlist (`toggleWishlist` in `script.js`, `showWishlist` in `wishlist.js`)**: the heart on a card adds or removes the product, and the counter in the header updates. The list is shown on `wishlist.html` (the heart in the header), where products can be removed or added to the cart.

**Admin page (`admin.js`, with the data in `products.js`)**: sign in with `admin@verde.test` and the password `admin12345`. The dashboard counts the orders by status and lists the sizes with 3 pieces or less. In Orders, the status of each order placed at the checkout can be changed. In Inventory, pieces can be added, edited, hidden or deleted, and the shop shows the changes. This is a demonstration without a server: the two staff passwords are written in `login.js`, so they are not secret, and the data stays in the same browser.

**Delivery profile (`delivery.js`)**: sign in with `delivery@verde.test` and the password `delivery12345`. When the admin changes an order to "Shipped", the courier sees it here with the address, the phone and the cash to collect, and can mark it as delivered. The admin page then shows the new status. The orders can be filtered by city.

**Extras beyond the requirements:** login, cart, checkout and a product details window in the shop and the wishlist (`openDetails` in `script.js`, with a `<dialog>`), where the size is chosen. The same piece in two sizes is kept as two items in the cart. The name, email, city, wishlist, cart, products and orders (with the phone and address) are saved only in the browser with `localStorage`. The login opens the admin page, the delivery profile or the customer profile, depending on the account. New customers create an account first; their password is not saved, so it is not checked at the next sign in. There are no real payments.

## Division of work

| Author | Work | 
|---|---|---|
| Lorika Zyrapi | index.html, contact.html, shop.html, style.css |  
| Liberta Gashi | admin.html, delivery.html, wishlist.html, admin.css |  
| Together | login.html, cart.html, checkout.html, profile.html |  

## Sources

**Images:** AI-generated images, made with Google Gemini and some sourced from Pinterest. The original files contain an origin record (C2PA) from Google. License/terms: [FILL IN: the tool's terms of use].

| Original image | Files in the project |
|---|---|
| Woman in the forest | `verdant-portrait.jpg`, `verdant-jacket.jpg`, `forest-bag.jpg` |
| Robe in the greenhouse | `sand-robe.jpg` |
| Terracotta outfit | `clay-suit.jpg` |
| Jewellery on linen | `oak-fay.jpg`, `oak-fay-set.jpg`, `green-stone-pendant.jpg` |

**Fonts:** Cormorant Garamond and Jost from Google Fonts (SIL Open Font License).

