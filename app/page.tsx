import SiteFooter from '@/components/layout/SiteFooter';
import SiteHeader from '@/components/layout/SiteHeader';
import SvgSprite from '@/components/layout/SvgSprite';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import MotionProvider from '@/components/motion/MotionProvider';
import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';
import Faq from '@/components/sections/Faq';
import Hero from '@/components/sections/Hero';
import Process from '@/components/sections/Process';
import Services from '@/components/sections/Services';
import Work from '@/components/sections/Work';
import { homeJsonLd, toJsonLd } from '@/lib/seo';

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(homeJsonLd()) }} />
      <SvgSprite />
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Work />
        <Process />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <WhatsAppButton />
      <MotionProvider />
    </>
  );
}
