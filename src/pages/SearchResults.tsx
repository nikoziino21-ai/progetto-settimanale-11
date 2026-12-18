import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Alert, Col, Form, Row, Spinner } from 'react-bootstrap';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { clearSearch, searchSongs } from '../features/search/searchSlice';
import TrackCard from '../components/TrackCard';

type SortMode = 'relevance' | 'title' | 'duration';

export default function SearchResults() {
  const [params] = useSearchParams();
  const q = params.get('q')?.trim() ?? '';
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector((s) => s.search);
  const [sortBy, setSortBy] = useState<SortMode>('relevance');

  useEffect(() => {
    if (!q) {
      dispatch(clearSearch());
      return;
    }
    const req = dispatch(searchSongs(q));
    return () => {
      req.abort();
    };
  }, [q, dispatch]);

  const sorted = useMemo(() => {
    if (sortBy === 'title') return [...items].sort((a, b) => a.title.localeCompare(b.title));
    if (sortBy === 'duration') return [...items].sort((a, b) => a.duration - b.duration);
    return items;
  }, [items, sortBy]);

  return (
    <div>
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <h3 className="m-0">{q ? `Risultati per "${q}"` : 'Ricerca'}</h3>
        <Form.Select
          size="sm"
          style={{ width: 190 }}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortMode)}
          aria-label="Ordina risultati"
        >
          <option value="relevance">Rilevanza</option>
          <option value="title">Titolo (A-Z)</option>
          <option value="duration">Durata</option>
        </Form.Select>
      </div>

      {status === 'loading' && <Spinner animation="border" variant="success" />}
      {status === 'failed' && <Alert variant="danger">{error || 'Errore nella ricerca'}</Alert>}
      {status === 'succeeded' && sorted.length === 0 && (
        <Alert variant="secondary">Nessun risultato trovato per "{q}".</Alert>
      )}

      <Row xs={2} md={3} xl={5} className="g-3">
        {sorted.map((t, i) => (
          <Col key={t.id}>
            <TrackCard track={t} queue={sorted} index={i} />
          </Col>
        ))}
      </Row>
    </div>
  );
}
