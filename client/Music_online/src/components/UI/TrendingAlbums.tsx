import { ChevronLeft, ChevronRight } from "lucide-react";

import imgRMusic1Jpg from "../../assets/Recently Played/r_music1.jpg.png";
import imgRMusic2Jpg from "../../assets/Recently Played/r_music2.jpg.png";
import imgRMusic3Jpg from "../../assets/Recently Played/r_music3.jpg.png";
import imgRMusic4Jpg from "../../assets/Recently Played/r_music4.jpg.png";
import imgRMusic5Jpg from "../../assets/Recently Played/r_music5.jpg.png";
import imgRMusic6Jpg from "../../assets/Recently Played/r_music6.jpg.png";
import { MusicCard } from "../common/MusicCard";

const albums = [
  {
    id: 1,
    image: imgRMusic1Jpg,
    title: "Dream Your Moments",
    subtitle: "(Duet)",
    artist: "Ava Cornish & Brian Hill",
  },
  {
    id: 2,
    image: imgRMusic2Jpg,
    title: "Until I Met You",
    artist: "Ava Cornish & Brian Hill",
  },
  {
    id: 3,
    image: imgRMusic3Jpg,
    title: "Gimme Some Courage",
    artist: "Ava Cornish & Brian Hill",
  },
  {
    id: 4,
    image: imgRMusic4Jpg,
    title: "Dark Alley Acoustic",
    artist: "Ava Cornish & Brian Hill",
  },
  {
    id: 5,
    image: imgRMusic5Jpg,
    title: "Walking Promises",
    artist: "Ava Cornish & Brian Hill",
  },
  {
    id: 6,
    image: imgRMusic6Jpg,
    title: "Desired Games",
    artist: "Ava Cornish & Brian Hill",
  },
];

export function TrendingAlbums() {
  return (
    <section className="px-4 md:px-8 lg:px-20 py-8 md:py-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-['Josefin_Sans'] text-[#3bc8e7] text-lg md:text-xl capitalize">
            Trending Albums
          </h2>
          <div className="w-10 h-0.5 bg-[#3bc8e7] mt-1" />
        </div>

        <div className="flex items-center gap-4">
          <button className="text-white text-sm hover:text-[#3bc8e7] hidden sm:block">
            view more
          </button>
          <button className="lg:hidden text-white p-2 hover:bg-gray-800 rounded">
            <ChevronLeft size={20} />
          </button>
        </div>
      </div>

      <div className="relative">
        <button className="hidden lg:block absolute -left-12 top-1/2 -translate-y-1/2 z-10 text-white p-2 hover:bg-gray-800 rounded">
          <ChevronLeft size={24} />
        </button>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {albums.map((album) => (
            <MusicCard key={album.id} {...album} />
          ))}
        </div>

        <button className="hidden lg:block absolute -right-12 top-1/2 -translate-y-1/2 z-10 text-white p-2 hover:bg-gray-800 rounded">
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
}
