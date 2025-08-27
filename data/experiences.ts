export interface Experience {
    period: string;
    role: string;
    company: string;
}

export interface WhatIDo {
    description: string;
    list: string[];
}

export const experiences: Experience[] = [
    {
        period: "September 2023 - Present",
        role: "Senior Developer",
        company: "EY S.P.A.",
    },
    {
        period: "March 2022 - September 2023",
        role: "Developer",
        company: "EY S.P.A.",
    },
    {
        period: "November 2020 - March 2022",
        role: "Developer",
        company: "Avanade Italy S.R.L.",
    },
    {
        period: "September 2018 - November 2020",
        role: "Intern / Junior Developer",
        company: "Avanade Italy S.R.L.",
    },
    {
        period: "September 2014 - November 2018",
        role: "Corso di Laurea in Informatica",
        company: "Universita' degli studi di Cagliari",
    },
]

export const whatido: WhatIDo = {
    description: `
    Well versed in backend development with years of experience in building RESTful APIs with Node.js and Express or NestJS.
    Capable of working with a variety of databases, including SQL and NoSQL solutions, also have experience with Docker.
    Passionate about clean code, I try my best at creating maintainable solutions.`,
    list: [],
}