import { useEffect, useState } from "react";

export function EditDialog({ movie, onClose, setMovies, setError }) {
  const [draft, setDraft] = useState({ title: "", rating: "", summary: "" });

  useEffect(() => {
    if (!movie) return;
    setDraft({
      title: movie.title,
      rating: movie.rating === "—" ? "" : String(movie.rating),
      summary: movie.summary,
    });
  }, [movie]);

  if (!movie) return null;

  function updateField(event) {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
  }

  function saveMovie(event) {
  event.preventDefault();

  const updatedMovie = {
    ...movie,
    title: draft.title.trim(),
    rating: Number(draft.rating) || 0,
    summary: draft.summary.trim() || "No description available.",
  };

  setMovies((current) =>
    current.map((item) =>
      item.id === movie.id ? updatedMovie : item
    )
  );

  setError("");
  onClose();
}

  return (
    <div className="dialog-back" role="presentation" onClick={onClose}>
      <form
        className="dialog"
        role="dialog"
        aria-label="Edit show"
        onClick={(event) => event.stopPropagation()}
        onSubmit={saveMovie}
      >
        <p className="eyebrow">Update</p>
        <h2>{movie.title}</h2>
        <label>
          Title
          <input name="title" value={draft.title} onChange={updateField} required />
        </label>
        <label>
          Rating
          <input name="rating" value={draft.rating} onChange={updateField} inputMode="decimal" />
        </label>
        <label>
          Description
          <input name="summary" value={draft.summary} onChange={updateField} />
        </label>
        <div className="dialog-actions">
          <button className="primary" type="submit">
            Save
          </button>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
