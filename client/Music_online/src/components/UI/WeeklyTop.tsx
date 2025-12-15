import { MoreHorizontal, Play } from "lucide-react";

import imgSong1Jpg from "../../assets/Songs/song1.jpg.png";
import imgSong2Jpg from "../../assets/Songs/song2.jpg.png";
import imgSong3Jpg from "../../assets/Songs/song3.jpg.png";
import imgSong4Jpg from "../../assets/Songs/song4.jpg.png";
import imgSong5Jpg from "../../assets/Songs/song5.jpg.png";
import imgSong6Jpg from "../../assets/Songs/song6.jpg.png";
import imgSong7Jpg from "../../assets/Songs/song7.jpg.png";
import imgSong8Jpg from "../../assets/Songs/song8.jpg.png";
import imgSong9Jpg from "../../assets/Songs/song9.jpg.png";
import imgSong10Jpg from "../../assets/Songs/song2.jpg.png";
import imgSong11Jpg from "../../assets/Songs/song11.jpg.png";
import imgSong12Jpg from "../../assets/Songs/song12.jpg.png";
import imgSong13Jpg from "../../assets/Songs/song12.jpg.png";
import imgSong14Jpg from "../../assets/Songs/song13.jpg.png";
import imgSong15Jpg from "../../assets/Songs/song14.jpg.png";

const songs = [
  {
    rank: 1,
    image: imgSong1Jpg,
    title: "Until I Met You",
    artist: "Ava Cornish",
    duration: "5:10",
  },
  {
    rank: 2,
    image: imgSong2Jpg,
    title: "Walking Promises",
    artist: "Ava Cornish",
    duration: "5:10",
  },
  {
    rank: 3,
    image: imgSong3Jpg,
    title: "Gimme Some Courage",
    artist: "Ava Cornish",
    duration: "5:10",
  },
  {
    rank: 4,
    image: imgSong4Jpg,
    title: "Desired Games",
    artist: "Ava Cornish",
    duration: "5:10",
  },
  {
    rank: 5,
    image: imgSong5Jpg,
    title: "Dark Alley Acoustic",
    artist: "Ava Cornish",
    duration: "5:10",
  },

  {
    rank: 6,
    image: imgSong6Jpg,
    title: "Walking Promises",
    artist: "Ava Cornish",
    duration: "5:10",
  },
  {
    rank: 7,
    image: imgSong7Jpg,
    title: "Golden Teal",
    artist: "Ava Cornish",
    duration: "5:10",
  },
  {
    rank: 8,
    image: imgSong8Jpg,
    title: "Shake Me",
    artist: "Ava Cornish",
    duration: "5:10",
  },
  {
    rank: 9,
    image: imgSong9Jpg,
    title: "Dark Fall",
    artist: "Ava Cornish",
    duration: "5:10",
  },
  {
    rank: 10,
    image: imgSong10Jpg,
    title: "Lost in the Wind",
    artist: "Ava Cornish",
    duration: "5:10",
  },

  {
    rank: 11,
    image: imgSong11Jpg,
    title: "The Distance Never",
    artist: "Ava Cornish",
    duration: "5:10",
  },
  {
    rank: 12,
    image: imgSong12Jpg,
    title: "The Newcomer Night",
    artist: "Ava Cornish",
    duration: "5:10",
  },
  {
    rank: 13,
    image: imgSong13Jpg,
    title: "Over the Line",
    artist: "Ava Cornish",
    duration: "5:10",
  },
  {
    rank: 14,
    image: imgSong14Jpg,
    title: "Walking Promises",
    artist: "Ava Cornish",
    duration: "5:10",
  },
  {
    rank: 15,
    image: imgSong15Jpg,
    title: "Final Sunset",
    artist: "Ava Cornish",
    duration: "5:10",
  },
];

export function WeeklyTop() {
  return (
    <section className="px-4 md:px-8 lg:px-20 py-8 md:py-12">
      <div className="mb-6">
        <h2 className="font-['Josefin_Sans'] text-[#3bc8e7] text-lg md:text-xl capitalize">
          weekly top 15
        </h2>
        <div className="w-10 h-0.5 bg-[#3bc8e7] mt-1" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-2">
          {songs.slice(0, 5).map((song) => (
            <SongItem key={song.rank} {...song} />
          ))}
        </div>

        <div className="lg:col-span-1 space-y-2">
          {songs.slice(5, 10).map((song) => (
            <SongItem key={song.rank} {...song} />
          ))}
        </div>

        <div className="lg:col-span-1 space-y-2">
          {songs.slice(10, 15).map((song) => (
            <SongItem key={song.rank} {...song} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface SongItemProps {
  rank: number;
  image: string;
  title: string;
  artist: string;
  duration: string;
}

function SongItem({ rank, image, title, artist, duration }: SongItemProps) {
  return (
    <div className="group flex items-center gap-3 md:gap-4 py-3 md:py-4 border-b border-[#252b4d] hover:bg-[#1a1f38]/30 transition-colors rounded px-2">
      <div className="font-['Josefin_Sans'] text-[#dedede] text-2xl md:text-3xl lg:text-4xl w-8 md:w-12 text-center">
        {rank.toString().padStart(2, "0")}
      </div>

      <div className="relative w-10 h-10 md:w-12 md:h-12 rounded overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 flex items-center justify-center transition">
          <Play
            size={16}
            className="text-white opacity-0 group-hover:opacity-100"
          />
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="font-['Josefin_Sans'] text-white text-sm truncate">
          {title}
        </h4>
        <p className="font-['Josefin_Sans'] text-white text-xs opacity-70 truncate">
          {artist}
        </p>
      </div>

      <span className="text-white text-sm hidden sm:block">{duration}</span>

      <button className="text-white opacity-0 group-hover:opacity-100 transition">
        <MoreHorizontal size={16} />
      </button>
    </div>
  );
}
