import { Link } from 'react-router-dom'
import { getImageUrl } from '../../services/tmdb'

const MovieCard = ({ movie }) => {
  const poster = getImageUrl(movie.poster_path, 'w342')
  const year = movie.release_date ? movie.release_date.slice(0, 4) : '—'
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'

  return (
    <Link
      to={`/movie/${movie.id}`}
      className="group relative overflow-hidden rounded-xl bg-neutral-900 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="aspect-[2/3] w-full overflow-hidden bg-neutral-800">
        {poster ? (
          <img
            src={poster}
            alt={movie.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-4 text-center text-sm text-neutral-500">
            No poster available
          </div>
        )}
        <span className="absolute right-2 top-2 rounded-full bg-black/70 px-2 py-1 text-xs font-semibold text-amber-400">
          ★ {rating}
        </span>
      </div>
      <div className="p-3">
        <h3 className="truncate text-sm font-medium text-neutral-100" title={movie.title}>
          {movie.title}
        </h3>
        <p className="text-xs text-neutral-500">{year}</p>
      </div>
    </Link>
  )
}

export default MovieCard
