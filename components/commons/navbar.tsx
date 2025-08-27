"use client"

import * as React from "react"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { Button } from "../ui/button"
import { PopItem } from "../ui/pop-item"

interface NavbarProps {
    icon: React.ReactNode
    onClickTitle?: () => void
}

export default function Navbar({ icon, onClickTitle }: NavbarProps) {
    return (
        <nav className="absolute top-0 z-50 w-full pt-4 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-12 max-w-content items-center justify-between px-4">
                <Button
                    variant="ghost"
                    className="flex items-center gap-2 transition-colors hover:text-primary focus:outline-none rounded-sm"
                    onClick={onClickTitle}
                >
                    {icon}
                    <span className="text-lg font-medium pb-1">roberto cocco</span>
                </Button>
                <PopItem bubbleText={""} className="z-60">
                    <ThemeToggle />
                </PopItem>
            </div>
        </nav>
    )
}
