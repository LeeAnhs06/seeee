import { createSlice } from "@reduxjs/toolkit";
import type { initialState } from "../../types/Album";
import { editalbum, getAlbum } from "../../api/Album.api";

const initialState:initialState={
    data:[],
    status:"idle",
    error:null
}
const albumReducer=createSlice({
    name:"album",
    initialState,
    reducers:{
    },
    extraReducers(builder) {
        builder.addCase(getAlbum.pending,(state)=>{
            state.status="pending"
        })
        .addCase(getAlbum.fulfilled,(state,action)=>{
            state.status="success"
            state.data=action.payload
        })
        .addCase(getAlbum.rejected,(state,action)=>{
            state.status="failed"
            state.error=action.error.message
        })
        .addCase(editalbum.fulfilled,(state,action)=>{
            state.status="success";
            state.data=state.data.map((e)=>e.id===action.payload.id?{...e,...action.payload}:e);
        })
    },
})
export default  albumReducer.reducer