import { useEffect, useState } from "react";
import { useAppSelector } from "../hooks/hook";
import { useAppDispatch } from "../redux/store";
import { adduser, getuser } from "../api/User.api";
import { Routes, Route } from "react-router-dom";

import { Sidebar } from "../components/common/Sidebar";
import { Header } from "../components/common/Header";
import { Player } from "../components/UI/Player";

import type { person } from "../types/user";

import { AlbumsPage } from "../components/UI_User/AlbumsPage";
import { ArtistsPage } from "../components/UI_User/ArtistsPage";
import { GenresPage } from "../components/UI_User/GenresPage";
import { TopTracksPage } from "../components/UI_User/TopTracksPage";
import DownloadsPage from "../components/UI_User/DownloadsPage";
import FavouritesPage from "../components/UI_User/FavouritesPage";
import HistoryPage from "../components/UI_User/HistoryPage";
import PremiumPage from "../components/UI_User/PremiumPage";
import { HomePage } from "../components/UI_User/HomePage";
import { Footer } from "../components/common/Footer";

export default function DarkBoard() {
  const { data: userdata } = useAppSelector((e) => e.user);
  const dispath = useAppDispatch();
  useEffect(() => {
    dispath(getuser());
  }, [dispath]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const addUser = (data: person) => {
    dispath(adduser(data));
  };
  return (
    <div className="min-h-screen bg-[#0a0e27] text-white relative pb-24">
      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        isExpanded={isSidebarExpanded}
        onToggleExpanded={() => setIsSidebarExpanded(!isSidebarExpanded)}
      />
      <div className="transition-all duration-300">
        <Header
          onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
          userData={userdata}
          addUser={addUser}
        />
      </div>
      <main className="m-8 md:m-12 lg:m-16 rounded-2xl overflow-hidden shadow-2xl">
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="albums" element={<AlbumsPage />} />
          <Route path="artists" element={<ArtistsPage />} />
          <Route path="genres" element={<GenresPage />} />
          <Route path="top-tracks" element={<TopTracksPage />} />
          <Route path="downloads" element={<DownloadsPage />} />
          <Route path="favourites" element={<FavouritesPage />} />
          <Route path="history" element={<HistoryPage />} />
          <Route path="premium" element={<PremiumPage />} />
        </Routes>
      </main>
      <Footer />
      {/* Player */}
      <Player />
    </div>
  );
}
