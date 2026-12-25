"use client"

import * as React from "react"
import { LandingComponent } from "./interfaces"
import { cn } from "@/lib/utils"

const Galleries: LandingComponent = ({ className }) => {
    return (
        <section className={cn(`flex min-h-full items-center px-4 sm:px-6`, className)}>
            <div className="mx-auto max-w-[800px]">
            </div>
        </section>
    )
}

export default Galleries;
