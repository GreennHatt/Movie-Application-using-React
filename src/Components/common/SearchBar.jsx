import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

const SearchBar = ({ compact = false }) => {
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = query.trim()
    if (trimmed) {
      navigate(`/search?q=${encodeURIComponent(trimmed)}`)
    } else {
      navigate('/')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex w-full items-center gap-2 rounded-full bg-neutral-800/80 px-4 py-2 ring-1 ring-neutral-700 focus-within:ring-amber-500 ${
        compact ? 'max-w-xs' : 'max-w-xl'
      }`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="h-4 w-4 shrink-0 text-neutral-400"
      >
        <circle cx="11" cy="11" r="7" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for a movie…"
        className="w-full bg-transparent text-sm text-neutral-100 placeholder-neutral-500 outline-none"
      />
    </form>
  )
}

export default SearchBar
