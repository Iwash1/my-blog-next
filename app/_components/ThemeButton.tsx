"use client";

import { useEffect, useState } from "react";

export default function ThemeButton() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      // localStorageはブラウザ上でのみ読めるため、初回表示後にstateへ反映する
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsDark(true);
    }
  }, []);

  useEffect(() => {
    document.body.classList.toggle("dark", isDark);
  }, [isDark]);

  function handleClick() {
    const nextIsDark = !isDark;

    setIsDark(nextIsDark);
    localStorage.setItem("theme", nextIsDark ? "dark" : "light");
  }

  return (
    <button id="themeButton" type="button" onClick={handleClick}>
      {isDark ? "ライトモードに切り替え" : "ダークモードに切り替え"}
    </button>
  );
}
