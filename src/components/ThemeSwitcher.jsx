import { FiMonitor, FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "../hooks/useTheme";

const options = [
  { value: "system", label: "Tema sistem (ikuti perangkat)", Icon: FiMonitor },
  { value: "light", label: "Tema terang", Icon: FiSun },
  { value: "dark", label: "Tema gelap", Icon: FiMoon },
];

const ThemeSwitcher = () => {
  const [theme, setTheme] = useTheme();

  return (
    <div
      role="group"
      aria-label="Tema tampilan"
      className="flex gap-0.5 rounded-full border border-line bg-paper p-1"
    >
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          aria-pressed={theme === value}
          aria-label={label}
          title={label}
          onClick={() => setTheme(value)}
          className="flex size-8 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:text-brand aria-pressed:bg-green-700 aria-pressed:text-white max-[360px]:size-7 md:size-7 dark:aria-pressed:bg-green-500 dark:aria-pressed:text-[#0f1522]"
        >
          <Icon aria-hidden="true" className="size-4" />
        </button>
      ))}
    </div>
  );
};

export default ThemeSwitcher;
