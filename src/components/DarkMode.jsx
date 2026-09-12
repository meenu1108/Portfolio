import { useState, useEffect } from "react";

export default function DarkMode() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="text-xl"
    >
      {dark ? "☀️" : "🌙"}
    </button>
  );
}