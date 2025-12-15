import { List, Eye, Trash2, Music, User, Calendar, EyeOff } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import { getPlaylist } from "../api/Playlist.api";

export default function PlaylistManager() {
  const dispatch = useDispatch<AppDispatch>();
  const { data: playlist } = useSelector((state: RootState) => state.Playlist);

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    dispatch(getPlaylist());
  }, [dispatch]);

  const filteredPlaylists = playlist.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.creator.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-[#14182A] min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl text-white mb-2">Quản lý Playlist</h2>
          <p className="text-gray-400">
            Quản lý danh sách phát và bộ sưu tập nhạc
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
          Thêm Playlist
        </button>
      </div>
      <div className="bg-[#1A1F3A] p-4 rounded-lg border border-gray-700 mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Tìm kiếm theo tên playlist hoặc người tạo..."
            className="w-full pl-10 pr-4 py-2 bg-[#14182A] border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      <div className="bg-[#1A1F3A] rounded-lg border border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#14182A] border-b border-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                  Tên Playlist
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                  Người tạo
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                  Số bài hát
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                  Người theo dõi
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                  Ngày tạo
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                  Trạng thái
                </th>
                <th className="px-6 py-3 text-center text-xs text-gray-400 uppercase tracking-wider">
                  Thao tác
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-700">
              {filteredPlaylists.map((playlist) => (
                <tr
                  key={playlist.id}
                  className="hover:bg-[#14182A] transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-linear-to-br from-blue-600 to-purple-600 rounded flex items-center justify-center">
                        <List className="text-white" size={20} />
                      </div>
                      <div>
                        <div className="text-white">{playlist.name}</div>
                        <div className="text-gray-400 text-sm truncate max-w-xs">
                          {playlist.description}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-gray-300">
                      <User size={16} />
                      {playlist.creator}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-gray-300">
                      <Music size={16} />
                      {playlist.songCount} bài
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-300">
                    {playlist.followers.toLocaleString("vi-VN")}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <Calendar size={16} />
                      {playlist.createdDate}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        playlist.isPublic
                          ? "bg-green-500/20 text-green-400"
                          : "bg-gray-500/20 text-gray-400"
                      }`}
                    >
                      {playlist.isPublic ? "Show" : "Hide"}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex gap-2 justify-center">
                      <button
                        className="p-2 text-yellow-400 hover:bg-yellow-500/20 rounded-lg transition-colors"
                        title={playlist.isPublic ? "Tạm dừng" : "Kích hoạt"}
                      >
                        {playlist.isPublic ? (
                          <EyeOff size={16} />
                        ) : (
                          <Eye size={16} />
                        )}
                      </button>

                      <button className="p-2 hover:bg-red-600/20 text-red-400 rounded-lg transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredPlaylists.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            Không tìm thấy playlist nào
          </div>
        )}
      </div>
    </div>
  );
}
