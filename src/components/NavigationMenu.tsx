import { ChevronRight } from "lucide-react";
import { useRef } from "react";

const menuCategories = [
  "🔥 DEALS RELOADED",
  "🍗 SNACKS",
  "🌯 ROLLS",
  "🍝 PASTA",
  "🥪 SANDWICH",
  "🌯 SHAWARMA",
  "🌯 WRAPS",
  "🍔 SPECIAL BURGERS",
  "🍔 BURGERS",
  "🍕 PIZZA",
  "🍗 CHICKEN PIECES",
  "🎂 BIRTHDAY DEAL",
  "👶 KIDS MEAL",
];

const NavigationMenu = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative bg-gradient-to-r from-cyan-400 to-cyan-500 border-y border-cyan-600">
      {/* Left Scroll Button */}
      <button
        onClick={() => scroll('left')}
        className="absolute left-0 top-0 bottom-0 z-10 bg-gradient-to-r from-cyan-500 to-transparent px-2 hover:from-cyan-600"
      >
        <ChevronRight className="w-6 h-6 text-white rotate-180" />
      </button>

      {/* Scrollable Menu */}
      <div
        ref={scrollRef}
        className="overflow-x-auto scrollbar-hide scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div className="flex gap-1 px-12 py-3">
          {menuCategories.map((category, index) => (
            <button
              key={index}
              className="whitespace-nowrap px-6 py-2 text-white font-bold hover:bg-white/20 transition-smooth rounded-lg text-sm"
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Right Scroll Button */}
      <button
        onClick={() => scroll('right')}
        className="absolute right-0 top-0 bottom-0 z-10 bg-gradient-to-l from-cyan-500 to-transparent px-2 hover:from-cyan-600"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>
    </div>
  );
};

export default NavigationMenu;
