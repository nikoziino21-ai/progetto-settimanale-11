import { Route, Routes } from 'react-router-dom';
import AppLayout from './layout/AppLayout';
import Home from './pages/Home';
import SearchResults from './pages/SearchResults';
import Liked from './pages/Liked';
import Artist from './pages/Artist';
import Album from './pages/Album';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/preferiti" element={<Liked />} />
        <Route path="/artista/:id" element={<Artist />} />
        <Route path="/album/:id" element={<Album />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
