import { FaSun, FaMoon } from "react-icons/fa";
import { useTheme } from "../../contexts/ThemeContext";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button onClick={toggleTheme}
      className="cursor-pointer text-xl md:text-2xl p-2 rounded-full bg-base-content text-neutral shadow-lg">
      {theme === "light" ? <FaMoon /> : <FaSun fill="#ff9500" />}
    </button>
  );
};

export default ThemeToggle;
