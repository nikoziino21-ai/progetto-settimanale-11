import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';

export default function NotFound() {
  return (
    <div className="py-5 text-center">
      <h1>404</h1>
      <p style={{ color: 'var(--txt-muted)' }}>Pagina non trovata.</p>
      <Link to="/">
        <Button variant="success">Torna alla Home</Button>
      </Link>
    </div>
  );
}
