import { Book, Home, Layers, TrendingUp } from "lucide-react";
import { ItemI } from "./types";

export const items: ItemI[] = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
  {
    title: "Subjects",
    url: "/subjects",
    icon: Book,
  },
  {
    title: "Topics",
    url: "/topics",
    icon: Layers,
  },
  {
    title: "Stocks",
    url: "/stocks",
    icon: TrendingUp,
  },
];
