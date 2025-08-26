export interface Project {
    name: string;
    description: string;
    url: string;
    source: string;
    technologies: string[];
}

export const projects = [
    {
        name: "TTRPG Character Sheets",
        description: "Collection of character sheets for TTRPGs",
        url: "https://robbcocco.github.io/ttrpg-char-sheet",
        source: "https://github.com/robbcocco/ttrpg-char-sheet",
        technologies: [],
    },
    {
        name: "Magic Lantern 6D.116",
        description:
            "Fork of the Magic Lantern firmware for the Canon 6D camera, adding new features and improvements.",
        url: "https://github.com/robbcocco/magiclantern_simplified/releases",
        source: "https://github.com/robbcocco/magiclantern_simplified",
        technologies: [],
    },
    {
        name: "QA3ML",
        description: "Question-answering system for machine learning topics with a focus on natural language processing.",
        url: "https://github.com/robbcocco/qa3ml",
        source: "https://github.com/robbcocco/qa3ml",
        technologies: ["Python", "SPARQL"],
    },
    {
        name: "Placeholder Project",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        url: "https://github.com/robbcocco",
        source: "https://github.com/robbcocco",
        technologies: ["React", "OpenWeather API", "Chart.js"],
    },
]