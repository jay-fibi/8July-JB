# Aether Wear API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
Most endpoints require authentication using NextAuth.js session tokens.

## Endpoints

### Products

#### GET /api/products
Get a list of products with filtering and pagination.

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 12)
- `category` (string): Filter by category slug
- `gender` (string): Filter by gender (MEN, WOMEN, KIDS, UNISEX)
- `minPrice` (number): Minimum price filter
- `maxPrice` (number): Maximum price filter
- `search` (string): Search query
- `sort` (string): Sort order (createdAt, price-asc, price-desc)

**Response:**
```json
{
  "products": [...],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 100,
    "totalPages": 9
  }
}
```

#### GET /api/products/[slug]
Get detailed information about a single product.

**Response:**
```json
{
  "id": "...",
  "name": "Product Name",
  "slug": "product-slug",
  "description": "...",
  "price": 1999,
  "discount": 20,
  "images": [...],
  "variants": [...],
  "reviews": [...],
  "averageRating": "4.5",
  "reviewCount": 25
}
```

### Cart

#### GET /api/cart
Get current user's cart items (requires authentication).

#### POST /api/cart
Add item to cart (requires authentication).

**Body:**
```json
{
  "variantId": "...",
  "quantity": 1
}
```

#### PUT /api/cart/[id]
Update cart item quantity.

#### DELETE /api/cart/[id]
Remove item from cart.

### Orders

#### GET /api/orders
Get user's order history (requires authentication).

#### GET /api/orders/[id]
Get specific order details (requires authentication).

#### POST /api/orders
Create a new order (requires authentication).

**Body:**
```json
{
  "shippingAddressId": "...",
  "billingAddressId": "...",
  "paymentMethod": "CARD",
  "items": [...]
}
```

### Wishlist

#### GET /api/wishlist
Get user's wishlist (requires authentication).

#### POST /api/wishlist
Add product to wishlist (requires authentication).

**Body:**
```json
{
  "productId": "..."
}
```

#### DELETE /api/wishlist/[id]
Remove product from wishlist.

### Reviews

#### POST /api/products/[productId]/reviews
Create a review for a product (requires authentication).

**Body:**
```json
{
  "rating": 5,
  "title": "Great product!",
  "comment": "..."
}
```

### Categories

#### GET /api/categories
Get all categories.

### Brands

#### GET /api/brands
Get all brands.

## Admin Endpoints

All admin endpoints require `ADMIN` role.

### Admin Products

#### POST /api/admin/products
Create a new product.

#### PUT /api/admin/products/[id]
Update a product.

#### DELETE /api/admin/products/[id]
Delete a product.

### Admin Orders

#### GET /api/admin/orders
Get all orders with filtering.

#### PUT /api/admin/orders/[id]
Update order status.

### Admin Users

#### GET /api/admin/users
Get all users.

#### PUT /api/admin/users/[id]
Update user role or status.

## Error Responses

All endpoints may return the following error responses:

**400 Bad Request**
```json
{
  "error": "Invalid request parameters"
}
```

**401 Unauthorized**
```json
{
  "error": "Authentication required"
}
```

**403 Forbidden**
```json
{
  "error": "Insufficient permissions"
}
```

**404 Not Found**
```json
{
  "error": "Resource not found"
}
```

**500 Internal Server Error**
```json
{
  "error": "Internal server error"
}
```
