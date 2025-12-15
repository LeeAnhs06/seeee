import { ChevronLeft, ChevronRight } from "lucide-react";

import imgAlbum1Jpg from "../../assets/Albums/album1.jpg.png";
import imgAlbum2Jpg from "../../assets/Albums/album2.jpg.png";
import imgAlbum3Jpg from "../../assets/Albums/album3.jpg.png";
import imgAlbum4Jpg from "../../assets/Albums/album4.jpg.png";
import imgAlbum5Jpg from "../../assets/Albums/album5.jpg.png";
import imgAlbum6Jpg from "../../assets/Albums/album6.jpg.png";
import { AlbumCard } from "../common/AlbumCard";

const albums = [
  {
    id: 1,
    image: imgAlbum1Jpg,
    title: "Greatest Hits",
    artist: "Ava Cornish",
    year: "2024",
  },
  {
    id: 2,
    image: imgAlbum2Jpg,
    title: "The Collection",
    artist: "Matt Simons",
    year: "2024",
  },
  {
    id: 3,
    image: imgAlbum3Jpg,
    title: "Best Of",
    artist: "Brian Hill",
    year: "2024",
  },
  {
    id: 4,
    image: imgAlbum4Jpg,
    title: "Ultimate Edition",
    artist: "Ava Cornish",
    year: "2023",
  },
  {
    id: 5,
    image: imgAlbum5Jpg,
    title: "Platinum Hits",
    artist: "Matt Simons",
    year: "2023",
  },
  {
    id: 6,
    image: imgAlbum6Jpg,
    title: "Classic Songs",
    artist: "Bernard Encore",
    year: "2023",
  },
];

export function FeaturedAlbums() {
  return (
    <section className="px-4 md:px-8 lg:px-20 py-8 md:py-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-['Josefin_Sans'] text-[#3bc8e7] text-lg md:text-xl capitalize">
            Featured Albums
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
            <AlbumCard key={album.id} {...album} />
          ))}
        </div>

        <button className="hidden lg:block absolute -right-12 top-1/2 -translate-y-1/2 z-10 text-white p-2 hover:bg-gray-800 rounded">
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
}
