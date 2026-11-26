import { useEffect, useRef, useState } from "react";

// Accent colour choices. "swatch" is only used to paint the picker dots;
// the real colours live in src/index.css (one shade for dark, one for light).
export const accents = [
  { id: "mint", label: "Mint", swatch: "#15F5BA" },
  { id: "sky", label: "Sky", swatch: "#38BDF8" },
  { id: "violet", label: "Violet", swatch: "#A78BFA" },
  { id: "amber", label: "Amber", swatch: "#FBBF24" },
  { id: "rose", label: "Rose", swatch: "#FB7185" },
];

const read = (key, fallback) => {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
};
const save = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage blocked: the choice just won't be remembered */
  }
};

const ThemeControls = ({ compact = false }) => {
  const [mode, setMode] = useState(() => read("theme-mode", "dark"));
  const [accent, setAccent] = useState(() => read("theme-accent", "mint"));
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);

  // Apply to <html> so the CSS variables in index.css switch everywhere
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("light", mode === "light");
    save("theme-mode", mode);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", mode === "light" ? "#f6f8fa" : "#18181b");
  }, [mode]);

  useEffect(() => {
    document.documentElement.setAttribute("data-accent", accent);
    save("theme-accent", accent);
  }, [accent]);

  // Keep both copies (desktop + mobile header) in sync
  useEffect(() => {
    const sync = () => {
      setMode(read("theme-mode", "dark"));
      setAccent(read("theme-accent", "mint"));
    };
    window.addEventListener("theme-change", sync);
    return () => window.removeEventListener("theme-change", sync);
  }, []);

  // Close the colour popover on outside click / Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const changeMode = () => {
    const next = mode === "light" ? "dark" : "light";
    setMode(next);
    save("theme-mode", next);
    window.dispatchEvent(new Event("theme-change"));
  };
  const changeAccent = (id) => {
    setAccent(id);
    save("theme-accent", id);
    window.dispatchEvent(new Event("theme-change"));
  };

  const btn =
    "w-10 h-10 grid place-items-center rounded-lg border border-white/10 text-lg text-zinc-300 hover:text-cyenH hover:border-cyenH/50 transition";

  return (
    <div ref={boxRef} className="relative flex items-center gap-2">
      <button
        type="button"
        onClick={changeMode}
        className={btn}
        aria-label={mode === "light" ? "Switch to dark mode" : "Switch to light mode"}
        title={mode === "light" ? "Dark mode" : "Light mode"}
      >
        <i className={mode === "light" ? "ri-moon-clear-line" : "ri-sun-line"}></i>
      </button>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={btn}
        aria-label="Choose accent colour"
        aria-expanded={open}
        title="Accent colour"
      >
        <i className="ri-palette-line"></i>
      </button>

      {open && (
        <div
          className={`absolute top-12 ${compact ? "right-0" : "right-0"} z-50 glass-card !bg-zinc-800 p-4 w-56 shadow-xl shadow-black/30`}
        >
          <p className="text-xs uppercase tracking-widest text-zinc-400 font-[SplineSans] mb-3">
            Accent colour
          </p>
          <div className="flex items-center justify-between">
            {accents.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => changeAccent(a.id)}
                aria-label={a.label}
                title={a.label}
                className={`w-8 h-8 rounded-full grid place-items-center transition hover:scale-110 ${
                  accent === a.id ? "ring-2 ring-offset-2 ring-offset-zinc-800 ring-white/70" : ""
                }`}
                style={{ background: a.swatch }}
              >
                {accent === a.id && <i className="ri-check-line text-zinc-900 text-sm font-bold" style={{ color: "#18181b" }}></i>}
              </button>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-sm">
            <span className="text-zinc-400">Mode</span>
            <button type="button" onClick={changeMode} className="chip">
              <i className={`${mode === "light" ? "ri-sun-line" : "ri-moon-clear-line"} mr-1`}></i>
              {mode === "light" ? "Light" : "Dark"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ThemeControls;
