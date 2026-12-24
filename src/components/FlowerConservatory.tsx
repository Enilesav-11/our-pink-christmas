import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Flower2, Heart, Sparkles, X } from 'lucide-react';
import { FLOWERS, type FlowerItem } from '../data/flowers';

interface FlowerConservatoryProps {
  onShowerPetals: () => void;
}

export function FlowerConservatory({ onShowerPetals }: FlowerConservatoryProps) {
  const [bouquetIds, setBouquetIds] = useState<string[]>(['poinsettia', 'peony', 'garden-rose']);
  const [activeFlower, setActiveFlower] = useState<FlowerItem | null>(null);

  useEffect(() => {
    if (!activeFlower) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveFlower(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeFlower]);

  const toggleInBouquet = (id: string) => {
    setBouquetIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const selectedFlowers = FLOWERS.filter((f) => bouquetIds.includes(f.id));

  return (
    <section id="flowers" className="relative py-24 sm:py-32">
      {/* Soft tinted conservatory band */}
      <div className="pointer-events-none absolute inset-x-0 top-12 bottom-12 bg-gradient-to-b from-transparent via-[#FCECF3]/70 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold tracking-[0.26em] text-[#2F5143] uppercase">
            Winter Conservatory in Blush &amp; Pine
          </p>
          <h2 className="font-serif-editorial mt-3 text-4xl font-medium tracking-tight text-[#4A172C] sm:text-5xl">
            A Christmas Array of Flowers for You
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#7B465C] sm:text-base">
            Since I can’t hand you a fresh bouquet in person right now, I gathered a pink winter
            garden just for you. Tap any bloom to read how much I miss you, or tie your own
            Christmas bouquet below.
          </p>
        </motion.div>

        {/* 6 Botanical Specimen Cards */}
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {FLOWERS.map((flower, idx) => {
            const picked = bouquetIds.includes(flower.id);
            return (
              <motion.div
                key={flower.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: idx * 0.06 }}
                className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] border bg-[#FFF9FB] p-6 transition-all duration-300 ${
                  picked
                    ? 'border-[#DF6996]/70 shadow-[0_18px_45px_rgba(197,72,121,0.12)]'
                    : 'border-[#F2D2DF] shadow-[0_12px_32px_rgba(158,47,91,0.05)] hover:border-[#E593B4]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold tracking-[0.2em] text-[#2F5143] uppercase">
                    {flower.seasonTag}
                  </span>
                  <span className="rounded-full bg-[#FDEFF4] px-2.5 py-0.5 text-[10px] font-medium text-[#9E2F5B]">
                    {flower.meaning}
                  </span>
                </div>

                {/* Watercolor illustration */}
                <button
                  type="button"
                  onClick={() => setActiveFlower(flower)}
                  className="relative mx-auto my-3 flex aspect-square w-full max-w-[235px] items-center justify-center overflow-hidden rounded-2xl bg-transparent cursor-pointer"
                  aria-label={`Read love note for ${flower.name}`}
                >
                  <img
                    src={flower.image}
                    alt={flower.name}
                    loading="lazy"
                    className="watercolor-blend h-full w-full object-contain p-1 transition-transform duration-500 ease-out group-hover:scale-106"
                  />
                </button>

                <div className="mt-1 flex-1 text-center">
                  <h3 className="font-serif-editorial text-2xl font-semibold text-[#4A172C]">
                    {flower.name}
                  </h3>
                  <p className="font-serif-editorial text-sm italic text-[#8D586E]">
                    {flower.latinName}
                  </p>
                  <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#723F54]">
                    “{flower.noteBody}”
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 pt-3 border-t border-[#F7E0EA]">
                  <button
                    type="button"
                    onClick={() => setActiveFlower(flower)}
                    className="flex-1 rounded-full border border-[#F0C5D7] bg-white px-3.5 py-2 text-xs font-medium text-[#8B2B54] transition hover:bg-[#FDEFF4] cursor-pointer"
                  >
                    Read Note
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      toggleInBouquet(flower.id);
                      if (!picked) onShowerPetals();
                    }}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                      picked
                        ? 'bg-[#2F5143] text-white hover:bg-[#244035]'
                        : 'bg-[#DF6996] text-white hover:bg-[#C54879]'
                    }`}
                  >
                    {picked ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        In Bouquet
                      </>
                    ) : (
                      <>
                        <Flower2 className="h-3.5 w-3.5" />
                        Add Stem
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Custom Bouquet Ribbon Tray */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 rounded-[2rem] border border-[#F0C6D8] bg-white/90 p-6 shadow-[0_20px_50px_rgba(158,47,91,0.08)] sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9E2F5B] uppercase">
                <Heart className="h-3.5 w-3.5 fill-[#DF6996] text-[#DF6996]" />
                Your Hand-Tied Christmas Bouquet ({selectedFlowers.length}/{FLOWERS.length} blooms)
              </div>
              <h3 className="font-serif-editorial mt-2 text-2xl font-medium text-[#4A172C] sm:text-3xl">
                {selectedFlowers.length === 0
                  ? 'Pick stems above to tie your pink Christmas bouquet'
                  : selectedFlowers.length === FLOWERS.length
                    ? 'A Full Garden of Pink Blooms, Tied in Velvet for You'
                    : `Wrapped in Silk: ${selectedFlowers.map((f) => f.meaning.split('&')[0].trim()).join(', ')}`}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#7B465C] sm:text-sm">
                {selectedFlowers.length > 0
                  ? 'Every bloom you gathered is wrapped across the distance—carrying how much I miss you and still want you this Christmas.'
                  : 'Tap “Add Stem” on any flower card to gather a custom holiday arrangement.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex -space-x-3">
                {selectedFlowers.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActiveFlower(f)}
                    title={f.name}
                    className="h-14 w-14 overflow-hidden rounded-full border-2 border-white bg-[#FFF7FA] shadow-md transition-transform hover:z-10 hover:scale-110 cursor-pointer"
                  >
                    <img
                      src={f.image}
                      alt={f.name}
                      className="watercolor-blend h-full w-full object-contain p-1"
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onShowerPetals}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C54879] to-[#E1709C] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase shadow-[0_10px_25px_rgba(197,72,121,0.28)] transition hover:scale-[1.02] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Shower Petals
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Flower Note Modal */}
      <AnimatePresence>
        {activeFlower && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveFlower(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#330F1E]/55 p-4 backdrop-blur-xs"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="flower-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-[2rem] border border-[#F2C7D9] bg-[#FFF8FB] p-7 text-center shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => setActiveFlower(null)}
                aria-label="Close flower note"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#F0CBD9] bg-white text-[#7B465C] transition hover:bg-[#FDEFF4] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto h-52 w-52">
                <img
                  src={activeFlower.image}
                  alt={activeFlower.name}
                  className="watercolor-blend h-full w-full object-contain"
                />
              </div>

              <p className="mt-2 text-[11px] font-semibold tracking-[0.22em] text-[#2F5143] uppercase">
                {activeFlower.seasonTag} · {activeFlower.meaning}
              </p>
              <h3
                id="flower-modal-title"
                className="font-serif-editorial mt-2 text-3xl font-semibold text-[#4A172C]"
              >
                {activeFlower.name}
              </h3>
              <p className="font-serif-editorial text-sm italic text-[#8D586E]">
                {activeFlower.latinName}
              </p>

              <div className="mt-5 rounded-2xl border border-[#F4D3E1] bg-white/85 p-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#B83B6D] uppercase">
                  {activeFlower.noteTitle}
                </p>
                <p className="font-serif-editorial mt-2.5 text-xl leading-relaxed text-[#4E2034]">
                  “{activeFlower.noteBody}”
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
