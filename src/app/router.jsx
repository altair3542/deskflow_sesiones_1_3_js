import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppShell from "./shells/AppShell";
import DiagnosticsPage from "../features/diagnostics/DiagnosticsPage";
import BookingsPage from "../features/bookings/ui/BookingsPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <DiagnosticsPage /> },
      { path: "bookings", element: <BookingsPage /> },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
