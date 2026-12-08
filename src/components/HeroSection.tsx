import { useEffect, useState } from 'react';
import { Flame, Sparkles, ArrowDown } from 'lucide-react';
import { HERO_IMAGE_SRC } from '../data/defaultKeepsake';
import { getCountdownBreakdown, type KeepsakeProfile } from '../utils/birthdayLogic';

interface HeroSectionProps {
  profile: KeepsakeProfile;
  wishLit: boolean;
  onLightWish: () => void;
}

export function HeroSection({ profile, wishLit, onLightWish }: HeroSectionProps) {
  const [now, setNow] = useState<Date>(() => new Date());
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const countdown = getCountdownBreakdown(
    now,
    profile.birthdayMonth,
    profile.birthdayDay,
    profile.turningAge
  );

  return (
    <section id="top" className="relative z-10 mx-auto max-w-6xl px-5 pt-10 pb-14 sm:px-8 lg:pt-14 lg:pb-18">
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left typographic column */}
        <div className="animate-fade-up flex flex-col justify-center lg:col-span-6">
          <p className="mb-4 text-sm font-medium text-[#8C5A6D]">
            For {profile.recipientName} <span aria-hidden="true">·</span> Praniiiii &amp; Dumbo <span aria-hidden="true">·</span> Dec 9 (Turning {profile.turningAge})
          </p>

          <h1
            className="font-display text-4xl font-semibold tracking-tight text-[#2D1E26] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            {profile.heroTitle}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5E4752]">
            {profile.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#letter"
              className="inline-flex items-center gap-2 rounded-lg bg-[#C94A6A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#B43B5A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C94A6A]"
            >
              Read Birthday Letter
            </a>

            <button
              type="button"
              onClick={onLightWish}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C94A6A] ${
                wishLit
                  ? 'border-[#E6B88A] bg-[#FFF2E4] text-[#7D491B]'
                  : 'border-[#EBD6E0] bg-white/80 text-[#3F2B34] hover:bg-[#FDF0F5]'
              }`}
            >
              {wishLit ? (
                <>
                  <Sparkles className="h-4 w-4 text-[#D9822B]" aria-hidden="true" />
                  18th Wish Made
                </>
              ) : (
                <>
                  <Flame className="h-4 w-4 text-[#C94A6A]" aria-hidden="true" />
                  Make a Birthday Wish
                </>
              )}
            </button>

            <a
              href="#gallery"
              className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-[#6B535E] hover:text-[#2D1E26] transition-colors whitespace-nowrap shrink-0"
            >
              Explore photos
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right visual container matching height */}
        <div className="animate-fade-up relative lg:col-span-6">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-3xl opacity-75 blur-xl"
            style={{
              background:
                'linear-gradient(135deg, rgba(246, 198, 215, 0.55) 0%, rgba(228, 212, 248, 0.45) 55%, rgba(255, 226, 194, 0.55) 100%)',
            }}
          />
          <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-[#F0DCE5] bg-[#FCEEF3] shadow-sm">
            {!imgFailed ? (
              <img
                src={HERO_IMAGE_SRC}
                alt="Pranika and her best friend smiling together at their hangout table"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-center lg:h-full"
              />
            ) : (
              <div className="flex h-full min-h-[340px] flex-col items-center justify-center bg-gradient-to-br from-[#FCEEF3] via-[#F4ECFA] to-[#FFF4E8] p-8 text-center">
                <Flame className="mb-3 h-8 w-8 text-[#C94A6A]" aria-hidden="true" />
                <p className="font-display text-2xl font-semibold text-[#2D1E26]">
                  Eighteen · December 9
                </p>
                <p className="mt-1 text-sm text-[#6B535E]">Warm glow &amp; pastel keepsakes</p>
              </div>
            )}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#24141B]/80 via-[#24141B]/25 to-transparent p-6"
            >
              <p className="text-xs font-medium text-white/90">
                2 Years Known <span aria-hidden="true">·</span> 1 Year Best Friends
              </p>
              <p className="font-display mt-0.5 text-xl font-medium text-white">
                {wishLit ? 'Your 18th birthday wish is glowing tonight, Dumbo.' : 'So cute, lovely & gorgeous—turning 18 on December 9.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column Countdown Strip below hero split */}
      <div className="mt-10 rounded-2xl border border-[#F0DCE5] bg-white/75 p-6 backdrop-blur-sm">
        {countdown.isBirthdayToday ? (
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-medium text-[#8C5A6D]">
                December 9 <span aria-hidden="true">·</span> Happy 18th Birthday
              </p>
              <h2 className="font-display mt-1 text-2xl font-semibold text-[#2D1E26]">
                Today is the day, {profile.recipientName}—welcome to eighteen.
              </h2>
            </div>
            <p className="text-sm font-medium text-[#C94A6A]">
              18 candles glowing bright
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:divide-x sm:divide-[#F0DCE5]">
            <div className="sm:pr-4">
              <p className="font-display text-3xl font-semibold text-[#2D1E26] tabular-nums sm:text-4xl">
                {String(countdown.days).padStart(2, '0')}
              </p>
              <p className="mt-1 text-xs font-medium text-[#6B535E]">
                Days until Dec 9
              </p>
            </div>
            <div className="sm:px-4">
              <p className="font-display text-3xl font-semibold text-[#2D1E26] tabular-nums sm:text-4xl">
                {String(countdown.hours).padStart(2, '0')}
              </p>
              <p className="mt-1 text-xs font-medium text-[#6B535E]">
                Hours
              </p>
            </div>
            <div className="sm:px-4">
              <p className="font-display text-3xl font-semibold text-[#2D1E26] tabular-nums sm:text-4xl">
                {String(countdown.minutes).padStart(2, '0')}
              </p>
              <p className="mt-1 text-xs font-medium text-[#6B535E]">
                Minutes
              </p>
            </div>
            <div className="sm:pl-4">
              <p className="font-display text-3xl font-semibold text-[#C94A6A] tabular-nums sm:text-4xl">
                {String(countdown.seconds).padStart(2, '0')}
              </p>
              <p className="mt-1 text-xs font-medium text-[#6B535E]">
                Seconds to eighteen
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
