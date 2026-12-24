import { useCallback, useEffect, useState } from 'react';
import { AmbientSnowPetals, type PetalBurstEvent } from './components/AmbientSnowPetals';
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

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleShowerPetals = useCallback(() => {
    if (!snowEnabled) setSnowEnabled(true);
    setBurstEvent({ id: Date.now() + Math.random(), count: 36 });
  }, [snowEnabled]);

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

  return (
    <div className="paper-grain relative min-h-screen">
      <AmbientSnowPetals enabled={snowEnabled} burstEvent={burstEvent} />

      <Navbar
        snowEnabled={snowEnabled}
        onToggleSnow={() => setSnowEnabled((v) => !v)}
        onShowerPetals={handleShowerPetals}
      />

      <main>
        <Hero onOpenPhoto={setActivePhoto} />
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
