import React from "react";

function BookCard({ book }) {
  return (
    <div className="bookCard">
      <h3>{book.title}</h3>
      <p><em>{book.author}</em> — {book.genre}</p>
      <p>Publisher: {book.publisher}</p>
      <p>Price: ₹{book.price}</p>
    </div>
  );
}

export default function BookList({ books }) {
  if (books.length === 0) return <p>No books match your filters.</p>;
  return (
    <div className="bookList">
      {books.map((b, i) => <BookCard key={i} book={b} />)}
    </div>
  );
}