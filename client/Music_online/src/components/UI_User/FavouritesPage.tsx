import { useEffect, useState } from "react";
import { useAppSelector } from "../../hooks/hook";
import { useAppDispatch } from "../../redux/store";
import { getuser } from "../../api/User.api";
import type { Music } from "../../types/Music";
import { FavoriteTable } from "../common/FavoriteTable";

const mockFavoriteData: Music[] = [
  {
    id: 1,
    name: "Bloodlust",
    genreID: 1,
    url: "",
    img: "",
    status: "approve",
    artistID: 1,
    date: "2024-01-15",
    like: 0,
    view: 0,
    description: ""
  },
  {
    id: 2,
    name: "Desired Games",
    genreID: 2,
    url: "",
    img: "",
    status: "approve",
    artistID: 2,
    date: "2024-02-10",
    like: 0,
    view: 0,
    description: ""
  },
  {
    id: 3,
    name: "Until I Met You",
    genreID: 3,
    url: "",
    img: "",
    status: "approve",
    artistID: 3,
    date: "2024-03-05",
    like: 0,
    view: 0,
    description: ""
  },
  {
    id: 4,
    name: "Dark Alley Acoustic",
    genreID: 4,
    url: "",
    img: "",
    status: "approve",
    artistID: 4,
    date: "2024-02-28",
    like: 0,
    view: 0,
    description: ""
  },
  {
    id: 5,
    name: "Cloud Nine",
    genreID: 5,
    url: "",
    img: "",
    status: "approve",
    artistID: 5,
    date: "2024-03-12",
    like: 0,
    view: 0,
    description: ""
  },
  {
    id: 6,
    name: "Walking Promises",
    genreID: 6,
    url: "",
    img: "",
    status: "approve",
    artistID: 6,
    date: "2024-01-20",
    like: 0,
    view: 0,
    description: ""
  },
  {
    id: 7,
    name: "Endless Things",
    genreID: 7,
    url: "",
    img: "",
    status: "approve",
    artistID: 7,
    date: "2024-02-14",
    like: 0,
    view: 0,
    description: ""
  },
  {
    id: 8,
    name: "Gimme Some Courage",
    genreID: 8,
    url: "",
    img: "",
    status: "approve",
    artistID: 8,
    date: "2024-03-01",
    like: 0,
    view: 0,
    description: ""
  },
  {
    id: 9,
    name: "One More Stranger",
    genreID: 9,
    url: "",
    img: "",
    status: "approve",
    artistID: 9,
    date: "2024-01-25",
    like: 0,
    view: 0,
    description: ""
  },
  {
    id: 10,
    name: "Cloud Nine",
    genreID: 10,
    url: "",
    img: "",
    status: "approve",
    artistID: 10,
    date: "2024-02-18",
    like: 0,
    view: 0,
    description: ""
  },
];

export default function FavouritesPage() {
  const { data: userdata } = useAppSelector((e) => e.user);
  const dispatch = useAppDispatch();
  const [favoriteList] = useState<Music[]>(mockFavoriteData);
  const [loading] = useState(false);

  useEffect(() => {
    dispatch(getuser());
  }, [dispatch]);

  useEffect(() => {
    if (userdata) {
      console.log(userdata);
    }
  }, [userdata]);

  return (
    <div className="w-full px-4 md:px-8 py-8 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="flex flex-col gap-1 items-start mb-8">
        <h1 className="font-['Josefin_Sans'] text-[#3bc8e7] text-lg md:text-xl capitalize">
          Favourites
        </h1>
        <div className="h-px w-10 bg-[#3bc8e7]" />
      </div>

      {/* Favorite Table - Responsive */}
      <FavoriteTable data={favoriteList} loading={loading} />

      {/* View More Button */}
      <div className="flex justify-center mt-8">
        <button className="px-8 py-3 bg-[#3bc8e7] hover:bg-[#2eb3cd] transition-colors rounded-lg text-white font-['Josefin_Sans'] text-sm font-semibold">
          View More
        </button>
      </div>
    </div>
  );
}