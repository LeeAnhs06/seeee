import { useDispatch } from "react-redux";
import userReducer from "../slice/User";
import albumReducer from "../slice/Album.slice"
import { configureStore } from "@reduxjs/toolkit";
import ArtistReducer from "../slice/Artist.slice";
import MusicReducer from "../slice/Music.slice"
import GenreReducer from "../slice/Genre.slice"
import packageReducer from "../slice/Package.slice"
import adsReducer from "../slice/Ads.slice"
import playlistReducer from "../slice/Playlist.slice"
const store=configureStore({
  reducer:{
    user:userReducer,
    Album:albumReducer,
    Artist:ArtistReducer,
    Music:MusicReducer,
    Genre:GenreReducer,
    Package:packageReducer,
    Ads:adsReducer,
    Playlist:playlistReducer
  },
  devTools:true
})
export default store;
export type AppDispatch = typeof store.dispatch
export const useAppDispatch = useDispatch.withTypes<AppDispatch>() 
export type RootState=ReturnType<typeof store.getState>