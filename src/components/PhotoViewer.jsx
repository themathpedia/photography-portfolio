import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function PhotoViewer({ photos, currentIndex, onClose, onNext, onPrev }) {
  if (currentIndex === null || currentIndex === undefined) return null;

  return (
    <AnimatePresence>
      {currentIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="modal-overlay"
          onClick={onClose}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={onClose}>
              <X size={24} />
            </button>
            
            {photos.length > 1 && (
              <button className="modal-nav prev" onClick={onPrev}>
                <ChevronLeft size={32} />
              </button>
            )}

            <motion.img
              key={currentIndex}
              src={photos[currentIndex].src}
              alt={photos[currentIndex].alt}
              className="modal-image"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            />

            {photos.length > 1 && (
              <button className="modal-nav next" onClick={onNext}>
                <ChevronRight size={32} />
              </button>
            )}
            
            <div className="modal-caption">
              {photos[currentIndex].alt}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
