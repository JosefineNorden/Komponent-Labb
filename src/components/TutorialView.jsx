import SearchBar from "./SearchBar.jsx";
import MovieCard from "./MovieCard.jsx";
import MovieList from "./MovieList.jsx";
import MovieDetails from "./MovieDetails.jsx";
import FavoriteButton from "./FavoriteButton.jsx";

export default function TutorialView() {
  const poster = "https://via.placeholder.com/120x180?text=Poster";
  const movie = {
    imdbID: "tt1375666",
    title: "Inception",
    year: "2010",
    posterUrl: poster,
    plot:
      "En tjuv som stjäl hemligheter genom dröm-intrång får ett omöjligt uppdrag."
  };
  const movies = [
    { imdbID: "tt1375666", title: "Inception", year: "2010", posterUrl: poster },
    { imdbID: "tt0816692", title: "Interstellar", year: "2014", posterUrl: poster },
  ];

  const code = {
    searchBar: `<SearchBar onSearch={({ q, year }) => console.log(q, year)} />`,
    movieCard: `<MovieCard
  imdbID={movie.imdbID}
  title={movie.title}
  year={movie.year}
  posterUrl={movie.posterUrl}
  onSelect={(id) => console.log("Vald:", id)}
/>`,
    movieList: `<MovieList
  movies={movies}
  onSelect={(id) => console.log("Vald:", id)}
/>`,
    movieDetails: `<MovieDetails
  title={movie.title}
  year={movie.year}
  posterUrl={movie.posterUrl}
  plot={movie.plot}
/>`,
    favoriteButton: `<FavoriteButton
  isFavorite={true}
  onToggle={() => console.log("toggle")}
 />`,
  };

  return (
    <section className="tutorial">
      <h2>Komponentbibliotek – Tutorial</h2>

      <article className="t-block">
        <header>
          <h3>SearchBar</h3>
          <p>Tar titel (och ev. år) och anropar <code>onSearch</code>.</p>
        </header>
        <pre className="code"><code>{code.searchBar}</code></pre>
        <div className="demo">
          <SearchBar onSearch={({ q, year }) => alert(`Sök: ${q} (${year || "-"})`)} />
        </div>
      </article>

      <article className="t-block">
        <header>
          <h3>MovieCard</h3>
          <p>Visar titel, år och poster. Klick kan fångas med <code>onSelect</code>.</p>
        </header>
        <pre className="code"><code>{code.movieCard}</code></pre>
        <div className="demo">
          <MovieCard
            imdbID={movie.imdbID}
            title={movie.title}
            year={movie.year}
            posterUrl={movie.posterUrl}
            onSelect={(id) => alert("Vald: " + id)}
          />
        </div>
      </article>

      <article className="t-block">
        <header>
          <h3>MovieList</h3>
          <p>Renderar flera <code>MovieCard</code> från en array.</p>
        </header>
        <pre className="code"><code>{code.movieList}</code></pre>
        <div className="demo">
          <MovieList movies={movies} onSelect={(id) => alert("Vald: " + id)} />
        </div>
      </article>

      <article className="t-block">
        <header>
          <h3>MovieDetails</h3>
          <p>Visar detaljer för en film (titel, år, bild, plot).</p>
        </header>
        <pre className="code"><code>{code.movieDetails}</code></pre>
        <div className="demo">
          <MovieDetails
            title={movie.title}
            year={movie.year}
            posterUrl={movie.posterUrl}
            plot={movie.plot}
          />
        </div>
      </article>

      <article className="t-block">
        <header>
          <h3>FavoriteButton</h3>
          <p>Togglar favoritstatus via <code>isFavorite</code> och <code>onToggle</code>.</p>
        </header>
        <pre className="code"><code>{code.favoriteButton}</code></pre>
        <div className="demo">
          <FavoriteButton isFavorite={false} onToggle={() => alert("Toggle!")} />
        </div>
      </article>
    </section>
  );
}
