import { useState } from "react";
import "./DesktopFrame.css";

import BootScreen from "../screens/BootScreen";
import LockScreen from "../screens/LockScreen";
import DesktopUI from "../screens/desktop/DesktopUI.jsx";
import macbookFrame from "./macbook.png";

export default function DesktopFrame() {
  const [booting, setBooting] = useState(true);
  const [locked, setLocked] = useState(true);

  return (
    <div className="device-wrapper tablet">
      {/* SCREEN */}
      <div className="tablet-screen">
        {/* <BootScreen onFinish={() => setBooting(false)} /> */}
        {booting ? (
          <BootScreen onFinish={() => setBooting(false)} />
        ) : locked ? (
          <LockScreen locked={!locked} onUnlock={() => setLocked(false)} />
        ) : (
          <DesktopUI />
        )}
      </div>

      {/* FRAME */}
      <img src={macbookFrame} className="device-frame" alt="MacBook frame" />
    </div>
  );
}
