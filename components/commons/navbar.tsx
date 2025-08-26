"use client"

import { ChevronRight } from "lucide-react"
import * as React from "react"

import { ThemeToggle } from "@/components/ui/theme-toggle"

export default function Navbar() {
    return (
        <nav className="fixed top-0 z-50 flex w-full items-center justify-between bg-background px-6 py-5">
            <div className="mx-auto flex w-full max-w-[800px] items-center justify-between">
                <div className="flex items-center gap-2">
                    <ChevronRight className="h-5 w-5" />
                    <span className="text-lg font-medium pb-1">roberto cocco</span>
                </div>
                <div className="flex items-center gap-6">
                    <ThemeToggle />
                </div>
            </div>
        </nav>
    )
}
