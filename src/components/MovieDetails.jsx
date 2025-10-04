export default function MovieDetails({ title, year, posterUrl, plot }) {
  return (
    <article className="movie-details">
      <div className="movie-details__poster">
        {posterUrl ? (
          <img src={posterUrl} alt={`Poster för ${title}`} />
        ) : (
          <div className="poster-placeholder">Ingen bild</div>
        )}
      </div>

      <div className="movie-details__info">
        <h2>{title}</h2>
        {year && <p>År: {year}</p>}
        {plot ? <p>{plot}</p> : <p><em>Ingen beskrivning.</em></p>}
      </div>
    </article>
  );
}
