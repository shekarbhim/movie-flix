import "./MovieCard.css";

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      {/* Poster */}
      <img src={movie.image} className="movie-img" alt={movie.title} />

      {/* Bottom overlay (appears on hover) */}
      <div className="movie-overlay">
        <div className="play-add-container">
          <div>
            <button className="watch-btn">
              <img
                className="play-btn"
                src="/src/assets/icons/play-button.png"
                alt="play"
              />
              Watch Now
            </button>
          </div>

          <div>
            <img
              className="add-btn"
              src="/src/assets/icons/add-button.png"
              alt="add"
            />
          </div>
        </div>

        <div className="movie-info">
          <h4>{movie.title}</h4>
          <p>
            {movie.year} • {movie.duration} • {movie.genres.join(" • ")}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
