import {
  Play,
  SkipBack,
  SkipForward,
  Heart,
  Download,
  Monitor,
} from "lucide-react";
import playerAvatar from "../../assets/Rectangle 2.png";

export function Player() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-linear-to-r from-[#5a5a5a] via-[#6b6b6b] to-[#7a7a7a] z-40 shadow-lg">
      <div className="px-6 py-3">
        <div className="flex items-center gap-6">
          {/* Left: Song Info */}
          <div className="flex items-center gap-3 w-52 shrink-0">
            <div className="relative">
              <img
                src={playerAvatar}
                alt="Now Playing"
                className="w-14 h-14 rounded-lg object-cover"
              />
            </div>

            <div className="min-w-0">
              <h4 className="text-white text-sm truncate">Cro Magnon Man</h4>
              <p className="text-gray-300 text-xs truncate">Mushroom Records</p>
            </div>
          </div>

          {/* Center: Controls */}
          <div className="flex items-center gap-4 shrink-0">
            <button className="text-white hover:text-gray-200 transition-colors">
              <SkipBack size={24} />
            </button>

            <button className="bg-white hover:bg-gray-100 text-gray-800 rounded-full p-2 transition-all hover:scale-105 flex items-center justify-center w-10 h-10">
              <Play size={24} fill="currentColor" />
            </button>

            <button className="text-white hover:text-gray-200 transition-colors">
              <SkipForward size={24} />
            </button>
          </div>

          {/* Progress Section */}
          <div className="flex-1 flex items-center gap-3 min-w-0">
            <span className="text-white text-xs font-mono shrink-0">1:05</span>
            <div className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden relative">
              <div className="h-full bg-[#3bc8e7] w-1/4 rounded-full"></div>
            </div>
            <span className="text-white text-xs font-mono shrink-0">4:00</span>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-4 shrink-0">
            <button className="text-white hover:text-gray-200 transition-colors">
              <Monitor size={20} />
            </button>

            <button className="text-white hover:text-gray-200 transition-colors">
              <Heart size={20} />
            </button>

            <button className="text-white hover:text-gray-200 transition-colors">
              <Download size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
