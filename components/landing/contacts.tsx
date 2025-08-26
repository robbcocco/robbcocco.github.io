"use client"

import * as React from "react"
import Link from "next/link"
import { self } from "@/data/self"
import { LandingComponent } from "./interfaces"
import { cn } from "@/lib/utils"
import { Linkedin, Github, Camera, Instagram, Film } from "lucide-react"

const Contacts: LandingComponent = ({ className }) => {
    return (
        <section className={cn(`flex min-h-screen items-center justify-center px-4 sm:px-6 -mt-16 sm:-mt-20`, className)}>
            <div className="mx-auto max-w-[800px] text-center">
                <h2 id="contactme" className="mb-8 sm:mb-12 text-xl sm:text-2xl font-semibold">Get in Touch</h2>
                <div className="mt-6 sm:mt-8 flex justify-center gap-4 sm:gap-6">
                    {self.social.map((social, index) => (
                        <Link
                            key={index}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground transition-colors hover:text-primary"
                        >
                            {social.name === "LinkedIn" ? <Linkedin className="h-6 w-6" /> : null}
                            {social.name === "GitHub" ? <Github className="h-6 w-6" /> : null}
                            {social.name === "Lomography" ? <Camera className="h-6 w-6" /> : null}
                            {social.name === "Instagram" ? <Instagram className="h-6 w-6" /> : null}
                            {social.name === "Letterboxd" ? <Film className="h-6 w-6" /> : null}
                            <span className="sr-only">{social.name}</span>
                        </Link>
                    ))}
                </div>
                <div className="space-y-4 sm:space-y-6">
                    <p className="text-sm sm:text-base text-muted-foreground">
                        I'm always interested in hearing about new projects and opportunities.
                    </p>
                    {self.location ??
                        <div className="space-y-2">
                            <p className="font-medium text-sm sm:text-base">Location</p>
                            <p className="text-sm sm:text-base text-muted-foreground">{self.location}</p>
                        </div>}
                </div>
            </div>
        </section>
    )
}

export default Contacts;
