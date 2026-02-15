import { useState } from "react";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([
    { title: "Inception", year: 2010 },
    { title: "Interstellar", year: 2014 },
    { title: "Avatar", year: 2009 }
  ]);

  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");

  const addMovie = () => {
    if (title.trim() !== "" && year.trim() !== "") {
      setMovies([...movies, { title, year }]);
      setTitle("");
      setYear("");
    }
  };

  const deleteMovie = (index) => {
    setMovies(movies.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h1>🎬 Movie Management App</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Movie Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />

        <button onClick={addMovie}>Add Movie</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Year</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {movies.map((movie, index) => (
            <tr key={index}>
              <td>{movie.title}</td>
              <td>{movie.year}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => deleteMovie(index)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;