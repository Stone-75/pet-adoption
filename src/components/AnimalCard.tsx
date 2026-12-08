import {motion} from 'motion/react';
import {HeartHandshake, ShieldCheck} from 'lucide-react';
import type {Animal} from '../data/animals';
import {AnimalCarousel} from './AnimalCarousel';

interface AnimalCardProps {
  animal: Animal;
  index: number;
  onAdoptClick: (animal: Animal) => void;
}

export function AnimalCard({animal, index, onAdoptClick}: AnimalCardProps) {
  return (
    <motion.article
      layout
      initial={{opacity: 0, y: 20, scale: 0.98}}
      animate={{opacity: 1, y: 0, scale: 1}}
      exit={{opacity: 0, y: 12, scale: 0.97}}
      transition={{
        duration: 0.32,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="flex h-full flex-col rounded-[20px] border border-[#E6E0D4] bg-white transition-transform duration-200 hover:-translate-y-1"
    >
      <AnimalCarousel animalName={animal.name} slides={animal.slides} />

      <div className="flex flex-1 flex-col p-6">
        {/* Clean Header + Unboxed Metadata (Zero-Pill Discipline) */}
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-2xl font-bold tracking-tight text-[#1F2421]">{animal.name}</h3>
          <span className="text-xs font-medium text-[#717873] tabular-nums shrink-0">
            {animal.speciesLabel} · {animal.weight}
          </span>
        </div>

        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-[#575D59]">
          <span>{animal.breed}</span>
          <span aria-hidden="true" className="text-[#C7C0B3]">
            ·
          </span>
          <span className="tabular-nums">{animal.age}</span>
          <span aria-hidden="true" className="text-[#C7C0B3]">
            ·
          </span>
          <span>{animal.gender}</span>
        </div>

        {/* Personality Description */}
        <div className="mt-4">
          <h4 className="text-xs font-semibold tracking-wide text-[#717873]">個性描述</h4>
          <p className="mt-1.5 text-[15px] leading-relaxed text-[#383F3A]">
            {animal.personality}
          </p>
        </div>

        {/* Health Status Block (clean hairline separator, no pill badges) */}
        <div className="mt-5 border-t border-[#EFEAE0] pt-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#156C3B]">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>健康狀況</span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[#575D59]">{animal.healthStatus}</p>
        </div>

        {/* Primary Action CTA pinned to card bottom */}
        <div className="mt-6 pt-1 mt-auto">
          <button
            type="button"
            onClick={() => onAdoptClick(animal)}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#D14D15] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#B8400F] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D14D15] focus-visible:ring-offset-2"
          >
            <HeartHandshake className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>我想認養</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
