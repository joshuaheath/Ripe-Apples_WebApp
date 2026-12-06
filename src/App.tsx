import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import MovieDetail from './pages/MovieDetail'


export default function App() {

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/MovieDetails/:id" element={<MovieDetail />} />
    </Routes>
  )
}
  