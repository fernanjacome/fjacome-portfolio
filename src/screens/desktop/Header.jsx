import { useEffect, useMemo, useRef, useState } from "react";

const MENUS = [
  {
    key: "finder",
    label: "Finder",
    items: [
      { type: "item", label: "About Finder" },
      { type: "sep" },
      { type: "item", label: "Preferences…" },
      { type: "sep" },
      { type: "item", label: "Hide Finder" },
      { type: "item", label: "Hide Others" },
      { type: "item", label: "Show All" },
      { type: "sep" },
      { type: "item", label: "Quit Finder" },
    ],
  },
  {
    key: "file",
    label: "File",
    items: [
      { type: "item", label: "New Finder Window" },
      { type: "item", label: "New Folder" },
      { type: "item", label: "New Folder with Selection" },
      { type: "sep" },
      { type: "item", label: "Get Info" },
      { type: "sep" },
      { type: "item", label: "Close Window" },
    ],
  },
  {
    key: "edit",
    label: "Edit",
    items: [
      { type: "item", label: "Undo" },
      { type: "item", label: "Redo" },
      { type: "sep" },
      { type: "item", label: "Cut" },
      { type: "item", label: "Copy" },
      { type: "item", label: "Paste" },
      { type: "item", label: "Select All" },
    ],
  },
  {
    key: "view",
    label: "View",
    items: [
      { type: "item", label: "as Icons" },
      { type: "item", label: "as List" },
      { type: "item", label: "as Columns" },
      { type: "item", label: "as Gallery" },
      { type: "sep" },
      { type: "item", label: "Show Path Bar" },
      { type: "item", label: "Show Status Bar" },
    ],
  },
  {
    key: "go",
    label: "Go",
    items: [
      { type: "item", label: "Back" },
      { type: "item", label: "Forward" },
      { type: "sep" },
      { type: "item", label: "Recents" },
      { type: "item", label: "Downloads" },
      { type: "item", label: "Applications" },
      { type: "item", label: "Utilities" },
    ],
  },
  {
    key: "window",
    label: "Window",
    items: [
      { type: "item", label: "Minimize" },
      { type: "item", label: "Zoom" },
      { type: "sep" },
      { type: "item", label: "Bring All to Front" },
    ],
  },
  {
    key: "help",
    label: "Help",
    items: [
      { type: "item", label: "macOS Help" },
      { type: "item", label: "Search" },
    ],
  },
];

export default function Header({ timeText }) {
  const [openKey, setOpenKey] = useState(null);

  // para animar cierre sin cortar
  const [renderKey, setRenderKey] = useState(null);
  const [isClosing, setIsClosing] = useState(false);

  const [menuPos, setMenuPos] = useState({ left: 10, top: 26 });
  const rootRef = useRef(null);

  const openMenu = (key, el) => {
    const r = el.getBoundingClientRect();
    setMenuPos({ left: Math.round(r.left - 80), top: 26 });

    // si había un menú, cambiamos sin cerrar (macOS style)
    setIsClosing(false);
    setRenderKey(key);
    setOpenKey(key);
  };

  const closeMenu = () => {
    if (!renderKey) return;
    setIsClosing(true);
    setOpenKey(null);

    // deja tiempo para la animación de salida
    window.setTimeout(() => {
      setIsClosing(false);
      setRenderKey(null);
    }, 120);
  };

  // click afuera + ESC
  useEffect(() => {
    const onDown = (e) => {
      if (!openKey && !renderKey) return;
      if (!rootRef.current) return;
      if (!rootRef.current.contains(e.target)) closeMenu();
    };
    const onKey = (e) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openKey, renderKey]);

  const activeMenu = useMemo(
    () => MENUS.find((m) => m.key === (openKey ?? renderKey)),
    [openKey, renderKey]
  );

  return (
    <header className="menubar" ref={rootRef}>
      <div className="menubar-left">
        <img
          className="mb-icon"
          src="/logo_white.png"
          alt=""
          draggable={false}
        />

        {/* Finder */}
        <button
          className={`mb-btn mb-item mb-strong ${
            openKey === "finder" ? "is-active" : ""
          }`}
          onClick={(e) =>
            openKey === "finder"
              ? closeMenu()
              : openMenu("finder", e.currentTarget)
          }
          type="button"
        >
          Finder
        </button>

        {MENUS.filter((m) => m.key !== "finder").map((m) => (
          <button
            key={m.key}
            className={`mb-btn mb-item ${openKey === m.key ? "is-active" : ""}`}
            onClick={(e) =>
              openKey === m.key ? closeMenu() : openMenu(m.key, e.currentTarget)
            }
            type="button"
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="menubar-right">
        <img
          className="mb-icon"
          src="/icons/controlcenter.svg"
          alt=""
          draggable={false}
        />
        <img
          className="mb-icon"
          src="/icons/wifi.png"
          alt=""
          draggable={false}
        />
        <img
          className="mb-icon"
          src="/icons/battery.png"
          alt=""
          draggable={false}
        />
        <img
          className="mb-icon"
          src="/icons/search.png"
          alt=""
          draggable={false}
        />
        <span className="mb-time">{timeText}</span>
      </div>

      {/* Dropdown animado */}
      {activeMenu && renderKey && (
        <div
          className={`mb-dropdown ${isClosing ? "is-closing" : "is-opening"}`}
          style={{ left: menuPos.left, top: menuPos.top }}
          role="menu"
        >
          {activeMenu.items.map((it, idx) =>
            it.type === "sep" ? (
              <div key={idx} className="mb-sep" />
            ) : (
              <button
                key={idx}
                className="mb-dd-item"
                type="button"
                onClick={closeMenu}
              >
                <span className="mb-dd-label">{it.label}</span>
              </button>
            )
          )}
        </div>
      )}
    </header>
  );
}
