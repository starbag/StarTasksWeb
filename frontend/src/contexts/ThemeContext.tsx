import {
  createContext,
  createSignal,
  createEffect,
  useContext,
  type ParentProps,
} from "solid-js";

export type Theme = "miami" | "dark-steel" | "bright-sun";

type ThemeContextValue = {
  theme: () => Theme;
  setTheme: (theme: Theme) => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>();

export function ThemeProvider(props: ParentProps) {
  const [theme, setTheme] = createSignal<Theme>(
    (localStorage.getItem("theme") as Theme) ?? "miami"
  );

  createEffect(
    () => theme(),
    (currentTheme) => {
      document.documentElement.dataset.theme = currentTheme;
      localStorage.setItem("theme", currentTheme);
    }
  );

  return (
    <ThemeContext value={{ theme, setTheme }}>
      {props.children}
    </ThemeContext>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return context;
}
