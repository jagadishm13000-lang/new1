/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Maximize2, X, Camera, ArrowUp } from 'lucide-react';

const SLIDE_IMAGE_SRC = '/src/assets/images/happy_pregnant_lady_1796400023088.jpg';

interface PhotoSpec {
  label: string;
  value: string;
}

const PHOTO_SPECS: PhotoSpec[] = [
  { label: 'Slide Title', value: 'Happy Pregnant Lady Picture' },
  { label: 'Slide Index', value: '01 / 01' },
  { label: 'Focal Length', value: '50 mm' },
  { label: 'Aperture', value: 'f/1.8' },
  { label: 'Lighting', value: 'Morning Window Light' },
  { label: 'Stage', value: 'Third Trimester' },
];

export default function App() {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'notes'>('overview');
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLightboxOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="home" className="min-h-screen bg-white text-zinc-950 flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#home"
            className="font-display text-xl font-semibold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700 rounded-sm"
          >
            Lumiere Portraits
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
          >
            <a
              href="#home"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700 rounded-sm"
            >
              Home
            </a>
            <a
              href="#featured-slide"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700 rounded-sm"
            >
              Featured Slide
            </a>
            <a
              href="#story"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700 rounded-sm"
            >
              Story
            </a>
            <a
              href="#details"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700 rounded-sm"
            >
              Details
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[40px] text-sm font-medium text-white bg-rose-700 hover:bg-rose-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700 focus-visible:ring-offset-2"
            >
              <Maximize2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>View Fullscreen</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Homepage Single-Slide Showcase */}
        <section
          id="featured-slide"
          aria-labelledby="slide-heading"
          className="max-w-[1200px] mx-auto px-6 sm:px-8 pt-10 pb-16 lg:pt-14 lg:pb-24"
        >
          {/* Quiet unboxed slide metadata */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2.5 text-sm text-zinc-600">
              <span className="font-mono tabular-nums font-medium text-zinc-950">Slide 01 / 01</span>
              <span aria-hidden="true">·</span>
              <span>Homepage Showcase</span>
              <span aria-hidden="true">·</span>
              <span>Maternity Portrait</span>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-zinc-100 rounded-lg">
              <button
                type="button"
                onClick={() => setActiveTab('overview')}
                className={`px-3.5 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700 ${
                  activeTab === 'overview'
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                Overview
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('notes')}
                className={`px-3.5 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700 ${
                  activeTab === 'notes'
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                Slide Notes
              </button>
            </div>
          </div>

          {/* Single Editorial Slide Stage */}
          <article
            aria-label="Happy Pregnant Lady Picture slide"
            className="rounded-2xl border border-zinc-200 bg-zinc-50 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            {/* Left Column: Slide Title, Copy & Primary Action */}
            <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 bg-white">
              <div className="space-y-5">
                <p className="text-sm font-medium text-rose-700">
                  Featured Homepage Slide
                </p>

                <h1
                  id="slide-heading"
                  className="font-display font-semibold tracking-tight text-zinc-950 leading-[1.12] [text-wrap:balance]"
                  style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)' }}
                >
                  Happy Pregnant Lady Picture
                </h1>

                {activeTab === 'overview' ? (
                  <p className="text-base leading-relaxed text-zinc-600 max-w-prose">
                    A sunlit morning portrait capturing quiet joy, warmth, and anticipation by a
                    floor-to-ceiling window. Framed in soft natural daylight, she gently cradles
                    her baby bump with a calm, radiant smile.
                  </p>
                ) : (
                  <p className="text-base leading-relaxed text-zinc-600 max-w-prose">
                    Captured on a 50 mm prime lens at f/1.8 using purely diffused morning daylight.
                    Warm oak flooring and soft linen textures echo the serene, unhurried mood of
                    the third trimester.
                  </p>
                )}
              </div>

              <div className="pt-6 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
                <div className="text-sm text-zinc-600 flex items-center gap-2">
                  <span className="font-mono tabular-nums text-zinc-950 font-medium">01</span>
                  <span aria-hidden="true">/</span>
                  <span className="font-mono tabular-nums">01</span>
                  <span aria-hidden="true">·</span>
                  <span>Single Slide</span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-medium text-zinc-950 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700"
                >
                  <Maximize2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Expand Picture</span>
                </button>
              </div>
            </div>

            {/* Right Column: Seamless Single Portrait Frame */}
            <div className="lg:col-span-6 relative bg-zinc-100 aspect-[11/12] lg:aspect-auto lg:min-h-[620px] overflow-hidden group">
              {!imageError ? (
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(true)}
                  aria-label="Open Happy Pregnant Lady Picture in fullscreen"
                  className="block w-full h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-rose-700"
                >
                  <img
                    src={SLIDE_IMAGE_SRC}
                    alt="Happy Pregnant Lady Picture — radiant smiling expectant mother in a cream linen wrap dress cradling her bump beside a sunlit window"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-right transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex items-end justify-between p-6">
                    <span className="text-sm font-medium text-white">
                      Happy Pregnant Lady Picture
                    </span>
                    <span className="font-mono text-xs tabular-nums text-zinc-200">
                      01 / 01
                    </span>
                  </div>
                </button>
              ) : (
                <div className="w-full h-full min-h-[360px] flex flex-col items-center justify-center gap-3 p-8 bg-gradient-to-br from-zinc-100 to-zinc-200 text-zinc-700 text-center">
                  <Camera className="w-8 h-8 text-zinc-500" aria-hidden="true" />
                  <p className="font-display text-xl font-semibold text-zinc-900">
                    Happy Pregnant Lady Picture
                  </p>
                  <p className="text-sm text-zinc-600">Slide 01 / 01</p>
                </div>
              )}
            </div>
          </article>
        </section>

        {/* Story Section */}
        <section
          id="story"
          className="border-t border-zinc-200 bg-zinc-50/70"
        >
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 [text-wrap:balance]">
                The Story Behind the Slide
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5 text-base leading-relaxed text-zinc-600 max-w-2xl">
              <p>
                Every detail in the <strong className="font-medium text-zinc-950">Happy Pregnant Lady Picture</strong>{' '}
                was kept natural and unhurried—soft morning sun filtering through sheer linen
                curtains, warm hardwood underfoot, and genuine stillness at home.
              </p>
              <p>
                Rather than staging a studio backdrop, the portrait celebrates the quiet joy of
                expecting in an everyday living space filled with soft light and warmth.
              </p>
            </div>
          </div>
        </section>

        {/* Technical & Slide Details Section */}
        <section
          id="details"
          className="border-t border-zinc-200 bg-white"
        >
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-16 lg:py-20">
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
                Picture Details
              </h2>
              <span className="text-sm text-zinc-500">
                Single-slide archive specification
              </span>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-zinc-200">
              {PHOTO_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="p-6 border-r border-b border-zinc-200 bg-white"
                >
                  <dt className="text-xs font-medium text-zinc-500 mb-2">
                    {spec.label}
                  </dt>
                  <dd className="text-base font-medium text-zinc-950 tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-zinc-200 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-8 flex flex-wrap items-center justify-between gap-4 text-sm text-zinc-500">
          <p>
            Lumiere Portraits <span aria-hidden="true">·</span> Happy Pregnant Lady Picture
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-zinc-600 hover:text-zinc-950 transition-colors duration-150 cursor-pointer py-1 px-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </footer>

      {/* Unobstructed Fullscreen Lightbox Modal */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-zinc-950/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-3xl bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-zinc-800">
              <div>
                <h2
                  id="lightbox-title"
                  className="font-display text-lg font-semibold text-white"
                >
                  Happy Pregnant Lady Picture
                </h2>
                <p className="text-xs text-zinc-400 font-mono tabular-nums mt-0.5">
                  Slide 01 / 01 · Morning Window Light
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close fullscreen view"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-zinc-950 flex items-center justify-center p-4 sm:p-6">
              {!imageError ? (
                <div className="w-full max-w-[520px] aspect-[11/12] rounded-xl overflow-hidden">
                  <img
                    src={SLIDE_IMAGE_SRC}
                    alt="Happy Pregnant Lady Picture — fullscreen portrait view"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-right"
                  />
                </div>
              ) : (
                <div className="w-full aspect-square max-w-[520px] rounded-xl bg-zinc-900 flex flex-col items-center justify-center gap-3 p-8 text-zinc-300">
                  <Camera className="w-8 h-8 text-zinc-500" aria-hidden="true" />
                  <p className="font-display text-xl text-white">
                    Happy Pregnant Lady Picture
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
