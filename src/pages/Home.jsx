import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Hero from '../Components/Hero/Hero'
import MovieCard from '../Components/common/MovieCard'
import Loader from '../Components/common/Loader'
import ErrorMessage from '../Components/common/ErrorMessage'
import { getPopularMovies, searchMovies } from '../services/tmdb'

const Home = () => {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''

  const [movies, setMovies] = useState([])
  const [status, setStatus] = useState('idle') // idle | loading | error | success
  const [error, setError] = useState(null)
  const [reloadToken, setReloadToken] = useState(0)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setStatus('loading')
      setError(null)
      try {
        const data = query ? await searchMovies(query) : await getPopularMovies()
        if (cancelled) return
        setMovies(data.results || [])
        setStatus('success')
      } catch (err) {
        if (cancelled) return
        setError(err.message || 'Something went wrong.')
        setStatus('error')
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [query, reloadToken])

  return (
    <div>
      {!query && <Hero />}

      <div className="container mx-auto px-6 py-10 sm:px-10">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-neutral-100">
            {query ? `Results for "${query}"` : 'Popular right now'}
          </h2>
        </div>

        {status === 'loading' && <Loader />}

        {status === 'error' && (
          <ErrorMessage message={error} onRetry={() => setReloadToken((t) => t + 1)} />
        )}

        {status === 'success' && movies.length === 0 && (
          <p className="py-16 text-center text-neutral-400">
            No movies found. Try a different search.
          </p>
        )}

        {status === 'success' && movies.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Home
