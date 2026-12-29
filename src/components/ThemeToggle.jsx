import { useLayoutEffect, useState } from "react";
import darkCss from "../index.css?inline";
import funCss from "../fun_index.css?inline";
import "./ThemeToggle.css";

// swaps between the two stylesheets and remembers the choice made
export default function ThemeToggle() {
    const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "fun");

    useLayoutEffect(() => {
        let style = document.getElementById("theme");
        if (!style) {
            style = document.createElement("style");
            style.id = "theme";
            document.head.appendChild(style);
        }
        style.textContent = theme === "dark" ? darkCss : funCss;
        localStorage.setItem("theme", theme);
    }, [theme]);

    const next = theme === "dark" ? "fun" : "dark";

    return (
        <button
            className={`theme-toggle ${theme}`}
            onClick={() => setTheme(next)}
            aria-label={`Switch to ${next} theme`}
        >
            <span className="knob" aria-hidden="true">{theme === "dark" ? "🌙" : "☀️"}</span>
        </button>);
}
