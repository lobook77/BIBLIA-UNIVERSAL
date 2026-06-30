import React from 'react';

interface NavigationArrowsProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

const PAGES = ['home', 'reader', 'study', 'archaeology'];

export default function NavigationArrows({ onNavigate, currentPage }: NavigationArrowsProps) {
  const currentIndex = PAGES.indexOf(currentPage);
  
  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + PAGES.length) % PAGES.length;
    onNavigate(PAGES[prevIndex]);
  };

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % PAGES.length;
    onNavigate(PAGES[nextIndex]);
  };

  return (
    <>
      {/* Desktop/Tablet: Side Arrows - Moved to bottom area */}
      <button 
        onClick={handlePrev}
        className="fixed left-4 bottom-32 z-[60] p-4 bg-white/10 hover:bg-white/90 dark:bg-black/10 dark:hover:bg-slate-800/90 backdrop-blur-sm rounded-full shadow-lg border border-white/20 text-slate-600 dark:text-slate-300 hover:text-primary transition-all hidden md:flex group"
        title="Página Anterior"
      >
        <span className="material-symbols-outlined text-3xl group-hover:scale-110 transition-transform">chevron_left</span>
      </button>
      
      <button 
        onClick={handleNext}
        className="fixed right-4 bottom-32 z-[60] p-4 bg-white/10 hover:bg-white/90 dark:bg-black/10 dark:hover:bg-slate-800/90 backdrop-blur-sm rounded-full shadow-lg border border-white/20 text-slate-600 dark:text-slate-300 hover:text-primary transition-all hidden md:flex group"
        title="Próxima Página"
      >
        <span className="material-symbols-outlined text-3xl group-hover:scale-110 transition-transform">chevron_right</span>
      </button>

      {/* Mobile: Bottom Floating Arrows - Kept low but accessible */}
      <div className="fixed bottom-24 left-4 z-[60] md:hidden">
         <button 
          onClick={handlePrev}
          className="size-12 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-full shadow-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-primary hover:text-white transition-all flex items-center justify-center active:scale-95"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
      </div>
      
      {/* Positioned to avoid overlapping with the Bookmark FAB in BibleReader (bottom-24 right-6) */}
      <div className="fixed bottom-24 right-24 z-[60] md:hidden"> 
         <button 
          onClick={handleNext}
          className="size-12 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-full shadow-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-primary hover:text-white transition-all flex items-center justify-center active:scale-95"
        >
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </>
  );
}
