export interface Genre {
  id: number;
  name: string;
  description: string;
  songCount: number;
  color: string;
}
export type initialState={
     status: "idle" | "pending" | "success" | "failed";
      data: Genre[];
      error: null | undefined | string;
}