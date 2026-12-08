interface TopBarProps {
  onOpenPersonalize: () => void;
}

export function TopBar({ onOpenPersonalize }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#F1DCE5]/80 bg-[#FFF9FB]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-[#2D1E26] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C94A6A] rounded-sm"
        >
          Eighteen · Dec 9
        </a>

        <nav
          aria-label="Primary sections"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6B535E]"
        >
          <a
            href="#gallery"
            className="hover:text-[#2D1E26] hover:underline underline-offset-8 decoration-[#E4A0B7] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C94A6A] rounded-sm"
          >
            Gallery
          </a>
          <a
            href="#memories"
            className="hover:text-[#2D1E26] hover:underline underline-offset-8 decoration-[#E4A0B7] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C94A6A] rounded-sm"
          >
            Memories
          </a>
          <a
            href="#letter"
            className="hover:text-[#2D1E26] hover:underline underline-offset-8 decoration-[#E4A0B7] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C94A6A] rounded-sm"
          >
            Letter
          </a>
          <a
            href="#reasons"
            className="hover:text-[#2D1E26] hover:underline underline-offset-8 decoration-[#E4A0B7] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C94A6A] rounded-sm"
          >
            18 Reasons
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenPersonalize}
            className="rounded-lg bg-[#C94A6A] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#B43B5A] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C94A6A]"
          >
            Personalize
          </button>
        </div>
      </div>
    </header>
  );
}
