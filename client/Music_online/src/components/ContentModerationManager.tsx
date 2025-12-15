import { CheckCircle, Clock, Disc,  Music2, Search, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import type { album } from "../types/Album";
import type { Artist } from "../types/Artist";
import { useOutletContext } from "react-router-dom";
import type { Music } from "../types/Music";
import MedorationModal from "../Adminmodal/MedorationModal";
import MedorationModalMusic from "../Adminmodal/MedorationModalMusic";
import { Empty } from "antd";
type context = {
  albumdata: album[];
  artistdata: Artist[];
  musicdata: Music[];
};
export default function ContentModerationManager() {
  const [filterStatus, setFilterStatus] = useState<
    "all" | "pending" | "approve" | "decline"
  >("all");
  const { albumdata, artistdata, musicdata } = useOutletContext<context>();
  const [Album, setAlbum] = useState<album[]>([]);
  const [Artist, setArtist] = useState<Artist[]>([]);
  const [Music, setMusic] = useState<Music[]>([]);
  useEffect(() => {
    if (filterStatus == "all") {
      setAlbum(albumdata);
      setMusic(musicdata);
    } else {
      setAlbum(albumdata.filter((e) => e.status === filterStatus));
      setMusic(musicdata.filter((e) => e.status === filterStatus));
    }
  }, [albumdata, filterStatus, musicdata]);
  useEffect(() => {
    setArtist(artistdata);
  }, [artistdata]);
  const pending=albumdata.filter(e=>e.status=="pending").length+musicdata.filter(e=>e.status=="pending").length
  const approve=albumdata.filter(e=>e.status=="approve").length+musicdata.filter(e=>e.status=="approve").length
  const decline=albumdata.filter(e=>e.status=="decline").length+musicdata.filter(e=>e.status=="decline").length
  const findartist = (id: number): string => {
    const name = Artist.find((e) => e.id == id);
    if (name) {
      return name.name;
    }
    return "";
  };
  return (
    <div className="p-6 bg-[#14182A] min-h-screen">
      <div className="mb-6">
        <h2 className="text-2xl text-white mb-2">Kiểm duyệt nội dung</h2>
        <p className="text-gray-400">
          Xem xét và phê duyệt nội dung đăng tải bởi nghệ sĩ
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-[#1A1F3A] p-4 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Chờ duyệt</p>
              <p className="text-2xl text-yellow-400 mt-1">{pending}</p>
            </div>
            <Clock className="text-yellow-400" size={32} />
          </div>
        </div>
        <div className="bg-[#1A1F3A] p-4 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Đã duyệt</p>
              <p className="text-2xl text-green-400 mt-1">{approve}</p>
            </div>
            <CheckCircle className="text-green-400" size={32} />
          </div>
        </div>
        <div className="bg-[#1A1F3A] p-4 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Từ chối</p>
              <p className="text-2xl text-red-400 mt-1">{decline}</p>
            </div>
            <XCircle className="text-red-400" size={32} />
          </div>
        </div>
      </div>
      <div className="bg-[#1A1F3A] p-4 rounded-lg border border-gray-700 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Tìm kiếm theo tên bài hát hoặc nghệ sĩ..."
              className="w-full pl-10 pr-4 py-2 bg-[#14182A] border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
            />
          </div>
          <button
            onClick={() => setFilterStatus("all")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filterStatus === "all"
                ? "bg-blue-600 text-white"
                : "bg-[#14182A] text-gray-400 hover:bg-gray-700"
            }`}
          >
            Tất cả
          </button>
          <button
            onClick={() => setFilterStatus("pending")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filterStatus === "pending"
                ? "bg-yellow-600 text-white"
                : "bg-[#14182A] text-gray-400 hover:bg-gray-700"
            }`}
          >
            Chờ duyệt
          </button>
          <button
            onClick={() => setFilterStatus("approve")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filterStatus === "approve"
                ? "bg-green-600 text-white"
                : "bg-[#14182A] text-gray-400 hover:bg-gray-700"
            }`}
          >
            Đã duyệt
          </button>
          <button
            onClick={() => setFilterStatus("decline")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filterStatus === "decline"
                ? "bg-red-600 text-white"
                : "bg-[#14182A] text-gray-400 hover:bg-gray-700"
            }`}
          >
            Từ chối
          </button>
        </div>
      </div>
      <div>
        <div className="text-white mb-3">Album:</div>
        {Album.length===0 && <Empty></Empty>}
        <div className="space-y-3">
          {Album.map((e) => (
            <div className="bg-[#1A1F3A] border border-gray-700 rounded-lg p-4 flex items-center gap-4 text-white" key={e.id}>
              <div className="flex items-center gap-2 text-purple-400 min-w-[80px]">
                <Disc size={20} />
                <span className="text-sm">Album</span>
              </div>

              <div>
                <img
                  src={e.img}
                  alt=""
                  className="w-12 h-12 object-cover rounded-xl"
                />
              </div>

              <div className="flex-1 truncate font-medium">{e.name}</div>
              <div className="flex-1 text-gray-400 min-w-[100px]">
                {findartist(e.artistID)}
              </div>
              <div className="flex-1 truncate font-medium">
                <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      e.status === "approve"
                        ? "bg-purple-500/20 text-green-400"
                        : e.status === "pending"
                        ? "bg-purple-500/20 text-yellow-400"
                        : "bg-purple-500/20 text-red-400"
                    }`}
                  >
                    {e.status}
                  </span>
              </div>
              <div className="text-sm text-gray-400 min-w-[100px]">
                {e.date}
              </div>

              <div className="text-gray-400 hover:text-white cursor-pointer">
                 <MedorationModal data={e}></MedorationModal>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="text-white mb-3 mt-3">Music:</div>
        {Music.length===0 && <Empty/>}
        <div className="space-y-3">
          {Music.map((e) => (
            <div className="bg-[#1A1F3A] border border-gray-700 rounded-lg p-4 flex items-center gap-4 text-white" key={e.id}>
              <div className="flex items-center gap-2 text-purple-400 min-w-[80px]">
                <div className="flex items-center gap-2 text-blue-400">
                  <Music2 size={20} />
                  <span className="text-sm">Bài hát</span>
                </div>
              </div>

              <div>
                <img
                  src={e.img}
                  alt=""
                  className="w-12 h-12 object-cover rounded-xl"
                />
              </div>

              <div className="flex-1 truncate font-medium">{e.name}</div>
              <div className="flex-1 text-gray-400 min-w-[100px]">
                {findartist(e.artistID)}
              </div>
              <div className="flex-1 truncate font-medium">
                <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      e.status === "approve"
                        ? "bg-purple-500/20 text-green-400"
                        : e.status === "pending"
                        ? "bg-purple-500/20 text-yellow-400"
                        : "bg-purple-500/20 text-red-400"
                    }`}
                  >
                    {e.status}
                  </span>
              </div>
              <div className="text-sm text-gray-400 min-w-[100px]">
                {e.date}
              </div>
              
              <div className="text-gray-400 hover:text-white cursor-pointer">
                <MedorationModalMusic data={e}></MedorationModalMusic>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
