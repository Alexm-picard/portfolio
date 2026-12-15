import {useEffect, useState} from "react";

//Button in the top corner that switches between dark and light mode
function ThemeToggle(){
    const [theme, setTheme] = useState("dark");

    //The colors are CSS variables, so toggling one class on body changes the whole page
    useEffect(() => {
        document.body.classList.toggle("light-mode", theme === "light");
    }, [theme]);

    return (
        <div className="theme-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            <i className={theme === "dark" ? "fa-solid fa-cloud-moon" : "fa-solid fa-cloud-sun"} aria-hidden="true" />
        </div>
    );
}

export default ThemeToggle;
