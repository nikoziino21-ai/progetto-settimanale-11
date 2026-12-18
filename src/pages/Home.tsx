import { useEffect, useState } from 'react';
import { Alert, Button, Col, Row, Spinner } from 'react-bootstrap';
import { searchTracks } from '../services/deezer';
import { useAppSelector } from '../app/hooks';
import type { Track } from '../types/music';
import TrackCard from '../components/TrackCard';

const SECTIONS = [
  { key: 'rock', title: 'Rock classico', q: 'queen' },
  { key: 'pop', title: 'Pop', q: 'dua lipa' },
  { key: 'hiphop', title: 'Hip-Hop', q: 'eminem' },
];

export default function Home() {
  const recent = useAppSelector((s) => s.recent);
  const [data, setData] = useState<Record<string, Track[]>>({});
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const ctrl = new AbortController();
    setLoading(true);
    setFailed(false);
    Promise.all(
      SECTIONS.map(async (s) => [s.key, (await searchTracks(s.q, ctrl.signal)).slice(0, 6)] as const)
    )
      .then((entries) => setData(Object.fromEntries(entries)))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setFailed(true);
      })
      .finally(() => setLoading(false));
    return () => ctrl.abort();
  }, [attempt]);

  return (
    <div className="d-flex flex-column gap-4">
      {recent.length > 0 && (
        <section>
          <h4 className="mb-3">Ascoltati di recente</h4>
          <Row xs={2} md={3} xl={6} className="g-3">
            {recent.slice(0, 6).map((t, i) => (
              <Col key={t.id}>
                <TrackCard track={t} queue={recent} index={i} />
              </Col>
            ))}
          </Row>
        </section>
      )}

      {loading && <Spinner animation="border" variant="success" />}
      {failed && (
        <Alert variant="danger" className="d-flex align-items-center justify-content-between">
          <span>Le selezioni musicali non sono disponibili al momento.</span>
          <Button size="sm" variant="outline-danger" onClick={() => setAttempt((n) => n + 1)}>
            Riprova
          </Button>
        </Alert>
      )}

      {SECTIONS.map((sec) => {
        const list = data[sec.key] ?? [];
        if (!list.length) return null;
        return (
          <section key={sec.key}>
            <h4 className="mb-3">{sec.title}</h4>
            <Row xs={2} md={3} xl={6} className="g-3">
              {list.map((t, i) => (
                <Col key={t.id}>
                  <TrackCard track={t} queue={list} index={i} />
                </Col>
              ))}
            </Row>
          </section>
        );
      })}
    </div>
  );
}
