interface NavbarProps {
  onOpenGeneralVisit: () => void;
}

export function Navbar({onOpenGeneralVisit}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E8E2D6] bg-[#FCFBF8]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#"
          className="font-bold tracking-tight text-xl text-[#1F2421] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D14D15] rounded-md"
        >
          毛孩暖窩
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="主導覽"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#575D59]"
        >
          <a
            href="#animals"
            className="hover:text-[#1F2421] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#D14D15]"
          >
            待認養毛孩
          </a>
          <a
            href="#process"
            className="hover:text-[#1F2421] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#D14D15]"
          >
            認養流程
          </a>
          <a
            href="#story"
            className="hover:text-[#1F2421] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#D14D15]"
          >
            暖窩理念
          </a>
          <a
            href="#contact"
            className="hover:text-[#1F2421] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#D14D15]"
          >
            聯絡資訊
          </a>
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenGeneralVisit}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#D14D15] hover:bg-[#B8400F] active:scale-[0.98] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D14D15] focus-visible:ring-offset-2"
          >
            預約探訪
          </button>
        </div>
      </div>
    </header>
  );
}
