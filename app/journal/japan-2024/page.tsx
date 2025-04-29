"use client"

import { post } from "@/data/journal/japan-2024"
// import { post } from "@/data/journal/nara-park"
import SideFilm from "@/components/journal/side-film"
import { useState } from "react"
import FullscreenImageViewer from "@/components/journal/fullscreen-image-viewer"
import StickyImageViewer from "@/components/journal/sticky-image-viewer"
import Paragraph from "@/components/journal/paragraph"
import NavbarLite from "@/components/commons/navbar-lite"
import ScrollingFilm from "@/components/journal/scrolling-film"

const filmBrand = 'Tri X 400';

export default function BlogPage() {
    const [selectedImage, setSelectedImage] = useState<string | null>(null)
    const [fullscreenImage, setFullscreenImage] = useState<string | null>(null)

    return (
        <>
            <main className="min-h-screen bg-background">
                <NavbarLite />

                <div className="border-b bg-muted px-6 py-12 mt-20 z-30">
                    <div className="mx-auto max-w-[800px]">
                        <div className="space-y-4">
                            <div className="text-sm text-muted-foreground">{post.date}</div>
                            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                {post.title}
                            </h1>
                            <p className="text-lg text-muted-foreground">
                                {post.description}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mx-auto max-w-[800px]">
                    <div className="mx-auto h-min">
                        <ScrollingFilm slideshow={post.images} film_brand={filmBrand} setSelectedImage={setSelectedImage} portrait={true}>
                            <>
                                <StickyImageViewer src={selectedImage || post.images[0].src} alt={'test'} />
                                <Paragraph>
                                    In the crisp autumn of 2024, four friends embarked on a journey that would forever change their perspective on travel and friendship. As the plane touched down at Narita International Airport, they were immediately enveloped by the unique fusion of ancient tradition and modern innovation that defines Japan. Their carefully planned itinerary would take them from the neon-lit streets of Tokyo to the serene temples of Kyoto, but it was the unexpected moments that created the most lasting memories. Late-night conversations in tiny izakayas, getting wonderfully lost in the winding alleyways of old neighborhoods, and sharing plates of meticulously prepared sushi became the threads that wove their adventure together. The language barrier, rather than being an obstacle, became a source of amusing encounters and heartwarming connections with locals who went out of their way to help these foreign travelers. As they traversed the country by bullet train, watching the landscape transform from urban sprawl to mist-covered mountains, each friend discovered something different about themselves in this land of contrasts. Some days were filled with the excitement of exploring bustling markets and arcades, while others were spent in quiet contemplation at ancient shrines, the gentle sound of temple bells echoing through the air. Through it all, their friendship deepened, strengthened by shared experiences and the kind of understanding that only comes from traveling together in a foreign land.
                                </Paragraph>
                                <Paragraph>
                                    The language barrier, rather than being an obstacle, became a source of amusing encounters and heartwarming connections with locals who went out of their way to help these foreign travelers. As they traversed the country by bullet train, watching the landscape transform from urban sprawl to mist-covered mountains, each friend discovered something different about themselves in this land of contrasts. Some days were filled with the excitement of exploring bustling markets and arcades, while others were spent in quiet contemplation at ancient shrines, the gentle sound of temple bells echoing through the air. Through it all, their friendship deepened, strengthened by shared experiences and the kind of understanding that only comes from traveling together in a foreign land.
                                </Paragraph>
                            </>
                        </ScrollingFilm>
                    </div >
                </div>
            </main>

            <FullscreenImageViewer selectedImage={fullscreenImage} onClose={() => setFullscreenImage(null)} />
        </>
    )
}
