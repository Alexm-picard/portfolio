import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
//The site's original stylesheet, compiled from Styles/styles.scss and imported unchanged
import "../Styles/styles.css";
//Only rules for elements and states that the original stylesheet doesn't cover
import "./site.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <App />
    </StrictMode>
);
