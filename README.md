# XOXO Apparel – E-commerce Website

A responsive online store for **XOXO Apparel**, a unisex streetwear brand based in Benin City, Nigeria.

**Live site:** https://xoxo-apparel.netlify.app

---

## 1. What the website does

- Shows the brand's products (hoodies, T-shirts, polos, cargo pants, sweatpants, sneakers, bags, accessories and gift bundles)
- Lets customers filter products by category and sort them by price or newest
- Each product has its own page with photos, colours, sizes (XS–5XL, or 38–46 for sneakers), quantity and stock status
- Customers can add items to a cart, change quantities and remove items
- Sold-out products and sold-out colours cannot be added to the cart
- Delivery fee is added automatically: **₦3,000 in Benin City, ₦5,000 outside Benin City**
- **Checkout sends the order to the shop on WhatsApp** with an order reference, items, sizes, colours, total and the customer's delivery details
- Customers can save favourites (wishlist) and leave reviews
- Works on phones, tablets and computers

## 2. Pages

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Hero banner, collections, top picks, bundles, reviews, newsletter |
| Shop | `shop.html` | All products with category filters and sorting |
| Product | `product.html` | One product: photos, colours, sizes, add to cart, buy now |
| Cart | `cart.html` | Cart, delivery choice, order total and WhatsApp checkout |
| About | `about.html` | Brand story and contact |
| FAQ | `faq.html` | Searchable questions on orders, delivery, returns and sizing |
| Terms | `terms.html` | Terms and conditions |
| Privacy | `privacy.html` | Privacy policy (Nigeria Data Protection Act 2023) |

## 3. Folder structure

```
xoxo/
├── index.html, shop.html, product.html, cart.html,
│   about.html, faq.html, terms.html, privacy.html
├── css/
│   └── style.css      → all design: colours, fonts, layout, mobile view
├── js/
│   └── main.js        → product data, cart, header, footer, shared functions
└── img/               → product photos, colour photos and banners
```

## 4. Technologies used

- **HTML5** – page structure
- **CSS3** – design and responsive layout (Flexbox and Grid)
- **JavaScript (vanilla)** – products, cart, filters and checkout
- **localStorage** – keeps the cart and wishlist saved in the browser
- **WhatsApp click-to-chat link** – sends orders to the shop
- **Google Fonts** (Montserrat, Public Sans) and **Font Awesome** icons
- **Netlify** – free hosting

## 5. How the main parts work

**Products** – All products are stored in one list (`PRODUCTS` in `js/main.js`), each with a name, category, price, photo, colours, sizes and stock. Every page reads from this list, so a product is added or edited in one place.

**Cart** – When a customer clicks *Add to Cart*, the item (product, colour, size and quantity) is saved in the browser's `localStorage`. The cart page reads it, calculates the subtotal, adds delivery and shows the total.

**Checkout** – The customer fills in name, phone and address. The site builds an order message and opens WhatsApp to the shop's number with the message ready to send. The shop replies with payment details to confirm.

**Responsive design** – CSS media queries change the layout for phones and tablets.

## 6. How to run it

1. Download or clone this repository.
2. Open `index.html` in any browser. No installation is needed.

Or visit the live site: https://xoxo-apparel.netlify.app

## 7. Planned next stage

- User login and accounts
- Admin panel to add products and manage orders
- Database to store orders
- Online card payment (Paystack or Flutterwave)
