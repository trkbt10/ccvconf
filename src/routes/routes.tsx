/**
 * ルート定義 - HashRouter + Outlet による階層構造
 * カテゴリはURLパラメータで管理し、view-transitionで遷移アニメーション
 */

import { Navigate, type RouteObject } from "react-router";
import { RootLayout } from "./RootLayout.tsx";
import { SettingsPage } from "@/pages/settings/SettingsPage.tsx";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/general" replace />,
      },
      {
        path: ":category",
        element: <SettingsPage />,
      },
    ],
  },
];
