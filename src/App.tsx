import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AmbientSnowPetals, type PetalBurstEvent } from './components/AmbientSnowPetals';
import { GiftIntro } from './components/GiftIntro';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LoveLetter } from './components/LoveLetter';
import { ThroughTheYears } from './components/ThroughTheYears';
import { FlowerConservatory } from './components/FlowerConservatory';
import { MemoryGallery } from './components/MemoryGallery';
import { ClosingBlessing } from './components/ClosingBlessing';
import { PhotoLightbox } from './components/PhotoLightbox';
import type { MemoryPhoto } from './data/memories';

const FAVORITES_KEY = 'our-pink-christmas-favorites-v1';

export default function App() {
  const [showGiftIntro, setShowGiftIntro] = useState(true);
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [burstEvent, setBurstEvent] = useState<PetalBurstEvent | null>(null);
  const [activePhoto, setActivePhoto] = useState<MemoryPhoto | null>(null);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(FAVORITES_KEY);
      return raw ? JSON.parse(raw) : ['s11', 'p17', 'p28', 's18'];
    } catch {
      return ['s11', 'p17', 'p28', 's18'];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // ignore storage errors
    }
  }, [favorites]);

  // Lock background scroll cleanly while unwrapping the Christmas present
  useEffect(() => {
    if (showGiftIntro) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showGiftIntro]);

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleShowerPetals = useCallback(() => {
    if (!snowEnabled) setSnowEnabled(true);
    setBurstEvent({ id: Date.now() + Math.random(), count: 36 });
  }, [snowEnabled]);

  const handleIntroBurst = useCallback(
    (origin?: { x: number; y: number }, count = 34) => {
      setBurstEvent({
        id: Date.now() + Math.random(),
        x: origin?.x,
        y: origin?.y,
        count,
      });
    },
    [],
  );

  const handleSwipePetals = useCallback(
    (direction: -1 | 1, origin?: { x: number; y: number }) => {
      setBurstEvent({
        id: Date.now() + Math.random(),
        x: origin?.x,
        y: origin?.y,
        direction: direction === 1 ? -1 : 1,
        count: 22,
      });
    },
    [],
  );

  const handleReplayGift = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setShowGiftIntro(true);
  }, []);

  return (
    <div className="paper-grain relative min-h-screen">
      <AmbientSnowPetals enabled={snowEnabled} burstEvent={burstEvent} />

      <AnimatePresence>
        {showGiftIntro && (
          <GiftIntro
            onComplete={() => setShowGiftIntro(false)}
            onBurstPetals={handleIntroBurst}
          />
        )}
      </AnimatePresence>

      <Navbar
        snowEnabled={snowEnabled}
        onToggleSnow={() => setSnowEnabled((v) => !v)}
        onShowerPetals={handleShowerPetals}
        onReplayGift={handleReplayGift}
      />

      <main>
        <Hero onOpenPhoto={setActivePhoto} revealed={!showGiftIntro} />
        <LoveLetter />
        <ThroughTheYears onOpenPhoto={setActivePhoto} />
        <FlowerConservatory onShowerPetals={handleShowerPetals} />
        <MemoryGallery
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onOpenPhoto={setActivePhoto}
          onSwipePetals={handleSwipePetals}
        />
      </main>

      <ClosingBlessing onShowerPetals={handleShowerPetals} />

      <PhotoLightbox
        photo={activePhoto}
        favorites={favorites}
        onClose={() => setActivePhoto(null)}
        onSelect={setActivePhoto}
        onToggleFavorite={handleToggleFavorite}
      />
    </div>
  );
}
