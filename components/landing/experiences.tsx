"use client"

import { experiences, whatido } from "@/data/experiences"
import * as React from "react"
import { LandingComponent } from "./interfaces"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible"

const Experiences: LandingComponent = ({ className }) => {
    const [isTimelineOpen, setIsTimelineOpen] = React.useState(false)

    return (
        <section className={cn(`flex min-h-full items-center px-4 sm:px-6`, className)}>
            <div className="mx-auto max-w-[800px]">
                <div className="grid gap-8 lg:gap-12 lg:grid-cols-2">
                    <div>
                        <Collapsible open={isTimelineOpen} onOpenChange={setIsTimelineOpen} className="lg:hidden">
                            <CollapsibleTrigger asChild>
                                <Button variant="outline" className="mb-6 w-full">
                                    {isTimelineOpen ? "Hide Timeline" : "Show Timeline"}
                                </Button>
                            </CollapsibleTrigger>
                            <CollapsibleContent className="space-y-6">
                                <h2 className="text-2xl font-semibold">Experience</h2>
                                <div className="space-y-6">
                                    {experiences.map((item, index) => (
                                        <div
                                            key={index}
                                            className="relative pl-8 before:absolute before:left-0 before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-primary"
                                        >
                                            <div className="text-sm text-muted-foreground">{item.period}</div>
                                            <div className="font-medium">{item.role}</div>
                                            <div className="text-sm text-muted-foreground">{item.company}</div>
                                        </div>
                                    ))}
                                </div>
                            </CollapsibleContent>
                        </Collapsible>
                        <div className="hidden space-y-6 lg:block">
                            <h2 className="text-2xl font-semibold">Experience</h2>
                            <div className="space-y-6">
                                {experiences.map((item, index) => (
                                    <div
                                        key={index}
                                        className="relative pl-8 before:absolute before:left-0 before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-primary"
                                    >
                                        <div className="text-sm text-muted-foreground">{item.period}</div>
                                        <div className="font-medium">{item.role}</div>
                                        <div className="text-sm text-muted-foreground">{item.company}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="space-y-6">
                        <h2 className="text-2xl font-semibold">What I Do</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            {whatido.description}
                        </p>
                        <ul className="space-y-2 text-muted-foreground">
                            {whatido.list.map((point, index) => (
                                <li key={index} className="flex gap-3">
                                    <span className="text-primary mt-2">•</span>
                                    <span className="leading-relaxed">{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Experiences;
