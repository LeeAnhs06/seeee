import { useEffect, useState } from "react";
import { useAppSelector } from "../../hooks/hook";
import { useAppDispatch } from "../../redux/store";
import { getuser } from "../../api/User.api";
import type { Music } from "../../types/Music";

const mockHistoryData: Music[] = [
  {
    id: 1,
    name: "Bloodlust",
    gender: "Rock",
    url: "",
    img: "", // Để trống
    status: "approve",
    artist: "Ava Cornish & Brian Hill",
    date: "2024-01-15",
    like: 1250,
    view: 8500,
  },
  {
    id: 2,
    name: "Time flies",
    gender: "Pop",
    url: "",
    img: "", // Để trống
    status: "approve",
    artist: "Ava Cornish & Brian Hill",
    date: "2024-02-10",
    like: 2150,
    view: 15200,
  },
  {
    id: 3,
    name: "Dark matters",
    gender: "Electronic",
    url: "",
    img: "", // Để trống
    status: "approve",
    artist: "Ava Cornish & Brian Hill",
    date: "2024-03-05",
    like: 890,
    view: 6700,
  },
  {
    id: 4,
    name: "Eye to eye",
    gender: "Indie",
    url: "",
    img: "", // Để trống
    status: "approve",
    artist: "Ava Cornish & Brian Hill",
    date: "2024-02-28",
    like: 1850,
    view: 12300,
  },
  {
    id: 5,
    name: "Cloud nine",
    gender: "Alternative",
    url: "",
    img: "", // Để trống
    status: "approve",
    artist: "Ava Cornish & Brian Hill",
    date: "2024-03-12",
    like: 3200,
    view: 18900,
  },
  {
    id: 6,
    name: "Cobweb of lies",
    gender: "Rock",
    url: "",
    img: "", // Để trống
    status: "approve",
    artist: "Ava Cornish & Brian Hill",
    date: "2024-01-20",
    like: 750,
    view: 4500,
  },
  {
    id: 7,
    name: "Dream Your Moments (Duet)",
    gender: "Ballad",
    url: "",
    img: "", // Để trống
    status: "approve",
    artist: "Ava Cornish & Brian Hill",
    date: "2024-02-14",
    like: 4200,
    view: 25600,
  },
  {
    id: 8,
    name: "Until I Met You",
    gender: "Pop",
    url: "",
    img: "", // Để trống
    status: "approve",
    artist: "Ava Cornish & Brian Hill",
    date: "2024-03-01",
    like: 2850,
    view: 16700,
  },
  {
    id: 9,
    name: "Gimme Some Courage",
    gender: "Rock",
    url: "",
    img: "", // Để trống
    status: "approve",
    artist: "Ava Cornish & Brian Hill",
    date: "2024-01-25",
    like: 1950,
    view: 11200,
  },
  {
    id: 10,
    name: "Dark Alley Acoustic",
    gender: "Acoustic",
    url: "",
    img: "", // Để trống
    status: "approve",
    artist: "Ava Cornish & Brian Hill",
    date: "2024-02-18",
    like: 1100,
    view: 7800,
  },
  {
    id: 11,
    name: "Walking Promises",
    gender: "Indie",
    url: "",
    img: "", // Để trống
    status: "approve",
    artist: "Ava Cornish & Brian Hill",
    date: "2024-03-08",
    like: 1650,
    view: 9300,
  },
  {
    id: 12,
    name: "Desired Games",
    gender: "Electronic",
    url: "",
    img: "", // Để trống
    status: "approve",
    artist: "Ava Cornish & Brian Hill",
    date: "2024-01-30",
    like: 2100,
    view: 14500,
  },
];

export default function HistoryPage() {
  useAppSelector((e) => e.user);
  const dispatch = useAppDispatch();
  const [historyList] = useState<Music[]>(mockHistoryData);
  const [loading] = useState(false);

  useEffect(() => {
    dispatch(getuser());
  }, [dispatch]);

  return (
    <div className="w-full px-4 md:px-8 py-8 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="flex flex-col gap-1 items-start mb-8">
        <h1 className="font-['Josefin_Sans'] text-[#3bc8e7] text-lg md:text-xl capitalize">
          History
        </h1>
        <div className="h-px w-10 bg-[#3bc8e7]" />
      </div>

      {/* Clear Button - Top Right */}
      <div className="flex justify-end mb-6">
        <button className="px-6 py-2 bg-[#3bc8e7] hover:bg-[#2eb3cd] transition-colors rounded-full text-white font-['Josefin_Sans'] text-sm font-semibold">
          Clear
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3bc8e7]"></div>
        </div>
      ) : (
        <>
          {/* Desktop Grid - 6 columns */}
          <div className="hidden lg:grid grid-cols-6 gap-4 mb-8">
            {historyList.map((music) => (
              <div key={music.id} className="group">
                {/* Image Placeholder */}
                <div className="aspect-square bg-gray-700 rounded-lg mb-3 overflow-hidden">
                  <div className="w-full h-full bg-linear-to-br from-gray-600 to-gray-800 flex items-center justify-center">
                    <span className="text-gray-400 text-xs">Image</span>
                  </div>
                </div>
                {/* Song Info */}
                <h3 className="text-white text-sm font-semibold font-['Josefin_Sans'] mb-1 truncate">
                  {music.name}
                </h3>
                <p className="text-[#3bc8e7] text-xs font-['Josefin_Sans'] truncate">
                  {music.artist}
                </p>
              </div>
            ))}
          </div>

          {/* Tablet Grid - 4 columns */}
          <div className="hidden md:grid lg:hidden grid-cols-4 gap-4 mb-8">
            {historyList.slice(0, 8).map((music) => (
              <div key={music.id} className="group">
                {/* Image Placeholder */}
                <div className="aspect-square bg-gray-700 rounded-lg mb-3 overflow-hidden">
                  <div className="w-full h-full bg-linear-to-br from-gray-600 to-gray-800 flex items-center justify-center">
                    <span className="text-gray-400 text-xs">Image</span>
                  </div>
                </div>
                {/* Song Info */}
                <h3 className="text-white text-sm font-semibold font-['Josefin_Sans'] mb-1 truncate">
                  {music.name}
                </h3>
                <p className="text-[#3bc8e7] text-xs font-['Josefin_Sans'] truncate">
                  {music.artist}
                </p>
              </div>
            ))}
          </div>

          {/* Mobile Grid - 2 columns */}
          <div className="grid md:hidden grid-cols-2 gap-4 mb-8">
            {historyList.slice(0, 6).map((music) => (
              <div key={music.id} className="group">
                {/* Image Placeholder */}
                <div className="aspect-square bg-gray-700 rounded-lg mb-3 overflow-hidden">
                  <div className="w-full h-full bg-linear-to-br from-gray-600 to-gray-800 flex items-center justify-center">
                    <span className="text-gray-400 text-xs">Image</span>
                  </div>
                </div>
                {/* Song Info */}
                <h3 className="text-white text-sm font-semibold font-['Josefin_Sans'] mb-1 truncate">
                  {music.name}
                </h3>
                <p className="text-[#3bc8e7] text-xs font-['Josefin_Sans'] truncate">
                  {music.artist}
                </p>
              </div>
            ))}
          </div>
        </>
      )}

      {/* View More Button */}
      <div className="flex justify-center mt-8">
        <button className="px-8 py-3 bg-[#3bc8e7] hover:bg-[#2eb3cd] transition-colors rounded-lg text-white font-['Josefin_Sans'] text-sm font-semibold">
          View More
        </button>
      </div>
    </div>
  );
}
