import { useState, type FormEvent } from 'react';
import { Heart, Plus } from 'lucide-react';
import { validateMemoryInput, type MemoryChapter } from '../utils/birthdayLogic';

interface MemoriesSectionProps {
  memories: MemoryChapter[];
  onToggleFavorite: (id: string) => void;
  onAddMemory: (memory: Omit<MemoryChapter, 'id' | 'chapterNumber' | 'favoriteCount' | 'isFavorited'>) => void;
}

export function MemoriesSection({
  memories,
  onToggleFavorite,
  onAddMemory,
}: MemoriesSectionProps) {
  const [expandedId, setExpandedId] = useState<string>(memories[0]?.id ?? '');
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [dateLabel, setDateLabel] = useState('');
  const [mood, setMood] = useState('');
  const [story, setStory] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const check = validateMemoryInput(title, story);
    if (!check.valid) {
      setFormError(check.error ?? 'Please fill in all required fields.');
      return;
    }

    const cleanStory = story.trim();
    const summary =
      cleanStory.length > 105 ? `${cleanStory.slice(0, 102).trimEnd()}...` : cleanStory;

    onAddMemory({
      title: title.trim(),
      dateLabel: dateLabel.trim() || 'Our Story',
      mood: mood.trim() || 'Cherished Moment',
      summary,
      story: cleanStory,
    });

    setTitle('');
    setDateLabel('');
    setMood('');
    setStory('');
    setFormError(null);
    setShowAddForm(false);
  };

  return (
    <section id="memories" className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-[#F0DCE5] pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-[#8C5A6D]">
            Favorite Memories <span aria-hidden="true">·</span> Our Chapters
          </p>
          <h2 className="font-display mt-1 text-3xl font-semibold tracking-tight text-[#2D1E26] sm:text-4xl">
            Moments That Made Us Who We Are
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#6B535E]">
            From the season we were more than friends to the effortless best-friend bond we share today—every chapter deserves a place here.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setShowAddForm((prev) => !prev);
            setFormError(null);
          }}
          className="inline-flex items-center gap-1.5 self-start rounded-lg border border-[#EBD6E0] bg-white px-4 py-2 text-xs font-semibold text-[#2D1E26] transition-colors hover:bg-[#FDF0F5] whitespace-nowrap shrink-0 cursor-pointer sm:self-auto focus-visible:outline-2 focus-visible:outline-[#C94A6A]"
        >
          <Plus className="h-3.5 w-3.5 text-[#C94A6A]" aria-hidden="true" />
          {showAddForm ? 'Close Form' : 'Add a Memory'}
        </button>
      </div>

      {showAddForm && (
        <form
          onSubmit={handleSubmit}
          className="mt-8 rounded-2xl border border-[#F0DCE5] bg-white/90 p-6 shadow-xs"
          noValidate
        >
          <h3 className="font-display text-2xl font-semibold text-[#2D1E26]">
            Add a Favorite Memory Together
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="mem-title" className="block text-xs font-medium text-[#5E4752]">
                Memory Title
              </label>
              <input
                id="mem-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Late Night Ice Cream Run"
                className="mt-1.5 w-full rounded-lg border border-[#E6CFD9] bg-[#FFF9FB] px-3.5 py-2 text-sm text-[#2D1E26] placeholder:text-[#A48B96] focus:border-[#C94A6A] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="mem-date" className="block text-xs font-medium text-[#5E4752]">
                When It Happened
              </label>
              <input
                id="mem-date"
                type="text"
                value={dateLabel}
                onChange={(e) => setDateLabel(e.target.value)}
                placeholder="e.g. July 2025"
                className="mt-1.5 w-full rounded-lg border border-[#E6CFD9] bg-[#FFF9FB] px-3.5 py-2 text-sm text-[#2D1E26] placeholder:text-[#A48B96] focus:border-[#C94A6A] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="mem-mood" className="block text-xs font-medium text-[#5E4752]">
                Vibe / Chapter
              </label>
              <input
                id="mem-mood"
                type="text"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                placeholder="e.g. Unstoppable Laughs"
                className="mt-1.5 w-full rounded-lg border border-[#E6CFD9] bg-[#FFF9FB] px-3.5 py-2 text-sm text-[#2D1E26] placeholder:text-[#A48B96] focus:border-[#C94A6A] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="mem-story" className="block text-xs font-medium text-[#5E4752]">
              The Story
            </label>
            <textarea
              id="mem-story"
              rows={3}
              value={story}
              onChange={(e) => setStory(e.target.value)}
              placeholder="Write what happened, what made it funny or unforgettable..."
              className="mt-1.5 w-full rounded-lg border border-[#E6CFD9] bg-[#FFF9FB] px-3.5 py-2.5 text-sm text-[#2D1E26] placeholder:text-[#A48B96] focus:border-[#C94A6A] focus:outline-none"
            />
          </div>

          {formError && (
            <p role="alert" className="mt-3 text-xs font-medium text-[#B43B5A]">
              {formError}
            </p>
          )}

          <div className="mt-5 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="rounded-lg px-4 py-2 text-xs font-medium text-[#6B535E] hover:text-[#2D1E26] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#C94A6A] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B43B5A] cursor-pointer"
            >
              Save Memory
            </button>
          </div>
        </form>
      )}

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {memories.map((memory) => {
          const isExpanded = expandedId === memory.id;
          return (
            <article
              key={memory.id}
              className={`rounded-2xl border p-6 transition-colors duration-200 ${
                isExpanded
                  ? 'border-[#E6B8CA] bg-white shadow-sm'
                  : 'border-[#F0DCE5] bg-white/75 hover:bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <p className="text-xs font-medium text-[#8C5A6D]">
                  Chapter {memory.chapterNumber} <span aria-hidden="true">·</span> {memory.dateLabel}{' '}
                  <span aria-hidden="true">·</span> {memory.mood}
                </p>

                <button
                  type="button"
                  onClick={() => onToggleFavorite(memory.id)}
                  aria-label={`${memory.isFavorited ? 'Unfavorite' : 'Favorite'} memory: ${memory.title}`}
                  aria-pressed={memory.isFavorited}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#C94A6A] ${
                    memory.isFavorited
                      ? 'bg-[#FCEEF3] text-[#B43B5A]'
                      : 'text-[#6B535E] hover:bg-[#FDF0F5]'
                  }`}
                >
                  <Heart
                    className={`h-3.5 w-3.5 ${memory.isFavorited ? 'fill-[#C94A6A] text-[#C94A6A]' : ''}`}
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">{memory.favoriteCount}</span>
                </button>
              </div>

              <h3 className="font-display mt-2 text-2xl font-semibold text-[#2D1E26]">
                {memory.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#5E4752]">
                {isExpanded ? memory.story : memory.summary}
              </p>

              <div className="mt-4 pt-3 border-t border-[#F6E8EE]">
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? '' : memory.id)}
                  aria-expanded={isExpanded}
                  className="text-xs font-semibold text-[#C94A6A] hover:text-[#9E2E4A] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C94A6A]"
                >
                  {isExpanded ? 'Show less' : 'Read full memory'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
