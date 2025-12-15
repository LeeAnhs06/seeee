import { Download } from "lucide-react";
import type { Music } from "../../types/Music";

interface MusicTableProps {
  data: Music[];
  loading?: boolean;
}

export const MusicTable = ({ data, loading = false }: MusicTableProps) => {
  // Simple artist name mapping for demo purposes
  const getArtistName = (artistID: number) => {
    return `Artist ${artistID}`;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3bc8e7]"></div>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full">
        {/* Table Header */}
        <thead>
          <tr className="border-b border-[#3bc8e7] font-['Josefin_Sans']">
            <th className="px-2 py-3 text-left text-xs text-[#2ec8e6] font-normal">
              #
            </th>
            <th className="px-2 py-3 text-left text-xs text-[#2ec8e6] font-normal">
              Song Title
            </th>
            <th className="px-2 py-3 text-left text-xs text-[#2ec8e6] font-normal">
              Artist
            </th>
            <th className="px-2 py-3 text-left text-xs text-[#2ec8e6] font-normal">
              Duration
            </th>
            <th className="px-2 py-3 text-center text-xs text-[#2ec8e6] font-normal">
              Download
            </th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody>
          {data.map((music, index) => (
            <tr
              key={music.id}
              className="border-b border-[#3bc8e7]/10 hover:bg-[#252b47]/30 transition-colors font-['Josefin_Sans']"
            >
              {/* Track Number */}
              <td className="px-2 py-4 w-12">
                <span className="text-xs text-[#3bc8e7] font-normal">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </td>

              {/* Song Title - Mobile responsive */}
              <td className="px-2 py-4">
                <div className="text-xs text-white font-semibold capitalize leading-tight">
                  {music.name}
                </div>
              </td>

              {/* Artist - Mobile text wrap */}
              <td className="px-2 py-4">
                <div className="text-xs text-white font-normal capitalize leading-tight max-w-[100px] md:max-w-none">
                  <span className="md:hidden">
                    {getArtistName(music.artistID).split(" ").map((word, i) => (
                      <div key={i}>{word}</div>
                    ))}
                  </span>
                  <span className="hidden md:inline">{getArtistName(music.artistID)}</span>
                </div>
              </td>

              {/* Duration */}
              <td className="px-2 py-4 w-16">
                <span className="text-xs text-white font-normal">5:26</span>
              </td>

              {/* Download */}
              <td className="px-2 py-4 text-center w-16">
                <button className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-[#3bc8e7] hover:bg-[#2eb3cd] transition-colors flex items-center justify-center mx-auto">
                  <Download className="w-3 h-3 md:w-4 md:h-4 text-white" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Empty State */}
      {data.length === 0 && !loading && (
        <div className="text-center py-12">
          <p className="text-sm text-[#868e96] font-['Josefin_Sans'] font-normal">
            Không có bài hát nào để tải xuống
          </p>
        </div>
      )}
    </div>
  );
};