import { useState } from 'react';
import { motion } from 'framer-motion';
import PhotoViewer from './PhotoViewer';

export default function GalleryGrid({ photos, columns = 2 }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const openViewer = (index) => setSelectedIndex(index);
  const closeViewer = () => setSelectedIndex(null);
  const nextPhoto = () => setSelectedIndex((prev) => (prev + 1) % photos.length);
  const prevPhoto = () => setSelectedIndex((prev) => (prev - 1 + photos.length) % photos.length);

  // Helper for basic masonry/grid column span based on photo orientation if needed
  // For now, we will do a standard grid with a nice hover effect.
  return (
    <>
      <div className={`gallery grid-cols-${columns}`}>
        {photos.map((photo, i) => (
          <motion.div
            key={photo.id || i}
            className="gallery-item"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            onClick={() => openViewer(i)}
          >
            <motion.img 
              src={photo.src} 
              alt={photo.alt} 
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
              className="gallery-image"
            />
            <div className="gallery-item-overlay">
              <span>{photo.alt}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <PhotoViewer 
        photos={photos} 
        currentIndex={selectedIndex} 
        onClose={closeViewer}
        onNext={nextPhoto}
        onPrev={prevPhoto}
      />
    </>
  );
}
