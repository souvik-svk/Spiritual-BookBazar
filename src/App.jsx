import React, { useMemo, useState } from "react";
import { books } from "./booksData";
import Filters from "./Filters";
import Sort from "./sort";
import BookList from "./BookList";
import "./styles.css";

function App() {
  const [selectedGenres, setSelectedGenres] = useState(new Set());
  const [selectedAuthors, setSelectedAuthors] = useState(new Set());
  const [selectedPublishers, setSelectedPublishers] = useState(new Set());
  const [sortOrder, setSortOrder] = useState("none");

  const resetAll = () => {
    setSelectedGenres(new Set());
    setSelectedAuthors(new Set());
    setSelectedPublishers(new Set());
    setSortOrder("none");
  };

  const filteredBooks = useMemo(() => {
    return books
      .filter((b) => {
        const genreOk = selectedGenres.size === 0 || selectedGenres.has(b.genre);
        const authorOk = selectedAuthors.size === 0 || selectedAuthors.has(b.author);
        const pubOk = selectedPublishers.size === 0 || selectedPublishers.has(b.publisher);
        return genreOk && authorOk && pubOk;
      })
      .sort((a, b) => {
        if (sortOrder === "low") return a.price - b.price;
        if (sortOrder === "high") return b.price - a.price;
        return 0;
      });
  }, [selectedGenres, selectedAuthors, selectedPublishers, sortOrder]);

  return (
    <div className="app">
      <h1>BookBazaar</h1>
      <div className="controls">
        <Filters
          books={books}
          selectedGenres={selectedGenres}
          setSelectedGenres={setSelectedGenres}
          selectedAuthors={selectedAuthors}
          setSelectedAuthors={setSelectedAuthors}
          selectedPublishers={selectedPublishers}
          setSelectedPublishers={setSelectedPublishers}
        />
        <Sort sortOrder={sortOrder} setSortOrder={setSortOrder} />
        <button className="reset" onClick={resetAll}>Reset</button>
      </div>
      <p>Showing <strong>{filteredBooks.length}</strong> books</p>
      <BookList books={filteredBooks} />
    </div>
  );
}

export default App;