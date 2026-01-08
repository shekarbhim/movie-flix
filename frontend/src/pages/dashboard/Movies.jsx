import MovieCard from "../../components/movieCard/MovieCard";
import { movies } from "../../data/movieData";
import "./Movies.css";

const Movies = () => {
  return (
    <div>
      <h2 className="title-category">New Releases</h2>
      <div className="movies-container">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Movies;
