import { Blend, BookOpen, Box, Compass, Layers3, Type } from "lucide-react";

export const navigation = [
  { label: "Welcome", items: [
    { id: "getting-started", label: "Getting started", icon: BookOpen },
  ] },
  { label: "Design System", items: [
    { id: "overview", label: "Overview", icon: Compass },
    { id: "colors", label: "Colors", icon: Blend },
    { id: "typography", label: "Typography", icon: Type },
    { id: "kitchen-sink", label: "Kitchen Sink", icon: Layers3 },
  ] },
] as const;

export type PageId = typeof navigation[number]["items"][number]["id"];
export const WorkbenchIcon = Box;
