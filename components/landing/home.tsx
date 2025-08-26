"use client"

import Link from "next/link"
import * as React from "react"
import { cn } from "@/lib/utils"
import { HoverPopItem } from "../ui/hover-pop-item"

const homeComponentLinks: { href: string, text: string }[] = [{
    href: "/",
    text: "Experiences."
},{
    href: "/",
    text: "Projects."
},{
    href: "/",
    text: "Galleries."
},{
    href: "/",
    text: "Contacts."
},]

interface HomeComponentProps {
    className?: string
}

export const HomeComponent = ({ className }: HomeComponentProps) => {
    return (
        <section className={cn(`flex min-h-screen items-center justify-center px-4 sm:px-6 mb-12 sm:mb-20`, className)}>
            <div className="mx-auto max-w-[800px] text-left">
                <ul className="text-sm">
                    {homeComponentLinks && homeComponentLinks.length > 0 && homeComponentLinks.map(hcl => (
                        <div className="my-3">
                            <HoverPopItem bubbleText={"BIP"}>
                                <Link
                                    href={hcl.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block font-bold py-1 text-muted-foreground transition-colors hover:text-primary"
                                >
                                    {hcl.text}
                                </Link>
                            </HoverPopItem>
                        </div>
                    ))}
                </ul>
            </div>
        </section>
    )
}
