import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Gift, Heart, Sparkles } from 'lucide-react';

interface GiftIntroProps {
  onComplete: () => void;
  onBurstPetals: (origin?: { x: number; y: number }, count?: number) => void;
}

interface FloatingBeat {
  id: number;
  eyebrow: string;
  headline: string;
  body: string;
  visualType: 'flower' | 'photo' | 'duo' | 'wreath';
  flowerSrc: string;
  photoSrc?: string;
  photoCaption?: string;
}

const FLOATING_BEATS: FloatingBeat[] = [
  {
    id: 0,
    eyebrow: 'Last December · A Church Event',
    headline: 'The Moment I Was Entranced',
    body: 'When I first saw you there, you were the most beautiful girl I had ever seen—and all I wanted was a chance to talk to you.',
    visualType: 'flower',
    flowerSrc: '/flowers/poinsettia.webp',
  },
  {
    id: 1,
    eyebrow: 'Chats, Calls & Late-Night Walks',
    headline: 'Falling Even Harder for You',
    body: 'Surprisingly, you talked to me—chats turned into calls, and every meetup and late-night walk made me fall even harder.',
    visualType: 'photo',
    flowerSrc: '/flowers/peony.webp',
    photoSrc: '/photos/p17.webp',
    photoCaption: 'Every quiet talk & sunset',
  },
  {
    id: 2,
    eyebrow: 'November 17 · You Said Yes',
    headline: 'Always Coming Back to You',
    body: 'Times were never easy—we fought and disagreed, yet I still always wanted to come back to you. On November 17, I asked… and you said yes.',
    visualType: 'duo',
    flowerSrc: '/flowers/garden-rose.webp',
    photoSrc: '/photos/p28.webp',
    photoCaption: 'Officially ours · Nov 17',
  },
  {
    id: 3,
    eyebrow: 'December 24 & 25 · My Christmas Gift',
    headline: 'I Still Want You & I Miss You',
    body: 'Even though we are far apart tonight, every petal and photograph inside this gift carries my heart straight to you.',
    visualType: 'wreath',
    flowerSrc: '/flowers/wreath.webp',
    photoSrc: '/photos/s11.webp',
    photoCaption: 'Merry Christmas, my love',
  },
];

type IntroPhase = 'wrapped' | 'opening' | 'floating';

