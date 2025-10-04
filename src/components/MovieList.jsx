// components/MovieList.jsx
export default function MovieList({ movies = [], onSelect }) {
  // 1) Av-dubblicera på imdbID (behåll första förekomsten)
  const unique = [];
  const seen = new Set();
  for (const m of movies) {
    const id = m?.imdbID;
    if (!id) { 
      unique.push(m);       // saknar id, släpp igenom (kommer få key med index)
      continue;
    }
    if (!seen.has(id)) {
      seen.add(id);
      unique.push(m);
    }
  }

  if (unique.length === 0) return null;

  return (
    <div className="movie-list">
      {unique.map((m, i) => {
        const poster =
          m?.posterUrl && m.posterUrl !== "N/A"
            ? m.posterUrl
            : "https://via.placeholder.com/300x450?text=No+Poster";

        return (
          <article
            key={`${m?.imdbID ?? 'noid'}-${i}`}   // alltid unik
            className="movie-card"
            onClick={() => onSelect?.(m?.imdbID)}
          >
            <div className="movie-poster">
              <img src={poster} alt={`${m?.title ?? 'Movie'} poster`} loading="lazy" />
            </div>
            <h3 className="movie-title">{m?.title ?? "Okänd titel"}</h3>
            <p className="movie-year">{m?.year ?? "—"}</p>
          </article>
        );
      })}
    </div>
  );
}
