"use client"

import * as React from "react"

import Navbar from "@/components/commons/navbar"
import Hero from "@/components/landing/hero"
import Experiences from "@/components/landing/experiences"
import Projects from "@/components/landing/projects"
import Contacts from "@/components/landing/contacts"
import { LandingComponent } from "@/components/landing/interfaces"
import { HomeComponent } from "@/components/landing/home"

export default function Page() {
  const homepage: LandingComponent[] = [Hero, Experiences, Projects, Contacts]

  return (
    <main className="min-h-screen bg-background">

      {/* Navbar */}
      <Navbar />

      <HomeComponent className="top-20" />

      {homepage.map((Component, index) => (
        <Component 
          key={index} 
          className={`${index % 2 === 0 ? "bg-background" : "bg-muted"} ${index === 0 ? "sticky top-0" : "sticky top-20"}` }
        />
      ))}

    </main>
  )
}

