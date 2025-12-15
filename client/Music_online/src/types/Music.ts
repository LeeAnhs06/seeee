export type Music={
    id:number;
    name:string;
    genreID:number;
    url:string;
    img:string;
    status:"approve"|"pending"|"decline";
    artistID:number;
    date:string;
    like:number;
    view:number;
    description:string
}
export type initialState={
     status: "idle" | "pending" | "success" | "failed";
      data: Music[];
      error: null | undefined | string;
}