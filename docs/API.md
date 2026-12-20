# API quick reference

Base URL: `http://localhost:5000`

## Create a book

```http
POST /api/books
Content-Type: application/json

{
  "title": "The Midnight Library",
  "author": "Matt Haig",
  "genre": "Fiction",
  "price": 15.99,
  "publishedDate": "2020-09-29",
  "inStock": true
}
```

## Read books

```http
GET /api/books?author=James&genre=Self%20Development&page=1&limit=8
GET /api/books/:id
```

The collection response includes `data` and `pagination` fields. Pagination defaults to 8 results per page and accepts a maximum of 50.

## Update and delete

```http
PUT /api/books/:id
Content-Type: application/json

{ "price": 13.99, "inStock": false }

DELETE /api/books/:id
```

Invalid IDs and validation errors return `400`; missing books return `404`; unavailable MongoDB returns `503`.
