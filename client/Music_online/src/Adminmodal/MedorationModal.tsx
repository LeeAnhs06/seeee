import { Modal } from "antd";
import { CheckCircle, Disc, Eye, XCircle } from "lucide-react";
import { useState } from "react";
import type { album } from "../types/Album";
import type { Artist } from "../types/Artist";
import { useOutletContext } from "react-router-dom";
type Medorationprop = { data: album };
type context = {
  artistdata: Artist[];
  editAlbum: (data: album) => void;
};
export default function MedorationModal({ data }: Medorationprop) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { artistdata, editAlbum } = useOutletContext<context>();
  const [Album, setAlbum] = useState<album>({ ...data });
  const onChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setAlbum({ ...Album, description: e.target.value });
  };
  const findartist = (id: number): string => {
    const check = artistdata.find((e) => e.id === id);
    if (check) {
      return check.name;
    }
    return "";
  };
  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    const updated: album = { ...Album, status: "approve" };
    setAlbum(updated);
    editAlbum(updated);
    setIsModalOpen(false);
  };
  const handledecline = () => {
    if (Album.description === "") {
      return;
    }
    const updated: album = { ...Album, status: "decline" };
    setAlbum(updated);
    editAlbum(updated);
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };
  return (
    <>
      <button
        className="p-2 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-colors"
        onClick={showModal}
      >
        <Eye size={16} />
      </button>
      <Modal
        title="Kiểm Duyệt Album"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={null}
        className="p-0"
      >
        <div className="bg-[#1A1F3A] p-6 rounded-xl shadow-lg space-y-4">
          <div className="flex items-center gap-2 text-purple-400">
            <Disc size={24} />
            <span className="text-lg font-semibold">Album</span>
          </div>
          {data.img && (
            <div className="flex justify-center mt-3">
              <img
                src={data.img}
                alt={data.name}
                className="w-32 h-32 rounded-xl object-cover border border-gray-700 shadow"
              />
            </div>
          )}
          <div className="text-white font-medium">
            {findartist(data.artistID)}
          </div>
          <div className="text-white font-medium">{data.name}</div>
          <span
            className={`
      inline-block px-3 py-1 text-xs font-semibold rounded-full
      ${
        data.status === "approve"
          ? "bg-green-500/20 text-green-400"
          : data.status === "pending"
          ? "bg-yellow-500/20 text-yellow-400"
          : "bg-red-500/20 text-red-400"
      }
    `}
          >
            {data.status}
          </span>
          {data.status === "decline" && (
            <div>
              <label className="block mb-1 text-white font-medium">
                Lý do từ chối
              </label>
              <p className="text-gray-300 text-sm">{data.description}</p>
            </div>
          )}
        </div>
        {data.status === "pending" && (
          <div className="mt-4">
            <textarea
              value={Album.description}
              onChange={onChange}
              placeholder="Nhập lý do từ chối nội dung này..."
              className="w-full px-4 py-3 bg-[#14182A] border border-gray-700 rounded-lg 
                 text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 
                 focus:outline-none"
              rows={4}
            />
          </div>
        )}
        {data.status === "pending" && (
          <div className="mt-4 flex gap-3">
            <button
              onClick={handleOk}
              className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg 
                       text-white font-medium flex items-center justify-center gap-2"
            >
              <CheckCircle size={20} />
              Phê duyệt
            </button>

            <button
              onClick={() => {
                handledecline();
              }}
              className="flex-1 px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg 
                 text-white font-medium flex items-center justify-center gap-2"
            >
              <XCircle size={20} />
              Từ chối
            </button>
          </div>
        )}
      </Modal>
    </>
  );
}
