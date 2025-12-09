const books = [
  { title: "Atomic Habits", author: "James Clear", price: 499 },
  { title: "Clean Code", author: "Robert C. Martin", price: 799 },
  { title: "Deep Work", author: "Cal Newport", price: 599 },
  { title: "The Alchemist", author: "Paulo Coelho", price: 299 },
  { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", price: 399 },
];

const bookList = document.getElementById("bookList");

// loop to add books into page
books.forEach(book => {
  const card = `
    <div class="col-sm-6 col-md-4">
      <div class="card p-3">
        <h5>${book.title}</h5>
        <p class="text-muted">By ${book.author}</p>
        <p><strong>₹${book.price}</strong></p>
        <button class="btn btn-primary btn-sm">Add to cart</button>
      </div>
    </div>
  `;
  bookList.innerHTML += card;
});