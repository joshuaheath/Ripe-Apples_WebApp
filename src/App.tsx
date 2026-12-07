import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import MovieDetail from './pages/MovieDetail'
import Layout from './components/Layout'


export default function App() {

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/movie-details/:id" element={<MovieDetail />} />
      </Route>
    </Routes>
  )
}
  