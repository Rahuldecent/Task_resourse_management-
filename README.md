# Product Management API

A REST API built with Node.js and Express for managing products and users. It handles user registration and login, product CRUD operations, and file uploads. All errors are logged to the database automatically.

---

## What this project does

- Users can register and log in. After login they get a JWT token.
- Authenticated users can add, view, update, and delete products.
- Products can be filtered by category and price range, sorted by any field, and paginated.
- Files (images and PDFs) can be uploaded and are stored in organized folders.
- Every error gets saved to MongoDB with details like the request URL, body, and IP address.

---

## Tech Stack

- **Node.js + Express** — server and routing
- **MongoDB + Mongoose** — database
- **JWT** — authentication tokens
- **bcrypt** — password hashing
- **Multer** — file uploads
- **Helmet + CORS + Rate Limiter** — security
- **express-validator** — input validation

---

## Folder Structure

```
TASK/
├── controller/       # handles request and response
├── service/          # business logic
├── models/           # database schemas
├── routes/           # API route definitions
├── middleware/        # error logging, file upload config
├── validator/        # input validation rules
├── utils/            # helpers (JWT, password hash, response format)
├── uploads/
│   ├── images/       # uploaded images
│   └── docs/         # uploaded PDFs
└── server.js         # entry point
```

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Create a `.env` file in the root folder with these values:

```
PORT=8000
MONGODB_URL=mongodb://localhost:27017/demo
SECRET_KEY=your_secret_key_here
NODE_ENV=development
```

### 3. Start the server

```bash
npm start
```

The server runs on `http://localhost:8000` by default. It uses nodemon so it restarts automatically when you change a file.

> Make sure MongoDB is running before starting the server.

---

## API Endpoints

### Auth

| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and get a JWT token |

### Products

| Method | Endpoint | Description |
| POST | `/api/product/add` | Add a new product |
| GET | `/api/product/get` | Get all products |
| GET | `/api/product/get/:id` | Get a product by ID |
| PUT | `/api/product/update/:id` | Update a product |
| DELETE | `/api/product/delete/:id` | Delete a product (soft delete) |

**Query options for GET /api/product/get:**

- `page` — page number (default: 1)
- `limit` — items per page (default: 10)
- `category` — filter by category
- `minPrice` / `maxPrice` — filter by price range
- `sortBy` — field to sort by
- `order` — `asc` or `desc`

### File Upload

| Method | Endpoint      | Description                  |
| ------ | ------------- | ---------------------------- |
| POST   | `/api/upload` | Upload a single image or PDF |

Uploaded files are accessible at `/uploads/docs/`.

## Validation Rules

**Registration:**

- Name, email, and password are required
- Password must be at least 8 characters and include an uppercase letter, a lowercase letter, a number, and a special character

**Product:**

- Name, price, category, and stock are required

---

## Security Details

- Passwords are hashed with bcrypt before saving
- JWT tokens expire after 1 hour
- Rate limit is 50 requests per minute per IP
- JSON request body size is limited to 10KB
- File size limit is 5MB
- Security headers are set by Helmet

---

## Notes

- Deleting a product marks it as inactive in the database. It does not get removed permanently.
- In development mode, error responses include the full stack trace. In production they don't.
- Error logs are stored in MongoDB with full request context.
