# OB / Archive — Online Bookstore Management API

CS 224 Web Technologies — Assignment 02

This project is a RESTful online bookstore backend built with Node.js, Express, and MongoDB. It also includes a responsive black-and-white 3D storefront dashboard for testing the API in a browser.

## Features

- MongoDB `Book` schema with title, author, genre, price, published date, and stock status.
- Complete CRUD API at `/api/books`.
- Case-insensitive search with `search`, `author`, and `genre` query parameters.
- Pagination with `page` and `limit` query parameters.
- Request logger, validation, invalid-route handling, and JSON error responses.
- `/api/health` connection status endpoint.
- Responsive storefront UI with 3D CSS book artwork, search, filtering, pagination, and add/edit/delete modals.

## Setup

1. Install Node.js LTS and MongoDB Community Server. Confirm installation with `node --version`, `npm --version`, and `mongosh --version`.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Ensure MongoDB is running locally. The included `.env` uses `mongodb://127.0.0.1:27017/online_bookstore`.
5. Optionally load sample records with `npm run seed`.
6. Start the server with `npm run dev` or `npm start`.
7. Open [http://localhost:5000](http://localhost:5000).

For MongoDB Atlas, copy `.env.example` to `.env` and replace `MONGODB_URI` with your Atlas connection string. Never commit real credentials.

## API routes

| Method | Endpoint | Purpose | Success |
| --- | --- | --- | --- |
| GET | `/api/books` | List books | 200 |
| GET | `/api/books/:id` | Get one book | 200 |
| POST | `/api/books` | Create a book | 201 |
| PUT | `/api/books/:id` | Update a book | 200 |
| DELETE | `/api/books/:id` | Delete a book | 200 |
| GET | `/api/health` | Check API and database status | 200 |

Example list request: `/api/books?author=James&genre=Self%20Development&page=1&limit=8`.

POST and PUT requests use JSON. `title`, `author`, and `price` are required. The ready-to-import Postman collection is in `postman/Online-Bookstore-API.postman_collection.json`.

## Submission files

- `server.js` — Express server, middleware, and global error handler.
- `models/Book.js` — Mongoose schema.
- `routes/books.js` — RESTful book routes.
- `public/` — frontend storefront.
- `.env` — local, credential-free development configuration.
- `postman/Online-Bookstore-API.postman_collection.json` — route documentation and test requests.
