import { Project } from "@/data/projects"
import { Github } from "lucide-react"
import Link from "next/link"
import * as React from "react"

export const ProjectCard = ({ project }: { project: Project }) => (
    <div className="group relative rounded-lg border bg-card p-6 transition-colors hover:bg-accent/50">
        <div className="flex items-start justify-between gap-4">
            <div className="flex-1 space-y-3">
                <h3 className="font-medium text-card-foreground group-hover:text-accent-foreground transition-colors">
                    {/* The ::after overlay makes the whole card clickable */}
                    <Link
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring"
                    >
                        {project.name}
                    </Link>
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                    {project.technologies?.map((tech: string, techIndex: number) => (
                        <span
                            key={techIndex}
                            className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
            {project.source && <Link
                href={project.source}
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-flex h-10 shrink-0 items-center justify-center rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
                <Github className="h-5 w-5" />
                <span className="sr-only">View {project.name} on GitHub</span>
            </Link>}
        </div>
    </div>
)
