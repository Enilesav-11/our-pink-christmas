import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, ExternalLink, Heart, Layers, LayoutGrid, Sparkles } from 'lucide-react';
import { DRIVE_ALBUMS, MEMORIES, type AlbumSource, type MemoryPhoto } from '../data/memories';
import { SwipeSlideshow } from './SwipeSlideshow';

interface MemoryGalleryProps {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onOpenPhoto: (photo: MemoryPhoto) => void;
  onSwipePetals: (direction: -1 | 1, origin?: { x: number; y: number }) => void;
}

type FilterKey = 'all' | AlbumSource | 'favorites';
type ViewMode = 'slideshow' | 'grid';

export function MemoryGallery({
  favorites,
  onToggleFavorite,
  onOpenPhoto,
  onSwipePetals,
}: MemoryGalleryProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('slideshow');
  const [polaroidMode, setPolaroidMode] = useState(true);

  const counts = useMemo(() => {
    const picsNato = MEMORIES.filter((m) => m.album === 'Pics nato').length;
    const sony = MEMORIES.filter((m) => m.album === '1 Sony Cybershot').length;
    return {
      all: MEMORIES.length,
      'Pics nato': picsNato,
      '1 Sony Cybershot': sony,
      favorites: favorites.length,
    };
  }, [favorites.length]);

  const filtered = useMemo(() => {
    if (filter === 'all') return MEMORIES;
    if (filter === 'favorites') return MEMORIES.filter((m) => favorites.includes(m.id));
    return MEMORIES.filter((m) => m.album === filter);
  }, [filter, favorites]);

  const tabs: { key: FilterKey; label: string; count: number }[] = [
    { key: 'all', label: 'All Memories', count: counts.all },
    { key: 'Pics nato', label: 'Pics Nato', count: counts['Pics nato'] },
    { key: '1 Sony Cybershot', label: '1 Sony Cybershot', count: counts['1 Sony Cybershot'] },
    { key: 'favorites', label: 'Hearted', count: counts.favorites },
  ];

  return (
    <section id="memories" className="relative overflow-x-clip py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold tracking-[0.26em] text-[#2F5143] uppercase">
            Pics Nato &amp; 1 Sony Cybershot
          </p>
          <h2 className="font-serif-editorial mt-3 text-4xl font-medium tracking-tight text-[#4A172C] sm:text-5xl">
            Our Cherished Photo Archive
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#7B465C] sm:text-base">
            Whenever missing you feels heavy, I come back to our year in <em>Pics nato</em> and{' '}
            <em>1 Sony Cybershot</em> just to see your smile again. Swipe through our memories in a
            swirl of pink petals, or switch to the full gallery wall anytime.
          </p>
        </motion.div>

        {/* Controls Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 lg:flex-row">
          {/* Album Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {tabs.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition cursor-pointer ${
                    active
                      ? 'bg-[#B53668] text-white shadow-[0_8px_22px_rgba(181,54,104,0.28)]'
                      : 'border border-[#F1C9DA] bg-white/88 text-[#7A3854] hover:border-[#DF6996] hover:bg-[#FDEFF4]'
                  }`}
                >
                  {tab.key === 'favorites' && (
                    <Heart
                      className={`h-3.5 w-3.5 ${
                        active ? 'fill-white' : 'fill-[#DF6996]/30 text-[#DF6996]'
                      }`}
                    />
                  )}
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      active ? 'bg-white/20 text-white' : 'bg-[#FDEFF4] text-[#9E2F5B]'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* View Mode Segmented Switcher (Swipe Slideshow vs Gallery Wall) */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <div
              role="group"
              aria-label="Gallery view mode"
              className="inline-flex items-center rounded-full border border-[#F1C9DA] bg-white/90 p-1 shadow-2xs"
            >
              <button
                type="button"
                onClick={() => setViewMode('slideshow')}
                aria-pressed={viewMode === 'slideshow'}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  viewMode === 'slideshow'
                    ? 'bg-[#C54879] text-white shadow-xs'
                    : 'text-[#7A3854] hover:text-[#B53668]'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                Swipe Slideshow
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#C54879] text-white shadow-xs'
                    : 'text-[#7A3854] hover:text-[#B53668]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Gallery Wall
              </button>
            </div>

            {viewMode === 'grid' && (
              <button
                type="button"
                onClick={() => setPolaroidMode((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F1C9DA] bg-white/88 px-3.5 py-2 text-xs font-medium text-[#7A3854] transition hover:border-[#DF6996] hover:bg-[#FDEFF4] cursor-pointer"
              >
                <Camera className="h-3.5 w-3.5 text-[#C54879]" />
                {polaroidMode ? 'Polaroids: On' : 'Minimal Frames'}
              </button>
            )}
          </div>
        </div>

        {/* Empty Favorites State */}
        {filtered.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-[#F2CEDD] bg-white/80 p-12 text-center">
            <Heart className="mx-auto h-8 w-8 text-[#E18CB0]" />
            <p className="font-serif-editorial mt-3 text-2xl text-[#4A172C]">
              No hearted memories yet
            </p>
            <p className="mt-2 text-sm text-[#7B465C]">
              Tap the little heart icon on any photo to collect your all-time favorites here.
            </p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="mt-5 rounded-full bg-[#DF6996] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Show All Memories
            </button>
          </div>
        ) : viewMode === 'slideshow' ? (
          <SwipeSlideshow
            photos={filtered}
            favorites={favorites}
            onToggleFavorite={onToggleFavorite}
            onOpenPhoto={onOpenPhoto}
            onSwipePetals={onSwipePetals}
          />
        ) : (
          <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
            {filtered.map((photo) => {
              const isFav = favorites.includes(photo.id);
              return (
                <article
                  key={photo.id}
                  className={`group relative break-inside-avoid overflow-hidden transition-all duration-300 ${
                    polaroidMode
                      ? 'rounded-2xl border border-[#F3D1DF] bg-white p-3 pb-4 shadow-[0_14px_34px_rgba(158,47,91,0.07)] hover:-translate-y-1 hover:shadow-[0_20px_46px_rgba(158,47,91,0.14)]'
                      : 'rounded-2xl border border-[#F4D6E2] bg-white shadow-sm hover:shadow-lg'
                  }`}
                >
                  <div className="relative overflow-hidden rounded-xl bg-[#FCEEF4]">
                    <button
                      type="button"
                      onClick={() => onOpenPhoto(photo)}
                      className="block w-full cursor-pointer text-left"
                      aria-label={`View photo: ${photo.moment}`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                        className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </button>

                    {/* Album pill */}
                    <span
                      className={`pointer-events-none absolute top-2.5 left-2.5 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase backdrop-blur-md ${
                        photo.album === '1 Sony Cybershot'
                          ? 'bg-[#2F5143]/82 text-white'
                          : 'bg-[#4A172C]/72 text-[#FFF4F8]'
                      }`}
                    >
                      {photo.album === '1 Sony Cybershot' ? 'Sony Cybershot' : 'Pics Nato'}
                    </span>

                    {/* Favorite toggle button */}
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(photo.id)}
                      aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
                      className={`absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md transition cursor-pointer ${
                        isFav
                          ? 'bg-[#DF6996] text-white shadow-md'
                          : 'bg-white/85 text-[#9E2F5B] hover:bg-white'
                      }`}
                    >
                      <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-white' : ''}`} />
                    </button>
                  </div>

                  {polaroidMode ? (
                    <div className="mt-3 px-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-serif-editorial text-lg font-semibold text-[#4A172C]">
                          {photo.moment}
                        </h3>
                        <Sparkles className="h-3 w-3 shrink-0 text-[#C99951]" />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#7B465C]">{photo.caption}</p>
                    </div>
                  ) : (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3B1324]/85 via-[#3B1324]/45 to-transparent p-4 pt-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <p className="font-serif-editorial text-base font-medium text-white">
                        {photo.moment}
                      </p>
                      <p className="mt-0.5 text-xs text-[#FDEAF1]">{photo.caption}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* Original Full Google Drive Archive Links */}
        <div className="mt-14 rounded-3xl border border-[#F1CADB] bg-white/85 p-6 text-center shadow-xs sm:p-8">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F5143] uppercase">
            Complete Original Folders
          </p>
          <p className="font-serif-editorial mt-2 text-2xl text-[#4A172C]">
            Want to revisit all 857 raw moments from our Drive albums?
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href={DRIVE_ALBUMS.picsNato.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#EAB8CD] bg-[#FFF7FA] px-5 py-2.5 text-xs font-semibold text-[#8E2A54] transition hover:border-[#DF6996] hover:bg-[#FCE5EE]"
            >
              <span>
                Open “{DRIVE_ALBUMS.picsNato.label}” ({DRIVE_ALBUMS.picsNato.totalFiles})
              </span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={DRIVE_ALBUMS.sonyCybershot.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#CFE0D8] bg-[#F6FBF8] px-5 py-2.5 text-xs font-semibold text-[#2F5143] transition hover:border-[#2F5143] hover:bg-[#EAF4EE]"
            >
              <span>
                Open “{DRIVE_ALBUMS.sonyCybershot.label}” ({DRIVE_ALBUMS.sonyCybershot.totalFiles})
              </span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
