"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "./ui/button";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/context/theme-context";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="bg-[#1C1D220A] w-full rounded-full flex items-center [&_button]:flex-1 p-1">
      <Button
        variant={"ghost"}
        className={cn(
          theme == "light" ? "bg-white" : "bg-transparent",
          theme == "light" ? "text-primary" : "text-muted"
        )}
        onClick={() => setTheme("light")}
      >
        <Sun /> Light
      </Button>
      <Button
        variant={"ghost"}
        className={cn(
          theme == "dark" ? "bg-white" : "bg-transparent",
          theme == "dark" ? "text-primary" : "text-muted"
        )}
        onClick={() => setTheme("dark")}
      >
        <Moon /> Dark
      </Button>
    </div>
  );
}
