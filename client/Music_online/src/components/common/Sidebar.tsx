import {
  Home,
  Mic,
  LayoutGrid,
  Download,
  Heart,
  Clock,
  X,
  ChevronRight,
  Diamond,
  Album,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isExpanded?: boolean;
  onToggleExpanded?: () => void;
}

export function Sidebar({
  isOpen,
  onClose,
  isExpanded = false,
  onToggleExpanded,
}: SidebarProps) {
  const location = useLocation();

  // ⛄ MENU ITEMS STRUCTURE (fixed paths to match DashBoard routes)
  const topMenuItems = [
    { icon: Home, label: "Discover", path: "/dashboard" },
    { icon: Album, label: "Albums", path: "/dashboard/albums" },
    { icon: Mic, label: "Artists", path: "/dashboard/artists" },
    { icon: LayoutGrid, label: "Genres", path: "/dashboard/genres" },
    { icon: Diamond, label: "Top Tracks", path: "/dashboard/top-tracks" },
  ];

  const bottomMenuItems = [
    { icon: Download, label: "Downloads", path: "/dashboard/downloads" },
    { icon: Heart, label: "Favourites", path: "/dashboard/favourites" },
    { icon: Clock, label: "History", path: "/dashboard/history" },
    { icon: Diamond, label: "Premium", path: "/dashboard/premium" },
  ];

  const isActive = (path: string) => {
    // Special case for Home/Dashboard - only active when exactly on /dashboard
    if (path === "/dashboard") {
      return location.pathname === "/dashboard";
    }
    // For other paths, use exact match or startsWith
    return (
      location.pathname === path || location.pathname.startsWith(path + "/")
    );
  };

  const handleItemClick = () => onClose();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed left-0 top-0 h-[vh80] bg-[#14182b] border-r border-[#252b4d]
          z-50 transition-all duration-300 flex flex-col
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          ${isExpanded ? "w-56" : "w-20"}
        `}
      >
        {/* Logo */}
        <div className="flex flex-col items-center justify-center py-6 px-4 border-b border-[#252b4d]">
          <div className="relative mb-3">
            <div className="absolute inset-0 bg-[#3bc8e7] rounded-full blur-2xl opacity-70 animate-pulse"></div>
            <div className="absolute inset-0 bg-[#3bc8e7] rounded-full blur-xl opacity-50"></div>
            <div className="absolute inset-0 bg-[#3bc8e7] rounded-full blur-lg opacity-40"></div>

            <div className="relative w-12 h-12 bg-linear-to-br from-[#3bc8e7] to-[#2fb8d7] rounded-full flex items-center justify-center shadow-lg shadow-[#3bc8e7]/60 ring-2 ring-[#3bc8e7]/30">
              <span className="text-white text-xl font-['Josefin_Sans']">
                M
              </span>
            </div>
          </div>

          {isExpanded && (
            <h2 className="text-white font-['Josefin_Sans'] text-sm text-center">
              The Miraculous
            </h2>
          )}
        </div>

        {/* --- TOP MENU --- */}
        <nav className="px-0 py-2 space-y-0">
          {topMenuItems.map((item, index) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <div key={index}>
                <Link
                  to={item.path}
                  onClick={handleItemClick}
                  className={`
                    w-full flex items-center gap-4 px-4 py-3 transition-all duration-200
                    ${active ? "bg-[#3bc8e7] text-white" : "text-gray-300 hover:bg-[#1a1f3a] hover:text-white"}
                    ${isExpanded ? "justify-start" : "justify-center"}
                  `}
                  title={item.label}
                >
                  <Icon size={20} strokeWidth={1.5} />
                  {isExpanded && (
                    <span className="text-sm font-['Josefin_Sans']">
                      {item.label}
                    </span>
                  )}
                </Link>
                <div className="h-px bg-[#252b4d]/50 w-full"></div>
              </div>
            );
          })}
        </nav>

        <div className="flex-1"></div>

        {/* --- BOTTOM MENU --- */}
        <nav className="px-0 pb-4 space-y-0 mt-6">
          {bottomMenuItems.map((item, index) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <div key={index}>
                <Link
                  to={item.path}
                  onClick={handleItemClick}
                  className={`
                    w-full flex items-center gap-4 px-4 py-3 transition-all duration-200
                    ${active ? "bg-[#3bc8e7] text-white" : "text-gray-300 hover:bg-[#1a1f3a] hover:text-white"}
                    ${isExpanded ? "justify-start" : "justify-center"}
                  `}
                  title={item.label}
                >
                  <Icon size={20} strokeWidth={1.5} />
                  {isExpanded && (
                    <span className="text-sm font-['Josefin_Sans']">
                      {item.label}
                    </span>
                  )}
                </Link>
                <div className="h-px bg-[#252b4d]/50 w-full"></div>
              </div>
            );
          })}
        </nav>

        {/* Toggle Expand */}
        <button
          onClick={onToggleExpanded}
          className="hidden lg:flex absolute -right-3 w-8 h-8 bg-[#252b4d] 
                     items-center justify-center rounded-full text-white 
                     hover:bg-[#3bc8e7] transition-all duration-200 shadow-lg border border-[#3bc8e7]/30"
          style={{ top: "calc(100% - 220px)" }}
          title={isExpanded ? "Collapse" : "Expand"}
        >
          <ChevronRight
            size={18}
            strokeWidth={2.5}
            className={`transition-transform duration-300 ${
              isExpanded ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Mobile close btn */}
        <button
          onClick={onClose}
          className="lg:hidden absolute top-4 right-4 text-white p-2 hover:bg-gray-800 rounded z-10"
        >
          <X size={20} />
        </button>
      </aside>
    </>
  );
}
