import { useEffect, useState } from "react";
import PhoneFrame from "./devices/PhoneFrame.jsx";
import DesktopFrame from "./devices/DesktopFrame.jsx";

export default function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const resize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return isMobile ? <PhoneFrame /> : <DesktopFrame />;
}
