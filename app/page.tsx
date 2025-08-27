"use client"

import * as React from "react"
import Navbar from "@/components/commons/navbar"
import Experiences from "@/components/landing/experiences"
import Projects from "@/components/landing/projects"
import Contacts from "@/components/landing/contacts"
import { HomeComponent } from "@/components/landing/home"
import { ChevronRight } from "lucide-react"
import Galleries from "@/components/landing/galleries"

export default function Page() {
  const [activeSection, setActiveSection] = React.useState<string | null>(null)

  const navigationSections = [
    {
      id: "experiences",
      text: "Experiences.",
      component: Experiences
    },
    {
      id: "projects", 
      text: "Projects.",
      component: Projects
    },
    {
      id: "galleries",
      text: "Galleries.", 
      component: Galleries
    },
    {
      id: "contacts",
      text: "Contacts.",
      component: Contacts
    },
  ]

  const handleNavigate = (section: string) => {
    setActiveSection(section)
  }

  const handleCloseSection = () => {
    setActiveSection(null)
  }

  return (
    <main className="min-h-screen bg-background overflow-hidden">
      <Navbar 
        icon={
          <ChevronRight 
            className={`h-5 w-5 transition-transform duration-700 ease-in-out ${
              activeSection ? "rotate-180" : ""
            }`} 
          />
        } 
        onClickTitle={activeSection ? handleCloseSection : undefined} 
      />

      <div className="relative z-10">
        <HomeComponent 
          className="fixed inset-0 z-10 pt-10"
          onNavigate={handleNavigate}
          homeComponents={navigationSections}
        />
      </div>

      <div className="relative">
        {navigationSections.map((section) => {
          const Component = section.component
          const isActive = activeSection === section.id
          
          return (
            <div
              key={section.id}
              className={`fixed inset-0 top-0 -mb-10 z-20 bg-background transition-transform duration-700 ease-in-out ${
                isActive ? 'translate-y-0' : 'translate-y-full'
              }`}
            >
              <Component className="h-full overflow-y-auto top-0"/>
            </div>
          )
        })}
      </div>
    </main>
  )
}
