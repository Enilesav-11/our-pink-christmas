import { useEffect, useState } from 'react';
import { Gift, Heart, Snowflake, Sparkles } from 'lucide-react';

interface NavbarProps {
  snowEnabled: boolean;
  onToggleSnow: () => void;
  onShowerPetals: () => void;
  onReplayGift: () => void;
}

function getHolidayStatus(): { label: string; detail: string } {
  const now = new Date();
  const month = now.getMonth(); // 11 = Dec
  const day = now.getDate();

  if (month === 11 && day === 24) {
    const midnight = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
    const diffMs = Math.max(0, midnight.getTime() - now.getTime());
    const hrs = Math.floor(diffMs / 3600000);
    const mins = Math.floor((diffMs % 3600000) / 60000);
    const secs = Math.floor((diffMs % 60000) / 1000);
    const pad = (n: number) => String(n).padStart(2, '0');
    return {
      label: 'Christmas Eve',
      detail: `${pad(hrs)}:${pad(mins)}:${pad(secs)}`,
    };
  }

  if (month === 11 && day === 25) {
    return {
      label: 'Merry Christmas',
      detail: 'December 25',
    };
  }

  return {
    label: 'Christmas Eve & Day',
    detail: 'Forever Ours',
  };
}

export function Navbar({
  snowEnabled,
  onToggleSnow,
  onShowerPetals,
  onReplayGift,
}: NavbarProps) {
  const [status, setStatus] = useState(getHolidayStatus);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setStatus(getHolidayStatus()), 1000);
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[#F3D1DF]/80 bg-[#FFF7FA]/88 py-3 shadow-[0_8px_32px_rgba(158,47,91,0.06)] backdrop-blur-md'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F2C3D6] bg-white/90 text-[#C54879] shadow-xs transition-transform duration-300 group-hover:scale-105">
            <Heart className="h-3.5 w-3.5 fill-[#DF6996] text-[#DF6996]" />
          </span>
          <span className="font-serif-editorial text-lg font-semibold tracking-wide text-[#4A172C] sm:text-xl">
            Our Pink Christmas
          </span>
        </a>

        <nav className="hidden items-center gap-5 text-[11px] font-medium tracking-[0.14em] text-[#7B465C] uppercase md:flex lg:gap-7">
          <a href="#letter" className="whitespace-nowrap transition-colors hover:text-[#C54879]">
            Love Letter
          </a>
          <a href="#years" className="whitespace-nowrap transition-colors hover:text-[#C54879]">
            Our Story
          </a>
          <a href="#flowers" className="whitespace-nowrap transition-colors hover:text-[#C54879]">
            Flower Garden
          </a>
          <a href="#memories" className="whitespace-nowrap transition-colors hover:text-[#C54879]">
            Our Photos
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#F1CAD9] bg-white/85 px-3.5 py-1.5 text-[11px] font-medium text-[#6F2040] shadow-2xs xl:flex">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DF6996]" />
            <span className="font-semibold text-[#9E2F5B]">{status.label}</span>
            <span className="text-[#C89B54]">·</span>
            <span className="tabular-nums text-[#7B465C]">{status.detail}</span>
          </div>

          <button
            type="button"
            onClick={onReplayGift}
            title="Replay opening your Christmas present"
            aria-label="Replay opening your Christmas present"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F1CAD9] bg-white/90 text-[#9E2F5B] shadow-2xs transition hover:border-[#DF6996] hover:bg-[#FDEFF4] cursor-pointer"
          >
            <Gift className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onShowerPetals}
            title="Shower rose petals"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#F1CAD9] bg-white/90 px-3 py-1.5 text-xs font-medium text-[#9E2F5B] shadow-2xs transition hover:border-[#DF6996] hover:bg-[#FDEFF4] cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#B58234]" />
            <span className="hidden sm:inline">Petals</span>
          </button>

          <button
            type="button"
            onClick={onToggleSnow}
            title={snowEnabled ? 'Pause drifting snow & petals' : 'Play drifting snow & petals'}
            aria-pressed={snowEnabled}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition cursor-pointer ${
              snowEnabled
                ? 'border-[#DF6996]/60 bg-[#FCE5EE] text-[#9E2F5B]'
                : 'border-[#EBD2DC] bg-white/70 text-[#9B7283]'
            }`}
          >
            <Snowflake className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
