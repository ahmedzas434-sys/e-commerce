# Route e-commerce API reference

- Base URL: `https://ecommerce.routemisr.com`
- Official docs: https://documenter.getpostman.com/view/5709532/2s93JqTRWN
- 🔒 means the request needs a header named `token` holding the token from sign in.

**What was checked:** the public GET requests for products, categories, subcategories and brands were called on 28 December 2026, and their samples below are real (shortened). Requests marked 🔒 and the auth requests were not called, because they need an account. Their paths and bodies come from the official docs or an existing student project. The docs show no sample responses for them, so check the real response on your first run.

## Public data

### `GET /api/v1/products`

Query: `limit` (50 at most, 40 by default), `page`, `brand=ID`, `category[in]=ID`. The docs also list `sort` (for example `-price`), `price[gte]`, `price[lte]`, `keyword` and `fields`. Test these before you rely on them.

```json
{
  "results": 56,
  "metadata": { "currentPage": 1, "numberOfPages": 2, "limit": 50 },
  "data": [
    {
      "_id": "6428e7ecdc1175abc65ca090",
      "title": "Woman Bordeaux Long Sleeve Blouse BORDEAUX",
      "price": 499,
      "priceAfterDiscount": 349,
      "category": { "_id": "6439d58a0049ad0b52b9003f", "name": "Women's Fashion", "slug": "women's-fashion", "image": "https://..." },
      "subcategory": [{ "_id": "6407f1bcb575d3b90bf95797", "name": "Women's Clothing", "slug": "women's-clothing", "category": "6439d58a0049ad0b52b9003f" }],
      "brand": { "_id": "64089bbe24b25627a253158b", "name": "DeFacto", "slug": "defacto", "image": "https://..." }
    }
  ]
}
```

Each product also has `description`, `imageCover`, `images` (array), `quantity` (stock), `sold`, `ratingsAverage`, `ratingsQuantity`, `slug`, `createdAt` and `updatedAt`.

- `results` is the total for the filter, not the number on this page.
- `priceAfterDiscount` can be missing or `0`. Both mean no discount.

### `GET /api/v1/products/:id`

Returns `{ "data": { ...product } }`. An unknown id returns:

```json
{ "statusMsg": "fail", "message": "No document for this id 000000000000000000000000" }
```

### `GET /api/v1/categories` and `GET /api/v1/brands`

Same wrapper (`results`, `metadata`, `data`). There are 10 categories and 54 brands.

```json
{ "_id": "6439d61c0049ad0b52b90051", "name": "Music", "slug": "music", "image": "https://ecommerce.routemisr.com/Route-Academy-categories/1681511964020.jpeg" }
```

| Category | Id |
|---|---|
| Music | `6439d61c0049ad0b52b90051` |
| Men's Fashion | `6439d5b90049ad0b52b90048` |
| Women's Fashion | `6439d58a0049ad0b52b9003f` |
| SuperMarket | `6439d41c67d9aa4ca97064d5` |
| Baby & Toys | `6439d40367d9aa4ca97064cc` |
| Home | `6439d3e067d9aa4ca97064c3` |
| Books | `6439d3c867d9aa4ca97064ba` |
| Beauty & Health | `6439d30b67d9aa4ca97064b1` |
| Mobiles | `6439d2f467d9aa4ca97064a8` |
| Electronics | `6439d2d167d9aa4ca970649f` |

### `GET /api/v1/subcategories`

60 items on 2 pages (`limit=50`). `category` is the parent category id.

```json
{ "_id": "6407f1bcb575d3b90bf95797", "name": "Women's Clothing", "slug": "women's-clothing", "category": "6439d58a0049ad0b52b9003f" }
```

`GET /api/v1/categories/:id/subcategories` also exists, but it returns all 60, whatever the category. Filter by `category` yourself.

### `GET /api/v1/products/:id/reviews`

Reviews of one product.

## Account

