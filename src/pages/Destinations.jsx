export default function Destinations() {
  return (
    <div className="fade-in page-content">
      <header className="page-header">
        <h1 className="hero-title pt-10">Destinations</h1>
        <p className="hero-subtitle">A collection of journeys across diverse terrains.</p>
      </header>
      
      <div className="destinations-list">
        <div className="destination-card">
          <div className="dest-content">
            <h3>The Swiss Alps</h3>
            <p>Elevated views, snowy peaks, and the quiet grandeur of high altitude.</p>
          </div>
        </div>
        <div className="destination-card">
          <div className="dest-content">
            <h3>Pacific Crest Trail</h3>
            <p>Endless forests, misty mornings, and the rugged beauty of the west coast.</p>
          </div>
        </div>
        <div className="destination-card">
          <div className="dest-content">
            <h3>Patagonia Peaks</h3>
            <p>Dramatic landscapes and challenging treks at the edge of the world.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
