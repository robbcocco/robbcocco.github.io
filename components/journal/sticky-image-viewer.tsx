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

  const updateImageHeight = React.useCallback(() => {
    const now = Date.now()

    if (now < pausedUntilRef.current) {
      return
    }

    if (!enlarged) {
      const currentScrollY = window.scrollY;
      let newHeight;
      if (currentScrollY < 100) {
        newHeight = 60;
      } else if (currentScrollY > 300) {
        newHeight = 25;
      } else {
        const ratio = (currentScrollY - 100) / 200;
        newHeight = 60 - (ratio * 40);
      }
      setImageHeight(newHeight)
    } else {
      setImageHeight(60)
    }
  }, [enlarged, imageHeight])

  const updateNavbarHeight = () => {
    const navbar = document.querySelector('nav')
    if (navbar) {
      setNavbarHeight(navbar.offsetHeight)
    }
  }

  const handleScroll = React.useCallback(() => {
    updateNavbarHeight()
    
    const now = Date.now()
    if (now < pausedUntilRef.current) {
      return
    }
    
    if (enlarged) {
      setEnlarged(false)
    }
    updateImageHeight()
  }, [enlarged, updateImageHeight])

  const handleComponentClick = React.useCallback(() => {
    const now = Date.now()
    pausedUntilRef.current = now + 300
    
    const newEnlarged = !enlarged
    setEnlarged(newEnlarged)
    
    // Immediately set height for better responsiveness
    setImageHeight(newEnlarged ? 60 : 25)
    
    if (onClick) onClick()
  }, [enlarged, onClick])

  React.useEffect(() => {
    updateNavbarHeight()
    
    let scrollTimeout: NodeJS.Timeout
    const debouncedScroll = () => {
      if (scrollTimeout) clearTimeout(scrollTimeout)
      scrollTimeout = setTimeout(handleScroll, 100)
    }

    window.addEventListener('scroll', debouncedScroll)
    return () => {
      window.removeEventListener('scroll', debouncedScroll)
      if (scrollTimeout) clearTimeout(scrollTimeout)
    }
  }, [handleScroll])

  React.useEffect(() => {
    if (prevSrcRef.current !== src) {
      // const now = Date.now()
      // pausedUntilRef.current = now + 300
      setEnlarged(true)
      setImageHeight(60)
      prevSrcRef.current = src
    }
  }, [src])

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
