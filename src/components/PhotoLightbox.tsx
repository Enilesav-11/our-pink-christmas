import { useEffect } from 'react';
import { motion, AnimatePresence, type PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react';
import { MEMORIES, type MemoryPhoto } from '../data/memories';

interface PhotoLightboxProps {
  photo: MemoryPhoto | null;
  favorites: string[];
  onClose: () => void;
  onSelect: (photo: MemoryPhoto) => void;
  onToggleFavorite: (id: string) => void;
}

export function PhotoLightbox({
  photo,
  favorites,
  onClose,
  onSelect,
  onToggleFavorite,
}: PhotoLightboxProps) {
  const currentIndex = photo ? MEMORIES.findIndex((m) => m.id === photo.id) : -1;

  const goNext = () => {
    if (currentIndex >= 0) {
      onSelect(MEMORIES[(currentIndex + 1) % MEMORIES.length]);
    }
  };

  const goPrev = () => {
    if (currentIndex >= 0) {
      onSelect(MEMORIES[(currentIndex - 1 + MEMORIES.length) % MEMORIES.length]);
    }
  };

  useEffect(() => {
    if (!photo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && currentIndex >= 0) {
        onSelect(MEMORIES[(currentIndex + 1) % MEMORIES.length]);
      }
      if (e.key === 'ArrowLeft' && currentIndex >= 0) {
        onSelect(MEMORIES[(currentIndex - 1 + MEMORIES.length) % MEMORIES.length]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [photo, currentIndex, onClose, onSelect]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -65 || info.velocity.x < -350) {
      goNext();
    } else if (info.offset.x > 65 || info.velocity.x > 350) {
      goPrev();
    }
  };

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo viewer: ${photo.moment}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#240B16]/84 p-4 backdrop-blur-md sm:p-8"
        >
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#FFF8FB] shadow-2xl"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-[#F3D2E0] px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-[#FCE5EE] px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#9E2F5B] uppercase">
                  {photo.album}
                </span>
                <span className="text-xs text-[#8D586E]">
                  {currentIndex + 1} / {MEMORIES.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleFavorite(photo.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                    favorites.includes(photo.id)
                      ? 'bg-[#DF6996] text-white'
                      : 'border border-[#F0C5D7] bg-white text-[#8E2A54] hover:bg-[#FDEFF4]'
                  }`}
                >
                  <Heart
                    className={`h-3.5 w-3.5 ${favorites.includes(photo.id) ? 'fill-white' : ''}`}
                  />
                  {favorites.includes(photo.id) ? 'Hearted' : 'Heart'}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close photo viewer"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F0C5D7] bg-white text-[#6F2040] transition hover:bg-[#FDEFF4] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Swipeable Image viewport */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#2A101B] p-3 sm:p-6">
              <motion.img
                key={photo.src}
                src={photo.src}
                alt={photo.caption}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragSnapToOrigin
                dragElastic={0.55}
                onDragEnd={handleDragEnd}
                whileTap={{ cursor: 'grabbing' }}
                draggable={false}
                className="max-h-[66vh] w-auto max-w-full cursor-grab rounded-xl object-contain shadow-xl select-none"
              />

              <button
                type="button"
                aria-label="Previous photo"
                onClick={goPrev}
                className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/88 text-[#4A172C] shadow-lg transition hover:scale-105 hover:bg-white cursor-pointer sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                aria-label="Next photo"
                onClick={goNext}
                className="absolute right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/88 text-[#4A172C] shadow-lg transition hover:scale-105 hover:bg-white cursor-pointer sm:right-5"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption footer */}
            <div className="border-t border-[#F3D2E0] bg-white px-6 py-4 text-center">
              <p className="font-serif-editorial text-xl font-semibold text-[#4A172C]">
                {photo.moment}
              </p>
              <p className="mt-1 text-sm text-[#7B465C]">{photo.caption}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
