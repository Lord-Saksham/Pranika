import { useEffect, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, Plus, Trash2, X } from 'lucide-react';
import {
  filterGalleryItems,
  getCategoryLabel,
  type GalleryCategory,
  type GalleryPhoto,
} from '../utils/birthdayLogic';

interface PhotoGallerySectionProps {
  photos: GalleryPhoto[];
  onOpenAddPhoto: () => void;
  onRemovePhoto: (id: string) => void;
}

const FILTER_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Moments' },
  { id: 'best-friends', label: 'Best Friends' },
  { id: 'golden-chapters', label: 'Golden Chapters' },
  { id: 'adventures', label: 'Adventures' },
];

function PhotoTile({
  photo,
  onSelect,
  onRemove,
  tall,
}: {
  photo: GalleryPhoto;
  onSelect: () => void;
  onRemove: () => void;
  tall?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <article
      className={`animate-fade-up group relative overflow-hidden rounded-2xl border border-[#F0DCE5] bg-[#FCEEF3] ${
        tall ? 'md:row-span-2 min-h-[360px]' : 'min-h-[260px]'
      }`}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-label={`View photo: ${photo.title}`}
        className="block h-full w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C94A6A]"
      >
        {!failed ? (
          <img
            src={photo.src}
            alt={photo.title}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-[50%_28%] transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full min-h-[260px] flex-col items-center justify-center bg-gradient-to-br from-[#FCEEF3] via-[#F3EEFA] to-[#FFF4E8] p-6 text-center">
            <Camera className="mb-2 h-6 w-6 text-[#C94A6A]" aria-hidden="true" />
            <p className="font-display text-xl font-semibold text-[#2D1E26]">{photo.title}</p>
            <p className="mt-1 text-xs text-[#6B535E]">{photo.dateLabel}</p>
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#24141B]/80 via-[#24141B]/35 to-transparent p-5">
          <p className="text-xs font-medium text-white/85">
            {getCategoryLabel(photo.category)} <span aria-hidden="true">·</span> {photo.dateLabel}
          </p>
          <h3 className="font-display mt-0.5 text-xl font-semibold text-white">
            {photo.title}
          </h3>
        </div>
      </button>

      {photo.isUserUploaded && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${photo.title}`}
          className="absolute top-3 right-3 rounded-lg bg-white/90 p-2 text-[#6B535E] shadow-sm transition-colors hover:bg-white hover:text-[#B43B5A] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C94A6A]"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </article>
  );
}

export function PhotoGallerySection({
  photos,
  onOpenAddPhoto,
  onRemovePhoto,
}: PhotoGallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visiblePhotos = filterGalleryItems(photos, activeCategory);
  const activePhoto = selectedIndex !== null ? visiblePhotos[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, visiblePhotos.length]);

  return (
    <section id="gallery" className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-[#F0DCE5] pb-8 lg:flex-row lg:items-end">
        <div className="max-w-lg">
          <p className="text-xs font-medium text-[#8C5A6D]">
            Photo Gallery <span aria-hidden="true">·</span> Dates &amp; Hangouts
          </p>
          <h2 className="font-display mt-1 text-3xl font-semibold tracking-tight text-[#2D1E26] sm:text-4xl">
            Every Snapshot of Us Together
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#6B535E]">
            From ice cream cones and auto rides to mirror checks and hugs—click any frame to open it full screen.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:flex-nowrap shrink-0">
          <div
            role="tablist"
            aria-label="Filter gallery moments"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#FCEEF3] p-1"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(tab.id);
                    setSelectedIndex(null);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C94A6A] ${
                    isActive
                      ? 'bg-white text-[#2D1E26] shadow-xs'
                      : 'text-[#6B535E] hover:text-[#2D1E26]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenAddPhoto}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#EBD6E0] bg-white px-3.5 py-2 text-xs font-semibold text-[#2D1E26] transition-colors hover:bg-[#FDF0F5] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C94A6A]"
          >
            <Plus className="h-3.5 w-3.5 text-[#C94A6A]" aria-hidden="true" />
            Add Photo
          </button>
        </div>
      </div>

      {visiblePhotos.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#F0DCE5] bg-white/80 p-10 text-center">
          <p className="font-display text-2xl font-semibold text-[#2D1E26]">
            No photos in this chapter yet
          </p>
          <p className="mt-2 text-sm text-[#6B535E]">
            Upload one of your favorite photos together to fill this category.
          </p>
          <button
            type="button"
            onClick={onOpenAddPhoto}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#C94A6A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B43B5A] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Upload a Photo
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 md:auto-rows-[260px]">
          {visiblePhotos.map((photo, idx) => (
            <PhotoTile
              key={photo.id}
              photo={photo}
              tall={idx === 0 && visiblePhotos.length > 2}
              onSelect={() => setSelectedIndex(idx)}
              onRemove={() => onRemovePhoto(photo.id)}
            />
          ))}

          {/* Editorial typographic keepsake card in grid */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#F0DCE5] bg-gradient-to-br from-[#FCEEF3] via-[#F7F0FB] to-[#FFF4E9] p-6">
            <div>
              <p className="text-xs font-medium text-[#8C5A6D]">
                Your Real Photos <span aria-hidden="true">·</span> Customizable
              </p>
              <h3 className="font-display mt-2 text-2xl font-semibold text-[#2D1E26]">
                Room for your favorite snapshots
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5E4752]">
                Add candid laughs, mirror selfies, coffee runs, or sunset trips—each saved safely in your browser.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenAddPhoto}
              className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#2D1E26] border border-[#EBD6E0] transition-colors hover:bg-[#FFF9FB] cursor-pointer"
            >
              <Camera className="h-3.5 w-3.5 text-[#C94A6A]" aria-hidden="true" />
              Add your photo
            </button>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo lightbox: ${activePhoto.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1116]/80 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#F0DCE5]/30 bg-[#FFF9FB] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F0DCE5] px-5 py-3.5">
              <p className="text-xs font-medium text-[#6B535E]">
                {getCategoryLabel(activePhoto.category)} <span aria-hidden="true">·</span> {activePhoto.dateLabel} <span aria-hidden="true">·</span> {activePhoto.location}
              </p>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                className="rounded-lg p-1.5 text-[#5E4752] transition-colors hover:bg-[#FCEEF3] hover:text-[#2D1E26] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C94A6A]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="relative bg-[#1D1116] md:col-span-8">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>

              <div className="flex flex-col justify-between p-6 md:col-span-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#2D1E26]">
                    {activePhoto.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5E4752]">
                    {activePhoto.caption}
                  </p>
                </div>

                {visiblePhotos.length > 1 && (
                  <div className="mt-6 flex items-center justify-between border-t border-[#F0DCE5] pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                        )
                      }
                      aria-label="Previous photo"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#EBD6E0] px-3 py-1.5 text-xs font-medium text-[#2D1E26] hover:bg-[#FCEEF3] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      Prev
                    </button>
                    <span className="text-xs text-[#6B535E] tabular-nums">
                      {selectedIndex + 1} / {visiblePhotos.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((selectedIndex + 1) % visiblePhotos.length)
                      }
                      aria-label="Next photo"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#EBD6E0] px-3 py-1.5 text-xs font-medium text-[#2D1E26] hover:bg-[#FCEEF3] cursor-pointer"
                    >
                      Next
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
