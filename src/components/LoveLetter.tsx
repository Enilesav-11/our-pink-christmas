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
            My Christmas Gift Across the Miles
          </p>
          <h2 className="font-serif-editorial mt-3 text-4xl font-medium tracking-tight text-[#4A172C] sm:text-5xl">
            From Last December to Forever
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
                Met Last Dec · Official Nov 17
              </span>
            </div>

            <div className="font-serif-editorial mt-8 space-y-6 text-xl leading-relaxed text-[#4E2034] sm:text-[1.35rem] sm:leading-[1.85]">
              <p>
                Merry Christmas Eve, and Merry Christmas, my love. Since we are far apart right now
                and I cannot hold your hand under the December lights tonight, I wanted this pink
                garden of memories and flowers to be{' '}
                <em className="font-semibold text-[#A83262]">my Christmas gift to you</em>.
              </p>

              <p>
                I still remember last December at that church event as clearly as if it were
                yesterday. The very first moment I saw you, I was completely entranced—you were
                the most beautiful girl I had ever seen. All I could think about was wanting to
                talk to you and get to know you. And to my surprise, you actually talked to me.
                Chats slowly turned into calls, calls turned into meeting up, and those late-night
                walks and talks made me fall even harder for you.
              </p>

              <p>
                I know times over this past year were never always easy. We fought, we disagreed,
                and we had moments that tested us—but no matter what happened, my heart never
                stopped wanting to come right back to you. Because even on our hardest days, it has
                always been you. That is why on{' '}
                <strong className="font-semibold text-[#9E2F5B]">November 17</strong>, I finally
                knew it was time to ask you out—and hearing you say <em>yes</em> was the happiest
                moment of my entire year.
              </p>

              <p>
                Being far apart right now makes me really, really miss you. I miss our late-night
                walks, your laugh, your smile, and every quiet moment in <em>Pics nato</em> and our{' '}
                <em>Sony Cybershot</em> frames. Even with miles between us this Christmas, one
                thing has never changed since last December: I am still entranced by you, I still
                want you completely, and I cannot wait until I can finally hold you again.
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
                      ? 'A quiet Christmas Eve promise across the distance'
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
                        “P.S. From that church event last December to late-night walks, through
                        every disagreement, all the way to your ‘yes’ on November 17—I would choose
                        every single step all over again just to end up yours. I miss you so much
                        tonight, my love. Merry our first official Christmas.”
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-9 flex flex-col items-end text-right">
              <span className="text-xs tracking-[0.2em] text-[#8E566E] uppercase">
                Still entranced since last December, missing you always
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
