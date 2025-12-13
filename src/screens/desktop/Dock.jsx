const DOCK = [
  { key: "finder", label: "Finder", src: "/dock/finder.png" },
  { key: "launchpad", label: "Launchpad", src: "/dock/launchpad.png" },
  { key: "safari", label: "Safari", src: "/dock/safari.png" },
  { key: "settings", label: "System Settings", src: "/dock/settings.png" },
];

export default function Dock() {
  return (
    <div className="dock-zone" aria-hidden="true">
      <div className="dock">
        {DOCK.map((a) => (
          <button
            key={a.key}
            className="dock-app"
            type="button"
            title={a.label}
          >
            <img className="dock-img" src={a.src} alt="" draggable={false} />
            <span className="dock-dot" />
          </button>
        ))}
      </div>
      <div className="dock-glow" />
    </div>
  );
}
