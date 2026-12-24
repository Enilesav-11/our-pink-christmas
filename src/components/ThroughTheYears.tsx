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
    tag: 'Last December · A Church Event',
    title: 'The First Moment I Saw You & Was Completely Entranced',
    appreciation:
      'It all started last December at a church event. The moment my eyes landed on you, I was entranced—you were the most beautiful girl I had ever seen. All I wanted was to talk to you and somehow get to know you, and to my surprise, you actually talked to me.',
    quote: 'One glance last December was all it took for my heart to notice you forever.',
    primaryId: 'p20',
    secondaryId: 'p10',
    flowerAccent: '/flowers/peony.webp',
  },
  {
    number: '02',
    tag: 'Chats, Calls & Late-Night Walks',
    title: 'Falling Even Harder With Every Talk & Walk Together',
    appreciation:
      'First came the chats that I looked forward to all day, then the calls that made hours feel like minutes. Soon we were meeting up, taking late-night walks and talks, chasing beach sunsets—and with every single conversation, I fell even harder for you.',
    quote: 'Late-night walks and long talks with you became my favorite place in the entire world.',
    primaryId: 'p17',
    secondaryId: 'p12',
    flowerAccent: '/flowers/garden-rose.webp',
  },
  {
    number: '03',
    tag: 'Through Every Hard Day',
    title: 'Times Were Never Easy, Yet I Always Wanted to Come Back to You',
    appreciation:
      'Our year wasn’t always effortless—we fought, we disagreed, and we went through rough moments together. Yet through every single storm, I never wanted anyone else. Every time, my heart still wanted to come right back to you and work things out side by side.',
    quote: 'Even on the hardest days when we disagreed, coming back to you was always my only choice.',
    primaryId: 'p29',
    secondaryId: 'p28',
    flowerAccent: '/flowers/camellia.webp',
  },
  {
    number: '04',
    tag: 'November 17 · She Said Yes',
    title: 'Officially Ours — & Missing You Across the Miles This Christmas',
    appreciation:
      'After a whole year of loving you through everything, I knew it was finally time to ask you out on November 17—and you said yes. Now we’re far apart for our first official Christmas, and I really miss you. Until I can hold you again, this website is my Christmas gift to remind you I still want you, always.',
    quote: 'You said yes on November 17, and even miles apart tonight, my whole heart is right beside you.',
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
            Last December to November 17 &amp; Beyond
          </p>
          <h2 className="font-serif-editorial mt-3 text-4xl font-medium tracking-tight text-[#4A172C] sm:text-5xl">
            Our Story — How I Fell for You
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#7B465C] sm:text-base">
            From being entranced at a church event last December, to late-night walks, to choosing
            each other through the fights, to hearing you say yes on November 17.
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
