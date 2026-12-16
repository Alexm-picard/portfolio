import {useEffect, useState} from "react";

const STORAGE_KEY = "portfolio-theme";

//Dark mode is the default, a choice saved on a past visit wins
function getInitialTheme(): string{
    try{
        return localStorage.getItem(STORAGE_KEY) === "light" ? "light" : "dark";
    }catch{
        return "dark";
    }
}

//Button in the top corner that switches between dark and light mode
function ThemeToggle(){
    const [theme, setTheme] = useState(getInitialTheme);
    const next = theme === "dark" ? "light" : "dark";

    //The colors are CSS variables, so toggling one class on body changes the whole page
    useEffect(() => {
        document.body.classList.toggle("light-mode", theme === "light");
        try{
            localStorage.setItem(STORAGE_KEY, theme);
        }catch{
            //Storage is blocked (e.g. some private modes), the choice just isn't remembered
        }
    }, [theme]);

    return (
        <button
            type="button"
            className="theme-btn"
            aria-label={`Switch to ${next} mode`}
            title={`Switch to ${next} mode`}
            onClick={() => setTheme(next)}
        >
            <i className={theme === "dark" ? "fa-solid fa-cloud-moon" : "fa-solid fa-cloud-sun"} aria-hidden="true" />
        </button>
    );
}

export default ThemeToggle;
