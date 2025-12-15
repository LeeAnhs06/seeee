import { Search, Plus,EyeOff,Eye,Edit2,Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import { getAds } from "../api/Ads.api";

export default function AdvertisementManager() {
  const dispatch = useDispatch<AppDispatch>();
  const [searchTerm, setSearchTerm] = useState("");

  const { data, status, error } = useSelector(
    (state: RootState) => state.Ads
  );

  useEffect(() => {
    dispatch(getAds());
  }, [dispatch]);

  const ads = Array.isArray(data) ? data : [];

  const filteredAds = ads.filter(
    (ad) =>
      ad.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ad.client.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (status === "pending") {
    return <div className="p-6 text-white">Đang tải danh sách quảng cáo...</div>;
  }

  if (status === "failed") {
    return <div className="p-6 text-red-400">Lỗi: {error}</div>;
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-white text-2xl mb-2">Quản lý Quảng cáo</h2>
        <p className="text-gray-400">Danh sách các quảng cáo hiện có</p>
      </div>
      <div className="flex justify-between items-center mb-6">
        <div className="relative max-w-md w-full">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Tìm kiếm quảng cáo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#1A1F3A] border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
          />
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} />
          Thêm quảng cáo
        </button>
      </div>
      <div className="bg-[#1A1F3A] rounded-lg overflow-hidden border border-gray-700">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#14182A] border-b border-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                  Tiêu đề
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                  Khách hàng
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                  Loại
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                  Vị trí
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                  Thời gian
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                  Hiệu suất
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                  Trạng thái
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-700">
              {filteredAds.map((ad) => (
                <tr key={ad.id} className="hover:bg-[#14182A] transition-colors">
                  <td className="px-6 py-4 text-white">{ad.id}</td>
                  <td className="px-6 py-4 text-white">{ad.title}</td>
                  <td className="px-6 py-4 text-gray-300">{ad.client}</td>

                  <td className="px-6 py-4">
                    <span className="px-2 py-1 text-xs rounded-full bg-purple-500/20 text-purple-400">
                      {ad.type}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-gray-300">{ad.position}</td>

                  <td className="px-6 py-4">
                    <div className="text-white text-sm">{ad.startDate}</div>
                    <div className="text-gray-400 text-xs">{ad.endDate}</div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="text-white text-sm">{ad.clicks} clicks</div>
                    <div className="text-gray-400 text-xs">
                      {ad.impressions} views
                    </div>
                    <div className="text-blue-400 text-xs">
                      CTR:{" "}
                      {ad.impressions
                        ? ((ad.clicks / ad.impressions) * 100).toFixed(2)
                        : "0.00"}
                      %
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        ad.status === "Active"
                          ? "bg-green-500/20 text-green-400"
                          : "bg-gray-500/20 text-gray-400"
                      }`}
                    >
                      {ad.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex gap-2">
                      <button
                        className="p-2 text-yellow-400 hover:bg-yellow-500/20 rounded-lg transition-colors"
                        title={ad.status === 'Active' ? 'Tạm dừng' : 'Kích hoạt'}
                      >
                        {ad.status === 'Active' ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                      <button
                        className="p-2 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-colors"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                      >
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
    </div>
  );
}
