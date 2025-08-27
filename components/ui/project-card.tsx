import { Project } from "@/data/projects"
import { Github } from "lucide-react"
import Link from "next/link"
import * as React from "react"
import { Button } from "../ui/button"

export const ProjectCard = ({ project }: { project: Project }) => (
    <Link
        href={project.url}
        className="group rounded-lg border bg-card p-6 transition-colors hover:bg-accent/50"
        target="_blank"
        rel="noopener noreferrer"
    >
        <div className="flex items-start justify-between gap-4">
            <div className="flex-1 space-y-3">
                <h3 className="font-medium text-card-foreground group-hover:text-accent-foreground transition-colors">
                    {project.name}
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
            {project.source && <Button
                variant="ghost" 
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    window.open(project.source, '_blank', 'noopener,noreferrer');
                }}
                className="shrink-0 p-2 text-muted-foreground transition-colors hover:text-primary"
            >
                <Github className="h-5 w-5" />
                <span className="sr-only">View {project.name} on GitHub</span>
            </Button>}
        </div>
    </Link>
)
