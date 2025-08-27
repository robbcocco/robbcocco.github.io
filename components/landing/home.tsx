"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { PopItem } from "../ui/pop-item"

interface HomeComponentLink {
    id: string,
    text: string,
}

interface HomeComponentProps {
    homeComponents: HomeComponentLink[]
    className?: string
    onNavigate?: (section: string) => void
}

export const HomeComponent = ({ homeComponents, className, onNavigate }: HomeComponentProps) => {
    return (
        <section className={cn(`flex h-screen items-center justify-center px-4 sm:px-6`, className)}>
            <div className="mx-auto max-w-[800px] text-left">
                <ul className="">
                    {homeComponents && homeComponents.length > 0 && homeComponents.map((hcl, index) => (
                        <li key={index} className="">
                            <PopItem className="my-1" bubbleText={"BIP"}>
                                <button
                                    onClick={() => onNavigate?.(hcl.id)}
                                    className="block py-4 text-muted-foreground transition-colors hover:text-primary text-left"
                                >
                                    {hcl.text}
                                </button>
                            </PopItem>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
