import { motion } from 'framer-motion';
import { ArrowDown, Camera, Flower2, Heart, Sparkles } from 'lucide-react';
import { MEMORY_BY_ID, type MemoryPhoto } from '../data/memories';

interface HeroProps {
  onOpenPhoto: (photo: MemoryPhoto) => void;
  revealed: boolean;
}

export function Hero({ onOpenPhoto, revealed }: HeroProps) {
  const centerpiece = MEMORY_BY_ID['s11'];
  const sunsetPeek = MEMORY_BY_ID['p17'];
  const bouquetPeek = MEMORY_BY_ID['p28'];

  const showState = revealed ? 'visible' : 'hidden';

  return (
    <section
      id="top"
      className="relative flex min-h-[820px] items-center overflow-hidden pt-24 pb-20 sm:pt-28 sm:pb-24 lg:min-h-screen"
    >
      {/* Delicate Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-[#F8C6DA]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] bottom-10 h-72 w-72 rounded-full bg-[#EBB2C9]/30 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left Editorial Greeting — Floating Part-by-Part Stagger */}
        <div className="text-center lg:col-span-6 lg:text-left">
          <motion.div
            initial="hidden"
            animate={showState}
            variants={{
              hidden: { opacity: 0, y: 26 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[#F0C4D7] bg-white/85 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#2F5143] uppercase shadow-2xs"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C99951]" />
            December 24 &amp; 25 · My Christmas Gift to You
          </motion.div>

          <motion.p
            initial="hidden"
            animate={showState}
            variants={{
              hidden: { opacity: 0, y: 26 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="font-script-holiday mt-6 text-4xl text-[#C54879] sm:text-5xl"
          >
            Merry Christmas Eve &amp; Merry Christmas
          </motion.p>

          <motion.h1
            initial="hidden"
            animate={showState}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, delay: 0.36, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="font-serif-editorial mt-2 text-5xl leading-[1.06] font-semibold tracking-tight text-[#4A172C] sm:text-6xl lg:text-[4.15rem]"
          >
            Even Miles Apart, My Heart Is{' '}
            <span className="italic font-normal text-[#B83B6D]">Still All Yours</span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate={showState}
            variants={{
              hidden: { opacity: 0, y: 26 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.75, delay: 0.5, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#6E3B50] sm:text-lg lg:mx-0"
          >
            Since the moment I was entranced by you at that church event last December—through
            late-night walks, hard days we came back from, and your “yes” on November 17—I still
            want you, and I really miss you tonight.
          </motion.p>

          <motion.div
            initial="hidden"
            animate={showState}
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.7, delay: 0.64, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start"
          >
            <a
              href="#letter"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B53668] to-[#D45586] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase shadow-[0_14px_34px_rgba(181,54,104,0.34)] transition hover:scale-[1.02] hover:brightness-105"
            >
              <Heart className="h-3.5 w-3.5 fill-white" />
              Read My Letter
            </a>
            <a
              href="#memories"
              className="inline-flex items-center gap-2 rounded-full border border-[#EAB8CD] bg-white/92 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#7D2148] uppercase shadow-2xs transition hover:border-[#DF6996] hover:bg-[#FDEFF4]"
            >
              <Camera className="h-3.5 w-3.5 text-[#B53668]" />
              Swipe Our Photos
            </a>
          </motion.div>

          {/* Subtle Keepsake Metadata Strip */}
          <motion.div
            initial="hidden"
            animate={showState}
            variants={{
              hidden: { opacity: 0, y: 22 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.7, delay: 0.78, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="mx-auto mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-[#F2CEDD] pt-5 lg:mx-0"
          >
            <div>
              <p className="font-serif-editorial text-2xl font-semibold text-[#9E2F5B]">Last Dec</p>
              <p className="mt-0.5 text-[11px] tracking-[0.12em] text-[#784258] uppercase">
                First Saw You
              </p>
            </div>
            <div>
              <p className="font-serif-editorial text-2xl font-semibold text-[#2F5143]">Nov 17</p>
              <p className="mt-0.5 text-[11px] tracking-[0.12em] text-[#784258] uppercase">
                You Said Yes
              </p>
            </div>
            <div>
              <p className="font-serif-editorial text-2xl font-semibold text-[#9F6F28]">36 Frames</p>
              <p className="mt-0.5 text-[11px] tracking-[0.12em] text-[#784258] uppercase">
                Memories I Miss
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Floral Wreath + Centerpiece Couple Portrait — Floating Gently */}
        <motion.div
          initial="hidden"
          animate={showState}
          variants={{
            hidden: { opacity: 0, scale: 0.9, y: 30 },
            visible: {
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="relative mx-auto flex w-full max-w-[490px] items-center justify-center lg:col-span-6"
        >
          {/* Main Wreath Container */}
          <motion.div
            animate={revealed ? { y: [0, -7, 0] } : undefined}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative aspect-square w-full"
          >
            {/* Watercolor Botanical Pink Christmas Wreath with true alpha transparency */}
            <img
              src="/flowers/wreath.webp"
              alt="Watercolor pink Christmas poinsettia, peony, garden rose, and pine wreath"
              className="watercolor-blend pointer-events-none relative z-10 h-full w-full object-contain select-none"
            />

            {/* Circular Cameo Photo cleanly framed above inner wisps so faces stay 100% clear */}
            {centerpiece && (
              <button
                type="button"
                onClick={() => onOpenPhoto(centerpiece)}
                title="View our Christmas portrait"
                className="group absolute top-[49.5%] left-[50.5%] z-20 h-[37%] w-[37%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[5px] border-white shadow-[0_14px_38px_rgba(111,32,64,0.22)] ring-2 ring-[#E8B1C7]/85 transition duration-500 hover:scale-[1.04] cursor-pointer"
              >
                <img
                  src={centerpiece.src}
                  alt={centerpiece.caption}
                  className="h-full w-full object-cover object-[50%_22%] transition-transform duration-700 group-hover:scale-106"
                />
                <span className="sr-only">Open featured Christmas couple photo</span>
              </button>
            )}

            {/* Floating Keepsake Polaroid — Left Bottom */}
            {sunsetPeek && (
              <motion.button
                type="button"
                onClick={() => onOpenPhoto(sunsetPeek)}
                initial="hidden"
                animate={showState}
                variants={{
                  hidden: { opacity: 0, x: -24, y: 20, rotate: -12 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    y: 0,
                    rotate: -7,
                    transition: { duration: 0.85, delay: 0.65, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                whileHover={{ scale: 1.06, rotate: -3 }}
                className="absolute bottom-3 -left-2 z-30 hidden w-32 rounded-xl border border-[#F3D1DF] bg-white p-1.5 pb-3.5 shadow-[0_16px_38px_rgba(74,23,44,0.18)] sm:block cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-lg">
                  <img
                    src={sunsetPeek.src}
                    alt={sunsetPeek.caption}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="font-serif-editorial mt-1.5 text-center text-[11px] italic text-[#7B465C]">
                  Pink Dusk Kiss
                </p>
              </motion.button>
            )}

            {/* Floating Keepsake Polaroid — Right Top */}
            {bouquetPeek && (
              <motion.button
                type="button"
                onClick={() => onOpenPhoto(bouquetPeek)}
                initial="hidden"
                animate={showState}
                variants={{
                  hidden: { opacity: 0, x: 24, y: -18, rotate: 12 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    y: 0,
                    rotate: 6,
                    transition: { duration: 0.85, delay: 0.8, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                whileHover={{ scale: 1.06, rotate: 2 }}
                className="absolute top-3 -right-1 z-30 hidden w-28 rounded-xl border border-[#F3D1DF] bg-white p-1.5 pb-3.5 shadow-[0_16px_38px_rgba(74,23,44,0.18)] sm:block cursor-pointer"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-lg">
                  <img
                    src={bouquetPeek.src}
                    alt={bouquetPeek.caption}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <p className="font-serif-editorial mt-1.5 text-center text-[11px] italic text-[#7B465C]">
                  Pink Blooms
                </p>
              </motion.button>
            )}

            {/* Subtle Floral Emblem Chip */}
            <motion.div
              initial="hidden"
              animate={showState}
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, delay: 0.92 },
                },
              }}
              className="absolute right-3 bottom-3 z-30 hidden items-center gap-1.5 rounded-full border border-[#F2C9DA] bg-white/94 px-3.5 py-1.5 text-[11px] font-medium text-[#7A2D4E] shadow-md backdrop-blur-xs sm:inline-flex"
            >
              <Flower2 className="h-3.5 w-3.5 text-[#C54879]" />
              <span>Tap photo to view</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Gentle Scroll Cue */}
      <a
        href="#letter"
        aria-label="Scroll to love letter"
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-[10px] font-medium tracking-[0.24em] text-[#8E4F69] uppercase transition hover:text-[#B53668] lg:flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </a>
    </section>
  );
}
