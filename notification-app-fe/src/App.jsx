import React, { useEffect } from "react";
import { NotificationsPage } from "./pages/NotificationsPage";
import { Log } from "./utils/logger";

export default function App() {
  useEffect(() => {
    Log("frontend", "info", "App", "App starts successfully");
  }, []);

  return <NotificationsPage />;
}