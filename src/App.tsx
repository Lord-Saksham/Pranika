import { useEffect, useState } from 'react';
import { AmbientGlowCanvas } from './components/AmbientGlowCanvas';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { MemoriesSection } from './components/MemoriesSection';
import { MessagesAndLetterSection } from './components/MessagesAndLetterSection';
import { PersonalizeModal } from './components/PersonalizeModal';
import {
  DEFAULT_MEMORIES,
  DEFAULT_PHOTOS,
  DEFAULT_PROFILE,
  DEFAULT_WISHES,
} from './data/defaultKeepsake';
import type {
  BirthdayWish,
  GalleryPhoto,
  KeepsakeProfile,
  MemoryChapter,
} from './utils/birthdayLogic';

interface StoredKeepsake {
  profile: KeepsakeProfile;
  photos: GalleryPhoto[];
  memories: MemoryChapter[];
  wishes: BirthdayWish[];
  wishLit: boolean;
}

const STORAGE_KEY = 'eighteen_dec9_pranika_v2';

function loadInitialState(): StoredKeepsake {
  if (typeof window === 'undefined') {
    return {
      profile: DEFAULT_PROFILE,
      photos: DEFAULT_PHOTOS,
      memories: DEFAULT_MEMORIES,
      wishes: DEFAULT_WISHES,
      wishLit: false,
    };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        profile: DEFAULT_PROFILE,
        photos: DEFAULT_PHOTOS,
        memories: DEFAULT_MEMORIES,
        wishes: DEFAULT_WISHES,
        wishLit: false,
      };
    }
    const parsed = JSON.parse(raw) as Partial<StoredKeepsake>;
    return {
      profile: parsed.profile ?? DEFAULT_PROFILE,
      photos: Array.isArray(parsed.photos) && parsed.photos.length > 0 ? parsed.photos : DEFAULT_PHOTOS,
      memories:
        Array.isArray(parsed.memories) && parsed.memories.length > 0
          ? parsed.memories
          : DEFAULT_MEMORIES,
      wishes: Array.isArray(parsed.wishes) && parsed.wishes.length > 0 ? parsed.wishes : DEFAULT_WISHES,
      wishLit: Boolean(parsed.wishLit),
    };
  } catch {
    return {
      profile: DEFAULT_PROFILE,
      photos: DEFAULT_PHOTOS,
      memories: DEFAULT_MEMORIES,
      wishes: DEFAULT_WISHES,
      wishLit: false,
    };
  }
}

