import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { person } from "../types/user";
export const getuser = createAsyncThunk("user/getuser", async () => {
    const res=await axios.get("http://localhost:8080/user");
    return res.data;
});
export const adduser=createAsyncThunk("user/adduser",async(person:person)=>{
    const res=await axios.post("http://localhost:8080/user",person);
    return res.data;
})
export const deleteuser=createAsyncThunk("user/deleteuser",async(id:number)=>{
    const res=await axios.delete(`http://localhost:8080/user/${id}`);
    return res.data;
})
export const edituser=createAsyncThunk("user/edituser",async(person:person)=>{
    const res=await axios.patch(`http://localhost:8080/user/${person.id}`,person);
    return res.data;
})