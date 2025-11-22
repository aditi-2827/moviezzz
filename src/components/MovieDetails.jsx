import { useState, useEffect } from "react";
import { getMovieDetails } from "../services/api";
import "../css/MovieDetails.css";

function MovieDetails({ movie, onClose }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const data = await getMovieDetails(movie.id);
        setDetails(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load movie details");
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [movie.id]);

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains("modal-overlay")) {
      onClose();
    }
  };

  if (loading) {
    return (
      <div className="modal-overlay" onClick={handleOverlayClick}>
        <div className="modal-content">
          <div className="loading">Loading movie details...</div>
        </div>
      </div>
    );
  }

  if (error || !details) {
    return (
      <div className="modal-overlay" onClick={handleOverlayClick}>
        <div className="modal-content">
          <button className="close-button" onClick={onClose}>
            ✕
          </button>
          <div className="error-message">{error || "Failed to load details"}</div>
        </div>
      </div>
    );
  }

  const trailer = details.videos?.results?.find(
    (video) => video.type === "Trailer" && video.site === "YouTube"
  );

  const cast = details.credits?.cast?.slice(0, 6) || [];

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content">
        <button className="close-button" onClick={onClose}>
          ✕
        </button>

        <div className="modal-header">
          {details.poster_path && (
            <img
              src={`https://image.tmdb.org/t/p/w500${details.poster_path}`}
              alt={details.title}
              className="modal-poster"
            />
          )}
          <div className="modal-info">
            <h2>{details.title}</h2>
            <p className="tagline">{details.tagline}</p>
            <div className="meta-info">
              <span className="rating">⭐ {details.vote_average?.toFixed(1)}</span>
              <span className="release-date">
                {new Date(details.release_date).getFullYear()}
              </span>
              <span className="runtime">{details.runtime} min</span>
            </div>
            <div className="genres">
              {details.genres?.map((genre) => (
                <span key={genre.id} className="genre-tag">
                  {genre.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-body">
          <div className="section">
            <h3>Overview</h3>
            <p>{details.overview}</p>
          </div>

          {cast.length > 0 && (
            <div className="section">
              <h3>Cast</h3>
              <div className="cast-grid">
                {cast.map((actor) => (
                  <div key={actor.id} className="cast-member">
                    {actor.profile_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                        alt={actor.name}
                        className="cast-photo"
                      />
                    ) : (
                      <div className="cast-photo-placeholder">?</div>
                    )}
                    <p className="actor-name">{actor.name}</p>
                    <p className="character-name">{actor.character}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {trailer && (
            <div className="section">
              <h3>Trailer</h3>
              <div className="trailer-container">
                <iframe
                  src={`https://www.youtube.com/embed/${trailer.key}`}
                  title="Movie Trailer"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
