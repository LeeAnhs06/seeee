    import { createSlice } from "@reduxjs/toolkit";
    import type { PlaylistState } from "../../types/Playlist";
    import { getPlaylist } from "../../api/Playlist.api";

    const initialState: PlaylistState = {
    data: [],
    status: "idle",
    error: null,
    };

    const playlistSlice = createSlice({
    name: "playlist",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
        .addCase(getPlaylist.pending, (state) => {
            state.status = "pending";
            state.error = null;
        })
        .addCase(getPlaylist.fulfilled, (state, action) => {
            state.status = "success";

            state.data = Array.isArray(action.payload) ? action.payload : [];
        })
        .addCase(getPlaylist.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error.message || "Something went wrong";
        });
    },
    });

    export default playlistSlice.reducer;