| Request | Body |
|---|---|
| `POST /api/v1/auth/signup` | `{ "name", "email", "password", "rePassword", "phone" }` |
| `POST /api/v1/auth/signin` | `{ "email", "password" }` |
| `POST /api/v1/auth/forgotPasswords` | `{ "email" }` |
| `POST /api/v1/auth/verifyResetCode` | `{ "resetCode" }` |
| `PUT /api/v1/auth/resetPassword` | `{ "email", "newPassword" }` |
| `GET /api/v1/users/getMe` 🔒 (not in the original docs) | |
| `PUT /api/v1/users/updateMe/` 🔒 | `{ "name", "email", "phone" }` |
| `PUT /api/v1/users/changeMyPassword` 🔒 | `{ "currentPassword", "password", "rePassword" }` |

Sign in returns `user` (name, email) and `token`. The user id is inside the token.

**`GET /api/v1/users/getMe` is not listed in the original docs.** We found it by testing with a demo account on 31 December 2026, so it could change without notice. It returns the signed-in user:

```json
{ "data": { "_id": "USER_ID", "name": "...", "email": "...", "phone": "01012345678", "role": "user", "password": "HASH", "wishlist": [], "addresses": [], "active": true } }
```

It also sends the password hash. Call it only on the server, and pass on only the fields the page shows.

## Cart 🔒

| Request | Body |
|---|---|
| `GET /api/v1/cart` | |
| `POST /api/v1/cart` | `{ "productId" }` |
| `PUT /api/v1/cart/:productId` | `{ "count" }` |
| `DELETE /api/v1/cart/:productId` | |
| `DELETE /api/v1/cart` | |

Expected shape:

```json
{
  "status": "success",
  "numOfCartItems": 1,
  "cartId": "CART_ID",
  "data": {
    "_id": "CART_ID",
    "products": [{ "_id": "LINE_ID", "count": 2, "price": 349, "product": { "_id": "PRODUCT_ID", "title": "...", "imageCover": "..." } }],
    "totalCartPrice": 698
  }
}
```

## Wishlist 🔒

| Request | Body |
|---|---|
| `GET /api/v1/wishlist` | |
| `POST /api/v1/wishlist` | `{ "productId" }` |
| `DELETE /api/v1/wishlist/:productId` | |

## Addresses 🔒

| Request | Body |
|---|---|
| `GET /api/v1/addresses` | |
| `GET /api/v1/addresses/:addressId` | |
| `POST /api/v1/addresses` | `{ "name", "details", "phone", "city" }` |
| `PUT /api/v1/addresses/:addressId` (not in the original docs) | `{ "details", "phone", "city" }` |
| `DELETE /api/v1/addresses/:addressId` | |

**`PUT /api/v1/addresses/:addressId` is not listed in the original docs.** We found it by testing with a demo account on 31 December 2026, so it could change without notice.

- It saves `details`, `phone` and `city`. It ignores `name`, but still answers "Address updated successfully".
- `data` in the answer is the one address, not the whole list. `POST` and `DELETE` answer with the whole list.
- For an address that no longer exists it answers 500 with `Cannot read properties of null (reading 'alias')`.

## Orders 🔒

| Request | Body |
|---|---|
| `POST /api/v1/orders/:cartId` (cash) | `{ "shippingAddress": { "details", "phone", "city" } }` |
| `POST /api/v1/orders/checkout-session/:cartId?url=SITE_URL` (card) | same |
| `GET /api/v1/orders/user/:userId` | |

The card request returns `session.url`, the payment page to open. The docs also list a newer cash request, `POST /api/v2/orders/:cartId`, whose address also has `postalCode`. If the first one fails, use it.

## Reviews 🔒

| Request | Body |
|---|---|
| `POST /api/v1/products/:id/reviews` | `{ "review", "rating" }` |
| `PUT /api/v1/reviews/:reviewId` | `{ "review", "rating" }` |
| `DELETE /api/v1/reviews/:reviewId` | |
