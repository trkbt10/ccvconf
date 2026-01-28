import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import { routes } from "./routes/routes.tsx";
import { AppSettingsProvider } from "./app-settings/index.ts";
import { I18nProvider } from "./i18n/index.ts";
import "./design-tokens/tokens.css";
import "./index.css";

const router = createBrowserRouter(routes);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppSettingsProvider>
      <I18nProvider>
        <RouterProvider router={router} />
      </I18nProvider>
    </AppSettingsProvider>
  </StrictMode>
);
