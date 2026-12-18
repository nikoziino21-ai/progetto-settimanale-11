# progetto-settimanale-11

Web app ispirata a Spotify sviluppata in React e TypeScript con Redux Toolkit, RTK Query, React Router e React Bootstrap, collegata al proxy Deezer per ricerca, anteprime audio, artisti e album

Struttura e stato

- Store configurato con `configureStore` e persistenza in `localStorage` tramite `preloadedState` e `store.subscribe` (`liked` e `recent` sopravvivono al refresh)
- `playerSlice` e `recentSlice` collegati tramite `extraReducers` sulla stessa azione (`playFromQueue`): avviando un brano si aggiornano insieme coda del player e storico recenti
- `likedSlice` con salvataggio dell'intero brano, selettori per ID e durata totale, badge nella sidebar e azioni per riprodurre tutto o svuotare
- `searchSlice` con `createAsyncThunk` e supporto all'annullamento della richiesta precedente (`AbortController` / `abort()`)
- `deezerApi` (RTK Query) per il recupero di dettagli e tracce di artisti e album, con fallback opzionale verso gli header RapidAPI solo su risposta di autorizzazione negata

Pagine e interfaccia

- Form di ricerca collegato a `/search?q=...`, ordinamento dei risultati (rilevanza, titolo, durata) e pagina 404
- Home con tre sezioni tematiche e riga degli ascoltati di recente quando presente
- Player basato su `<audio>` e `useRef` con coda, precedente/successivo, passaggio automatico al brano successivo, ripeti, shuffle, volume e barra di avanzamento cliccabile
- Breakpoint a 936px per passare dalla sidebar alla barra superiore su schermi stretti, più tema chiaro/scuro gestito via Context
