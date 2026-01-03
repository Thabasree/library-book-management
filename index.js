const express = require("express");
const mongoose = require("mongoose");
const Book = require("./models/Book"); // your Book model
const app = express();

app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/libraryDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB connection error:", err));

// API route to get all books
app.get("/books", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: "Error fetching books", error: err.message });
  }
});

// Serve frontend directly from index.js
app.get("/", async (req, res) => {
  try {
    const books = await Book.find();

    let html = `
      <html>
      <head>
        <title>Library Book Management</title>
        <style>
          body { font-family: Arial; margin: 20px; background: #f9f9f9; }
          h1 { color: #333; }
          table { width: 100%; border-collapse: collapse; background: #fff; box-shadow: 0 0 10px rgba(0,0,0,0.1);}
          th, td { border: 1px solid #ccc; padding: 10px; text-align: left;}
          th { background-color: #0077cc; color: white;}
        </style>
      </head>
      <body>
        <h1>Library Book Management</h1>
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Category</th>
              <th>Published Year</th>
              <th>Available Copies</th>
            </tr>
          </thead>
          <tbody>
    `;

    books.forEach(book => {
      html += `
        <tr>
          <td>${book.title}</td>
          <td>${book.author}</td>
          <td>${book.category}</td>
          <td>${book.publishedYear}</td>
          <td>${book.availableCopies}</td>
        </tr>
      `;
    });

    html += `
          </tbody>
        </table>
      </body>
      </html>
    `;

    res.send(html);

  } catch (err) {
    res.status(500).send("Error loading books");
  }
});

// Start server
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Library app running on port ${PORT}`);
  console.log(`Open in browser: http://localhost:${PORT}`);
});