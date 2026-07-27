'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { IMAGES } from '@/lib/images'
import { AnimatedContent, BlurText, MagneticButton } from '@/components/animated'

const GALLERY_ITEMS = [
  { label: 'Resort Entrance', src: IMAGES.galleryEntrance },
  { label: 'Cottage Interior', src: IMAGES.galleryCottage },
  { label: 'Dhuandhar Falls', src: IMAGES.galleryFalls },
  { label: 'Garden Pathway', src: IMAGES.galleryGarden },
  { label: 'Dining Hall', src: IMAGES.galleryDining },
  { label: 'Wedding Lawn', src: IMAGES.galleryWedding },
]

export function GalleryPreview() {

  useEffect(() => {
    return
    }, [])

  return (
    <section className="section-padding bg-primary text-cream overflow-hidden">
      <div className="container-luxury">
        <AnimatedContent direction="up" className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <p className="text-overline !text-emerald-light mb-4">Visual Journey</p>
          <h2 className="heading-section text-cream">
            <BlurText text="A Glimpse of Paradise" animateBy="words" delay={0.08} />
          </h2>
          <hr className="divider-gold-center mt-6" />
        </AnimatedContent>

        {/* Masonry grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3 md:gap-4">
          {GALLERY_ITEMS.map((item, i) => (
            <AnimatedContent key={item.label} direction="scale" delay={i * 0.08} className={`group relative overflow-hidden cursor-pointer ${i === 2 ? 'row-span-2' : 'aspect-square'}`}>
              <Image src={item.src} alt={item.label} fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="(max-width: 768px) 50vw, 33vw" />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-all duration-500 flex items-center justify-center">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-cream opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
                </svg>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  )
}
