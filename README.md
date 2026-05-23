# 🍔 Foodie — Me & You

A food ordering web app built with React, Redux Toolkit, and Tailwind CSS. Browse through dishes, add them to your cart, fill in your delivery details, and place an order — all in one smooth flow. Orders stay saved in your session so you can always peek back at your history.

---

## What This App Does

You land on a clean menu page with all the food items laid out as cards. From there you can:

- **Search** for a dish by name using the search bar
- **Filter** by category — breakfast, soups, pasta, main course, pizza, or burger
- **Add items to the cart** — the cart icon in the navbar shows a live count with a pulse animation
- **Adjust quantities** inside the cart using the +/– buttons, or remove items entirely
- **See a running total** — subtotal, delivery fee (flat ₹20), and 0.5% tax all calculated on the fly
- **Place an order** by filling in your delivery details (name, address, phone, email)
- **View order history** — every confirmed order is stored and can be deleted if you want

There's also a hamburger menu on mobile with profile, orders, offers, help, and logout options — mostly placeholder for future expansion.

---

## Tech Stack

| What | Why |
|------|-----|
| React 19 | UI framework |
| Vite | Fast dev server and bundler |
| Redux Toolkit | Cart and order state management |
| React Context | Shared UI state (search, filters, sidebar toggles) |
| Tailwind CSS v3 | Styling |
| React Icons | Icon library |
| React Toastify | Toast notifications |

---

## Project Structure

```
src/
├── assets/              # 25 food images (.avif / .webp)
├── Components/
│   ├── Card.jsx         # Individual food item card (menu grid)
│   ├── Card2.jsx        # Cart item card (with qty controls)
│   ├── DeliveryForm.jsx # Order checkout form with validation
│   ├── Nav.jsx          # (unused / alternate nav file)
│   └── Navbar.jsx       # Main sticky navbar with search & category filters
├── context/
│   └── UserContext.jsx  # Context for search input, category filter, cart/history visibility
├── Pages/
│   ├── Food.js          # Static food data — 25 items across 6 categories
│   ├── Home.jsx         # Main page: renders navbar, food grid, cart sidebar
│   └── OrderHistory.jsx # Full-screen order history view
├── redux/
│   ├── cartSlice.js     # Add, remove, increment, decrement cart items
│   ├── orderSlice.js    # Add, remove, clear orders
│   └── store.js         # Redux store combining both slices
├── Category.jsx         # Category list with icons
├── App.jsx              # Root component
└── main.jsx             # App entry point with Redux Provider + Context wrapper
```

---

## Getting Started

Make sure you have Node.js installed, then:

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open your browser at `http://localhost:5173` and you're good to go.

```bash
# Build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## Food Categories

The menu has 25 dishes spread across these categories:

- 🌅 **Breakfast** — Pancakes, Egg Sandwich, Cheese Omelette, Hash Browns
- 🍲 **Soups** — Chicken Soup, Minestrone, Tomato, Mushroom, Vegetable
- 🍝 **Pasta** — Spaghetti Carbonara, Veg Alfredo, Chicken Alfredo, Fettuccine, Pasta Primavera
- 🍛 **Main Course** — Paneer Butter Masala, Chicken Biryani, Chicken Tikka Masala, Fish & Chips, Egg Fried Rice
- 🍕 **Pizza** — Margherita, Pepperoni, Hawaiian, Garlic Bread
- 🍔 **Burger** — Veggie Burger, Chicken Burger

Prices range from ₹249 to ₹1199.

---

## How the Cart Works

Cart state lives in Redux. When you click **Add to Cart**:
- If the item is already in the cart, its quantity goes up by 1
- If it's new, it gets added with `qty: 1`

The cart slides in from the right as a fixed sidebar. Inside, you can use +/– to change quantities or the bin icon to remove an item completely.

Billing breakdown:
```
Subtotal  = sum of (price × qty) for all items
Delivery  = ₹20 flat
Tax       = 0.5% of subtotal
Total     = Subtotal + Delivery + Tax (floored)
```

---

## How Orders Work

When you hit **Place Order**, a form pops up asking for:
- First name, Last name
- Email
- Street, City, State, Zip, Country
- Phone (must be exactly 10 digits)

On successful submission:
1. The order object (including all cart items, delivery info, and price breakdown) gets dispatched to the `orders` Redux slice
2. All cart items are cleared
3. A success toast appears
4. The form and cart sidebar close

You can view past orders from the history icon in the navbar. Each order card shows the delivery address, itemized list, and cost breakdown. You can delete individual orders from the history.

---

## State Management Overview

```
Redux Store
├── cart    → [ { id, name, price, image, qty }, ... ]
└── orders  → [ { id, date, deliveryInfo, items, subtotal, deliveryFee, taxes, total }, ... ]

React Context (UserContext)
├── input / setInput          → search bar value
├── cate / setCate            → currently displayed food items (filtered list)
├── showCart / setShowCart    → cart sidebar open/close
└── showOrderHistory / set... → toggles the order history page view
```

---

## Known Limitations / Things to Improve

- **No backend** — everything resets on page refresh. Orders and cart don't persist between sessions. Adding `localStorage` sync or a proper backend would fix this.
- **No auth** — the profile/login options in the hamburger menu are UI-only placeholders right now.
- **No payment gateway** — the "Place Order" flow ends at form submission. There's no actual payment step.
- **No quantity floor in cart** — decrementing below 1 doesn't automatically remove the item, it just stops (could be cleaner UX).
- **Search is case-sensitive for capital letters** — the filter handles lowercase but mixed-case inputs might miss results depending on the food name format.

---

## Scripts

| Command | What it does |
|---------|--------------|
| `npm run dev` | Starts the Vite dev server |
| `npm run build` | Builds the app for production |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint across the project |

---

Built with ☕ and way too many food references.
