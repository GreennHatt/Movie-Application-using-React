import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Loader from '../Components/common/Loader'
import ErrorMessage from '../Components/common/ErrorMessage'
import { getMovieDetails, getImageUrl } from '../services/tmdb'

const MovieDetails = () => {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)
  const [reloadToken, setReloadToken] = useState(0)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setStatus('loading')
      setError(null)
      try {
        const data = await getMovieDetails(id)
        if (cancelled) return
        setMovie(data)
        setStatus('success')
      } catch (err) {
        if (cancelled) return
        setError(err.message || 'Could not load this movie.')
        setStatus('error')
      }
    }

    load()
    window.scrollTo({ top: 0 })
    return () => {
      cancelled = true
    }
  }, [id, reloadToken])

  if (status === 'loading') return <Loader label="Loading movie details…" />
  if (status === 'error') {
    return <ErrorMessage message={error} onRetry={() => setReloadToken((t) => t + 1)} />
  }
  if (!movie) return null

  const backdrop = getImageUrl(movie.backdrop_path, 'w1280')
  const poster = getImageUrl(movie.poster_path, 'w500')
  const year = movie.release_date ? movie.release_date.slice(0, 4) : '—'
  const runtime = movie.runtime ? `${movie.runtime} min` : '—'
  const director = movie.credits?.crew?.find((c) => c.job === 'Director')
  const cast = movie.credits?.cast?.slice(0, 6) || []

  return (
    <div className="pb-16">
      <div className="relative h-[40vh] min-h-[280px] w-full overflow-hidden bg-neutral-900 sm:h-[50vh]">
        {backdrop && (
          <img
            src={backdrop}
            alt=""
            className="h-full w-full object-cover opacity-40"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-transparent" />
      </div>

      <div className="container mx-auto -mt-32 px-6 sm:px-10">
        <Link to="/" className="mb-6 inline-block text-sm text-amber-400 hover:underline">
          ← Back to browsing
        </Link>

        <div className="flex flex-col gap-8 md:flex-row">
          <div className="w-40 shrink-0 overflow-hidden rounded-xl shadow-2xl sm:w-56">
            {poster ? (
              <img src={poster} alt={movie.title} className="w-full" />
            ) : (
              <div className="flex aspect-[2/3] w-full items-center justify-center bg-neutral-800 text-sm text-neutral-500">
                No poster
              </div>
            )}
          </div>

          <div className="flex-1">
            <h1 className="text-2xl font-bold text-neutral-50 sm:text-4xl">
              {movie.title}{' '}
              <span className="font-normal text-neutral-400">({year})</span>
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-neutral-300">
              <span className="rounded-full bg-amber-500/10 px-3 py-1 font-semibold text-amber-400">
                ★ {movie.vote_average?.toFixed(1) ?? 'N/A'}
              </span>
              <span>{runtime}</span>
              <span>{movie.genres?.map((g) => g.name).join(', ')}</span>
            </div>

            {movie.tagline && (
              <p className="mt-4 italic text-neutral-400">"{movie.tagline}"</p>
            )}

            <h2 className="mt-6 text-lg font-semibold text-neutral-100">Overview</h2>
            <p className="mt-2 max-w-3xl leading-relaxed text-neutral-300">
              {movie.overview || 'No overview available.'}
            </p>

            {director && (
              <p className="mt-4 text-sm text-neutral-400">
                <span className="font-semibold text-neutral-200">Director: </span>
                {director.name}
              </p>
            )}

            {cast.length > 0 && (
              <div className="mt-6">
                <h2 className="text-lg font-semibold text-neutral-100">Cast</h2>
                <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm text-neutral-400">
                  {cast.map((actor) => (
                    <span key={actor.id}>
                      {actor.name}{' '}
                      <span className="text-neutral-600">as {actor.character}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetails
