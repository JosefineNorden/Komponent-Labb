import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [title, setTitle] = useState("");
  const [year, setYear] = useState(""); 

  function handleSubmit(e) {
    e.preventDefault();
    if (onSearch) {
        onSearch({ q: title, year: year });
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Titel:
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Skriv en filmtitel"
          required
        />
      </label>

      <label>
        År:
        <input
          type="number"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          placeholder="t.ex. 2010"
        />
      </label>

      <button type="submit">Sök</button>
    </form>
  );
}
