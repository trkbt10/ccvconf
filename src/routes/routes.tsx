/**
 * ルート定義
 */

import type { RouteObject } from "react-router";
import { HomePage } from "@/pages/home/index.ts";
import { EditorPage } from "@/pages/editor/index.ts";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/editor",
    element: <EditorPage />,
  },
];
