"use client"

import { projects, Project } from "@/data/projects"
import * as React from "react"
import { LandingComponent } from "./interfaces"
import { cn } from "@/lib/utils"
import { ProjectCard } from "../ui/project-card"

const reduceArray = <T,>(array: T[], size: number): T[][] => {
    return array.reduce((resultArray: T[][], item: T, index: number) => {
        const chunkIndex = Math.floor(index / size)

        if (!resultArray[chunkIndex]) {
            resultArray[chunkIndex] = [] // start a new chunk
        }

        resultArray[chunkIndex].push(item)

        return resultArray
    }, [])
}

const projectsByTwo = reduceArray<Project>(projects, 2);
const projectsByFour = reduceArray<Project>(projects, 4);

const Projects: LandingComponent = ({ className }) => {
    return (
        <section className={cn(`flex h-screen items-center px-4 sm:px-6`, className)}>
            <div className="mx-auto max-w-[800px]">
                <h2 id="projects" className="mb-8 sm:mb-12 text-xl sm:text-2xl font-semibold">Projects</h2>
                {/* Desktop Grid */}
                <div className="relative hidden lg:block">
                    <div className="no-scrollbar">
                        <div className="flex snap-x snap-mandatory overflow-x-auto lg:gap-6">
                            {projectsByFour.map((projects: Project[], index: number) => (
                                <div key={index} className="min-w-[calc(100%-2rem)] snap-center">
                                    <div className="lg:grid lg:grid-cols-2 lg:gap-6">
                                        {projects.map((project: Project, index: number) => (
                                            <ProjectCard key={index} project={project} />
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                {/* Mobile Scroll */}
                <div className="relative lg:hidden -mx-4 sm:-mx-6">
                    <div className="no-scrollbar grid gap-4 sm:gap-6 px-4 sm:px-6">
                        <div className="-mx-4 sm:-mx-6 flex snap-x snap-mandatory gap-4 sm:gap-6 overflow-x-auto px-4 sm:px-6 pb-4 sm:pb-6">
                            {projectsByTwo.map(([upper, lower]: Project[], index: number) => (
                                <div key={index} className="min-w-[calc(100%-2rem)] snap-center">
                                    <ProjectCard project={upper} />
                                    {lower && <ProjectCard project={lower} />}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Projects;