export default function App() {
  const [state, setState] = useState<StoredKeepsake>(loadInitialState);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<'details' | 'photo'>('details');
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota overflow gracefully
    }
  }, [state]);

  const handleLightWish = () => {
    setState((prev) => ({ ...prev, wishLit: true }));
    setBurstKey((prev) => prev + 1);
  };

  const handleToggleFavorite = (id: string) => {
    setState((prev) => ({
      ...prev,
      memories: prev.memories.map((m) =>
        m.id === id
          ? {
              ...m,
              isFavorited: !m.isFavorited,
              favoriteCount: m.isFavorited ? Math.max(0, m.favoriteCount - 1) : m.favoriteCount + 1,
            }
          : m
      ),
    }));
  };

  const handleAddMemory = (
    input: Omit<MemoryChapter, 'id' | 'chapterNumber' | 'favoriteCount' | 'isFavorited'>
  ) => {
    setState((prev) => {
      const nextNum = String(prev.memories.length + 1).padStart(2, '0');
      const newMemory: MemoryChapter = {
        ...input,
        id: `mem-${Date.now()}`,
        chapterNumber: nextNum,
        favoriteCount: 1,
        isFavorited: true,
      };
      return {
        ...prev,
        memories: [newMemory, ...prev.memories],
      };
    });
  };

  const handleAddWish = (input: Omit<BirthdayWish, 'id' | 'dateLabel'>) => {
    setState((prev) => {
      const newWish: BirthdayWish = {
        ...input,
        id: `wish-${Date.now()}`,
        dateLabel: 'Dec 9, 2026',
      };
      return {
        ...prev,
        wishes: [newWish, ...prev.wishes],
      };
    });
  };

  const handleAddPhoto = (photo: Omit<GalleryPhoto, 'id'>) => {
    setState((prev) => ({
      ...prev,
      photos: [
        {
          ...photo,
          id: `photo-${Date.now()}`,
        },
        ...prev.photos,
      ],
    }));
  };

  const handleRemovePhoto = (id: string) => {
    setState((prev) => ({
      ...prev,
      photos: prev.photos.filter((p) => p.id !== id),
    }));
  };

  const handleResetAll = () => {
    setState({
      profile: DEFAULT_PROFILE,
      photos: DEFAULT_PHOTOS,
      memories: DEFAULT_MEMORIES,
      wishes: DEFAULT_WISHES,
      wishLit: false,
    });
    setModalOpen(false);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#FFF9FB] text-[#2D1E26]">
      <AmbientGlowCanvas celebrationBurstKey={burstKey} />

      <TopBar
        onOpenPersonalize={() => {
          setModalTab('details');
          setModalOpen(true);
        }}
      />

      <main>
        <HeroSection
          profile={state.profile}
          wishLit={state.wishLit}
          onLightWish={handleLightWish}
        />

        {/* Subtle Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="relative z-10 overflow-hidden border-y border-[#F0DCE5] bg-[#FCEEF3]/60 py-3"
        >
          <div className="animate-marquee flex w-max gap-8 whitespace-nowrap text-xs font-medium text-[#8C5A6D]">
            <span>Happy 18th Birthday Pranika · December 9</span>
            <span>·</span>
            <span>Praniiiii &amp; Dumbo</span>
            <span>·</span>
            <span>2 Years Known · 1 Year Best Friends</span>
            <span>·</span>
            <span>Dates, Hangouts &amp; 18 Reasons</span>
            <span>·</span>
            <span>Happy 18th Birthday Pranika · December 9</span>
            <span>·</span>
            <span>Praniiiii &amp; Dumbo</span>
            <span>·</span>
            <span>2 Years Known · 1 Year Best Friends</span>
            <span>·</span>
            <span>Dates, Hangouts &amp; 18 Reasons</span>
            <span>·</span>
          </div>
        </div>

        <PhotoGallerySection
          photos={state.photos}
          onOpenAddPhoto={() => {
            setModalTab('photo');
            setModalOpen(true);
          }}
          onRemovePhoto={handleRemovePhoto}
        />

        <MemoriesSection
          memories={state.memories}
          onToggleFavorite={handleToggleFavorite}
          onAddMemory={handleAddMemory}
        />

        <MessagesAndLetterSection
          profile={state.profile}
          wishes={state.wishes}
          onAddWish={handleAddWish}
        />
      </main>

      <footer className="relative z-10 border-t border-[#F0DCE5] bg-white/60 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-xs text-[#6B535E] sm:flex-row sm:items-center sm:px-8">
          <p>
            Made for {state.profile.recipientName} <span aria-hidden="true">·</span> December 9, Turning 18
          </p>
          <button
            type="button"
            onClick={() => {
              setModalTab('details');
              setModalOpen(true);
            }}
            className="font-medium text-[#C94A6A] hover:underline cursor-pointer"
          >
            Personalize names, photos &amp; letter
          </button>
        </div>
      </footer>

      <PersonalizeModal
        isOpen={modalOpen}
        initialTab={modalTab}
        profile={state.profile}
        onClose={() => setModalOpen(false)}
        onSaveProfile={(updated) => setState((prev) => ({ ...prev, profile: updated }))}
        onAddPhoto={handleAddPhoto}
        onResetAll={handleResetAll}
      />
    </div>
  );
}
