import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { mountOverPrerender } from "./lib/mountOverPrerender";
import "./index.css";

createRoot(mountOverPrerender(document.getElementById("root")!)).render(
  <App />,
);
