import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MailOpen, Sparkles } from 'lucide-react';

export function LoveLetter() {
  const [noteUnsealed, setNoteUnsealed] = useState(false);

  return (
    <section id="letter" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.26em] text-[#2F5143] uppercase">
            Christmas Eve &amp; Christmas Morning
          </p>
          <h2 className="font-serif-editorial mt-3 text-4xl font-medium tracking-tight text-[#4A172C] sm:text-5xl">
            A Christmas Letter of Appreciation
          </h2>
          <div className="mx-auto mt-5 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#E9B5C9]" />
            <Sparkles className="h-3.5 w-3.5 text-[#C99951]" />
            <span className="h-px w-12 bg-[#E9B5C9]" />
          </div>
        </motion.div>

        {/* Luxury Stationery Card */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative mt-12 overflow-hidden rounded-[2rem] border border-[#F3CFDE] bg-white/88 p-8 shadow-[0_24px_70px_rgba(158,47,91,0.08)] backdrop-blur-xs sm:p-14"
        >
          {/* Decorative Corner Floral Watermarks */}
          <img
            src="/flowers/poinsettia.webp"
            alt=""
            aria-hidden="true"
            className="watercolor-blend pointer-events-none absolute -top-10 -right-10 h-44 w-44 opacity-28 select-none sm:h-56 sm:w-56"
          />
          <img
            src="/flowers/garden-rose.webp"
            alt=""
            aria-hidden="true"
            className="watercolor-blend pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 opacity-25 select-none sm:h-56 sm:w-56"
          />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F5DCE6] pb-5">
              <span className="font-script-holiday text-3xl text-[#C54879] sm:text-4xl">
                My Dearest Love,
              </span>
              <span className="rounded-full border border-[#F3D2DF] bg-[#FFF4F8] px-3.5 py-1 text-[11px] font-medium tracking-[0.16em] text-[#8E395B] uppercase">
                Dec 24 &amp; Dec 25 · Always Yours
              </span>
            </div>

            <div className="font-serif-editorial mt-8 space-y-6 text-xl leading-relaxed text-[#4E2034] sm:text-[1.35rem] sm:leading-[1.85]">
              <p>
                Merry Christmas Eve, and Merry Christmas to the person who turns every ordinary
                calendar day into something worth keeping forever. As the lights glow tonight and
                another year softly closes, the very first thing my heart wants to say is{' '}
                <em className="font-semibold text-[#A83262]">thank you</em>.
              </p>

              <p>
                Thank you for staying with me through the years—for the loud, breathless laughter,
                the quiet late-night talks, the spontaneous photos we took just to freeze a moment,
                and the steady warmth of your hand whenever life felt heavy. Every season has been
                gentler, braver, and brighter because I got to walk through it beside you.
              </p>

              <p>
                Thank you for your patience when days were messy, for celebrating our smallest wins
                as if they were grand milestones, and for loving me in all the little unseen ways
                that make a house feel like home. Looking back through our albums—from every candid
                phone snap to every glowing Sony Cybershot frame—I realize my favorite view in the
                entire world has never changed: it has always been your smile.
              </p>

              <p>
                If I could wrap everything I adore about you in pink silk and winter pine, I would
                give you a garden that never fades and a thousand more Decembers just like this one.
                No matter how many years pass, I will keep choosing you—this Christmas Eve, tomorrow
                morning, and every single day after.
              </p>
            </div>

            {/* Interactive Wax-Sealed Midnight Postscript */}
            <div className="mt-10 rounded-2xl border border-[#F2CADB] bg-gradient-to-br from-[#FFF6FA] via-[#FDEEF4] to-[#FCE4EE] p-6 sm:p-7">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F5143] uppercase">
                    Midnight Keepsake Seal
                  </p>
                  <p className="font-serif-editorial mt-1 text-lg text-[#5C233B]">
                    {noteUnsealed
                      ? 'A quiet Christmas Eve promise, opened for you'
                      : 'Tap the rose wax seal to open a secret Christmas Eve P.S.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setNoteUnsealed((v) => !v)}
                  className="group relative inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#C54879] to-[#DF6996] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase shadow-[0_10px_26px_rgba(197,72,121,0.32)] transition hover:scale-[1.02] hover:brightness-105 cursor-pointer"
                >
                  {noteUnsealed ? (
                    <>
                      <MailOpen className="h-4 w-4" />
                      Refold Keepsake
                    </>
                  ) : (
                    <>
                      <Heart className="h-4 w-4 fill-white/90 transition-transform group-hover:scale-110" />
                      Break Wax Seal
                    </>
                  )}
                </button>
              </div>

              <AnimatePresence initial={false}>
                {noteUnsealed && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="mt-5 border-t border-[#EFC3D6] pt-5">
                      <p className="font-serif-editorial text-lg italic leading-relaxed text-[#65223E] sm:text-xl">
                        “P.S. Tonight, when the clock strikes midnight and Christmas Eve becomes
                        Christmas Day, my only wish is the same one I make every year: more
                        mornings waking up knowing you are mine, more memories to fill our folders,
                        and a lifetime of pink skies, fresh flowers, and quiet happiness with you.”
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-9 flex flex-col items-end text-right">
              <span className="text-xs tracking-[0.2em] text-[#8E566E] uppercase">
                With all my heart, through every year
              </span>
              <span className="font-script-holiday mt-1 text-4xl text-[#B83B6D] sm:text-5xl">
                Forever &amp; Always Yours
              </span>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
