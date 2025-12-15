import {  Search, Trash2 } from "lucide-react";
import type { person } from "../types/user";
import { useOutletContext } from "react-router-dom";
import { useEffect, useState } from "react";
import EditUser from "../Adminmodal/EditUser";
type context = {
  userdata: person[];
  deleteUser:(id:number)=>void
};
export default function UserManager() {
  const { userdata,deleteUser } = useOutletContext<context>();
  const [User, setUser] = useState<person[]>([]);
  useEffect(() => {
    setUser(userdata);
  }, [userdata]);
  return (
    <div className="p-5 text-white">
      <div className="mb-6">
        <h2 className="text-white text-2xl mb-2">Quản lý Tài Khoản</h2>
        <p className="text-gray-400">Quản lý các Tài Khoản trong hệ thống</p>
      </div>

      <div className="flex justify-between items-center mb-6">
        <div className="relative max-w-md w-full">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Tìm kiếm album..."
            className="w-full pl-10 pr-4 py-2 bg-[#1A1F3A] border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
          />
        </div>
        
      </div>
      <div className="bg-[#1A1F3A] rounded-lg overflow-hidden border border-gray-700">
        <table className="w-full">
          <thead className="bg-[#14182A] border-b border-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                Tên
              </th>
              <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                Vai trò
              </th>
              <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase tracking-wider">
                Gói cước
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
            {User.map((user) => (
              <tr
                key={user.id}
                className="hover:bg-[#14182A] transition-colors"
              >
                <td className="px-6 py-4 whitespace-nowrap text-white">
                  {user.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-white">
                  {user.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-300">
                  {user.email}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 text-xs rounded-full bg-blue-500/20 text-blue-400">
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      user.subscription === "Premium"
                        ? "bg-purple-500/20 text-purple-400"
                        : "bg-gray-500/20 text-gray-400"
                    }`}
                  >
                    {user.subscription}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {user.status === true ? (
                    <span className="bg-green-500/20 text-green-400 p-2 py-1 rounded-xl">
                      online
                    </span>
                  ) : (
                    <span className="bg-red-500/20 text-red-400 p-2 py-1 rounded-xl">
                      offline
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex gap-2">
                    <EditUser user={user}></EditUser>
                    <button className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors" onClick={()=>deleteUser(user.id)}>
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
