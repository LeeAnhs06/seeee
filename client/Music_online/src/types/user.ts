export type person = {
  email: string;
  password: string;
  name: string;
  role: "admin"|"user"|"artist";
  subscription:"Free"|"Premium"|"Premium Family";
  status:boolean;
  id: number;
};
export type initState = {
  status: "idle" | "pending" | "success" | "failed";
  data: person[];
  error: null | undefined | string;
};
