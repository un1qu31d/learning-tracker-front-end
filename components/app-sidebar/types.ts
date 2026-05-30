import { LucideIcon } from "lucide-react";

export type ItemI = {
  title: string;
  url?: string;
  icon?: LucideIcon;
  items?: ItemI[];
};
