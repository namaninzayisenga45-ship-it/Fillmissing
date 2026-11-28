export function CategoryStats({ movies }) {
  const counts = {};

  movies.forEach((movie) => {
    movie.genres.forEach((genre) => {
      counts[genre] = (counts[genre] || 0) + 1;
    });
  });

  return (
    <p className="quiet">
      {Object.entries(counts).map(([genre, count]) => (
        <span key={genre}>
          {genre}: {count}{" "}
        </span>
      ))}
    </p>
  );
}
