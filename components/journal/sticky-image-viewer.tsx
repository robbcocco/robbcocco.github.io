"use client"

import * as React from "react"
import Image from "next/image"

interface StickyImageViewerProps {
  src: string
  alt: string
  onClick?: () => void
}

export default function StickyImageViewer({ src, alt, onClick }: StickyImageViewerProps) {
  const [navbarHeight, setNavbarHeight] = React.useState(0)
  const [imageHeight, setImageHeight] = React.useState(60) // Initial max height of 60vh
  const componentRef = React.useRef<HTMLDivElement>(null)
  
  React.useEffect(() => {
    // Get initial navbar height
    const updateNavbarHeight = () => {
      const navbar = document.querySelector('nav')
      if (navbar) {
        setNavbarHeight(navbar.offsetHeight)
      }
    }
    
    updateNavbarHeight()
    
    // Handle scroll to dynamically adjust image height
    const handleScroll = () => {
      updateNavbarHeight()
      
      const scrollY = window.scrollY
      // Use a fixed threshold of 150px for simplicity
      // Calculate a smooth transition between 60vh and 30vh
      if (scrollY < 100) {
        setImageHeight(60) // Full size at the top
      } else if (scrollY > 300) {
        setImageHeight(20) // Minimum size when scrolled down
      } else {
        // Linear interpolation between 60 and 30 for scrollY between 100 and 300
        const ratio = (scrollY - 100) / 200
        const calculatedHeight = 60 - (ratio * 20)
        setImageHeight(calculatedHeight)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Capitalize first letter of alt text
  const capitalizedAlt = alt.charAt(0).toUpperCase() + alt.slice(1)

  return (
    <>
      <div ref={componentRef} className="sticky z-40" style={{ top: `${navbarHeight}px` }}>        
        <figure onClick={onClick} className="cursor-pointer bg-background pt-2">
          <div className="relative w-full" style={{ maxHeight: `${imageHeight}vh` }}>
            <Image
              src={src}
              alt={alt}
              width={1000}
              height={1000}
              className="rounded-md w-full h-auto object-contain transition-all duration-300"
              style={{ maxHeight: `${imageHeight}vh` }}
              priority
            />
          </div>
          <figcaption className="mt-2 text-sm text-muted-foreground text-center bg-background">
            {capitalizedAlt}
          </figcaption>
        </figure>
        <div className="h-8 bg-gradient-to-b from-background to-transparent"></div>
      </div>
    </>
  )
}