export function GiftIntro({ onComplete, onBurstPetals }: GiftIntroProps) {
  const [phase, setPhase] = useState<IntroPhase>('wrapped');
  const [beatIndex, setBeatIndex] = useState(0);

  const handleUnwrap = () => {
    if (phase !== 'wrapped') return;
    setPhase('opening');
    onBurstPetals({ x: window.innerWidth / 2, y: window.innerHeight * 0.48 }, 46);
    window.setTimeout(() => {
      setPhase('floating');
      setBeatIndex(0);
    }, 950);
  };

  // Auto-advance the floating part-by-part keepsakes gently while also allowing manual tap
  useEffect(() => {
    if (phase !== 'floating') return;
    const duration = beatIndex === FLOATING_BEATS.length - 1 ? 4600 : 3900;
    const timer = window.setTimeout(() => {
      if (beatIndex < FLOATING_BEATS.length - 1) {
        setBeatIndex((i) => i + 1);
        onBurstPetals({ x: window.innerWidth / 2, y: window.innerHeight * 0.45 }, 16);
      } else {
        onBurstPetals({ x: window.innerWidth / 2, y: window.innerHeight * 0.45 }, 38);
        onComplete();
      }
    }, duration);
    return () => window.clearTimeout(timer);
  }, [phase, beatIndex, onBurstPetals, onComplete]);

  const handleAdvanceBeat = () => {
    if (beatIndex < FLOATING_BEATS.length - 1) {
      setBeatIndex((i) => i + 1);
      onBurstPetals({ x: window.innerWidth / 2, y: window.innerHeight * 0.45 }, 18);
    } else {
      onBurstPetals({ x: window.innerWidth / 2, y: window.innerHeight * 0.45 }, 36);
      onComplete();
    }
  };

  const currentBeat = FLOATING_BEATS[beatIndex];

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#FFF6FA] bg-[radial-gradient(ellipse_90%_70%_at_50%_20%,#FCDCEB_0%,#FFF6FA_68%,#FFF2F7_100%)] px-5 py-8"
    >
      {/* Subtle floating watercolor corner blooms */}
      <motion.img
        src="/flowers/camellia.webp"
        alt=""
        aria-hidden="true"
        animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="watercolor-blend pointer-events-none absolute -top-8 -left-8 h-44 w-44 opacity-45 select-none sm:h-60 sm:w-60"
      />
      <motion.img
        src="/flowers/amaryllis.webp"
        alt=""
        aria-hidden="true"
        animate={{ y: [0, 12, 0], rotate: [2, -2, 2] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="watercolor-blend pointer-events-none absolute -right-8 -bottom-8 h-48 w-48 opacity-45 select-none sm:h-64 sm:w-64"
      />

      {/* Top Skip / Enter shortcut */}
      <button
        type="button"
        onClick={onComplete}
        className="absolute top-5 right-5 z-20 rounded-full border border-[#EFC2D6] bg-white/80 px-4 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#8E3A5E] uppercase backdrop-blur-xs transition hover:border-[#DF6996] hover:bg-white cursor-pointer"
      >
        Skip to Gift
      </button>

      <AnimatePresence mode="wait">
        {phase === 'wrapped' || phase === 'opening' ? (
          <motion.div
            key="present-stage"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -24 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex max-w-lg flex-col items-center text-center"
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#F0C4D7] bg-white/90 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#2F5143] uppercase shadow-xs"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C99951]" />
              A Christmas Gift Across the Miles
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.65 }}
              className="font-script-holiday mt-5 text-5xl text-[#B53668] sm:text-6xl"
            >
              For You, My Love
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="font-serif-editorial mt-2 max-w-sm text-lg italic font-medium text-[#5A2038] sm:text-xl"
            >
              Tap the ribbon to unwrap your pink Christmas present
            </motion.p>

            {/* Interactive Hand-Crafted Blush Pink Present Box */}
            <motion.button
              type="button"
              onClick={handleUnwrap}
              aria-label="Tap to unwrap your Christmas present"
              animate={
                phase === 'wrapped'
                  ? { y: [0, -8, 0] }
                  : { scale: [1, 1.05, 0.96], opacity: [1, 1, 0] }
              }
              transition={
                phase === 'wrapped'
                  ? { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
              }
              whileHover={phase === 'wrapped' ? { scale: 1.04 } : undefined}
              whileTap={phase === 'wrapped' ? { scale: 0.97 } : undefined}
              className="group relative mt-10 mb-8 flex h-64 w-64 flex-col items-center justify-end focus:outline-none cursor-pointer sm:h-72 sm:w-72"
            >
              {/* Soft golden-pink halo behind gift */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-full bg-[radial-gradient(circle,rgba(236,146,181,0.45)_0%,rgba(255,247,250,0)_70%)] blur-xl transition-transform duration-500 group-hover:scale-110"
              />

              {/* Magical Golden Light Beam escaping as box opens */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scaleY: 0.2 }}
                animate={
                  phase === 'opening'
                    ? { opacity: [0, 1, 0.85], scaleY: [0.2, 1.4, 1.8] }
                    : { opacity: 0 }
                }
                transition={{ duration: 0.8 }}
                className="pointer-events-none absolute bottom-24 h-44 w-44 origin-bottom rounded-full bg-gradient-to-t from-[#F7B2CD]/80 via-[#FFE6F0]/70 to-transparent blur-xl"
              />

              {/* Box Lid + Sculpted Satin Bow (lifts & floats off when opened!) */}
              <motion.div
                animate={
                  phase === 'opening'
                    ? { y: -110, rotate: -14, opacity: 0 }
                    : { y: 0, rotate: 0, opacity: 1 }
                }
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-20 flex flex-col items-center"
              >
                {/* Satin Ribbon Bow Loops */}
                <div className="relative -mb-2 flex items-end justify-center">
                  {/* Left ribbon loop */}
                  <div className="h-11 w-14 -rotate-24 rounded-t-full rounded-bl-full border-[3px] border-[#F8D1E1] bg-gradient-to-br from-[#DF6996] to-[#B53668] shadow-md" />
                  {/* Center knot */}
                  <div className="z-10 -mx-3 mb-0.5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#FCE3ED] bg-[#9E2F5B] shadow-md">
                    <Heart className="h-3 w-3 fill-[#FFE8F1] text-[#FFE8F1]" />
                  </div>
                  {/* Right ribbon loop */}
                  <div className="h-11 w-14 rotate-24 rounded-t-full rounded-br-full border-[3px] border-[#F8D1E1] bg-gradient-to-bl from-[#DF6996] to-[#B53668] shadow-md" />
                </div>

                {/* Tiny Watercolor Poinsettia Sprig tucked on lid */}
                <img
                  src="/flowers/poinsettia.webp"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 -right-5 z-30 h-14 w-14 rotate-12 drop-shadow-sm"
                />

                {/* Lid Bar */}
                <div className="relative flex h-12 w-56 items-center justify-center overflow-hidden rounded-2xl border-2 border-[#FFF0F6] bg-gradient-to-b from-[#FAD1E2] to-[#F3B7D0] shadow-[0_10px_25px_rgba(158,47,91,0.2)] sm:w-64">
                  {/* Vertical Ribbon across Lid */}
                  <div className="h-full w-9 bg-gradient-to-r from-[#B8396B] via-[#DF6996] to-[#B8396B] shadow-inner" />
                  {/* Champagne Gold Accent Trim */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#E3C288]/80" />
                </div>
              </motion.div>

              {/* Box Base Body */}
              <motion.div
                animate={
                  phase === 'opening'
                    ? { y: 24, scale: 0.94, opacity: 0.35 }
                    : { y: 0, scale: 1, opacity: 1 }
                }
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 -mt-1 flex h-36 w-52 items-center justify-center overflow-hidden rounded-b-[1.6rem] border-2 border-t-0 border-[#FFF0F6] bg-gradient-to-b from-[#FCE1EC] via-[#F7C5DA] to-[#EEA8C6] shadow-[0_24px_55px_rgba(158,47,91,0.24)] sm:h-40 sm:w-58"
              >
                {/* Vertical Ribbon */}
                <div className="h-full w-9 bg-gradient-to-r from-[#B8396B] via-[#DF6996] to-[#B8396B]" />
                {/* Horizontal Ribbon */}
                <div className="absolute inset-x-0 top-1/2 h-8 -translate-y-1/2 bg-gradient-to-b from-[#B8396B] via-[#DF6996] to-[#B8396B] shadow-xs" />

                {/* Hanging Keepsake Gift Tag */}
                <div className="absolute top-3 right-3 rotate-6 rounded-xl border border-[#EBC0D3] bg-[#FFF9FB] px-2.5 py-1.5 text-left shadow-md">
                  <p className="text-[8px] font-semibold tracking-[0.18em] text-[#2F5143] uppercase">
                    Nov 17 · Dec 25
                  </p>
                  <p className="font-serif-editorial text-xs italic text-[#8E2A54]">
                    Open me ♥
                  </p>
                </div>
              </motion.div>
            </motion.button>

            <button
              type="button"
              onClick={handleUnwrap}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B53668] to-[#D95B8B] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase shadow-[0_14px_34px_rgba(181,54,104,0.34)] transition hover:scale-[1.03] hover:brightness-105 cursor-pointer"
            >
              <Gift className="h-4 w-4" />
              Unwrap Your Christmas Gift
            </button>
          </motion.div>
        ) : (
          /* STAGE 2: FLOATING PART-BY-PART STORY REVEAL */
          <motion.div
            key="floating-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center"
          >
            {/* Progress Dots */}
            <div className="mb-7 flex items-center gap-2.5">
              {FLOATING_BEATS.map((b, i) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBeatIndex(i)}
                  aria-label={`Story part ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    i === beatIndex
                      ? 'w-8 bg-[#C54879]'
                      : i < beatIndex
                        ? 'w-2.5 bg-[#E698B8]'
                        : 'w-2.5 bg-[#F2D1DF]'
                  }`}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentBeat.id}
                initial={{ opacity: 0, y: 42, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -38, scale: 0.95 }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center"
              >
                {/* Floating Visual Part */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative mb-6 flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64"
                >
                  {currentBeat.visualType === 'flower' && (
                    <img
                      src={currentBeat.flowerSrc}
                      alt={currentBeat.headline}
                      className="watercolor-blend h-full w-full object-contain"
                    />
                  )}

                  {currentBeat.visualType === 'photo' && (
                    <div className="relative flex items-center justify-center">
                      <img
                        src={currentBeat.flowerSrc}
                        alt=""
                        aria-hidden="true"
                        className="watercolor-blend pointer-events-none absolute -top-9 -right-10 h-32 w-32 opacity-80"
                      />
                      <div className="w-52 -rotate-3 overflow-hidden rounded-2xl border-[5px] border-white bg-white p-1.5 pb-4 shadow-[0_22px_50px_rgba(111,32,64,0.18)] ring-1 ring-[#F2C9DA] sm:w-60">
                        <div className="aspect-[4/3] overflow-hidden rounded-xl">
                          <img
                            src={currentBeat.photoSrc}
                            alt={currentBeat.photoCaption}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="font-serif-editorial mt-2 text-xs italic text-[#7B465C]">
                          {currentBeat.photoCaption}
                        </p>
                      </div>
                    </div>
                  )}

                  {currentBeat.visualType === 'duo' && (
                    <div className="relative flex items-center justify-center">
                      <img
                        src={currentBeat.flowerSrc}
                        alt=""
                        aria-hidden="true"
                        className="watercolor-blend pointer-events-none absolute -bottom-8 -left-12 h-36 w-36 opacity-85"
                      />
                      <div className="w-44 rotate-3 overflow-hidden rounded-2xl border-[5px] border-white bg-white p-1.5 pb-4 shadow-[0_22px_50px_rgba(111,32,64,0.18)] ring-1 ring-[#F2C9DA] sm:w-48">
                        <div className="aspect-[4/5] overflow-hidden rounded-xl">
                          <img
                            src={currentBeat.photoSrc}
                            alt={currentBeat.photoCaption}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                        <p className="font-serif-editorial mt-2 text-xs italic text-[#7B465C]">
                          {currentBeat.photoCaption}
                        </p>
                      </div>
                    </div>
                  )}

                  {currentBeat.visualType === 'wreath' && (
                    <div className="relative flex h-60 w-60 items-center justify-center sm:h-68 sm:w-68">
                      <img
                        src={currentBeat.flowerSrc}
                        alt="Pink Christmas wreath"
                        className="watercolor-blend relative z-10 h-full w-full object-contain"
                      />
                      {currentBeat.photoSrc && (
                        <div className="absolute top-[49.5%] left-[50.5%] z-20 h-[37%] w-[37%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-4 border-white shadow-lg ring-2 ring-[#E8B1C7]">
                          <img
                            src={currentBeat.photoSrc}
                            alt={currentBeat.photoCaption}
                            className="h-full w-full object-cover object-[50%_22%]"
                          />
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>

                {/* Floating Text Part (staggers softly after visual) */}
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.16, duration: 0.55 }}
                  className="text-xs font-semibold tracking-[0.24em] text-[#2F5143] uppercase"
                >
                  {currentBeat.eyebrow}
                </motion.p>

                <motion.h2
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.26, duration: 0.6 }}
                  className="font-serif-editorial mt-2.5 text-3xl font-semibold text-[#4A172C] sm:text-5xl"
                >
                  {currentBeat.headline}
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.36, duration: 0.6 }}
                  className="font-serif-editorial mt-4 max-w-xl text-xl italic leading-relaxed text-[#652842] sm:text-2xl"
                >
                  “{currentBeat.body}”
                </motion.p>
              </motion.div>
            </AnimatePresence>

            {/* Interactive Next / Enter Button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="mt-9 flex items-center gap-3"
            >
              <button
                type="button"
                onClick={handleAdvanceBeat}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B53668] to-[#D95B8B] px-7 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase shadow-[0_12px_30px_rgba(181,54,104,0.3)] transition hover:scale-[1.03] cursor-pointer"
              >
                {beatIndex === FLOATING_BEATS.length - 1 ? (
                  <>
                    <Heart className="h-3.5 w-3.5 fill-white" />
                    Open Your Full Gift
                  </>
                ) : (
                  <>
                    <span>Next Part</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
