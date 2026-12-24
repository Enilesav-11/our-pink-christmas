import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Hand,
  Heart,
  Pause,
  Play,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import type { MemoryPhoto } from '../data/memories';

interface SwipeSlideshowProps {
  photos: MemoryPhoto[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onOpenPhoto: (photo: MemoryPhoto) => void;
  onSwipePetals: (direction: -1 | 1, origin?: { x: number; y: number }) => void;
}

const AUTOPLAY_MS = 4800;

export function SwipeSlideshow({
  photos,
  favorites,
  onToggleFavorite,
  onOpenPhoto,
  onSwipePetals,
}: SwipeSlideshowProps) {
  const [index, setIndex] = useState(0);
  const [exitDirection, setExitDirection] = useState<-1 | 1>(1);
  const [autoPlay, setAutoPlay] = useState(false);
  const [hasSwipedOnce, setHasSwipedOnce] = useState(false);

  const deckRef = useRef<HTMLDivElement | null>(null);
  const thumbsRef = useRef<HTMLDivElement | null>(null);

  const dragX = useMotionValue(0);
  const cardRotate = useTransform(dragX, [-260, 0, 260], [-11, 0, 11]);
  const cardScale = useTransform(dragX, [-260, 0, 260], [0.96, 1, 0.96]);
  const nextBadgeOpacity = useTransform(dragX, [-120, -35, 0], [1, 0.55, 0]);
  const prevBadgeOpacity = useTransform(dragX, [0, 35, 120], [0, 0.55, 1]);

  // Keep index valid when album filter changes
  const safeIndex = photos.length > 0 ? index % photos.length : 0;

  useEffect(() => {
    setIndex(0);
  }, [photos.length]);

  const getDeckCenter = () => {
    const rect = deckRef.current?.getBoundingClientRect();
    if (!rect) return undefined;
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height * 0.45 };
  };

  const goTo = useCallback(
    (nextIdx: number, dir: -1 | 1, triggerPetals = true) => {
      if (photos.length <= 1) return;
      const wrapped = (nextIdx + photos.length) % photos.length;
      setExitDirection(dir);
      setIndex(wrapped);
      dragX.set(0);
      if (triggerPetals) {
        onSwipePetals(dir, getDeckCenter());
      }
    },
    [photos.length, dragX, onSwipePetals],
  );

  const goNext = useCallback(
    (triggerPetals = true) => {
      goTo(safeIndex + 1, 1, triggerPetals);
    },
    [safeIndex, goTo],
  );

  const goPrev = useCallback(
    (triggerPetals = true) => {
      goTo(safeIndex - 1, -1, triggerPetals);
    },
    [safeIndex, goTo],
  );

  const handleShuffle = () => {
    if (photos.length <= 1) return;
    let rand = safeIndex;
    while (rand === safeIndex) {
      rand = Math.floor(Math.random() * photos.length);
    }
    setHasSwipedOnce(true);
    goTo(rand, 1, true);
  };

