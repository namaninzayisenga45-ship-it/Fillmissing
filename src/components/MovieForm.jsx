import { useState } from "react";

const EMPTY = {
  title: "",
  year: "",
  genres: "",
  rating: "",
  image: "",
  summary: "",
};

export function MovieForm({ setMovies, setError }) {
  const [draft, setDraft] = useState(EMPTY);

  function updateField(event) {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
  }

  
function addMovie(event) {
  event.preventDefault();

  const newMovie = {
    id: `custom-${Date.now()}`,
    title: draft.title.trim(),
    year: draft.year || "Unknown",
    genres: draft.genres
      .split(",")
      .map((genre) => genre.trim())
      .filter(Boolean),
    rating: Number(draft.rating) || 0,
    image: draft.image,
    imageLarge: draft.image,
    summary: draft.summary || "No description available.",
    runtime: "Unknown",
    status: "Unknown",
    language: "Unknown",
  };

  setMovies((current) => [newMovie, ...current]);
  setError("");
  setDraft(EMPTY);
}


  return (
    <form className="panel" onSubmit={addMovie}>
      <p className="eyebrow">Add</p>
      <h2>New show</h2>
      <label>
        Title
        <input name="title" value={draft.title} onChange={updateField} required />
      </label>
      <label>
        Year
        <input name="year" value={draft.year} onChange={updateField} />
      </label>
      <label>
        Genres
        <input name="genres" value={draft.genres} onChange={updateField} placeholder="Drama, Crime" />
      </label>
      <label>
        Rating
        <input name="rating" value={draft.rating} onChange={updateField} inputMode="decimal" />
      </label>
      <label>
        Poster URL
        <input name="image" value={draft.image} onChange={updateField} />
      </label>
      <label>
        Description
        <input name="summary" value={draft.summary} onChange={updateField} />
      </label>
      <button className="primary" type="submit">
        Add show
      </button>
    </form>
  );
}
