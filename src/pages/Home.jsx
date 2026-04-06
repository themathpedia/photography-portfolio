import GalleryGrid from '../components/GalleryGrid';

import img5 from '../assets/1.JPG';
import img6 from '../assets/2.JPG';
import img7 from '../assets/3.JPG';
import img8 from '../assets/4.JPG';

const FEATURED_PHOTOS = [
  { id: 5, src: img5, alt: "Rugged Mountain Peaks" },
  { id: 6, src: img6, alt: "Outdoor Adventure Portrait" },
  { id: 7, src: img7, alt: "Alpine Lake Trek" },
  { id: 8, src: img8, alt: "Misty Forest Trail" },
];

export default function Home() {
  return (
    <div className="fade-in page-content">
      <header className="home-header">
        <h1 className="hero-title">Nature Through the Lens</h1>
        <p className="hero-subtitle">Mountain peaks, outdoor trails, and the breathtaking serenity of our world.</p>
      </header>

      <section className="home-gallery">
        <h2 className="section-title">Featured Photos</h2>
        <GalleryGrid photos={FEATURED_PHOTOS} columns={2} />
      </section>
    </div>
  );
}
