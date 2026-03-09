import { useParams, Link } from "react-router-dom";

export default function MovieDetails({ movies }) {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) return <h2>Movie not found</h2>;

  return (
    <div>
      <h1>{movie.title}</h1>
      <p>{movie.description}</p>
      <iframe
        width="560"
        height="315"
        src={movie.trailer}
        title={movie.title}
        allowFullScreen
      ></iframe>
      <br />
      <Link to="/">⬅ Back Home</Link>
    </div>
  );
}
