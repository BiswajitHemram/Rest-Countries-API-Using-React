import { Link } from "react-router-dom";
import { useTheme } from "../hooks/useTheme";

export default function Header() {
  const [isDark, setIsDark] = useTheme();

  return (
    <header className={`${isDark ? "dark" : ""}`}>
      <h1>
        <Link to="/">Where in the world?</Link>
      </h1>
      <div
        className="theme-container"
        onClick={() => {
          setIsDark(!isDark);
          localStorage.setItem("isDark", !isDark);
        }}
      >
        <i className={`fa-solid ${isDark ? "fa-sun" : "fa-moon"}`}></i>
        <p className="theme-title">{`${isDark ? "Light" : "Dark"} Mode`}</p>
      </div>
    </header>
  );
}
