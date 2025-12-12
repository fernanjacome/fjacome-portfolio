import { useEffect, useState } from "react";
import "./BootScreen.css";

export default function BootScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const duration = 1000; // 3 segundos

    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const percent = Math.min((elapsed / duration) * 100, 100);
      setProgress(percent);

      if (elapsed >= duration) {
        clearInterval(interval);
        setTimeout(onFinish, 500); // pequeño delay elegante
      }
    }, 16);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="boot-wrapper">
      <div className="boot-center">
        <img src="./logo_white.png" className="boot-logo" />
        <div className="boot-progress">
          <div
            className="boot-progress-bar"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
