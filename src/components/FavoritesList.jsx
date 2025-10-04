import MovieList from "./MovieList.jsx";

export default function FavoritesList({ favorites, onSelect }) {
  return (
    <section className="favorites-section">
      <h2>Favoriter</h2>
      {favorites && favorites.length > 0 ? (
        <MovieList movies={favorites} onSelect={onSelect} />
      ) : (
        <p>Inga favoriter ännu.</p>
      )}
    </section>
  );
}
