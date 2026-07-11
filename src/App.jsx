import { Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Home from './pages/Home'
import MovieDetails from './pages/MovieDetails'

const App = () => {
  return (
    <div className="min-h-screen bg-neutral-950">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route
          path="*"
          element={
            <div className="py-32 text-center text-neutral-400">
              Page not found.
            </div>
          }
        />
      </Routes>
    </div>
  )
}

export default App
