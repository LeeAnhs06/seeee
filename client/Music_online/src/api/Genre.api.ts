import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getGender=createAsyncThunk("artist/getgenre",async ()=>{
    const res =await axios.get("http://localhost:8080/genre");
    return res.data
})