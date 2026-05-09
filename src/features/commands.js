import { IoNavigateOutline } from "react-icons/io5";
import { BiLogoDiscourse } from "react-icons/bi";

export const COMMANDS = [
  {
    id: "nav-dash",
    label: "Go to Dashboard",
    group: IoNavigateOutline,
    keywords: ["home", "main"],
    action: "nav",
    path: "/dashboard",
  },
  {
    id: "nav-proj",
    label: "Go to Projects",
    group: IoNavigateOutline,
    keywords: ["work", "tasks"],
    action: "nav",
    path: "/project",
  },
  {
    id: "nav-react",
    label: "React Course",
    group: BiLogoDiscourse,
    keywords: ["react", "course"],
    action: "nav",
    path: "/reactcoursepage",
  },
  {
    id: "nav-js",
    label: "JavaScript Course",
    group: BiLogoDiscourse,
    keywords: ["javascript", "course"],
    action: "nav",
    path: "/javaScriptcoursepage",
  },
  {
    id: "nav-js",
    label: "TypeScript Course",
    group: BiLogoDiscourse,
    keywords: ["TypeScript", "course"],
    action: "nav",
    path: "/TypeScriptcoursepage",
  },
  {
    id: "act-dark",
    label: "Toggle Dark Mode",
    group: "Actions",
    keywords: ["theme", "appearance"],
    action: "theme",
  },
  {
    id: "act-copy",
    label: "Copy Page URL",
    group: "Actions",
    keywords: ["link", "share"],
    action: "copy",
  },
];
