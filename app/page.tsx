"use client"

import * as React from "react"
import Navbar from "@/components/commons/navbar"
import Experiences from "@/components/landing/experiences"
import Projects from "@/components/landing/projects"
import Contacts from "@/components/landing/contacts"
import { HomeComponent } from "@/components/landing/home"
import { ChevronRight } from "lucide-react"
import Galleries from "@/components/landing/galleries"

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

const subscribeToHash = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange)
  return () => window.removeEventListener("hashchange", onChange)
}

const useActiveSection = () => {
  const hash = React.useSyncExternalStore(
    subscribeToHash,
    () => window.location.hash,
    () => ""
  )
  return navigationSections.find(({ id }) => `#${id}` === hash)?.id ?? null
}

const handleCloseSection = () => {
  window.location.hash = ""
}

export default function Page() {
  const activeSection = useActiveSection()
  const previousSection = React.useRef<string | null>(null)
  const activePanel = React.useRef<HTMLDivElement>(null)

  // Move focus into the opened panel, and back to its link once closed
  React.useEffect(() => {
    if (activeSection) {
      activePanel.current?.focus({ preventScroll: true })
    } else if (previousSection.current) {
      document
        .querySelector<HTMLAnchorElement>(`a[href="#${previousSection.current}"]`)
        ?.focus({ preventScroll: true })
    }
    previousSection.current = activeSection
  }, [activeSection])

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

      {/* Covered or off-screen content is `invisible` so it can't take focus. Visibility is only
          transitioned when hiding: when showing, it must apply at once for focus() to work. */}
      <div className="relative z-10">
        <HomeComponent
          className={`fixed inset-0 z-10 pt-10 ${
            activeSection ? "invisible transition-[visibility] duration-700" : ""
          }`}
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
              ref={isActive ? activePanel : undefined}
              tabIndex={-1}
              className={`fixed inset-0 z-20 overflow-y-auto bg-background outline-none duration-700 ease-in-out ${
                isActive
                  ? "translate-y-0 transition-transform"
                  : "invisible translate-y-full transition-[transform,visibility]"
              }`}
            >
              <Component className="pt-16 pb-6" />
            </div>
          )
        })}
      </div>
    </main>
  )
}
