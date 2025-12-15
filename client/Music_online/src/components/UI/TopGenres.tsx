import { ChevronLeft, ChevronRight } from "lucide-react";
import imgImg1Jpg from "../../assets/Genres/img1.jpg.png";
import imgImg2Jpg from "../../assets/Genres/img2.jpg.png";
import imgImg3Jpg from "../../assets/Genres/img3.jpg.png";
import imgImg4Jpg from "../../assets/Genres/img5.jpg.png";
import imgImg5Jpg from "../../assets/Genres/img6.jpg.png";
import imgImg6Jpg from "../../assets/Genres/img4.jpg.png";

const genres = [
  {
    id: 1,
    image: imgImg1Jpg,
    name: "Romantic",
    color: "from-blue-400/40 to-blue-600/40",
    gridClass: "row-span-2",
    showViewSong: true,
  },
  {
    id: 2,
    image: imgImg2Jpg,
    name: "Classical",
    color: "from-orange-400/40 to-purple-600/40",
    gridClass: "",
  },
  {
    id: 3,
    image: imgImg3Jpg,
    name: "Hip Hop",
    color: "from-cyan-400/40 to-purple-500/40",
    gridClass: "col-span-2",
  },
  {
    id: 4,
    image: imgImg6Jpg,
    name: "Rock",
    color: "from-purple-500/40 to-purple-700/40",
    gridClass: "row-span-2",
  },
  {
    id: 5,
    image: imgImg4Jpg,
    name: "Dancing",
    color: "from-pink-400/40 to-orange-500/40",
    gridClass: "col-span-2",
  },
  {
    id: 6,
    image: imgImg5Jpg,
    name: "EDM",
    color: "from-cyan-400/40 to-blue-600/40",
    gridClass: "",
  },
];

export function TopGenres() {
  return (
    <section className="px-4 md:px-8 lg:px-20 py-8 md:py-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-['Josefin_Sans'] text-[#3bc8e7] text-lg md:text-xl capitalize">
            Top Genres
          </h2>
          <div className="w-10 h-0.5 bg-[#3bc8e7] mt-1" />
        </div>

        <div className="flex items-center gap-4">
          <button className="text-white text-sm hover:text-[#3bc8e7] hidden sm:block capitalize">
            View More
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

        {/* Desktop Grid Layout */}
        <div className="hidden lg:grid grid-cols-5 grid-rows-2 gap-4 h-[400px]">
          {genres.map((genre) => (
            <GenreCard key={genre.id} {...genre} />
          ))}
        </div>

        {/* Mobile/Tablet Simple Grid */}
        <div className="grid lg:hidden grid-cols-1 sm:grid-cols-2 gap-4">
          {genres.map((genre) => (
            <GenreCard
              key={genre.id}
              {...genre}
              gridClass=""
              showViewSong={false}
            />
          ))}
        </div>

        <button className="hidden lg:block absolute -right-12 top-1/2 -translate-y-1/2 z-10 text-white p-2 hover:bg-gray-800 rounded">
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
}

interface GenreCardProps {
  image: string;
  name: string;
  color: string;
  gridClass?: string;
  showViewSong?: boolean;
}

function GenreCard({
  image,
  name,
  color,
  gridClass = "",
  showViewSong = false,
}: GenreCardProps) {
  return (
    <div
      className={`group cursor-pointer relative overflow-hidden rounded-lg ${gridClass}`}
    >
      <img
        src={image}
        alt={name}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div
        className={`absolute inset-0 bg-linear-to-br ${color} group-hover:opacity-70 transition-opacity`}
      />
      <div className="absolute inset-0 flex flex-col items-start justify-end p-4 md:p-6">
        <h3 className="font-['Josefin_Sans'] text-white text-lg md:text-xl mb-2">
          {name}
        </h3>
        {showViewSong && (
          <button className="text-white text-sm hover:text-[#3bc8e7] transition-colors">
            View Song
          </button>
        )}
      </div>
    </div>
  );
}
