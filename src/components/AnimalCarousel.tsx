import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ChevronLeft, ChevronRight, PawPrint, Sun} from 'lucide-react';
import type {AnimalSlide} from '../data/animals';

interface AnimalCarouselProps {
  animalName: string;
  slides: AnimalSlide[];
}

export function AnimalCarousel({animalName, slides}: AnimalCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const total = slides.length;
  const activeSlide = slides[currentIndex];

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handleJump = (index: number) => {
    if (index === currentIndex) return;
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 40 : -40,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -40 : 40,
      opacity: 0,
    }),
  };

  const isPhotoFailed = activeSlide.kind === 'photo' && activeSlide.src && failedImages[activeSlide.id];

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[20px] bg-[#F4F1EA] select-none group">
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={activeSlide.id}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: {type: 'spring', stiffness: 320, damping: 30},
            opacity: {duration: 0.2},
          }}
          className="absolute inset-0 h-full w-full"
        >
          {activeSlide.kind === 'photo' && activeSlide.src && !isPhotoFailed ? (
            <img
              src={activeSlide.src}
              alt={activeSlide.alt}
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedImages((prev) => ({
                  ...prev,
                  [activeSlide.id]: true,
                }))
              }
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FFF4E6] via-[#FDEBD3] to-[#FCE2C4] px-8 text-center">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/80 text-[#D14D15] shadow-sm">
                {activeSlide.kind === 'story' ? (
                  <Sun className="h-7 w-7" aria-hidden="true" />
                ) : (
                  <PawPrint className="h-7 w-7" aria-hidden="true" />
                )}
              </div>
              <p className="text-base font-semibold text-[#1F2421]">{animalName}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#575D59]">{activeSlide.caption}</p>
            </div>
          )}

          {/* Measured gradient scrim for legibility of bottom caption and controls */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 via-black/25 to-transparent"
          />

          {/* Subtle photo caption */}
          <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-end justify-between gap-3">
            <p className="truncate text-xs font-medium text-white/95 drop-shadow-sm">
              {activeSlide.caption}
            </p>
            <span className="shrink-0 text-xs font-medium text-white/90 tabular-nums">
              {currentIndex + 1} / {total}
            </span>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Carousel Prev/Next Controls (>= 40px touch target) */}
      {total > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label={`查看 ${animalName} 的上一張照片`}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#1F2421] shadow-sm backdrop-blur-sm transition-all duration-150 hover:bg-white hover:scale-105 active:scale-95 cursor-pointer md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D14D15]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label={`查看 ${animalName} 的下一張照片`}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#1F2421] shadow-sm backdrop-blur-sm transition-all duration-150 hover:bg-white hover:scale-105 active:scale-95 cursor-pointer md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D14D15]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Dot Indicators */}
          <div
            role="tablist"
            aria-label={`${animalName} 照片切換`}
            className="absolute top-3 right-3 z-10 flex items-center gap-1.5 rounded-full bg-black/30 px-2.5 py-1.5 backdrop-blur-sm"
          >
            {slides.map((slide, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`第 ${idx + 1} 張照片`}
                  onClick={() => handleJump(idx)}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isActive ? 'w-5 bg-white' : 'w-2 bg-white/55 hover:bg-white/80'
                  }`}
                />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
