import Hero from '@/components/sections/Hero'
import Capabilities from '@/components/sections/Capabilities'
import Work from '@/components/sections/Work'
import Process from '@/components/sections/Process'
import Engagements from '@/components/sections/Engagements'
import Manifesto from '@/components/sections/Manifesto'
import Faqs from '@/components/sections/Faqs'
import CTAStrip from '@/components/sections/CTAStrip'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Capabilities />
      <Work />
      <Process />
      <Engagements />
      <Manifesto />
      <Faqs />
      <CTAStrip />
    </>
  )
}
