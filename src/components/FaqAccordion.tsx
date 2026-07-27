import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

export interface FaqItemData {
  id?: string;
  question: string;
  answer: React.ReactNode;
  category?: string;
}

interface FaqAccordionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  items: FaqItemData[];
  initialVisibleCount?: number;
  className?: string;
}

export default function FaqAccordion({
  eyebrow = "BLOWERS & GRAFTON",
  title = "FREQUENTLY ASKED QUESTIONS",
  subtitle,
  items,
  initialVisibleCount = 4,
  className = ""
}: FaqAccordionProps) {
  // Store indices of open items
  const [openIndices, setOpenIndices] = useState<number[]>([0]); // First open by default
  const [showAll, setShowAll] = useState(false);

  const toggleIndex = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const visibleItems = showAll ? items : items.slice(0, initialVisibleCount);
  const hasMore = items.length > initialVisibleCount;

  return (
    <div className={`w-full ${className}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header Block */}
        <div className="text-center space-y-2 mb-6">
          {eyebrow && (
            <p className="text-[11px] sm:text-xs font-sans font-semibold tracking-[0.25em] text-stone-400 uppercase">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-stone-950 uppercase tracking-wider">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-xs sm:text-sm text-stone-600 max-w-2xl mx-auto font-sans leading-relaxed pt-1">
              {subtitle}
            </p>
          )}
        </div>

        {/* Top Horizontal Divider */}
        <div className="w-full border-t border-stone-200 mb-2" />

        {/* FAQ List */}
        <div className="divide-y divide-stone-200 border-b border-stone-200">
          {visibleItems.map((item, idx) => {
            const isOpen = openIndices.includes(idx);
            return (
              <div key={idx} className="py-1">
                <button
                  onClick={() => toggleIndex(idx)}
                  className="w-full text-left py-4 sm:py-5 flex items-center justify-between gap-6 cursor-pointer group select-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-sans font-bold text-stone-900 text-sm sm:text-base leading-snug group-hover:text-brand-red transition-colors pr-2">
                    {item.question}
                  </span>
                  
                  <span className="flex-shrink-0 text-stone-900 group-hover:text-brand-red transition-colors p-1">
                    {isOpen ? (
                      <Minus size={18} strokeWidth={2.5} />
                    ) : (
                      <Plus size={18} strokeWidth={2.5} />
                    )}
                  </span>
                </button>

                {/* Answer Content */}
                {isOpen && (
                  <div className="pb-5 pt-1 text-xs sm:text-sm text-stone-700 font-sans leading-relaxed max-w-3xl">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* View More / View Less Button */}
        {hasMore && (
          <div className="text-center pt-8 sm:pt-10">
            <button
              onClick={() => setShowAll(!showAll)}
              className="inline-block border-2 border-stone-950 text-stone-950 hover:bg-stone-950 hover:text-white px-8 py-3 font-display font-black text-xs tracking-widest uppercase transition-all cursor-pointer rounded-none shadow-xs hover:shadow-md"
            >
              {showAll ? "VIEW LESS" : "VIEW MORE"}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
