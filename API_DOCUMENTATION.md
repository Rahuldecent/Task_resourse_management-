# API Documentation

## Base URL

```
http://localhost:8000/api
```

## General Info

- All request and response bodies use JSON unless noted otherwise
- Rate limit is **50 requests per minute** per IP
- All responses follow this shape:

```json
{
  "status": true,
  "statusCode": 200,
  "message": "some message",
  "data": {}
}
```

Error responses follow this shape:

```json
{
  "statusCode": 400,
  "message": "error message",
  "error": {
    "code": "error description",
    "source": "SYSTEM",
    "details": null
  }
}
```

---

## Auth

### Register

**POST** `/api/auth/register`

Creates a new user account.

**Request Body**

| Field    | Type   | Required | Rules |

| name     | string | yes      | 3 to 50 characters |
| email    | string | yes      | valid email format |
| password | string | yes      | min 8 characters, must have uppercase, lowercase, number, and special character (`@$!%*?&`) |

**Example Request**

```json
{
  "name": "Rahul Kumar",
  "email": "rahul@example.com",
  "password": "Pass@1234"
}
```

**Success Response — 201**

```json
{
  "status": true,
  "statusCode": 201,
  "message": "User created successfully",
  "data": {
    "_id": "664abc123...",
    "name": "Rahul Kumar",
    "email": "rahul@example.com",
    "createdAt": "2026-04-20T10:00:00.000Z",
    "updatedAt": "2026-04-20T10:00:00.000Z"
  }
}
```

**Error Responses**

| Status | Reason |
|--------|--------|
| 400 | Validation failed (missing or invalid fields) |
| 409 | A user with this email already exists |

**400 example**

```json
{
  "success": false,
  "errors": [
    {
      "type": "field",
      "msg": "Password must be at least 8 characters",
      "path": "password",
      "location": "body"
    }
  ]
}
```

**409 example**

```json
{
  "statusCode": 409,
  "message": "User with this email already exists",
  "error": {
    "code": "User with this email already exists",
    "source": "SYSTEM",
    "details": null
  }
}
```

---

### Login

**POST** `/api/auth/login`

Logs in an existing user and returns a JWT token.

**Request Body**

| Field    | Type   | Required |
| email    | string | yes      |
| password | string | yes      |

**Example Request**

```json
{
  "email": "rahul@example.com",
  "password": "Pass@1234"
}
```

**Success Response — 200**

```json
{
  "status": true,
  "statusCode": 200,
  "message": "User logged in successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5...",
    "user": {
      "id": "664abc123...",
      "name": "Rahul Kumar",
      "email": "rahul@example.com"
    }
  }
}
```

The token expires after **1 hour**.

**Error Responses**

| Status | Reason |
|--------|--------|
| 400 | Email or password not provided |
| 401 | Password is wrong |
| 404 | No user found with this email |

---

## Products

### Add Product

**POST** `/api/product/add`

Creates a new product.

**Request Body**

| Field    | Type    | Required | Rules |
|----------|---------|----------|-------|
| name     | string  | yes      | min 2 characters |
| price    | number  | yes      | must be greater than 0 |
| category | string  | no       | |
| stock    | integer | no       | min 0 |
| isActive | boolean | no       | defaults to true |

**Example Request**

```json
{
  "name": "Wireless Mouse",
  "price": 799,
  "category": "Electronics",
  "stock": 50
}
```

**Success Response — 201**

```json
{
  "status": true,
  "statusCode": 201,
  "message": "Product created successfully",
  "data": {
    "_id": "664xyz789...",
    "name": "Wireless Mouse",
    "price": 799,
    "category": "Electronics",
    "stock": 50,
    "isActive": true,
    "createdAt": "2026-04-20T10:00:00.000Z",
    "updatedAt": "2026-04-20T10:00:00.000Z"
  }
}
```

**Error Responses**

| Status | Reason |
|--------|--------|
| 400 | Validation failed |
| 400 | Product with this name already exists |

---

### Get All Products

**GET** `/api/product/get`

Returns a paginated list of active products. Supports filtering and sorting.

**Query Parameters**

| Parameter | Type   | Default    | Description |
| page      | number | 1          | Page number |
| limit     | number | 10         | Items per page |
| sortBy    | string | createdAt  | Field to sort by |
| order     | string | desc       | `asc` or `desc` |
| category  | string | —          | Filter by category |
| minPrice  | number | —          | Products with price >= this value |
| maxPrice  | number | —          | Products with price <= this value |

**Example Request**

