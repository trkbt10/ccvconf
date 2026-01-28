/**
 * ルート定義 - HashRouter + Outlet による階層構造
 */

import type { RouteObject } from "react-router";
import { RootLayout } from "./RootLayout.tsx";
import { HomePage } from "@/pages/home/index.ts";
import { EditorPage } from "@/pages/editor/index.ts";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "editor",
        element: <EditorPage />,
      },
    ],
  },
];
