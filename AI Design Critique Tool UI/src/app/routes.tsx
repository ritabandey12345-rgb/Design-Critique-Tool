import { createBrowserRouter } from "react-router";
import { DashboardLayout } from "./components/dashboard-layout";
import { DashboardPage } from "./pages/dashboard";
import { AnalyzeDesignPage } from "./pages/analyze-design";
import { HistoryPage } from "./pages/history";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: DashboardLayout,
    children: [
      { index: true, Component: DashboardPage },
      { path: "analyze", Component: AnalyzeDesignPage },
      { path: "history", Component: HistoryPage },
    ],
  },
]);
