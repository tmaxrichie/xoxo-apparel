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
| Admin | `admin.html` | Owner login to manage orders, products, prices and settings |

## 3. Folder structure

```
xoxo/
├── index.html, shop.html, product.html, cart.html,
│   about.html, faq.html, terms.html, privacy.html
├── css/
│   └── style.css      → all design: colours, fonts, layout, mobile view
├── js/
│   ├── main.js        → product data, cart, header, footer, shared functions
│   └── config.js      → database connection (Supabase URL and key)
├── admin.html         → owner's admin panel (orders, products, settings)
├── supabase-setup.sql, supabase-products.sql → database setup
└── img/               → product photos, colour photos and banners
```

## 4. Technologies used

- **HTML5** – page structure
- **CSS3** – design and responsive layout (Flexbox and Grid)
- **JavaScript (vanilla)** – products, cart, filters and checkout
- **localStorage** – keeps the cart and wishlist saved in the browser
- **WhatsApp click-to-chat link** – sends orders to the shop
- **Supabase** – database that stores orders, and login for the admin
- **Google Fonts** (Montserrat, Public Sans) and **Font Awesome** icons
- **Netlify** – free hosting

## 5. How the main parts work

**Products** – Products are loaded from the database when a page opens (`loadCatalog` in `js/main.js`), each with a name, category, price, photos, colours, sizes and stock. If the database can't be reached, the site uses the last saved copy, or the built-in list in `main.js`, so the shop never goes blank.

**Cart** – When a customer clicks *Add to Cart*, the item (product, colour, size and quantity) is saved in the browser's `localStorage`. The cart page reads it, calculates the subtotal, adds delivery and shows the total.

**Checkout** – The customer fills in name, phone and address. The site builds an order message and opens WhatsApp to the shop's number with the message ready to send. The shop replies with payment details to confirm.

**Responsive design** – CSS media queries change the layout for phones and tablets.

## 6. How to run it

1. Download or clone this repository.
2. Open `index.html` in any browser. No installation is needed.

Or visit the live site: https://xoxo-apparel.netlify.app

## 7. Admin panel and database

Products, prices, shop settings and orders are stored in a **database (Supabase)**. The shop owner logs in at **`/admin.html`**, which has three tabs.

**Products**
- Add, edit, hide or delete products
- Change names, prices, sale prices, categories, labels (New, Hot, Sale…) and descriptions
- Upload photos from the phone or laptop (they are resized automatically), one per colour, plus an optional second photo
- Mark a whole product, or a single colour, as sold out
- Changes show on the shop straight away

**Settings**
- Delivery fees for Benin City and outside Benin City
- The WhatsApp number orders are sent to
- The message in the top banner (e.g. a sale announcement)

**Orders** – every order placed at checkout is also saved here. The owner can:

- See all orders with customer details, items, sizes, colours and totals
- Update each order's status: new → confirmed → paid → shipped → delivered (or cancelled)
- Search orders and filter by status
- See totals: orders, new orders, orders this month and sales
- Message or call a customer in one click
- Export orders to a spreadsheet (CSV)

**Security:** shoppers can only read visible products and add orders. Only the logged-in admin can see orders or change products and settings (Supabase Row Level Security, see the two `.sql` files).

### Setting up the database (one time)

1. Create a free account at **supabase.com** and click **New project**.
2. Open **SQL Editor → New query**, paste everything from `supabase-setup.sql` and press **Run**. Do the same with `supabase-products.sql`.
3. Open **Authentication → Users → Add user**, and create the admin's email and password.
4. Open **Authentication → Sign In / Providers** and turn **off** "Allow new users to sign up".
5. Open **Project Settings → API** and copy the **Project URL** and the **anon public** key into `js/config.js`.
6. Upload the site again, log in at `/admin.html`, open **Products** and click **Copy the products into the database** once.

## 8. Planned next stage

- Customer accounts
- Online card payment (Paystack or Flutterwave)
