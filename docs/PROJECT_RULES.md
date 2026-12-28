# FreshCart project rules

Read this file before every task. It applies to every page.

The project rebuilds the look of https://freshcart-route.vercel.app/ on top of the Route API. Endpoints and sample responses are in `docs/api-reference.md`.

## How to work

1. Read the existing files before you write. Extend what is there. Never create a second version of something that already exists.
2. Keep the folder names exactly as they are, including `(PlatForm)`, `platForm`, `Card` and `RestPassword`. Do not rename or move folders unless I ask.
3. Look at the attached screenshots. When text and screenshot disagree about looks, the screenshot wins.
4. Do only the page I asked for. If you need a change in another page, tell me first.
5. When you finish: run the type check, lint and build, fix every error, then list the files you added or changed and explain in a few lines how the page works. I am a student and must be able to explain this code.
6. If the API answers differently from the docs, trust the real response and tell me.

## Folder structure

```
src/
  app/
    (Auth)/      ForgotPassword, Login, RestPassword, SignUp
    (PlatForm)/  Brands, Card, Categories, Contact, MyOrders, PrivacyPolicy,
                 ProductDetails, Profile, Search, Shop, Terms, Wishlist
    globals.css, layout.tsx, not-found.tsx, page.tsx
  assets/images/ 404.svg, freshcart-logo.svg, home-slider-1.png, mini-logo.png, review-author.png
  features/
    auth/        code used only by the auth pages
    platForm/    code used only by the store pages
  shared/
    components/  layout/, ui/, Providers.tsx
    hooks/  schemas/  services/apiClient.ts  store/slices/  store/store.ts
    styles/  types/  utils/
```

What goes where:

- `src/app/**/page.tsx` stays a short server component: read the params, export the metadata, render the feature's main component. Only the components that need hooks are client components.
- Page code goes in `src/features/auth/<page>/` or `src/features/platForm/<page>/`, split into `components/`, `hooks/` (queries and mutations) and `actions.ts` (server actions), only when needed. If these feature folders already use another pattern, follow that pattern.
- Anything used by two or more pages goes in `src/shared/`.
- Files and component names follow the style already used in the project. Zod schemas go in `src/shared/schemas/`, types in `src/shared/types/`, Redux slices in `src/shared/store/slices/`.

## Routes

URLs take the folder names, so they start with capitals. Windows ignores letter case but Vercel does not: a link to `/shop` works on my laptop and gives a 404 online. Always use the `ROUTES` constants from `src/shared/utils/routes.ts`, never a typed string.

| Page | URL |
|---|---|
| Home | `/` |
| Shop | `/Shop` |
| Search | `/Search?q=` |
| Categories | `/Categories`, `/Categories/[id]` |
| Brands | `/Brands` |
| Product | `/ProductDetails/[id]` |
| Cart | `/Card` |
| Checkout | `/Checkout` |
| Wishlist | `/Wishlist` |
| Orders | `/MyOrders` |
| Profile | `/Profile/settings`, `/Profile/my-addresses` |
| Contact, Terms, Privacy | `/Contact`, `/Terms`, `/PrivacyPolicy` |
| Auth | `/Login`, `/SignUp`, `/ForgotPassword`, `/RestPassword` |

## Libraries

Use only these. They are already installed. Do not add another library without asking me.

| Job | Library |
|---|---|
| Styles | Tailwind CSS, with class order from the Prettier plugin |
| Icons | Tabler Icons. The reference uses other icons, so pick the closest Tabler one, filled where the screenshot is filled |
| Client state | Redux Toolkit |
| Server state | TanStack Query, with DevTools in development only |
| Requests | Axios, through `shared/services/apiClient.ts` |
| Forms | React Hook Form with the Zod resolver |
| Validation | Zod |
| Toasts | sonner |

There is no slider library. Build sliders with CSS scroll snap and one small shared hook.

## Data and state

**TanStack Query holds everything that comes from the API**: products, categories, brands, cart, wishlist, orders and addresses.

- One hook per job, for example `useProducts(filters)`, `useCart()`, `useAddToCart()`. Hooks used by several pages go in `src/shared/hooks/`, the others in the page's feature folder.
- All query keys come from `src/shared/utils/queryKeys.ts`.
- Products, categories and brands: `staleTime` of 5 minutes.
- After a mutation, update the cached data with the response or invalidate its key, so the header and every page change together.
- Use `isPending`, `isError` and `data` for the loading, error and normal states.

**Redux holds only client state that several components share**: the signed-in user's name and email, and the mobile menu. Never copy API data into Redux.

**The URL holds filters and sorting.**

**Login token**

- It lives in an httpOnly cookie that a server action sets at login. Browser code never sees it. Never put it in Redux, localStorage or a readable cookie.
- Public requests go from the query hook through `apiClient` straight to the API.
- Requests that need the token run in server actions, which add the `token` header through `serverApi.ts`. The query hooks call these server actions as their `queryFn` or `mutationFn`.
- Private queries run only when a user is signed in (`enabled`). Clear them at logout.
- If the project already has another login system, tell me before you change it.
- Server actions validate input with Zod and return `{ ok: true, data }` or `{ ok: false, message }`. They do not throw for expected errors, because Next.js hides thrown messages in production. The query hook turns `ok: false` into an error, so TanStack Query handles it normally.

**Prices and pages**

- `priceAfterDiscount` is a discount only when it is above 0 and below `price`. Use one shared helper for prices everywhere.
- A list page of the API holds 50 items at most. Use the shared helper that loads every page.

## Look

- Font: Exo. Headings 700, body 400 to 500.
- Green `#16a34a`, hover `#15803d`. Emerald `#059669` for the highlighted word in headings. Pale greens `#f0fdf4`, `#dcfce7`.
- Navy `#101828`, body text `#364153`, muted text `#6a7282`, borders `#e5e7eb`, soft gray `#f9fafb`.
- Stars `#facc15`, discount badge `#fb2c36`.
- Cards: white, 12 to 16px corners, 1px border, very soft shadow. Container about 1280px wide with 16px side padding.
- Section heading: short vertical green bar, bold text, last word emerald.
- Take colors from the theme in `globals.css`, not typed again in each file.

## Quality

- Works from 360px wide to desktop, with no sideways scrolling.
- `next/image` for all images. Labels on inputs, `aria-label` on icon buttons, visible keyboard focus.
- Every page has loading, empty and error states.
- Buttons are disabled and show progress during a request.
- Every link leads to a real page. Buttons with no API (Google, Facebook, compare, newsletter, app stores) show a "Coming soon" toast.
- No `any`, no unused code, no console errors.
- Store facts are the same everywhere: free shipping over 500 EGP, 14-day returns.
