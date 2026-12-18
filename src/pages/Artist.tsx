import { useParams } from 'react-router-dom';
import { Alert, Col, Row, Spinner } from 'react-bootstrap';
import { useArtistByIdQuery, useArtistTracksQuery } from '../services/deezerApi';
import TrackCard from '../components/TrackCard';

export default function Artist() {
  const { id = '' } = useParams();
  const { data: artist, isLoading: l1, error: e1 } = useArtistByIdQuery(id, { skip: !id });
  const { data: tracks = [], isLoading: l2 } = useArtistTracksQuery(id, { skip: !id });

  if (l1 || l2) return <Spinner animation="border" variant="success" />;
  if (e1 || !artist) return <Alert variant="secondary">Artista non trovato.</Alert>;

  return (
    <div>
      <div className="d-flex align-items-center gap-3 mb-4">
        {artist.picture_medium && (
          <img
            src={artist.picture_medium}
            alt={artist.name}
            style={{ width: 96, height: 96, borderRadius: '50%', objectFit: 'cover' }}
          />
        )}
        <div>
          <h2 className="m-0">{artist.name}</h2>
          {artist.nb_fan !== undefined && (
            <div className="small" style={{ color: 'var(--txt-muted)' }}>
              {artist.nb_fan.toLocaleString('it-IT')} fan
            </div>
          )}
        </div>
      </div>

      {!tracks.length ? (
        <Alert variant="secondary">Nessun brano disponibile per questo artista.</Alert>
      ) : (
        <Row xs={2} md={3} xl={5} className="g-3">
          {tracks.map((t, i) => (
            <Col key={t.id}>
              <TrackCard track={t} queue={tracks} index={i} />
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
}
