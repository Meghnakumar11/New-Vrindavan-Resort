import { Hero } from '@/components/sections/Hero'
import { Intro } from '@/components/sections/Intro'
import { Rooms } from '@/components/sections/Rooms'
import { Dining } from '@/components/sections/Dining'
import { GalleryPreview } from '@/components/sections/GalleryPreview'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Rooms />
      <Dining />
      <GalleryPreview />
    </>
  )
}
