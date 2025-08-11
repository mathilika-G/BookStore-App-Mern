const mongoose = require('mongoose');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');
const Book = require('../src/books/book.model'); // ✅ correct relative path

dotenv.config();

const seedBooks = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.DB_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    // Read the JSON file
    const filePath = path.join(__dirname, 'books.json');
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

    // Optional: Clear existing books
    await Book.deleteMany();
    console.log('🧹 Cleared old books');

    // Insert new books
    await Book.insertMany(data);
    console.log('📚 Seeded books successfully');

    process.exit(); // Done!
  } catch (err) {
    console.error('❌ Failed to seed books:', err);
    process.exit(1);
  }
};

seedBooks();
