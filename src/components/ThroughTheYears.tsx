import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { MEMORY_BY_ID, type MemoryPhoto } from '../data/memories';

interface ThroughTheYearsProps {
  onOpenPhoto: (photo: MemoryPhoto) => void;
}

interface Chapter {
  number: string;
  tag: string;
  title: string;
  appreciation: string;
  quote: string;
  primaryId: string;
  secondaryId: string;
  flowerAccent: string;
}

const CHAPTERS: Chapter[] = [
  {
    number: '01',
    tag: 'One Year of Simple Magic',
    title: 'A Whole Year of Moments I Still Replay Every Day',
    appreciation:
      'Over this past year together, it has always been the quiet moments that won my whole heart—cozy nights side by side, matching beaded bracelets, slow mornings, and simple meals where just being near you was enough. Every month of this year only made me sure that you are the one I want.',
    quote: 'One year with you taught me that home isn’t a place—it’s wherever you are.',
    primaryId: 'p20',
    secondaryId: 'p10',
    flowerAccent: '/flowers/peony.webp',
  },
  {
    number: '02',
    tag: 'Sunsets & Little Escapes',
    title: 'Memories I Hold Close Whenever I Miss You',
    appreciation:
      'From sunny beach days and salty breeze laughs to catching a sweet kiss under a pink-gold twilight sky, you made this year brighter than I ever imagined. Whenever the distance feels heavy right now, I come back to these frames and remember how effortless happiness feels with you.',
    quote: 'Every sunset feels quieter without you beside me—I miss your laugh more every day.',
    primaryId: 'p17',
    secondaryId: 'p12',
    flowerAccent: '/flowers/garden-rose.webp',
  },
  {
    number: '03',
    tag: 'November 17 · Officially Ours',
    title: 'The Day We Officially Became Us',
    appreciation:
      'After everything we shared across this year—pink blooms, lantern hugs, and choosing each other again and again—just last month on November 17 we officially became a couple. It is my favorite date on the whole calendar, the moment everything my heart hoped for finally became officially ours.',
    quote: 'November 17 made us official, and I still want you more with every passing day.',
    primaryId: 'p28',
    secondaryId: 'p29',
    flowerAccent: '/flowers/camellia.webp',
  },
  {
    number: '04',
    tag: 'Far Apart Tonight · First Official Christmas',
    title: 'Miles Apart This Christmas, Yet Closer Than Ever',
    appreciation:
      'Being far apart for our first official Christmas Eve hurts because all I want is to spend December wrapped up right next to you, just like our warm Sony Cybershot nights in red. So until I can hold you again, this website is my Christmas gift to you—proof that no distance can ever change how deeply I miss you and still want you.',
    quote: 'Merry Christmas Eve & Merry Christmas, my love. Even far apart, my heart stays right beside you.',
    primaryId: 's11',
    secondaryId: 's18',
    flowerAccent: '/flowers/amaryllis.webp',
  },
];

export function ThroughTheYears({ onOpenPhoto }: ThroughTheYearsProps) {
  return (
    <section id="years" className="relative overflow-x-clip py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold tracking-[0.26em] text-[#2F5143] uppercase">
            One Year Together · Official Since November 17
          </p>
          <h2 className="font-serif-editorial mt-3 text-4xl font-medium tracking-tight text-[#4A172C] sm:text-5xl">
            Our Year Together &amp; How Much I Miss You
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#7B465C] sm:text-base">
            Four chapters from our unforgettable year together—leading up to November 17, and right
            into this Christmas gift I made for you while we’re apart.
          </p>
        </motion.div>

        <div className="mt-16 space-y-24 sm:mt-20 sm:space-y-32">
          {CHAPTERS.map((chapter, idx) => {
            const primary = MEMORY_BY_ID[chapter.primaryId];
            const secondary = MEMORY_BY_ID[chapter.secondaryId];
            const reverse = idx % 2 === 1;

            return (
              <motion.div
                key={chapter.number}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.75 }}
                className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12"
              >
                {/* Photo Collage Side */}
                <div
                  className={`relative mx-auto w-full max-w-lg lg:col-span-6 ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                >
                  {/* Delicate botanical sprig peeking behind frame */}
                  <img
                    src={chapter.flowerAccent}
                    alt=""
                    aria-hidden="true"
                    className={`watercolor-blend pointer-events-none absolute -top-10 h-40 w-40 opacity-45 select-none sm:h-48 sm:w-48 ${
                      reverse ? '-right-8' : '-left-8'
                    }`}
                  />

                  <div className="relative z-10">
                    {primary && (
                      <button
                        type="button"
                        onClick={() => onOpenPhoto(primary)}
                        className="group block w-[86%] overflow-hidden rounded-[1.5rem] border-[6px] border-white bg-white shadow-[0_22px_55px_rgba(111,32,64,0.14)] ring-1 ring-[#F3D1DF] transition duration-500 hover:-translate-y-1 cursor-pointer"
                      >
                        <div className="aspect-[4/3] overflow-hidden rounded-[1.1rem]">
                          <img
                            src={primary.src}
                            alt={primary.caption}
                            loading="lazy"
                            className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                        <div className="flex items-center justify-between px-3 py-2.5 text-left">
                          <span className="font-serif-editorial text-sm italic text-[#6D344C]">
                            {primary.moment}
                          </span>
                          <span className="text-[10px] font-medium tracking-[0.14em] text-[#A2637D] uppercase">
                            {primary.album}
                          </span>
                        </div>
                      </button>
                    )}

                    {secondary && (
                      <button
                        type="button"
                        onClick={() => onOpenPhoto(secondary)}
                        className={`group absolute -bottom-8 z-20 w-[46%] overflow-hidden rounded-2xl border-[5px] border-white bg-white shadow-[0_18px_42px_rgba(74,23,44,0.18)] ring-1 ring-[#F3D1DF] transition duration-500 hover:scale-[1.04] cursor-pointer ${
                          reverse ? 'left-0 -rotate-3' : 'right-0 rotate-3'
                        }`}
                      >
                        <div className="aspect-[4/3] overflow-hidden rounded-xl">
                          <img
                            src={secondary.src}
                            alt={secondary.caption}
                            loading="lazy"
                            className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-106"
                          />
                        </div>
                        <p className="font-serif-editorial py-1.5 text-center text-xs italic text-[#7B465C]">
                          {secondary.moment}
                        </p>
                      </button>
                    )}
                  </div>
                </div>

                {/* Editorial Text Side */}
                <div className={`pt-4 lg:col-span-6 lg:pt-0 ${reverse ? 'lg:order-1' : ''}`}>
                  <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-[#9E2F5B] uppercase">
                    <span className="font-serif-editorial text-lg italic text-[#C99951]">
                      {chapter.number}
                    </span>
                    <span className="h-px w-6 bg-[#E6B2C7]" />
                    <span>{chapter.tag}</span>
                  </div>

                  <h3 className="font-serif-editorial mt-3 text-3xl leading-snug font-semibold text-[#4A172C] sm:text-4xl">
                    {chapter.title}
                  </h3>

                  <p className="mt-5 text-base leading-relaxed text-[#6A384D]">
                    {chapter.appreciation}
                  </p>

                  <blockquote className="mt-6 flex items-start gap-3 rounded-2xl border border-[#F3D1DF] bg-white/80 p-5 shadow-2xs">
                    <Heart className="mt-1 h-4 w-4 shrink-0 fill-[#DF6996] text-[#DF6996]" />
                    <p className="font-serif-editorial text-lg italic leading-relaxed text-[#5E223B]">
                      “{chapter.quote}”
                    </p>
                  </blockquote>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
