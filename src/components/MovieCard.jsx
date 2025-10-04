export default function MovieCard({ title, year, posterUrl, imdbID, onSelect }) {
  function handleClick() {
    if (onSelect && imdbID) onSelect(imdbID);
  }

  return (
    <article className="movie-card" onClick={handleClick}>
      <div className="movie-poster">
        {posterUrl ? (
          <img src={posterUrl} alt={`Poster för ${title}`} />
        ) : (
          <div className="poster-placeholder">Ingen bild</div>
        )}
      </div>

      <div className="movie-info">
        <h3 className="movie-title">{title}</h3>
        {year && <p className="movie-year">{year}</p>}
      </div>
    </article>
  );
}


