import { ChevronLeft, ChevronRight } from "lucide-react";

import imgSong1Jpg1 from "../../assets/Artist/artist1.jpg.png";
import imgSong2Jpg1 from "../../assets/Artist/artist2.jpg.png";
import imgSong3Jpg1 from "../../assets/Artist/artist3.jpg.png";
import imgSong4Jpg1 from "../../assets/Artist/artist4.jpg.png";
import imgSong5Jpg1 from "../../assets/Artist/artist5.jpg.png";
import imgSong6Jpg1 from "../../assets/Artist/artist6.jpg.png";
import { ArtistCard } from "../common/ArtistCard";

const artists = [
  { id: 1, image: imgSong1Jpg1, name: "Best Of Ava Cornish" },
  { id: 2, image: imgSong2Jpg1, name: "Until I Met You" },
  { id: 3, image: imgSong3Jpg1, name: "Gimme Some Courage" },
  { id: 4, image: imgSong4Jpg1, name: "Dark Alley Acoustic" },
  { id: 5, image: imgSong5Jpg1, name: "Walking Promises" },
  { id: 6, image: imgSong6Jpg1, name: "Desired Games" },
];

export function FeaturedArtists() {
  return (
    <section className="px-4 md:px-8 lg:px-20 py-8 md:py-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-['Josefin_Sans'] text-[#3bc8e7] text-lg md:text-xl capitalize">
            Featured Artists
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
          {artists.map((artist) => (
            <ArtistCard key={artist.id} {...artist} />
          ))}
        </div>

        <button className="hidden lg:block absolute -right-12 top-1/2 -translate-y-1/2 z-10 text-white p-2 hover:bg-gray-800 rounded">
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
}
