"use client"

import * as React from "react"
import Image from "next/image"

interface StickyImageViewerProps {
  src: string
  alt: string
  onClick?: () => void
}

export default function StickyImageViewer({ src, alt, onClick }: StickyImageViewerProps) {
  const [enlarged, setEnlarged] = React.useState(false)
  const [navbarHeight, setNavbarHeight] = React.useState(0)
  const [imageHeight, setImageHeight] = React.useState(60) // Initial max height of 60vh
  const pausedUntilRef = React.useRef(0) // Track timestamp until when scrolling is paused
  const componentRef = React.useRef<HTMLDivElement>(null)
  const prevSrcRef = React.useRef(src)
  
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
      
      const now = Date.now()
      // If we're in a paused state, don't adjust the image
      if (now < pausedUntilRef.current) {
        return
      }
      
      const scrollY = window.scrollY
      // Use a fixed threshold of 150px for simplicity
      // Calculate a smooth transition between 60vh and 30vh
      if (scrollY < 100) {
        setImageHeight(60) // Full size at the top
      } else if (scrollY > 300) {
        setImageHeight(25) // Minimum size when scrolled down
      } else {
        // Linear interpolation between 60 and 30 for scrollY between 100 and 300
        const ratio = (scrollY - 100) / 200
        const calculatedHeight = 60 - (ratio * 40)
        setImageHeight(calculatedHeight)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [enlarged])

  // Handle component click - restore full size and pause scroll handling
  const handleComponentClick = React.useCallback(() => {
    if (enlarged) {
      const currentScrollY = window.scrollY;
      if (currentScrollY < 100) {
        setImageHeight(60) // Full size at the top
      } else if (currentScrollY > 300) {
        setImageHeight(25) // Minimum size when scrolled down
      } else {
        // Linear interpolation between 60 and 30 for scrollY between 100 and 300
        const ratio = (currentScrollY - 100) / 200
        const calculatedHeight = 60 - (ratio * 40)
        setImageHeight(calculatedHeight)
      }
      setEnlarged(false)
      pausedUntilRef.current = Date.now() - 100
    } else {
      setImageHeight(60) // Restore to full size
      setEnlarged(true)
    
      // Pause scrolling for the next half second
      pausedUntilRef.current = Date.now() + 500
    }
    
    // Call the original onClick if provided
    if (onClick) onClick()
  }, [enlarged, onClick])
  
  // Call handleComponentClick when src changes
  React.useEffect(() => {
    if (prevSrcRef.current !== src) {
      handleComponentClick()
      prevSrcRef.current = src
    }
  }, [src, handleComponentClick])

  // Capitalize first letter of alt text
  const capitalizedAlt = alt.charAt(0).toUpperCase() + alt.slice(1)

  return (
    <>
      <div ref={componentRef} className="sticky z-40" style={{ top: `${navbarHeight}px` }}>        
        <figure onClick={handleComponentClick} className="cursor-pointer bg-background pt-1">
          <div className="relative w-full" style={{ maxHeight: `${imageHeight}vh` }}>
            <Image
              src={src}
              alt={alt}
              width={1000}
              height={1000}
              className={`rounded-sm w-full h-auto object-cover transition-all duration-300`}
              style={{ maxHeight: `${imageHeight}vh` }}
              priority
            />
          </div>
          <figcaption className="py-1 text-sm text-muted-foreground text-center bg-background">
            {capitalizedAlt}
          </figcaption>
        </figure>
        <div className="h-6 bg-gradient-to-b from-background to-transparent"></div>
      </div>
    </>
  )
}
