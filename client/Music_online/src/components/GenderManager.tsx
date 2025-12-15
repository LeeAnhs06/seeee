import { useState, useEffect } from 'react';
import { Search, Plus, Edit2, Trash2, X } from 'lucide-react';

interface Genre {
  id: number;
  name: string;
  description: string;
  songCount: number;
  color: string;
}

const colors = ['#3B82F6', '#8B5CF6', '#EF4444', '#F59E0B', '#10B981', '#EC4899', '#06B6D4', '#6366F1'];

export default function GenderManager() {
  const [genres, setGenres] = useState<Genre[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGenre] = useState<Genre | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    color: colors[0]
  });

  // ✅ Lấy dữ liệu từ JSON Server
  useEffect(() => {
    const fetchGenres = async () => {
      const res = await fetch("http://localhost:8080/genre");
      const data = await res.json();
      setGenres(data);
    };
    fetchGenres();
  }, []);

  const filteredGenres = genres.filter(genre =>
    genre.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    genre.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6">

      <div className="mb-6">
        <h2 className="text-white text-2xl mb-2">Quản lý Thể loại</h2>
        <p className="text-gray-400">Quản lý các thể loại nhạc trong hệ thống</p>
      </div>

      <div className="flex justify-between items-center mb-6">
        <div className="relative max-w-md w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Tìm kiếm thể loại..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#1A1F3A] border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
          />
        </div>

        <button
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} />
          Thêm thể loại
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredGenres.map((genre) => (
          <div key={genre.id} className="bg-[#1A1F3A] rounded-lg overflow-hidden border border-gray-700 hover:border-blue-500 transition-colors">
            <div 
              className="h-32 flex items-center justify-center relative overflow-hidden"
              style={{ backgroundColor: genre.color }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/30"></div>
              <h3 className="text-white text-2xl relative z-10">{genre.name}</h3>
            </div>

            <div className="p-4">
              <p className="text-gray-400 text-sm mb-3">{genre.description}</p>

              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-400 text-sm">{genre.songCount} bài hát</span>
                <div className="w-4 h-4 rounded-full border-2 border-white" style={{ backgroundColor: genre.color }}></div>
              </div>

              <div className="flex gap-2">
                <button
                  className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center justify-center gap-1"
                >
                  <Edit2 size={14} />
                  Sửa
                </button>

                <button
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
                {editingGenre ? 'Chỉnh sửa thể loại' : 'Thêm thể loại mới'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <X size={24} />
              </button>
            </div>

            <form className="space-y-4">

              <div>
                <label className="block text-gray-300 mb-2">Tên thể loại</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 py-2 bg-[#14182A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Mô tả</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                  rows={3}
                  className="w-full px-4 py-2 bg-[#14182A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Màu sắc</label>
                <div className="grid grid-cols-8 gap-2">
                  {colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      className={`w-8 h-8 rounded-full border-2 ${
                        formData.color === color ? 'border-white ring-2 ring-blue-500' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => setFormData({ ...formData, color })}
                    />
                  ))}
                </div>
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
                  {editingGenre ? 'Cập nhật' : 'Thêm'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}