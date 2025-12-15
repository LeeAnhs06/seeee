import { Check,Search,Plus,Trash2,Edit2 } from "lucide-react";
import { useEffect } from "react";
import { useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { getPackage } from "../api/Package.api";
import type { RootState, AppDispatch } from "../redux/store/index";


export default function PackageManager() {
  const dispatch = useDispatch<AppDispatch>();
  const [searchTerm, setSearchTerm] = useState('');
  const { data, status, error } = useSelector((state: RootState) => state.Package);
  useEffect(() => {
    dispatch(getPackage());
  }, [dispatch]);
  const packages = Array.isArray(data) ? data : [];

  if (status === "pending") {
    return <div className="p-6 text-white">Đang tải gói cước...</div>;
  }

  if (status === "failed") {
    return <div className="p-6 text-red-400">Lỗi: {error}</div>;
  }
  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-white text-2xl mb-2">Quản lý Gói cước</h2>
        <p className="text-gray-400">Danh sách các gói đang có</p>
      </div>
      <div className="flex justify-between items-center mb-6">
        <div className="relative max-w-md w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Tìm kiếm gói cước..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#1A1F3A] border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
          />
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} />
          Thêm gói cước
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className={`relative bg-[#1A1F3A] rounded-lg overflow-hidden border-2 ${
              pkg.popular ? "border-blue-500" : "border-gray-700"
            }`}
          >
            {pkg.popular && (
              <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs px-3 py-1 rounded-bl-lg">
                Phổ biến
              </div>
            )}

            <div className="p-6 text-center border-b border-gray-700">
              <h3 className="text-white text-xl mb-2">{pkg.name}</h3>
              <div className="text-3xl text-white mb-1">
                {pkg.price.toLocaleString()}₫
              </div>
              <div className="text-gray-400 text-sm">{pkg.duration}</div>
            </div>

            <div className="p-6">
              <div className="space-y-2 mb-4">
                {pkg.features?.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <Check className="text-green-400 mt-0.5" size={16} />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-700 pt-4">
                <div className="text-gray-400 text-xs text-center mb-1">
                  Người dùng hiện tại
                </div>
                <div className="text-white text-center">
                  {pkg.users.toLocaleString()}
                </div>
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
    </div>
  );
}
