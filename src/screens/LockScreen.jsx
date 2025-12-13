import { useEffect, useState } from "react";
import "./LockScreen.css";
import Spinner from "../components/Spinner";

export default function LockScreen({ onUnlock }) {
  const [time, setTime] = useState(new Date());
  const [pass, setPass] = useState(false);
  const [password, setPassword] = useState("");

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setPass(true);
    setTimeout(() => {
      onUnlock();
    }, 1500);
  };

  const hours = time.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const date = time.toLocaleDateString([], {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="lock-wrapper">
      {/* Top bar */}
      <div className="lock-top">
        <div />
        <div className="lock-status">
          <span>ABC</span>
          <span>⌨</span>
          <span>⏻</span>
        </div>
      </div>

      {/* Center time */}
      <div className="lock-center">
        <div className="lock-date">{date}</div>
        <div className="lock-time">{hours}</div>
      </div>

      {/* Login */}
      <form className="lock-login" onSubmit={handleSubmit}>
        <div className="lock-avatar" />
        <div className="lock-user">Fernando Jacome</div>

        {pass ? (
          <div
            style={{
              padding: "0.3rem 0.3rem 0rem 0.3rem",
              backgroundColor: "rgba(0, 0, 0, 0.15)",
              borderRadius: "15px",
            }}
          >
            <Spinner size={20} />
          </div>
        ) : (
          <>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div className="lock-hint">Your password is required to log in</div>
          </>
        )}
      </form>
    </div>
  );
}
