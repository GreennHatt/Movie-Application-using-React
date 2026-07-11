const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = 'https://api.themoviedb.org/3'
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p'

/**
 * Thrown whenever the TMDB API key is missing or a request fails,
 * so the UI can show a helpful, specific error message.
 */
export class TmdbError extends Error {
  constructor(message) {
    super(message)
    this.name = 'TmdbError'
  }
}

async function request(path, params = {}) {
  if (!API_KEY || API_KEY === 'your_tmdb_api_key_here') {
    throw new TmdbError(
      'Missing TMDB API key. Add your key to a .env file as VITE_TMDB_API_KEY (see .env.example).'
    )
  }

  const url = new URL(`${BASE_URL}${path}`)
  url.searchParams.set('api_key', API_KEY)
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value)
    }
  })

  let response
  try {
    response = await fetch(url.toString())
  } catch {
    throw new TmdbError('Network error while contacting TMDB. Check your connection and try again.')
  }

  if (!response.ok) {
    if (response.status === 401) {
      throw new TmdbError('TMDB rejected the API key. Double-check VITE_TMDB_API_KEY in your .env file.')
    }
    throw new TmdbError(`TMDB request failed (status ${response.status}). Please try again.`)
  }

  return response.json()
}

/** Fetch a page of currently popular movies. */
export function getPopularMovies(page = 1) {
  return request('/movie/popular', { page })
}

/** Fetch a page of trending movies for the day. */
export function getTrendingMovies(page = 1) {
  return request('/trending/movie/day', { page })
}

/** Search movies by title. */
export function searchMovies(query, page = 1) {
  return request('/search/movie', { query, page, include_adult: false })
}

/** Fetch full details for a single movie, including cast/crew and similar titles. */
export function getMovieDetails(id) {
  return request(`/movie/${id}`, { append_to_response: 'credits,similar,videos' })
}

/** Build a full image URL for a TMDB poster/backdrop path. */
export function getImageUrl(path, size = 'w500') {
  if (!path) return null
  return `${IMAGE_BASE_URL}/${size}${path}`
}
