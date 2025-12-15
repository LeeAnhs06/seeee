import { Navigate, Route, Routes } from "react-router-dom";
import Admin from "./page/Admin";
import DashBoard from "./page/DashBoard";
import UserManager from "./components/UserManager";
import AlbumManager from "./components/AlbumManager";
import MusicManager from "./components/MusicManager";
import GenderManager from "./components/GenderManager";
import ArtistManager from "./components/ArtistManager";
import PackageManager from "./components/PackageManager";
import AdvertisementManager from "./components/AdvertisementManager";
import "../src/App.css"
import Artist from "./page/Artist";
import ContentModerationManager from "./components/ContentModerationManager";
import PlaylistManager from "./components/PlaylistManager";
import CommentManager from "./components/CommentManager";
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" />}></Route>
      <Route path="/dashboard/*" element={<DashBoard></DashBoard>}></Route>
      <Route path="/admin" element={<Admin></Admin>}>
          <Route index element={<Navigate to="user"/>}></Route>
          <Route path="user" element={<UserManager></UserManager>}></Route>
          <Route path="album" element={<AlbumManager></AlbumManager>}></Route>
          <Route path="moderation" element={<ContentModerationManager />} />
          <Route path="music" element={<MusicManager></MusicManager>}></Route>
          <Route path="gender" element={<GenderManager></GenderManager>}></Route>
          <Route path="playlist" element={<PlaylistManager />} />
          <Route path="comment" element={<CommentManager />} />
          <Route path="artist" element={<ArtistManager></ArtistManager>}></Route>
          <Route path="Package" element={<PackageManager></PackageManager>}></Route>
          <Route path="advertidement" element={<AdvertisementManager></AdvertisementManager>}></Route>
      </Route>
      <Route path="/artistpage" element={<Artist></Artist>}></Route>
    </Routes>
  );
}
