export type Ads = {
  id: number;
  title: string;
  type: string;
  position: string;
  startDate: string;
  endDate: string;
  clicks: number;
  impressions: number
  status: "Active" | "End";
  client:string
};

export type AdsState = {
  data: Ads[];
  status: "idle" | "pending" | "success" | "failed";
  error: string | null;
};