//
// - id
// - title
// - year
// - rating
// - poster (may be empty)
// - genre
// . Fetch movie data once when the application loads using useEffect.
// 2. Display movies in a list or grid format.
// 3. Implement a controlled search bar to filter movies by title.
// 4. Search must be debounced (~300ms) with proper cleanup.
// 5. Display a live indicator: 'Showing X of Y movies'. For example (3 of 10 movies).
// 6. Handle loading, error, empty results, and missing poster states.
//
import React, { useState, useEffect} from "react";

const MovieDisplayPage = (props) => {
    const [theme,setThame]= useState(props.theme)
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
console.log(theme)
  const url = "https://6954cf161cd5294d2c7d8aad.mockapi.io/api/v1/movies";
  const fetchMovies = async () => {
    setLoading(true);
    try {
      const response = await fetch(url);
      const data = await response.json();
      setMovies(data)
      setFilteredMovies(data);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const searcedMovieData = () => {
    const filteredData = movies.filter((movie) =>
      movie.title.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredMovies(filteredData);
  };
  useEffect(() => {
    const timer = setTimeout(() => {
      searcedMovieData();
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);
  return (
    <>
      <div className="container">
        <input
          type="text"
          placeholder="Enter movie name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={fetchMovies}>Search</button>
        {/* <button onClick={searcedMovieData}>Get Movies</button> */}
        <ul className="movies">
          {filteredMovies.map((movie, id) => (
            <li key={movie.id}>
              
              <img src={movie.poster} alt={movie.title} />
              <h3 id="title">{movie.title}</h3>
              <p id="year">Year: {movie.year}</p>
              <p id="rating">Rating: {movie.rating}</p>
              <p id="genre">Genre: {movie.genre}</p>
            </li>
          ))}
        </ul>
        <img src={filteredMovies.poster} />
      </div>
    </>
  );
};

export default MovieDisplayPage;
