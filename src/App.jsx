import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import MovieDetails from "./MovieDetails";
import { movies } from "./movies";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home movies={movies} />} />
      <Route path="/movie/:id" element={<MovieDetails movies={movies} />} />
    </Routes>
  );
}

export default App;
