export type NavItem = {
  label: string;
  href: string;
};

export type LookbookItem = {
  id: string;
  name: string;
  price: string;
  image: string;
  category: string;
};

export type WaitlistState =
  | "idle"
  | "loading"
  | "success"
  | "duplicate"
  | "error";
