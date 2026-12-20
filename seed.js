require('dotenv').config();

const mongoose = require('mongoose');
const Book = require('./models/Book');

const books = [
  { title: 'The Creative Act', author: 'Rick Rubin', genre: 'Creativity', price: 18.99, publishedDate: '2023-01-17', inStock: true },
  { title: 'Tomorrow, and Tomorrow, and Tomorrow', author: 'Gabrielle Zevin', genre: 'Fiction', price: 16.5, publishedDate: '2022-07-05', inStock: true },
  { title: 'Atomic Habits', author: 'James Clear', genre: 'Self Development', price: 14.25, publishedDate: '2018-10-16', inStock: true },
  { title: 'The Design of Everyday Things', author: 'Don Norman', genre: 'Design', price: 21, publishedDate: '2013-11-05', inStock: false },
  { title: 'Project Hail Mary', author: 'Andy Weir', genre: 'Science Fiction', price: 19.75, publishedDate: '2021-05-04', inStock: true },
  { title: 'Steal Like an Artist', author: 'Austin Kleon', genre: 'Creativity', price: 11.99, publishedDate: '2012-02-28', inStock: true }
];

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    await Book.deleteMany({ title: { $in: books.map((book) => book.title) } });
    await Book.insertMany(books);
    console.log(`${books.length} demo books inserted.`);
    await mongoose.disconnect();
  })
  .catch(async (error) => {
    console.error(`Could not seed MongoDB: ${error.message}`);
    await mongoose.disconnect();
    process.exitCode = 1;
  });
