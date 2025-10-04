import { useEffect, useState } from 'react'
import './App.css'
import SearchBar from './components/SearchBar.jsx'
import MovieList from './components/MovieList.jsx'
import MovieDetails from './components/MovieDetails.jsx'
import FavoriteButton from './components/FavoriteButton.jsx'
import FavoritesList from './components/FavoritesList.jsx'
import { getMovieById } from './api/omdb.js'
import { searchMovies } from './api/omdb.js'
import TutorialView from './components/TutorialView.jsx';

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showTutorial, setShowTutorial] = useState(false);


  // Favoriter
const [favorites, setFavorites] = useState(() => {
  try {
    const raw = localStorage.getItem("favorites");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
});

useEffect(() => {
  localStorage.setItem("favorites", JSON.stringify(favorites));
}, [favorites]);

function isFavorite(id) {
  return favorites.some(f => f.imdbID === id);
}

function toggleFavorite(movie) {
  setFavorites(prev =>
    isFavorite(movie.imdbID)
      ? prev.filter(f => f.imdbID !== movie.imdbID)
      : [...prev, movie]
  );
}

  async function handleSearch({ q, year }) {
    try {
      const res = await searchMovies({ q, year });
      setMovies(res.items);
      setSelectedMovie(null);
    } catch (err) {
      console.error("Sökfel:", err);
      setMovies([]);
    }
  }

  async function handleSelect(imdbID) {
    try {
      const movie = await getMovieById(imdbID);
      setSelectedMovie(movie);
    } catch (err) {
      console.error("Fel vid hämtning av detaljer:", err);
    }
  }

  

  return (
    <div>
      <h1>Komponent-Labb</h1>

    
      <button onClick={() => setShowTutorial(v => !v)}>
        {showTutorial ? 'Dölj tutorial' : 'Visa tutorial'}
      </button>

      {showTutorial && (
        <>
          <hr />
          <TutorialView />
          <hr />
        </>
      )}

      <SearchBar onSearch={handleSearch} />
      <MovieList movies={movies} onSelect={handleSelect} />

      <hr />

      {selectedMovie && (
        <>
          <MovieDetails
            title={selectedMovie.title}
            year={selectedMovie.year}
            posterUrl={selectedMovie.posterUrl}
            plot={selectedMovie.plot}
          />
          <FavoriteButton
            isFavorite={isFavorite(selectedMovie.imdbID)}
            onToggle={() => toggleFavorite(selectedMovie)}
          />
          <hr />
        </>
      )}

      <FavoritesList favorites={favorites} onSelect={handleSelect} />
    </div>
  );
}

export default App;
