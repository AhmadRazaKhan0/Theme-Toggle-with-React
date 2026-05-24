import "./ThemeToggle.scss";
import { FaRegMoon, FaSun } from "react-icons/fa";

function ThemeToggle({ darkTheme, setDarkTheme }) {

    const handleTheme = () => {
        setDarkTheme(!darkTheme);
    };

    return (
        <div className={`themeContainer ${darkTheme ? "dark" : "light"}`}>

            <div className="themeCard">

                <div className="icon">
                    {darkTheme ? <FaRegMoon /> : <FaSun />}
                </div>

                <h1>
                    {darkTheme ? "Dark Theme" : "Light Theme"}
                </h1>

                <p>
                    Let click me to enjoy ...!!
                </p>

                <button onClick={handleTheme}>
                    Change To {darkTheme ? "Light" : "Dark"}
                </button>

            </div>

        </div>
    );
}

export default ThemeToggle;