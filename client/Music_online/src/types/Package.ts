export type Package = {
  id: number;
  name: string;
  price: number;
  duration: string;
  features: string[];
  popular: boolean;
  users: number;
};

export type PackageState = {
  data: Package[];
  status: "idle" | "pending" | "success" | "failed";
  error: string | null;
};
