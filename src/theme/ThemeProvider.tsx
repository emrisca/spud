import { createContext, useContext, useLayoutEffect, useMemo, useState, type ReactNode } from "react";

/** The looks Spud ships. Each is a whole skin in `src/skins`, not a recolour. */
export const SKINS = [
  {
    id: "liminal",
    name: "Liminal Desk",
    note: "An empty office at closing time: teal desktop, grey windows, a taskbar.",
  },
  {
    id: "field",
    name: "Field Unit",
    note: "A portable hardware mixer: flat panels, yellow keys, phosphor meters.",
  },
  {
    id: "hifi",
    name: "Expensive Hi-Fi",
    note: "Brushed-silver separates, from Will Mooney's 2002 Winamp skin.",
  },
  { id: "xbox", name: "XBOX2", note: "Black console casing with the green jewel.", winamp: true },
  { id: "ps2", name: "PS2", note: "Deep blue clouds and thin chrome lettering.", winamp: true },
  { id: "forever", name: "Music Forever", note: "A lilac handset with an olive screen.", winamp: true },
  { id: "memorial", name: "Memorial", note: "Black, with the flag, the towers and a candle.", winamp: true },
  { id: "tetris", name: "Tetris Amp", note: "Falling blocks, chains and riveted pipe, by LuigiHann.", winamp: true },
] as const;

export type Skin = (typeof SKINS)[number]["id"];

const isWinamp = (id: Skin) => SKINS.some((skin) => skin.id === id && "winamp" in skin);

const STORAGE_KEY = "spud.skin";

function readStored(): Skin {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return SKINS.some((skin) => skin.id === raw) ? (raw as Skin) : "liminal";
  } catch {
    return "liminal";
  }
}

/** The controls in Appearance. Every skin follows them. */
export type Look = { glass: number; blur: number; corners: number; art: number; motion: boolean; accent: string };

export const DEFAULT_LOOK: Look = { glass: 58, blur: 8, corners: 14, art: 70, motion: true, accent: "" };

const LOOK_KEY = "spud.look";

function readLook(): Look {
  try {
    return { ...DEFAULT_LOOK, ...(JSON.parse(localStorage.getItem(LOOK_KEY) ?? "{}") as Partial<Look>) };
  } catch {
    return DEFAULT_LOOK;
  }
}

type ThemeContextValue = {
  skin: Skin;
  setSkin: (skin: Skin) => void;
  look: Look;
  setLook: (look: Look) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [skin, setSkin] = useState<Skin>(readStored);

  const [look, setLook] = useState<Look>(readLook);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--fx-glass", `${look.glass}%`);
    root.style.setProperty("--fx-blur", `${look.blur}px`);
    root.style.setProperty("--fx-corners", `${look.corners}px`);
    root.style.setProperty("--fx-art", String(look.art / 100));
    root.toggleAttribute("data-still", !look.motion);
    // Skins with hard-coded highlight colours read --pick first.
    if (look.accent) root.style.setProperty("--pick", look.accent);
    else root.style.removeProperty("--pick");
    // Inline beats the skin's own accent; removing it hands the colour back.
    for (const name of ["--accent", "--cap", "--moss"]) {
      if (look.accent) root.style.setProperty(name, look.accent);
      else root.style.removeProperty(name);
    }
    try {
      localStorage.setItem(LOOK_KEY, JSON.stringify(look));
    } catch {
      // Storage disabled: the choice lasts for this window.
    }
  }, [look]);

  // On the root, not a wrapper: the dialogs render through a portal.
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.skin = skin;
    root.toggleAttribute("data-winamp", isWinamp(skin));
    try {
      localStorage.setItem(STORAGE_KEY, skin);
    } catch {
      // Storage disabled: the choice lasts for this window.
    }
  }, [skin]);

  const value = useMemo(
    () => ({ skin, setSkin, look, setLook }),
    [skin, look],
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useTheme must be used inside <ThemeProvider>");
  return value;
}
