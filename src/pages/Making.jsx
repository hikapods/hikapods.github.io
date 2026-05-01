import '../styles/pages/making.css';

function Making() {
  return (
    <section className="page">
      <h1>Making</h1>
      <p>
        I like making things with my hands because it slows me down in the best way. This page will grow with photos
        over time.
      </p>
      <div className="mood-grid" aria-label="Making gallery placeholder">
        <div className="placeholder-tile">[Image placeholder]</div>
        <div className="placeholder-tile">[Image placeholder]</div>
        <div className="placeholder-tile">[Image placeholder]</div>
      </div>
    </section>
  );
}

export default Making;
