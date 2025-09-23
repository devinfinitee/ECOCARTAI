import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Initialize GSAP and ScrollTrigger
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
(window as any).gsap = gsap;

createRoot(document.getElementById("root")!).render(<App />);
