import { useState, useEffect } from 'react';
import { Search, Plus, Edit2, Trash2, X, CheckCircle } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../hooks/hook';
import { getArtist, addArtist } from '../api/Artist.api';
import type { Artist } from '../types/Artist';

export default function ArtistManager() {
  const dispatch = useAppDispatch();

  // ✨ Lấy dữ liệu từ Redux
  const artists = useAppSelector((state) => state.Artist.data);
  const status = useAppSelector((state) => state.Artist.status);

  // ✨ Gọi API khi load trang
  useEffect(() => {
    dispatch(getArtist());
  }, [dispatch]);

  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingArtist, setEditingArtist] = useState<Artist | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    genre: 'Pop',
    verified: false,
  });

  // Lọc theo search, vẫn giữ nguyên logic cũ
  const filteredArtists = artists.filter((artist: { name: string; genre: string; }) =>
    artist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    artist.genre.toLowerCase().includes(searchTerm.toLowerCase())
  )
  const handleEdit = (artist: Artist) => {
    setEditingArtist(artist);
    setFormData({
      name: artist.name,
      genre: artist.genre,
      verified: artist.verified,
    });
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingArtist(null);
    setFormData({
      name: '',
      genre: 'Pop',
      verified: false,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editingArtist) {
      alert("Bạn chưa có API update nên tôi chưa thể gửi update.");
    } else {
      // Gọi API addArtist
      await dispatch(
        addArtist({
          id: Date.now(),
          songs: [],
          albums: 0,
          followers: 0,
          ...formData,
        })
      );
    }

    setIsModalOpen(false);
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-white text-2xl mb-2">Quản lý Nghệ sĩ</h2>
        <p className="text-gray-400">Quản lý thông tin nghệ sĩ trong hệ thống</p>
      </div>

      <div className="flex justify-between items-center mb-6">
        <div className="relative max-w-md w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Tìm kiếm nghệ sĩ..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#1A1F3A] border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
          />
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} />
          Thêm nghệ sĩ
        </button>
      </div>

      {/* Hiển thị loading nếu cần */}
      {status === 'pending' && (
        <p className="text-gray-400 mb-4">Đang tải dữ liệu nghệ sĩ...</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredArtists.map((artist) => (
          <div key={artist.id} className="bg-[#1A1F3A] rounded-lg overflow-hidden border border-gray-700 hover:border-blue-500 transition-colors">
            <div className="h-48 bg-linear-to-br from-pink-600 to-orange-600 flex items-center justify-center relative">
              <span className="text-white text-5xl">{artist.name.charAt(0)}</span>
              {artist.verified && (
                <CheckCircle className="absolute top-2 right-2 text-blue-400" size={24} fill="currentColor" />
              )}
            </div>
            <div className="p-4">
              <h3 className="text-white mb-1 truncate">{artist.name}</h3>
              <p className="text-gray-400 text-sm mb-3">{artist.genre}</p>
              <div className="grid grid-cols-3 gap-2 mb-3">
                <div className="text-center">
                  <div className="text-white text-sm">{(artist.followers / 1_000_000).toFixed(1)}M</div>
                  <div className="text-gray-400 text-xs">Followers</div>
                </div>
                <div className="text-center">
                  <div className="text-white text-sm">{Array.isArray(artist.songs) ? artist.songs.length : artist.songs}</div>
                  <div className="text-gray-400 text-xs">Bài hát</div>
                </div>
                <div className="text-center">
                  <div className="text-white text-sm">{artist.albums}</div>
                  <div className="text-gray-400 text-xs">Album</div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(artist)}
                  className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center justify-center gap-1"
                >
                  <Edit2 size={14} />
                  Sửa
                </button>
                <button
                  onClick={() => (artist.id)}
                  className="flex-1 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm flex items-center justify-center gap-1"
                >
                  <Trash2 size={14} />
                  Xóa
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-[#1A1F3A] rounded-lg p-6 w-full max-w-md border border-gray-700">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-white text-xl">
                {editingArtist ? 'Chỉnh sửa nghệ sĩ' : 'Thêm nghệ sĩ mới'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2">Tên nghệ sĩ</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 py-2 bg-[#14182A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Thể loại</label>
                <select
                  value={formData.genre}
                  onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                  className="w-full px-4 py-2 bg-[#14182A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="Pop">Pop</option>
                  <option value="Ballad">Ballad</option>
                  <option value="Rap">Rap</option>
                  <option value="Rock">Rock</option>
                  <option value="EDM">EDM</option>
                  <option value="Indie">Indie</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="verified"
                  checked={formData.verified}
                  onChange={(e) => setFormData({ ...formData, verified: e.target.checked })}
                  className="w-4 h-4 bg-[#14182A] border-gray-700 rounded text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="verified" className="text-gray-300">Xác minh nghệ sĩ</label>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingArtist ? 'Cập nhật' : 'Thêm'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
