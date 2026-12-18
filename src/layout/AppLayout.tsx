import { useState, type FormEvent } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Badge, Button, Form } from 'react-bootstrap';
import { useAppSelector } from '../app/hooks';
import { useTheme } from '../context/ThemeContext';
import PlayerBar from '../components/PlayerBar';

export default function AppLayout() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const likedCount = useAppSelector((s) => s.liked.length);
  const { theme, toggleTheme } = useTheme();

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <div className="app-shell">
      <header className="mobile-topbar">
        <div className="d-flex align-items-center gap-2 flex-wrap">
          <NavLink
            to="/"
            className="text-decoration-none fw-bold px-2"
            style={{ color: 'var(--accent)' }}
          >
            Spotify
          </NavLink>
          <NavLink to="/" className="side-link">Home</NavLink>
          <NavLink to="/preferiti" className="side-link gap-2">
            Preferiti <Badge bg="success">{likedCount}</Badge>
          </NavLink>
          <NavLink to="/search?q=queen" className="side-link">Ricerca</NavLink>
        </div>
        <div className="d-flex gap-2 align-items-center">
          <Form onSubmit={onSearch} className="d-flex gap-1">
            <Form.Control
              size="sm"
              placeholder="Cerca brani..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Button size="sm" type="submit" variant="success">Vai</Button>
          </Form>
          <Button size="sm" variant="outline-secondary" onClick={toggleTheme}>
            {theme === 'dark' ? '☀' : '☾'}
          </Button>
        </div>
      </header>

      <div className="app-body">
        <aside className="desktop-sidebar">
          <NavLink
            to="/"
            className="text-decoration-none fs-5 fw-bold px-2"
            style={{ color: 'var(--accent)' }}
          >
            Spotify Redux
          </NavLink>
          <Form onSubmit={onSearch} className="d-flex flex-column gap-2">
            <Form.Control
              size="sm"
              placeholder="Cerca artista o brano"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Button size="sm" type="submit" variant="success">Cerca</Button>
          </Form>
          <nav className="d-flex flex-column gap-1">
            <NavLink to="/" className="side-link">Home</NavLink>
            <NavLink to="/preferiti" className="side-link">
              <span>Preferiti</span>
              <Badge bg="success">{likedCount}</Badge>
            </NavLink>
          </nav>
          <div className="mt-auto">
            <Button size="sm" variant="outline-secondary" className="w-100" onClick={toggleTheme}>
              Tema: {theme === 'dark' ? 'Scuro' : 'Chiaro'}
            </Button>
          </div>
        </aside>

        <main className="main-area">
          <Outlet />
        </main>
      </div>

      <PlayerBar />
    </div>
  );
}
