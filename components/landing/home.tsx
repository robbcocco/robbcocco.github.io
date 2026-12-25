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
}

export const HomeComponent = ({ homeComponents, className }: HomeComponentProps) => {
    return (
        <section className={cn(`flex h-screen items-center justify-center px-4 sm:px-6`, className)}>
            <div className="mx-auto max-w-[800px] text-left">
                <ul className="">
                    {homeComponents && homeComponents.length > 0 && homeComponents.map((hcl, index) => (
                        <li key={index} className="">
                            <PopItem className="my-1" bubbleText={"BIP"}>
                                <a
                                    href={`#${hcl.id}`}
                                    className="block -mx-2 px-2 py-4 rounded-md text-muted-foreground transition-colors hover:text-primary text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                    {hcl.text}
                                </a>
                            </PopItem>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
