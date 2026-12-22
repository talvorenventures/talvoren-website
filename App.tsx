import { useEffect, useState } from "react";
import { Landing } from "./components/Landing";
import { Dashboard } from "./dashboard/Dashboard";

export default function App() {
  const [view, setView] = useState<"landing" | "app">("landing");

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title =
      view === "app"
        ? "TALVOREN — AI Business-in-a-Box Workspace"
        : "TALVOREN — Smart Tools. Practical Solutions. Better Growth.";
  }, [view]);

  return view === "app" ? (
    <Dashboard onExit={() => setView("landing")} />
  ) : (
    <Landing />
  );
}
