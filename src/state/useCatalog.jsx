
import { useState, useEffect } from "react";

export function useCatalog() {
  const [products, setProducts] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadShows() {
      try {
        const response = await fetch(
          "https://api.tvmaze.com/shows?page=0"
        );

        if (!response.ok) {
          throw new Error("Failed to load shows");
        }

        const data = await response.json();

        const movies = data.slice(0, 100).map((show) => ({
          id: show.id,
          title: show.name,
          year: show.premiered
            ? show.premiered.slice(0, 4)
            : "Unknown",
          genres: show.genres || [],
          rating: show.rating?.average ?? 0,
          image: show.image?.medium ?? "",
          imageLarge: show.image?.original ?? "",
          summary: show.summary
  ? new DOMParser()
      .parseFromString(show.summary, "text/html")
      .body.textContent.trim()
  : "No description available.",
          runtime: show.runtime
            ? `${show.runtime} min`
            : "Unknown",
          status: show.status || "Unknown",
          language: show.language || "Unknown",
        }));

        setProducts(movies);
      } catch (err) {
        setError(err.message);
      }
    }

    loadShows();
  }, []);

  return { products, setProducts, error, setError };
}
