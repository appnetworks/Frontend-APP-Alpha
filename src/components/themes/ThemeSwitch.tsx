"use client";

import { useEffect, useState } from "react";
import { IconMoon, IconSun } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { useThemeContext } from "./ThemeContext";

export const ThemeSwitch = () => {
  const { theme, setTheme } = useThemeContext();
  const [isClient, setIsClient] = useState(false);

  // Ensure theme logic runs only on client-side to avoid hydration mismatch
  useEffect(() => {
    setIsClient(true);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  // During SSR, render a default state (e.g., light theme) to avoid mismatch
  if (!isClient) {
    return (
      <Button variant="outline" size="icon" className="rounded-full p-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800" disabled>
        <IconSun className="h-5 w-5 text-yellow-500" />
      </Button>
    );
  }

  return (
    <Button variant="outline" size="icon" onClick={toggleTheme} className="rounded-full p-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800">
      {theme === "light" ? <IconSun className="h-5 w-5 text-yellow-500" /> : <IconMoon className="h-5 w-5 text-blue-600" />}
    </Button>
  );
};
