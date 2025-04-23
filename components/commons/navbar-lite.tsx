"use client"

import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import * as React from "react"
import { useState, useEffect } from "react"

import { ThemeToggle } from "@/components/ui/theme-toggle"

export default function NavbarLite({ title }: any) {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            const offset = window.scrollY
            if (offset > 50) {
                setScrolled(true)
            } else {
                setScrolled(false)
            }
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <nav className={`fixed top-0 z-50 flex w-full items-center justify-between border-b bg-background px-6 transition-all duration-200 ${scrolled ? "py-2" : "py-5"}`}>
            <div className="mx-auto flex w-full max-w-[800px] items-center justify-between">
                <div className="flex items-center gap-2">
                    <Link href="/" className="flex items-center gap-2 text-sm hover:text-primary">
                        <ChevronLeft className={`${scrolled ? "h-4 w-4" : "h-5 w-5"} transition-all duration-200`} />
                        <span className={`font-medium pb-1 transition-all duration-200 ${scrolled ? "text-base" : "text-lg"}`}>roberto cocco</span>
                    </Link>
                </div>
                <div className="flex items-center gap-6">
                    {title?.toLowerCase()}
                </div>
                <div className="flex items-center gap-6">
                    <ThemeToggle />
                </div>
            </div>
        </nav>
    )
}
