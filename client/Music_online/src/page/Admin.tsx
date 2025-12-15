import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  Users,
  Music2,
  Disc,
  Tag,
  Mic2,
  Package,
  Megaphone,
  Menu,
  X,
  LogOut,
  MessageCircle,
  List,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useAppSelector } from "../hooks/hook";
import { useAppDispatch } from "../redux/store";
import { deleteuser, edituser, getuser } from "../api/User.api";
import { editalbum, getAlbum } from "../api/Album.api";
import { getArtist } from "../api/Artist.api";
import { editmusic, getMusic } from "../api/Music.api";
import { getGender } from "../api/Genre.api";
import type { person } from "../types/user";
import type { album } from "../types/Album";
import type { Music } from "../types/Music";

export default function Admin() {
  const nav = useNavigate();
  const { data: userdata } = useAppSelector((e) => e.user);
  const { data: albumdata } = useAppSelector((e) => e.Album);
  const { data: artistdata } = useAppSelector((e) => e.Artist);
  const { data: musicdata } = useAppSelector((e) => e.Music);
  const {data:genredata}=useAppSelector((e)=>e.Genre);
  const [email] = useState<string>(localStorage.getItem("Email") || "");
  useEffect(() => {
    if (!email) {
      nav("/dashboard", { replace: true });
    }
  }, [email, nav]);


  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(getuser());
    dispatch(getAlbum());
    dispatch(getArtist());
    dispatch(getMusic());
    dispatch(getGender());
  }, [dispatch]);

  const deleteUser=(id:number)=>{
    dispatch(deleteuser(id)).then(()=>{
      dispatch(getuser())
    })
  }
  const [collapsed, setCollapsed] = useState(false);
  const editUser=(person:person)=>{
    dispatch(edituser(person));
  }
  const editMusic=(data:Music)=>{
    dispatch(editmusic(data))
  }
  const handleLogout = () => {
    localStorage.removeItem("Email"); 
    nav("/dashboard", { replace: true });
  };
  const editAlbum=(data:album)=>{
    dispatch(editalbum(data))
  }
  const menuItems = [
    { key: "user", icon: Users, label: "Quản lý Tài Khoản" },
    { key: "moderation", icon: ShieldCheck, label: "Kiểm duyệt nội dung" },
    { key: "music", icon: Music2, label: "Quản lý Bài hát" },
    { key: "album", icon: Disc, label: "Quản lý Album" },
    { key: "playlist", icon: List, label: "Quản lý Playlist" },
    { key: "comment", icon: MessageCircle, label: "Quản lý Bình luận" },
    { key: "gender", icon: Tag, label: "Quản lý Thể loại" },
    { key: "artist", icon: Mic2, label: "Quản lý Nghệ sĩ" },
    { key: "package", icon: Package, label: "Quản lý Gói cước" },
    { key: "advertidement", icon: Megaphone, label: "Quản lý Quảng cáo" },
    { key: "logout", icon: LogOut, label: "Đăng xuất" },
  ];

  return (
    <div className="flex h-screen bg-[#14182A]">
      
      <aside
        className={`${
          collapsed ? "w-20" : "w-64"
        } bg-[#1A1F3A] transition-all duration-300 flex flex-col border-r border-gray-700`}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-700">
          {!collapsed && (
            <div className="relative w-12 h-12 bg-gradient-to-br from-[#3bc8e7] to-[#2fb8d7] rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-xl font-bold">M</span>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-lg hover:bg-[#14182A] text-gray-400 hover:text-white"
          >
            {collapsed ? <Menu size={20} /> : <X size={20} />}
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto py-4">
          {menuItems.map((item) =>
            item.key === "logout" ? (
              <button
                key={item.key}
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-3 mx-2 rounded-lg text-gray-400 hover:bg-red-500/20 hover:text-red-400 w-full transition-colors"
              >
                <item.icon size={20} />
                {!collapsed && <span>{item.label}</span>}
              </button>
            ) : (
              <NavLink
                key={item.key}
                to={item.key}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition-colors ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-gray-400 hover:bg-[#14182A] hover:text-white"
                  }`
                }
              >
                <item.icon size={20} />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            )
          )}
        </nav>
      </aside>
      <main className="flex-1 overflow-auto">
        <Outlet context={{ userdata, albumdata, artistdata,musicdata,deleteUser,genredata,editUser,editAlbum,editMusic}} />
      </main>
    </div>
  );
}
