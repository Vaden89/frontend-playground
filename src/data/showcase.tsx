import { Grid3x3, Maximize2, MoveHorizontal, Phone } from "lucide-react";

export const showcase = [
  {
    title: "Resizable Slider",
    description:
      "Drag the handle to resize panels. Features smooth pointer capture and responsive interactions.",
    to: "/slider",
    icon: Maximize2,
    gradient: "bg-gradient-to-br from-blue-400 to-pink-400",
    preview: (
      <div className="w-full h-full flex">
        <div className="flex-1 bg-blue-500/50"></div>
        <div className="w-1/2 bg-pink-500/50 relative">
          <div className="absolute top-1/2 -left-4 w-8 h-8 rounded-full bg-white shadow-lg transform -translate-y-1/2 flex items-center justify-center">
            <div className="w-1 h-4 bg-gray-400 rounded" />
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Horizontal Scroll",
    description:
      "Scroll-driven horizontal animation using Framer Motion. Physics-based spring animations for natural feel.",
    to: "/horizontal-scroll",
    icon: MoveHorizontal,
    gradient: "bg-gradient-to-br from-purple-400 to-indigo-500",
    preview: (
      <div className="h-full flex items-center justify-center gap-4 p-6">
        <div className="w-24 h-32 bg-white/80 rounded-lg shadow-lg"></div>
        <div className="w-24 h-32 bg-white/80 rounded-lg shadow-lg"></div>
        <div className="w-24 h-32 bg-white/60 rounded-lg shadow-lg"></div>
      </div>
    ),
  },
  {
    title: "Masonry Layout",
    description:
      "Pure CSS masonry grid layout with dynamic image loading. Responsive and performance-optimized.",
    to: "/masonry",
    icon: Grid3x3,
    gradient: "bg-gradient-to-br from-emerald-400 to-teal-500",
    preview: (
      <div className="w-full columns columns-3 p-4 gap-2">
        <div className="bg-white/80 rounded-lg h-24 masonry-item" />
        <div className="bg-white/80 rounded-lg h-32 masonry-item" />
        <div className="bg-white/80 rounded-lg h-32 masonry-item" />
        <div className="bg-white/80 rounded-lg w-full aspect-video  masonry-item" />
        <div className="bg-white/80 rounded-lg w-full aspect-video  masonry-item" />
        <div className="bg-white/80 rounded-lg h-32 masonry-item" />
      </div>
    ),
  },
  {
    title: "Number Form",
    description:
      "International phone number input with animated country selector dropdown, live search, and flag previews.",
    to: "/number-form",
    icon: Phone,
    gradient: "bg-gradient-to-br from-amber-400 to-orange-500",
    preview: (
      <div className="h-full flex items-center justify-center p-6">
        <div className="w-full max-w-[260px] flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <div className="w-12 h-10 bg-white/90 rounded-lg flex items-center justify-center text-lg shadow-sm">
              🇳🇬
            </div>
            <div className="flex-1 h-10 bg-white/80 rounded-lg shadow-sm flex items-center px-3">
              <span className="text-gray-500 text-sm">+234</span>
              <div className="ml-2 w-16 h-1 bg-gray-300 rounded" />
            </div>
          </div>
          <div className="bg-white/70 rounded-lg shadow-sm p-2 space-y-1.5">
            <div className="flex items-center gap-2 px-2 py-1 bg-amber-100/60 rounded">
              <span className="text-xs">🇬🇭</span>
              <div className="w-12 h-1 bg-gray-300 rounded" />
              <div className="ml-auto w-6 h-1 bg-gray-300 rounded" />
            </div>
            <div className="flex items-center gap-2 px-2 py-1 rounded">
              <span className="text-xs">🇰🇪</span>
              <div className="w-16 h-1 bg-gray-300 rounded" />
              <div className="ml-auto w-6 h-1 bg-gray-300 rounded" />
            </div>
            <div className="flex items-center gap-2 px-2 py-1 rounded">
              <span className="text-xs">🇿🇦</span>
              <div className="w-14 h-1 bg-gray-300 rounded" />
              <div className="ml-auto w-6 h-1 bg-gray-300 rounded" />
            </div>
          </div>
        </div>
      </div>
    ),
  },
];
