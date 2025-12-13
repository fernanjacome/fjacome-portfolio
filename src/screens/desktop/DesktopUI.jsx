import { useEffect, useMemo, useState } from "react";
import "./DesktopUI.css";
import Header from "./Header";
import Dock from "./Dock";

function pad2(n) {
  return String(n).padStart(2, "0");
}

function formatMenuTime(d) {
  const wd = d.toLocaleDateString("en-US", { weekday: "short" });
  const day = pad2(d.getDate());
  const mon = d.toLocaleDateString("en-US", { month: "short" });
  let h = d.getHours();
  const m = pad2(d.getMinutes());
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${wd} ${day} ${mon} ${h}:${m} ${ampm}`;
}

export default function DesktopUI() {
  const [now, setNow] = useState(() => new Date());
  const timeText = useMemo(() => formatMenuTime(now), [now]);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000 * 15);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="macos">
      <div className="macos-wallpaper" />

      <Header timeText={timeText} />

      <main className="desktop">
        <div className="desktop-icons">
          <button className="desktop-icon" type="button">
            <img
              className="desktop-icon-img"
              src="/desktop/installer.png"
              alt=""
              draggable={false}
            />
            <div className="desktop-icon-label">Install macOS 15 beta</div>
          </button>
        </div>

        <Dock />
      </main>
    </div>
  );
}