  // Auto-play timer
  useEffect(() => {
    if (!autoPlay || photos.length <= 1) return;
    const timer = window.setInterval(() => {
      goNext(true);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [autoPlay, photos.length, goNext]);

  // Keep active thumbnail gently scrolled into view inside the horizontal filmstrip
  useEffect(() => {
    const container = thumbsRef.current;
    if (!container) return;
    const activeEl = container.children[safeIndex] as HTMLElement | undefined;
    if (!activeEl) return;
    const targetLeft =
      activeEl.offsetLeft - container.clientWidth / 2 + activeEl.clientWidth / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [safeIndex]);

  if (photos.length === 0) return null;

  const current = photos[safeIndex];
  const nextPhoto = photos.length > 1 ? photos[(safeIndex + 1) % photos.length] : null;
  const thirdPhoto = photos.length > 2 ? photos[(safeIndex + 2) % photos.length] : null;
  const isFav = favorites.includes(current.id);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const swipeThreshold = 75;
    const velocityThreshold = 380;

    if (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) {
      setHasSwipedOnce(true);
      goNext(true);
    } else if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
      setHasSwipedOnce(true);
      goPrev(true);
    } else {
      animate(dragX, 0, { type: 'spring', stiffness: 360, damping: 28 });
    }
  };

  return (
    <div className="mt-10">
      {/* Swipe hint banner */}
      <div className="mb-6 flex flex-wrap items-center justify-center gap-2 text-center text-xs text-[#884B64]">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2C9DA] bg-white/90 px-3.5 py-1.5 shadow-2xs">
          <Hand className="h-3.5 w-3.5 text-[#C54879]" />
          <span>
            <strong>Swipe or drag</strong> any photo left &amp; right — drag anywhere on screen to
            swirl rose petals
          </span>
          <Sparkles className="h-3.5 w-3.5 text-[#C99951]" />
        </span>
      </div>

      {/* Main Stacked Swipe Deck Stage */}
      <div className="relative mx-auto flex max-w-4xl items-center justify-center px-2 sm:px-12">
        {/* Desktop Prev Button */}
        <button
          type="button"
          onClick={() => {
            setHasSwipedOnce(true);
            goPrev(true);
          }}
          aria-label="Previous memory"
          className="absolute left-0 z-20 hidden h-12 w-12 items-center justify-center rounded-full border border-[#F0C4D7] bg-white/92 text-[#7D2148] shadow-[0_10px_26px_rgba(158,47,91,0.14)] backdrop-blur-xs transition hover:scale-106 hover:border-[#DF6996] hover:bg-[#FDEFF4] sm:flex cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Card Stack Viewport */}
        <div
          ref={deckRef}
          className="relative mx-auto w-full max-w-[640px] select-none touch-pan-y"
        >
          {/* Decorative watercolor sprig peeking from behind deck */}
          <img
            src="/flowers/poinsettia.webp"
            alt=""
            aria-hidden="true"
            className="watercolor-blend pointer-events-none absolute -top-10 -right-10 z-0 hidden h-36 w-36 opacity-55 sm:block"
          />
          <img
            src="/flowers/garden-rose.webp"
            alt=""
            aria-hidden="true"
            className="watercolor-blend pointer-events-none absolute -bottom-8 -left-10 z-0 hidden h-36 w-36 opacity-50 sm:block"
          />

          {/* Stacked Background Card 2 (furthest back) */}
          {thirdPhoto && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-5 bottom-0 z-0 rotate-[3.2deg] scale-[0.94] rounded-[1.85rem] border border-[#F2CADB] bg-white/85 shadow-[0_16px_40px_rgba(158,47,91,0.08)]"
            />
          )}

          {/* Stacked Background Card 1 (next up peeking underneath) */}
          {nextPhoto && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3 top-2.5 bottom-0 z-10 -rotate-[2.4deg] scale-[0.97] overflow-hidden rounded-[1.85rem] border border-[#F2CADB] bg-white p-3.5 shadow-[0_20px_48px_rgba(158,47,91,0.1)]"
            >
              <div className="h-[340px] w-full overflow-hidden rounded-[1.3rem] bg-[#FCEEF4] opacity-55 sm:h-[440px]">
                <img
                  src={nextPhoto.src}
                  alt=""
                  className="h-full w-full object-cover blur-[1px]"
                />
              </div>
            </div>
          )}

          {/* Active Draggable / Swipeable Keepsake Card */}
          <div className="relative z-20 min-h-[470px] sm:min-h-[575px]">
            <AnimatePresence initial={false} mode="popLayout" custom={exitDirection}>
              <motion.div
                key={current.id}
                custom={exitDirection}
                style={{ x: dragX, rotate: cardRotate, scale: cardScale }}
                drag={photos.length > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragSnapToOrigin
                dragElastic={0.72}
                onDragEnd={handleDragEnd}
                variants={{
                  enter: (dir: number) => ({
                    opacity: 0,
                    scale: 0.94,
                    x: dir * 70,
                  }),
                  center: {
                    opacity: 1,
                    scale: 1,
                    x: 0,
                    rotate: 0,
                  },
                  exit: (dir: number) => ({
                    opacity: 0,
                    x: dir * -320,
                    rotate: dir * -14,
                    scale: 0.92,
                    transition: { duration: 0.32, ease: [0.32, 0.72, 0, 1] },
                  }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                whileTap={{ cursor: 'grabbing' }}
                className="relative cursor-grab overflow-hidden rounded-[1.85rem] border-[6px] border-white bg-white shadow-[0_26px_70px_rgba(111,32,64,0.18)] ring-1 ring-[#F2C9DA]"
              >
                {/* Photo Canvas Area (supports both landscape & portrait cleanly without head-cropping) */}
                <div className="relative flex h-[340px] w-full items-center justify-center overflow-hidden rounded-[1.3rem] bg-gradient-to-br from-[#351322] via-[#4A1A2F] to-[#2B0E1B] sm:h-[440px]">
                  {/* Soft blurred romantic backdrop matching the current photo */}
                  <img
                    src={current.src}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
                  />

                  {/* Main sharp full-frame photo */}
                  <img
                    src={current.src}
                    alt={current.caption}
                    draggable={false}
                    className="pointer-events-none relative z-10 h-full w-full object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.35)]"
                  />

                  {/* Swipe directional overlay pills while dragging */}
                  <motion.div
                    style={{ opacity: nextBadgeOpacity }}
                    className="pointer-events-none absolute top-3.5 left-1/2 z-20 -translate-x-1/2 rounded-full border border-white/60 bg-[#C54879]/92 px-4 py-1.5 text-xs font-semibold tracking-wider text-white uppercase shadow-lg"
                  >
                    Next Memory →
                  </motion.div>
                  <motion.div
                    style={{ opacity: prevBadgeOpacity }}
                    className="pointer-events-none absolute top-3.5 left-1/2 z-20 -translate-x-1/2 rounded-full border border-white/60 bg-[#2F5143]/92 px-4 py-1.5 text-xs font-semibold tracking-wider text-white uppercase shadow-lg"
                  >
                    ← Previous
                  </motion.div>

                  {/* Top-left album pill */}
                  <span
                    className={`pointer-events-none absolute top-3.5 left-3.5 z-10 rounded-full px-3 py-1 text-[10px] font-semibold tracking-wider uppercase backdrop-blur-md ${
                      current.album === '1 Sony Cybershot'
                        ? 'bg-[#2F5143]/85 text-white'
                        : 'bg-[#4A172C]/78 text-[#FFF4F8]'
                    }`}
                  >
                    {current.album === '1 Sony Cybershot' ? 'Sony Cybershot' : 'Pics Nato'}
                  </span>

                  {/* Top-right action buttons (Heart + Fullscreen) */}
                  <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-2">
                    <button
                      type="button"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={() => onToggleFavorite(current.id)}
                      aria-label={isFav ? 'Remove from favorites' : 'Heart this memory'}
                      className={`flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition cursor-pointer ${
                        isFav
                          ? 'bg-[#DF6996] text-white shadow-md'
                          : 'bg-white/88 text-[#9E2F5B] hover:bg-white'
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${isFav ? 'fill-white' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={() => onOpenPhoto(current)}
                      aria-label="Open photo fullscreen"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/88 text-[#5E223B] backdrop-blur-md transition hover:bg-white cursor-pointer"
                    >
                      <Expand className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Subtle first-time swipe cue at bottom of photo */}
                  {!hasSwipedOnce && photos.length > 1 && (
                    <div className="pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2 rounded-full bg-black/45 px-3.5 py-1 text-[11px] font-medium text-white/95 backdrop-blur-xs">
                      ← Swipe photo →
                    </div>
                  )}
                </div>

                {/* Polaroid Caption Footer */}
                <div className="bg-white px-4 pt-4 pb-3 sm:px-6 sm:pt-5 sm:pb-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif-editorial text-2xl font-semibold text-[#4A172C] sm:text-[1.65rem]">
                        {current.moment}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#723F54]">
                        {current.caption}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-[#F3D1DF] bg-[#FFF5F9] px-3 py-1 font-serif-editorial text-sm font-semibold text-[#9E2F5B] tabular-nums">
                      {String(safeIndex + 1).padStart(2, '0')} /{' '}
                      {String(photos.length).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Auto-play subtle blush progress bar */}
                  {autoPlay && photos.length > 1 && (
                    <div className="mt-3.5 h-1 w-full overflow-hidden rounded-full bg-[#FCE5EE]">
                      <motion.div
                        key={`prog-${current.id}`}
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
                        className="h-full rounded-full bg-gradient-to-r from-[#C54879] to-[#E98EB3]"
                      />
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Desktop Next Button */}
        <button
          type="button"
          onClick={() => {
            setHasSwipedOnce(true);
            goNext(true);
          }}
          aria-label="Next memory"
          className="absolute right-0 z-20 hidden h-12 w-12 items-center justify-center rounded-full border border-[#F0C4D7] bg-white/92 text-[#7D2148] shadow-[0_10px_26px_rgba(158,47,91,0.14)] backdrop-blur-xs transition hover:scale-106 hover:border-[#DF6996] hover:bg-[#FDEFF4] sm:flex cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Slideshow Playback Controls Bar */}
      <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => {
            setHasSwipedOnce(true);
            goPrev(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#F0C4D7] bg-white/90 px-4 py-2 text-xs font-semibold text-[#7D2148] shadow-2xs transition hover:border-[#DF6996] hover:bg-[#FDEFF4] sm:hidden cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
          Prev
        </button>

        <button
          type="button"
          onClick={() => setAutoPlay((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wider uppercase transition cursor-pointer ${
            autoPlay
              ? 'bg-[#2F5143] text-white shadow-[0_10px_24px_rgba(47,81,67,0.28)]'
              : 'bg-gradient-to-r from-[#B53668] to-[#D45586] text-white shadow-[0_10px_24px_rgba(181,54,104,0.28)] hover:brightness-105'
          }`}
        >
          {autoPlay ? (
            <>
              <Pause className="h-3.5 w-3.5" />
              Pause Slideshow
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 fill-white" />
              Play Slideshow
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleShuffle}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#F0C4D7] bg-white/90 px-4 py-2.5 text-xs font-semibold text-[#7D2148] shadow-2xs transition hover:border-[#DF6996] hover:bg-[#FDEFF4] cursor-pointer"
        >
          <Shuffle className="h-3.5 w-3.5 text-[#C54879]" />
          Surprise Memory
        </button>

        <button
          type="button"
          onClick={() => {
            setHasSwipedOnce(true);
            goNext(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#F0C4D7] bg-white/90 px-4 py-2 text-xs font-semibold text-[#7D2148] shadow-2xs transition hover:border-[#DF6996] hover:bg-[#FDEFF4] sm:hidden cursor-pointer"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable Keepsake Thumbnail Filmstrip */}
      <div
        ref={thumbsRef}
        className="mx-auto mt-6 flex max-w-4xl items-center gap-2.5 overflow-x-auto px-2 py-2"
        style={{ scrollbarWidth: 'thin' }}
      >
        {photos.map((p, i) => {
          const active = i === safeIndex;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setHasSwipedOnce(true);
                goTo(i, i >= safeIndex ? 1 : -1, true);
              }}
              aria-label={`Jump to memory ${i + 1}: ${p.moment}`}
              className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-200 cursor-pointer sm:h-16 sm:w-16 ${
                active
                  ? 'scale-108 border-[#C54879] shadow-[0_6px_18px_rgba(197,72,121,0.35)] ring-2 ring-[#F6BDD3]'
                  : 'border-white/90 opacity-65 hover:opacity-100'
              }`}
            >
              <img
                src={p.src}
                alt={p.moment}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
