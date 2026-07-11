import { Link } from 'react-router-dom'
import logo from '../../assets/download.jpeg'
import SearchBar from '../common/SearchBar'

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-800 bg-neutral-950/90 px-6 py-3 backdrop-blur sm:px-10">
      <Link to="/" className="flex shrink-0 items-center gap-2">
        <img src={logo} alt="MovieBrowser logo" className="h-9 w-9 rounded-full object-cover" />
        <span className="text-lg font-semibold tracking-wide text-neutral-100">
          Movie<span className="text-amber-500">Browser</span>
        </span>
      </Link>

      <div className="order-3 w-full sm:order-2 sm:w-auto sm:flex-1 sm:px-6">
        <SearchBar />
      </div>

      <ul className="order-2 flex items-center gap-4 text-sm text-neutral-300 sm:order-3">
        <li>
          <Link to="/" className="transition hover:text-amber-400">
            Home
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
