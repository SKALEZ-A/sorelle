# SORELLE — Style & Beauty

E-commerce storefront for SORELLE, built with Next.js (App Router), TypeScript and Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Project structure

```
public/
  brand/emblem.png          # S + bow logo mark (transparent)
  images/                   # hero, story and category images (placeholders — replace with originals)
src/
  app/                      # routes: /, /shop, /shop/[category], /about, /contact, /cart, /account
  components/
    layout/                 # AnnouncementBar, Header, Footer, Logo
    home/                   # Home page sections (Hero, FeaturesBar, Collections, OurStory, ...)
    ui/                     # Shared primitives (Button, Container, Eyebrow, ComingSoon)
    icons/                  # Social icons
  context/CartContext.tsx   # Cart state (persisted to localStorage), drives the header badge
  lib/site.ts               # Site config, navigation and categories
  lib/products.ts           # Product catalogue — add products here
  types/                    # Shared types (Product, Category, CartItem, ...)
```

Brand colours and fonts (Playfair Display, Poppins, Great Vibes) are defined in `src/app/globals.css`.
# sorelle
