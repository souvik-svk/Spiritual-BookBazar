import React from "react";

function Checkbox({ label, value, selectedSet, setFn }) {
  const checked = selectedSet.has(value);
  const toggle = () => {
    const newSet = new Set(selectedSet);
    if (checked) newSet.delete(value);
    else newSet.add(value);
    setFn(newSet);
  };
  return (
    <label className="checkbox">
      <input type="checkbox" checked={checked} onChange={toggle} />
      {label}
    </label>
  );
}

export default function Filters({
  books,
  selectedGenres,
  setSelectedGenres,
  selectedAuthors,
  setSelectedAuthors,
  selectedPublishers,
  setSelectedPublishers,
}) {
  const genres = [...new Set(books.map((b) => b.genre))];
  const authors = [...new Set(books.map((b) => b.author))];
  const publishers = [...new Set(books.map((b) => b.publisher))];

  return (
    <div className="filters">
      <div className="filterGroup">
        <h4>Genre</h4>
        {genres.map((g) => (
          <Checkbox key={g} label={g} value={g} selectedSet={selectedGenres} setFn={setSelectedGenres} />
        ))}
      </div>
      <div className="filterGroup">
        <h4>Author</h4>
        {authors.map((a) => (
          <Checkbox key={a} label={a} value={a} selectedSet={selectedAuthors} setFn={setSelectedAuthors} />
        ))}
      </div>
      <div className="filterGroup">
        <h4>Publisher</h4>
        {publishers.map((p) => (
          <Checkbox key={p} label={p} value={p} selectedSet={selectedPublishers} setFn={setSelectedPublishers} />
        ))}
      </div>
    </div>
  );
}