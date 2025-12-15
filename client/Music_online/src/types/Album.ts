export type album={
    id:number;
    status:"approve"|"pending"|"decline";
    name:string;
    img:string;
    MusicId:number[];
    artistID:number;
    date:string;
    tracks:number;
    like:number;
    view:number;
    description:string
}
export type initialState={
     status: "idle" | "pending" | "success" | "failed";
      data: album[];
      error: null | undefined | string;
}