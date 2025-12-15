export type Artist = {
   id: number;
  name: string;
  genre: string;
  followers: number;
  songs: number[];
  albums: number;
  verified: boolean;
};
export type initialState={
     status: "idle" | "pending" | "success" | "failed";
      data: Artist[];
      error: null | undefined | string;
}