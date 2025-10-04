const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = import.meta.env.VITE_OMDB_BASEURL || "https://www.omdbapi.com/";

/**
 * Sök filmer via OMDb
 * @param {object} opts
 * @param {string} opts.q  
 * @param {string} [opts.year] 
 * @param {number} [opts.page=1]
 * @returns {Promise<{items: Array<{imdbID:string,title:string,year:string,posterUrl:string}>, total:number}>}
 */
export async function searchMovies({ q, year, page = 1 }) {
  if (!q || !q.trim()) {
    return { items: [], total: 0 };
  }

  const url = new URL(BASE_URL);
  url.searchParams.set("apikey", API_KEY);
  url.searchParams.set("s", q.trim());
  url.searchParams.set("type", "movie");
  url.searchParams.set("page", String(page));
  if (year && String(year).trim()) url.searchParams.set("y", String(year).trim());

  const res = await fetch(url.toString());
  const data = await res.json();

  if (data.Response === "False") {
    
    return { items: [], total: 0, error: data.Error };
  }

  const items = (data.Search || []).map(m => ({
    imdbID: m.imdbID,
    title: m.Title,
    year: m.Year,
    posterUrl: m.Poster && m.Poster !== "N/A" ? m.Poster : "",
  }));

  return { items, total: Number(data.totalResults) || items.length };
}

export async function getMovieById(imdbID) {
  if (!imdbID) throw new Error("imdbID saknas");

  const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
  const BASE_URL = import.meta.env.VITE_OMDB_BASEURL || "https://www.omdbapi.com/";

  const url = new URL(BASE_URL);
  url.searchParams.set("apikey", API_KEY);
  url.searchParams.set("i", imdbID);
  url.searchParams.set("plot", "full");

  const res = await fetch(url.toString());
  const data = await res.json();

  if (data.Response === "False") {
    throw new Error(data.Error || "Kunde inte hämta filmens detaljer");
  }

  return {
    imdbID: data.imdbID,
    title: data.Title,
    year: data.Year,
    posterUrl: data.Poster && data.Poster !== "N/A" ? data.Poster : "",
    plot: data.Plot && data.Plot !== "N/A" ? data.Plot : "",
  };
}

