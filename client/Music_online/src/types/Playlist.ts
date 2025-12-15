export type Playlist = {
    id:number;
    name:string;
    creator:string;
    songCount:number;
    followers:number;
    createdDate:string;
    isPublic: boolean;
    description:string;
}
export type PlaylistState = {
  data: Playlist[];
  status: "idle" | "pending" | "success" | "failed";
  error: string | null;
};