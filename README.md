# FreshCart

FreshCart is a demo online store, built on the Route e-commerce API. Visitors can look at products, and signed-in customers can save products, fill a cart and place orders. Card payments use Stripe in test mode, so no real money is taken and nothing is delivered.

**Live site:** _add the link here_

## Screenshots

<!-- Put two pictures in a "screenshots" folder, then replace the two lines
     "add a screenshot here" with:
     ![Home page](screenshots/home.png)
     ![Product page](screenshots/product.png) -->

**Home page**

_add a screenshot here_

**Product page**

_add a screenshot here_

## Features

- **Products:** browse by category, subcategory or brand, and open a page for each product with pictures, reviews and similar products.
- **Search:** filter by category, brand and price, sort the results, and show them as a grid or a list. The filters are in the address, so a search can be shared.
- **Account:** sign up, log in, reset a forgotten password, change your details and password, and save addresses.
- **Wishlist and cart:** save products, change quantities, and see how much is left for free shipping.
- **Checkout:** pay with cash on delivery or by card, then see the order in My Orders.
- **Phones and computers:** the pages work from 360px wide.

Some parts are only for show, and say "coming soon": Google and Facebook login, product comparison, the newsletter, the app store buttons, the social media links and sending the contact form.

## Technologies

| Technology              | Why it is used                                                              |
| ----------------------- | --------------------------------------------------------------------------- |
| Next.js and React       | Pages, routing and code that runs on the server                             |
| TypeScript              | Finds mistakes before the code runs                                         |
| Tailwind CSS            | Styles, with the colors in one theme                                        |
| TanStack Query          | Loads and caches the data that comes from the API                           |
| Redux Toolkit           | Keeps the signed-in user's name and email, and the state of the mobile menu |
| Axios                   | Sends the requests to the API                                               |
| React Hook Form and Zod | Forms, and the rules for what people type                                   |
| Motion                  | Animations                                                                  |
| Tabler Icons            | Icons                                                                       |
| Sonner                  | Short messages on the screen                                                |

## Run it on your computer

You need Git and Node.js 20.9 or newer.

1. Clone the project and open its folder:

   ```bash
   git clone https://github.com/ahmedzas434-sys/e-commerce.git
   cd e-commerce
   ```

2. Install the packages:

   ```bash
   npm install
   ```

3. Copy `.env.example` to a new file named `.env.local`:

   ```bash
   cp .env.example .env.local
   ```

4. Fill in the two values in `.env.local`. The next section explains them.

5. Start the site:

   ```bash
   npm run dev
   ```

6. Open http://localhost:3000 in your browser.

## Environment variables

| Name                  | What it is for                                                                                                                                                                                                                    |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_API_URL` | The address of the Route API. It ends with `/api/v1`, without a slash after it. The pages do not work without it. You can find the address in the [API documentation](https://documenter.getpostman.com/view/5709532/2s93JqTRWN). |
| `SITE_URL`            | The address of this site, without a slash at the end. The payment page uses it to send the customer back, and link previews and the sitemap use it too. On your computer it is `http://localhost:3000`.                           |

`.env.local` stays on your computer. Git ignores it.

## Main folders

```
src/
  app/          The pages. Each folder name is the address of a page.
    (Auth)/       Login, sign up and password pages
    (PlatForm)/   Store pages
  features/     The code of each page: components, hooks and server actions
    auth/
    platForm/
  shared/       Code that more than one page uses
    components/   Header, footer, buttons, cards and animations
    hooks/        Shared hooks, for example for the cart
    schemas/      Zod rules
    services/     Requests to the API, and the login session
    store/        Redux
    types/        TypeScript types
    utils/        Small helpers, for example for links and prices
  assets/       Pictures
  proxy.ts      Sends visitors to Login when a page needs an account
```

Page addresses start with a capital letter, for example `/Shop`. All links come from `src/shared/utils/routes.ts`.

## How login works

1. The login form sends the email and password to a server action, which is a function that runs on the server.
2. The server action asks the API to log in, and gets a token back.
3. The server saves the token in an httpOnly cookie. Code in the browser cannot read this cookie.
4. The browser gets only the name and email, and keeps them in Redux.
5. When a request needs an account, a server action reads the token from the cookie and adds it to the request.
6. When the API refuses an old token, the site opens Login. After logging in, the customer returns to the same page.

## How the cart works

1. The cart is saved in the API, in the customer's account. A visitor who adds a product goes to Login first.
2. Every change goes through a server action, which checks the request first. You cannot add more than the stock.
3. After the change, the server action reads the new cart from the API and returns it.
4. TanStack Query saves this new cart, so the number in the header and the cart page change together.
5. At checkout, the server reads the cart again and checks the total and the stock.
6. A cash order is created immediately. A card order opens the Stripe test page, and the API creates the order after the payment.
