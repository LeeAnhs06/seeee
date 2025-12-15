import { useOutletContext } from "react-router-dom";
import type { Artist } from "../types/Artist";
import type { Genre } from "../types/genre";
import type { Music } from "../types/Music";
import { Edit2, Search, Trash2 } from "lucide-react";

type context = {
  musicdata: Music[];
  artistdata: Artist[];
  genredata: Genre[];
};
export default function MusicManager() {
  const { musicdata, artistdata, genredata } = useOutletContext<context>();
  const findartist = (id: number): string => {
    const res = artistdata.find((e) => e.id == id);
    if (res) {
      return res.name;
    }
    return "";
  };
  const findgenre = (id: number): string => {
    const res = genredata.find((e) => e.id == id);
    if (res) {
      return res.name;
    }
    return "";
  };
  return (
    <div className="p-6">
      {" "}
      <div className="mb-6">
        <h2 className="text-white text-2xl mb-2">Quản lý Bài hát</h2>
        <p className="text-gray-400">Quản lý các bài hát trong hệ thống</p>
      </div>
      <div className="flex justify-between items-center mb-6">
        <div className="relative max-w-md w-full">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Tìm kiếm bài hát..."
            className="w-full pl-10 pr-4 py-2 bg-[#1A1F3A] border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>
      <div className="bg-[#1A1F3A] rounded-lg overflow-hidden border border-gray-700">
        <table className="w-full">
          <thead className="bg-[#14182A] border-b border-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                Ảnh
              </th>
              <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                Tên
              </th>
              <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                Nghệ sĩ
              </th>
              <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                Thể Loại
              </th>
              <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                Lượt Thích
              </th>
              <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                Lượt Xem
              </th>
              <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                Ngày Xuất Bản
              </th>
              <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                Trạng thái
              </th>
              <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {musicdata.map((musicdata) => (
              <tr
                key={musicdata.id}
                className="hover:bg-[#14182A] transition-colors"
              >
                <td className="px-6 py-4 whitespace-nowrap text-white">
                  <img
                    src={musicdata.img}
                    alt=""
                    className="w-12 h-12 object-cover rounded-xl"
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-white">
                  {musicdata.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-300">
                  {findartist(musicdata.artistID)}
                </td>
                 <td className="px-6 py-4 whitespace-nowrap text-white">
                  {findgenre(musicdata.genreID)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-white">
                  {musicdata.date}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-300">
                  {musicdata.like}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-300">
                  {musicdata.view}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      musicdata.status === "approve"
                        ? "bg-purple-500/20 text-green-400"
                        : musicdata.status === "pending"
                        ? "bg-purple-500/20 text-yellow-400"
                        : "bg-purple-500/20 text-red-400"
                    }`}
                  >
                    {musicdata.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex gap-2">
                    <button className="p-2 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-colors">
                      <Edit2 size={16} />
                    </button>
                    <button className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
