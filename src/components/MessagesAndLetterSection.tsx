import { useState, type FormEvent } from 'react';
import { MailOpen, Mail, Send, Sparkles } from 'lucide-react';
import { EIGHTEEN_REASONS } from '../data/defaultKeepsake';
import {
  validateWishInput,
  type BirthdayWish,
  type KeepsakeProfile,
} from '../utils/birthdayLogic';

interface MessagesAndLetterSectionProps {
  profile: KeepsakeProfile;
  wishes: BirthdayWish[];
  onAddWish: (wish: Omit<BirthdayWish, 'id' | 'dateLabel'>) => void;
}

export function MessagesAndLetterSection({
  profile,
  wishes,
  onAddWish,
}: MessagesAndLetterSectionProps) {
  const [letterOpen, setLetterOpen] = useState(false);
  const [author, setAuthor] = useState('');
  const [relation, setRelation] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmitWish = (e: FormEvent) => {
    e.preventDefault();
    const check = validateWishInput(author, message);
    if (!check.valid) {
      setError(check.error ?? 'Please complete your birthday note.');
      return;
    }

    onAddWish({
      author: author.trim(),
      relation: relation.trim() || 'Birthday Note',
      message: message.trim(),
    });

    setAuthor('');
    setRelation('');
    setMessage('');
    setError(null);
  };

  return (
    <div className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 space-y-20">
      {/* Interactive Birthday Letter / Sealed Envelope */}
      <section id="letter">
        <div className="rounded-3xl border border-[#F0DCE5] bg-gradient-to-br from-[#FFF9FB] via-[#FCEEF3]/65 to-[#F4ECFA]/70 p-7 sm:p-12">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium text-[#8C5A6D]">
              Birthday Letter <span aria-hidden="true">·</span> December 9
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#2D1E26] sm:text-4xl">
              A Letter for Praniiiii on Turning 18
            </h2>
          </div>

          <div className="mx-auto mt-8 max-w-2xl">
            {!letterOpen ? (
              <div
                key="sealed"
                className="animate-fade-up rounded-2xl border border-[#ECD3DE] bg-white p-8 text-center shadow-sm"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FCEEF3] text-[#C94A6A]">
                  <Mail className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="font-display mt-5 text-2xl font-semibold text-[#2D1E26]">
                  For {profile.recipientName} (Praniiiii / Dumbo)
                </p>
                <p className="mt-1 text-sm text-[#6B535E]">
                  2 years known <span aria-hidden="true">·</span> 1 year as best friends <span aria-hidden="true">·</span> {profile.senderName}
                </p>
                <button
                  type="button"
                  onClick={() => setLetterOpen(true)}
                  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#C94A6A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#B43B5A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C94A6A]"
                >
                  <MailOpen className="h-4 w-4" aria-hidden="true" />
                  Open Birthday Letter
                </button>
              </div>
            ) : (
              <div
                key="opened"
                className="animate-fade-up rounded-2xl border border-[#ECD3DE] bg-white p-7 sm:p-10 shadow-sm"
              >
                <div className="flex items-center justify-between border-b border-[#F4E4EB] pb-4">
                  <p className="text-xs font-medium text-[#8C5A6D]">
                    December 9 <span aria-hidden="true">·</span> Chapter Eighteen
                  </p>
                  <button
                    type="button"
                    onClick={() => setLetterOpen(false)}
                    className="text-xs font-medium text-[#6B535E] hover:text-[#2D1E26] cursor-pointer"
                  >
                    Fold letter
                  </button>
                </div>

                <p className="font-display mt-6 text-2xl font-semibold italic text-[#2D1E26]">
                  {profile.letterSalutation}
                </p>

                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#46323C] whitespace-pre-line">
                  {profile.letterBody}
                </div>

                <div className="mt-8 border-t border-[#F4E4EB] pt-5">
                  <p className="text-sm text-[#6B535E]">{profile.letterSignoff}</p>
                  <p className="font-display mt-1 text-2xl font-semibold text-[#C94A6A]">
                    {profile.senderName}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 18 Reasons Why I Love Her */}
      <section id="reasons">
        <div className="border-b border-[#F0DCE5] pb-8">
          <p className="text-xs font-medium text-[#8C5A6D]">
            Turning 18 <span aria-hidden="true">·</span> 18 Reasons
          </p>
          <h2 className="font-display mt-1 text-3xl font-semibold tracking-tight text-[#2D1E26] sm:text-4xl">
            18 Reasons Why I Love You, Pranika
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6B535E]">
            One reason for every single year of you—from your smile and your creations to how you carried me through this entire year.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EIGHTEEN_REASONS.map((reason, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[#F0DCE5] bg-white/85 p-5 transition-colors hover:bg-white"
            >
              <p className="text-xs font-semibold text-[#C94A6A] tabular-nums">
                {String(idx + 1).padStart(2, '0')}.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#3B2831]">{reason}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Birthday Wishes & Notes Wall */}
      <section id="messages">
        <div className="border-b border-[#F0DCE5] pb-8">
          <p className="text-xs font-medium text-[#8C5A6D]">
            Nice Messages <span aria-hidden="true">·</span> Wishes &amp; Reminders
          </p>
          <h2 className="font-display mt-1 text-3xl font-semibold tracking-tight text-[#2D1E26] sm:text-4xl">
            Birthday Notes for Dumbo ({wishes.length})
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Wishes Wall */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {wishes.map((wish) => (
              <article
                key={wish.id}
                className="flex flex-col justify-between rounded-2xl border border-[#F0DCE5] bg-white/85 p-6"
              >
                <p className="text-sm leading-relaxed text-[#46323C]">
                  &ldquo;{wish.message}&rdquo;
                </p>
                <div className="mt-5 border-t border-[#F6E8EE] pt-3">
                  <p className="font-display text-lg font-semibold text-[#2D1E26]">
                    {wish.author}
                  </p>
                  <p className="text-xs text-[#8C5A6D]">
                    {wish.relation} <span aria-hidden="true">·</span> {wish.dateLabel}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Leave a Wish Form */}
          <form
            onSubmit={handleSubmitWish}
            noValidate
            className="h-fit rounded-2xl border border-[#F0DCE5] bg-white p-6 shadow-xs lg:col-span-5"
          >
            <div className="flex items-center gap-2 text-[#C94A6A]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <h3 className="font-display text-2xl font-semibold text-[#2D1E26]">
                Leave a Birthday Note
              </h3>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#6B535E]">
              Add another sweet note, inside joke, or 18th birthday wish for Praniiiii.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="wish-author" className="block text-xs font-medium text-[#5E4752]">
                  Your Name
                </label>
                <input
                  id="wish-author"
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Your Best Friend"
                  className="mt-1.5 w-full rounded-lg border border-[#E6CFD9] bg-[#FFF9FB] px-3.5 py-2 text-sm text-[#2D1E26] placeholder:text-[#A48B96] focus:border-[#C94A6A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="wish-relation" className="block text-xs font-medium text-[#5E4752]">
                  Note Subtitle (Optional)
                </label>
                <input
                  id="wish-relation"
                  type="text"
                  value={relation}
                  onChange={(e) => setRelation(e.target.value)}
                  placeholder="e.g. For Dumbo"
                  className="mt-1.5 w-full rounded-lg border border-[#E6CFD9] bg-[#FFF9FB] px-3.5 py-2 text-sm text-[#2D1E26] placeholder:text-[#A48B96] focus:border-[#C94A6A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="wish-message" className="block text-xs font-medium text-[#5E4752]">
                  Birthday Message
                </label>
                <textarea
                  id="wish-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write something sweet for Pranika's 18th..."
                  className="mt-1.5 w-full rounded-lg border border-[#E6CFD9] bg-[#FFF9FB] px-3.5 py-2 text-sm text-[#2D1E26] placeholder:text-[#A48B96] focus:border-[#C94A6A] focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <p role="alert" className="mt-3 text-xs font-medium text-[#B43B5A]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C94A6A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B43B5A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C94A6A]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Post Birthday Note
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
