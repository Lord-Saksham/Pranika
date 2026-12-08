import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { RotateCcw, Upload, X } from 'lucide-react';
import {
  validatePhotoInput,
  validateProfileInput,
  type GalleryCategory,
  type GalleryPhoto,
  type KeepsakeProfile,
} from '../utils/birthdayLogic';

interface PersonalizeModalProps {
  isOpen: boolean;
  initialTab: 'details' | 'photo';
  profile: KeepsakeProfile;
  onClose: () => void;
  onSaveProfile: (updated: KeepsakeProfile) => void;
  onAddPhoto: (photo: Omit<GalleryPhoto, 'id'>) => void;
  onResetAll: () => void;
}

export function PersonalizeModal({
  isOpen,
  initialTab,
  profile,
  onClose,
  onSaveProfile,
  onAddPhoto,
  onResetAll,
}: PersonalizeModalProps) {
  const [tab, setTab] = useState<'details' | 'photo'>(initialTab);
  const [draft, setDraft] = useState<KeepsakeProfile>(profile);
  const [profileError, setProfileError] = useState<string | null>(null);

  // Photo upload form
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoCaption, setPhotoCaption] = useState('');
  const [photoDate, setPhotoDate] = useState('');
  const [photoLocation, setPhotoLocation] = useState('');
  const [photoCategory, setPhotoCategory] = useState<Exclude<GalleryCategory, 'all'>>('best-friends');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, isOpen]);

  useEffect(() => {
    setDraft(profile);
  }, [profile, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSaveDetails = (e: FormEvent) => {
    e.preventDefault();
    const check = validateProfileInput(draft);
    if (!check.valid) {
      setProfileError(check.error ?? 'Please fill in all required details.');
      return;
    }
    onSaveProfile({
      ...draft,
      recipientName: draft.recipientName.trim(),
      senderName: draft.senderName.trim(),
      heroTitle: draft.heroTitle.trim() || profile.heroTitle,
      heroSubtitle: draft.heroSubtitle.trim() || profile.heroSubtitle,
      letterSalutation: draft.letterSalutation.trim() || profile.letterSalutation,
      letterBody: draft.letterBody.trim(),
      letterSignoff: draft.letterSignoff.trim() || profile.letterSignoff,
    });
    setProfileError(null);
    onClose();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoFile(file);
    setPhotoError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUploadPhoto = (e: FormEvent) => {
    e.preventDefault();
    if (!photoFile || !photoPreview) {
      setPhotoError('Please choose an image file from your device.');
      return;
    }
    const check = validatePhotoInput(photoTitle, photoFile.size, photoFile.type);
    if (!check.valid) {
      setPhotoError(check.error ?? 'Invalid photo details.');
      return;
    }

    onAddPhoto({
      src: photoPreview,
      title: photoTitle.trim(),
      caption: photoCaption.trim() || 'A favorite moment kept for your 18th birthday.',
      dateLabel: photoDate.trim() || 'Our Keepsake',
      location: photoLocation.trim() || 'Together',
      category: photoCategory,
      isUserUploaded: true,
    });

    setPhotoTitle('');
    setPhotoCaption('');
    setPhotoDate('');
    setPhotoLocation('');
    setPhotoFile(null);
    setPhotoPreview(null);
    setPhotoError(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Personalize birthday keepsake"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1116]/65 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#F0DCE5] bg-[#FFF9FB] p-6 shadow-2xl sm:p-7">
        <div className="flex items-center justify-between border-b border-[#F0DCE5] pb-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#2D1E26]">
              Personalize Keepsake
            </h2>
            <p className="text-xs text-[#6B535E]">
              Update names, rewrite your birthday letter, or add your real photos.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close personalize modal"
            className="rounded-lg p-1.5 text-[#5E4752] hover:bg-[#FCEEF3] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 flex items-center gap-1 rounded-lg bg-[#FCEEF3] p-1">
          <button
            type="button"
            onClick={() => setTab('details')}
            className={`flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              tab === 'details' ? 'bg-white text-[#2D1E26] shadow-xs' : 'text-[#6B535E]'
            }`}
          >
            Names &amp; Letter
          </button>
          <button
            type="button"
            onClick={() => setTab('photo')}
            className={`flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              tab === 'photo' ? 'bg-white text-[#2D1E26] shadow-xs' : 'text-[#6B535E]'
            }`}
          >
            Upload Your Photo
          </button>
        </div>

        {tab === 'details' ? (
          <form onSubmit={handleSaveDetails} noValidate className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="pers-recipient" className="block text-xs font-medium text-[#5E4752]">
                  Her Name
                </label>
                <input
                  id="pers-recipient"
                  type="text"
                  value={draft.recipientName}
                  onChange={(e) => setDraft({ ...draft, recipientName: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#E6CFD9] bg-white px-3 py-2 text-sm text-[#2D1E26] focus:border-[#C94A6A] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="pers-sender" className="block text-xs font-medium text-[#5E4752]">
                  Your Name
                </label>
                <input
                  id="pers-sender"
                  type="text"
                  value={draft.senderName}
                  onChange={(e) => setDraft({ ...draft, senderName: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#E6CFD9] bg-white px-3 py-2 text-sm text-[#2D1E26] focus:border-[#C94A6A] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="pers-hero-title" className="block text-xs font-medium text-[#5E4752]">
                Hero Headline
              </label>
              <input
                id="pers-hero-title"
                type="text"
                value={draft.heroTitle}
                onChange={(e) => setDraft({ ...draft, heroTitle: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#E6CFD9] bg-white px-3 py-2 text-sm text-[#2D1E26] focus:border-[#C94A6A] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="pers-salutation" className="block text-xs font-medium text-[#5E4752]">
                Letter Opening
              </label>
              <input
                id="pers-salutation"
                type="text"
                value={draft.letterSalutation}
                onChange={(e) => setDraft({ ...draft, letterSalutation: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#E6CFD9] bg-white px-3 py-2 text-sm text-[#2D1E26] focus:border-[#C94A6A] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="pers-letter-body" className="block text-xs font-medium text-[#5E4752]">
                Birthday Letter
              </label>
              <textarea
                id="pers-letter-body"
                rows={5}
                value={draft.letterBody}
                onChange={(e) => setDraft({ ...draft, letterBody: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#E6CFD9] bg-white px-3 py-2 text-sm text-[#2D1E26] focus:border-[#C94A6A] focus:outline-none"
              />
            </div>

            {profileError && (
              <p role="alert" className="text-xs font-medium text-[#B43B5A]">
                {profileError}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F0DCE5] pt-4">
              <button
                type="button"
                onClick={onResetAll}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B535E] hover:text-[#2D1E26] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset sample text
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg px-4 py-2 text-xs font-medium text-[#6B535E] hover:text-[#2D1E26] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#C94A6A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#B43B5A] cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </form>
        ) : (
          <form onSubmit={handleUploadPhoto} noValidate className="mt-5 space-y-4">
            <div>
              <label htmlFor="photo-file" className="block text-xs font-medium text-[#5E4752]">
                Choose Photo (JPG, PNG, WebP)
              </label>
              <label
                htmlFor="photo-file"
                className="mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#DFC2CF] bg-white p-5 text-center transition-colors hover:bg-[#FDF0F5]"
              >
                {photoPreview ? (
                  <img
                    src={photoPreview}
                    alt="Selected upload preview"
                    className="max-h-40 rounded-lg object-contain"
                  />
                ) : (
                  <>
                    <Upload className="mb-2 h-5 w-5 text-[#C94A6A]" aria-hidden="true" />
                    <span className="text-xs font-medium text-[#2D1E26]">
                      Click to choose a photo from your device
                    </span>
                    <span className="mt-0.5 text-[11px] text-[#8C5A6D]">
                      Saved privately in your browser
                    </span>
                  </>
                )}
                <input
                  id="photo-file"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="photo-title" className="block text-xs font-medium text-[#5E4752]">
                  Photo Title
                </label>
                <input
                  id="photo-title"
                  type="text"
                  value={photoTitle}
                  onChange={(e) => setPhotoTitle(e.target.value)}
                  placeholder="e.g. Rooftop Sunset"
                  className="mt-1 w-full rounded-lg border border-[#E6CFD9] bg-white px-3 py-2 text-sm text-[#2D1E26] focus:border-[#C94A6A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="photo-cat" className="block text-xs font-medium text-[#5E4752]">
                  Category
                </label>
                <select
                  id="photo-cat"
                  value={photoCategory}
                  onChange={(e) =>
                    setPhotoCategory(e.target.value as Exclude<GalleryCategory, 'all'>)
                  }
                  className="mt-1 w-full rounded-lg border border-[#E6CFD9] bg-white px-3 py-2 text-sm text-[#2D1E26] focus:border-[#C94A6A] focus:outline-none"
                >
                  <option value="best-friends">Best Friends</option>
                  <option value="golden-chapters">Golden Chapters</option>
                  <option value="adventures">Adventures</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="photo-date" className="block text-xs font-medium text-[#5E4752]">
                  Date
                </label>
                <input
                  id="photo-date"
                  type="text"
                  value={photoDate}
                  onChange={(e) => setPhotoDate(e.target.value)}
                  placeholder="e.g. October 2025"
                  className="mt-1 w-full rounded-lg border border-[#E6CFD9] bg-white px-3 py-2 text-sm text-[#2D1E26] focus:border-[#C94A6A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="photo-loc" className="block text-xs font-medium text-[#5E4752]">
                  Location
                </label>
                <input
                  id="photo-loc"
                  type="text"
                  value={photoLocation}
                  onChange={(e) => setPhotoLocation(e.target.value)}
                  placeholder="e.g. Old Town Cafe"
                  className="mt-1 w-full rounded-lg border border-[#E6CFD9] bg-white px-3 py-2 text-sm text-[#2D1E26] focus:border-[#C94A6A] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="photo-cap" className="block text-xs font-medium text-[#5E4752]">
                Caption
              </label>
              <textarea
                id="photo-cap"
                rows={2}
                value={photoCaption}
                onChange={(e) => setPhotoCaption(e.target.value)}
                placeholder="Write a quick memory behind this photo..."
                className="mt-1 w-full rounded-lg border border-[#E6CFD9] bg-white px-3 py-2 text-sm text-[#2D1E26] focus:border-[#C94A6A] focus:outline-none"
              />
            </div>

            {photoError && (
              <p role="alert" className="text-xs font-medium text-[#B43B5A]">
                {photoError}
              </p>
            )}

            <div className="flex items-center justify-end gap-2 border-t border-[#F0DCE5] pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg px-4 py-2 text-xs font-medium text-[#6B535E] hover:text-[#2D1E26] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#C94A6A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#B43B5A] cursor-pointer"
              >
                Add to Gallery
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
