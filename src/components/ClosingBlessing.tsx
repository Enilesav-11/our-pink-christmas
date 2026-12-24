import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

interface ClosingBlessingProps {
  onShowerPetals: () => void;
}

const CHRISTMAS_WISHES = [
  'Since that church event last December, you have stayed the most beautiful girl I have ever seen—and I still want you just as fiercely tonight.',
  'I miss our late-night walks and long talks so much right now—counting down every day until we are no longer far apart.',
  'Even through every fight and hard day, coming back to you was always my heart’s only answer. Thank you for saying yes on November 17.',
  'Until I can hand you real flowers and hold you close again, let this pink garden and our memories be my Christmas gift to you.',
  'Merry our very first official Christmas, my love—one unforgettable year down, and a lifetime of Decembers still waiting for us.',
];

export function ClosingBlessing({ onShowerPetals }: ClosingBlessingProps) {
  const [wishIndex, setWishIndex] = useState(0);
  const [wishCount, setWishCount] = useState(1);

  const handleMakeWish = () => {
    setWishIndex((i) => (i + 1) % CHRISTMAS_WISHES.length);
    setWishCount((c) => c + 1);
    onShowerPetals();
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#F3D1DF] bg-gradient-to-b from-[#FFF7FA] via-[#FCEAF2] to-[#F9DCE9] pt-24 pb-16">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="mx-auto w-44 sm:w-52"
        >
          <img
            src="/flowers/christmas-rose.webp"
            alt="Blush Ranunculus and Christmas Rose tied with a silk pink ribbon"
            className="watercolor-blend mx-auto h-auto w-full object-contain"
          />
        </motion.div>

        <p className="mt-2 text-xs font-semibold tracking-[0.26em] text-[#2F5143] uppercase">
          Merry Christmas Eve &amp; Merry Christmas · Across the Miles
        </p>

        <h2 className="font-script-holiday mt-3 text-5xl text-[#B83B6D] sm:text-6xl">
          I Miss You So Much, My Love
        </h2>

        <div className="mx-auto mt-6 min-h-[86px] max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.p
              key={wishIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="font-serif-editorial text-xl italic leading-relaxed text-[#572139] sm:text-2xl"
            >
              “{CHRISTMAS_WISHES[wishIndex]}”
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleMakeWish}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C54879] to-[#E16F9B] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase shadow-[0_14px_34px_rgba(197,72,121,0.34)] transition hover:scale-[1.03] hover:brightness-105 cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            Send Another Wish Across the Miles
          </button>
        </div>

        <p className="mt-4 text-xs text-[#8D586E]">
          {wishCount} {wishCount === 1 ? 'Christmas Eve wish' : 'Christmas Eve wishes'} sent across
          the distance tonight
        </p>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[#EBC0D3]/80 pt-7 text-xs text-[#834D64] sm:flex-row">
          <span className="inline-flex items-center gap-1.5">
            My Christmas gift to you
            <Heart className="h-3.5 w-3.5 fill-[#DF6996] text-[#DF6996]" />
            together 1 year, official since Nov 17
          </span>
          <span className="tracking-[0.16em] uppercase text-[#9E5E79]">
            December 24 &amp; 25 · Still All Yours
          </span>
        </div>
      </div>
    </footer>
  );
}
