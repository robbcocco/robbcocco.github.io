"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"

export function ThemeToggle() {
    const { setTheme, theme, resolvedTheme } = useTheme()

    return (
        <Button 
            variant="ghost" 
            size="icon" 
            className="text-muted-foreground transition-colors hover:text-primary"
            onClick={() => {
                if (theme === 'system') {
                    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
                } else if (theme === 'dark') {
                    setTheme('light')
                } else {
                    setTheme('dark')
                }
            }}
        >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="h-5 w-5 absolute rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
        </Button>
    )
} 