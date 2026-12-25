"use client"

import * as React from "react"
import Link from "next/link"
import { self } from "@/data/self"
import { LandingComponent } from "./interfaces"
import { cn } from "@/lib/utils"
import { Linkedin, Github, Camera, Instagram, Film } from "lucide-react"

const socialIcons = {
    "LinkedIn": Linkedin,
    "GitHub": Github,
    "Lomography": Camera,
    "Instagram": Instagram,
    "Letterboxd": Film,
} as const

const Contacts: LandingComponent = ({ className }) => {
    return (
        <section className={cn("flex min-h-full items-center justify-center px-4 sm:px-6", className)}>
            <div className="container mx-auto max-w-[800px] px-4 text-center">
                <div className="space-y-8">
                    <h2 className="text-2xl font-semibold">Get in Touch</h2>
                    
                    <p className="text-muted-foreground leading-relaxed max-w-lg mx-auto">
                        I&apos;m always interested in hearing about new projects and opportunities.
                    </p>

                    <div className="flex justify-center gap-6">
                        {self.social.map((social, index) => {
                            const IconComponent = socialIcons[social.name as keyof typeof socialIcons]
                            
                            return (
                                <Link
                                    key={index}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 text-muted-foreground transition-colors hover:text-primary focus:text-primary focus:outline-none focus:ring-2 focus:ring-ring rounded-lg"
                                >
                                    {IconComponent && <IconComponent className="h-6 w-6" />}
                                    <span className="sr-only">{social.name}</span>
                                </Link>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contacts;
