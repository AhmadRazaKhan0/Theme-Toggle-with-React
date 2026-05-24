import "./App.scss";
import { useState } from "react";
import ThemeToggle from "./components/ThemeToggle/ThemeToggle";

function App() {

    const [darkTheme, setDarkTheme] = useState(false);

    return (
        <>
            <ThemeToggle
                darkTheme={darkTheme}
                setDarkTheme={setDarkTheme}
            />
        </>
    );
}

export default App;