```
GET /api/product/get?page=1&limit=5&category=Electronics&minPrice=100&maxPrice=1000&sortBy=price&order=asc
```

**Success Response — 200**

```json
{
  "status": true,
  "statusCode": 200,
  "message": "Products retrieved successfully",
  "data": {
    "data": [
      {
        "_id": "664xyz789...",
        "name": "Wireless Mouse",
        "price": 799,
        "category": "Electronics",
        "stock": 50,
        "isActive": true,
        "createdAt": "2026-04-20T10:00:00.000Z",
        "updatedAt": "2026-04-20T10:00:00.000Z"
      }
    ],
    "meta": {
      "total": 1,
      "page": 1,
      "limit": 5,
      "totalPages": 1
    }
  }
}
```

Only products where `isActive` is `true` are returned.

---

### Get Product by ID

**GET** `/api/product/get/:id`

Returns a single product.

**Path Parameters**

| Parameter | Type     | Required |
|-----------|----------|----------|
| id        | ObjectId | yes      |

**Example Request**

```
GET /api/product/get/664xyz789...
```

**Success Response — 200**

```json
{
  "status": true,
  "statusCode": 200,
  "message": "Product retrieved successfully",
  "data": {
    "_id": "664xyz789...",
    "name": "Wireless Mouse",
    "price": 799,
    "category": "Electronics",
    "stock": 50,
    "isActive": true,
    "createdAt": "2026-04-20T10:00:00.000Z",
    "updatedAt": "2026-04-20T10:00:00.000Z"
  }
}
```

Returns nothing if the product is deleted (soft deleted).

---

### Update Product

**PUT** `/api/product/update/:id`

Updates any fields of an existing product.

**Path Parameters**

| Parameter | Type     | Required |
|-----------|----------|----------|
| id        | ObjectId | yes      |

**Request Body**

Send only the fields you want to update.

```json
{
  "price": 899,
  "stock": 45
}
```

**Success Response — 200**

```json
{
  "status": true,
  "statusCode": 200,
  "message": "Product updated successfully",
  "data": {
    "_id": "664xyz789...",
    "name": "Wireless Mouse",
    "price": 899,
    "category": "Electronics",
    "stock": 45,
    "isActive": true,
    "createdAt": "2026-04-20T10:00:00.000Z",
    "updatedAt": "2026-04-20T11:00:00.000Z"
  }
}
```

---

### Delete Product

**DELETE** `/api/product/delete/:id`

Soft deletes a product by setting `isActive` to `false`. The product is not removed from the database.

**Path Parameters**

| Parameter | Type     | Required |
|-----------|----------|----------|
| id        | ObjectId | yes      |

**Example Request**

```
DELETE /api/product/delete/664xyz789...
```

**Success Response — 200**

```json
{
  "status": true,
  "statusCode": 200,
  "message": "Product deleted successfully",
  "data": null
}
```

---

## File Upload

### Upload File

**POST** `/api/upload`

Uploads a single file (image or PDF).

**Request**

- Content-Type: `multipart/form-data`
- Form field name: `file`

**Allowed File Types**

| Type        | MIME Type        | Saved To         |
|-------------|------------------|------------------|
| JPEG image  | image/jpeg       | uploads/images/  |
| PNG image   | image/png        | uploads/images/  |
| WebP image  | image/webp       | uploads/images/  |
| PDF         | application/pdf  | uploads/docs/    |

- Max file size: **5MB**
- Filename is saved as `{timestamp}-{originalname}`

**Success Response — 200**

```json
{
  "success": true,
  "file": {
    "fieldname": "file",
    "originalname": "photo.jpg",
    "encoding": "7bit",
    "mimetype": "image/jpeg",
    "destination": "uploads/images",
    "filename": "1713600000000-photo.jpg",
    "path": "uploads/images/1713600000000-photo.jpg",
    "size": 204800
  },
  "url": "http://localhost:8000/uploads/images/1713600000000-photo.jpg"
}
```

**Error Response — 400**

```json
{
  "error": "Invalid file type"
}
```

**Accessing Uploaded Files**

Once uploaded, files can be accessed directly via browser or HTTP request:

```
GET /uploads/images/1713600000000-photo.jpg
GET /uploads/docs/1713600000000-document.pdf
```

---

## Status Code Reference

| Code | Meaning |
|------|---------|
| 200  | Request was successful |
| 201  | Resource was created |
| 400  | Bad request (validation error or missing fields) |
| 401  | Wrong password |
| 404  | Resource not found |
| 409  | Conflict (duplicate resource) |
| 429  | Too many requests (rate limit hit) |
| 500  | Server error |
