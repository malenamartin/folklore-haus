import HeroSection from '@/components/folklore/HeroSection'
import AboutSection from '@/components/folklore/AboutSection'
import ClientTicker from '@/components/folklore/ClientTicker'
import WorkSection from '@/components/folklore/WorkSection'
import ServicesList from '@/components/folklore/ServicesList'
import CampanasSection from '@/components/folklore/CampanasSection'
import NewsletterSection from '@/components/folklore/NewsletterSection'
import Footer from '@/components/folklore/Footer'

export const metadata = {
  title: 'Folklorehaus — Somos una casa de marketing',
  description:
    'Agencia de marketing y comunicación estratégica. Co-creamos marcas conscientes y contextuales.',
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#141414]">
      <main>
        <HeroSection />
        <AboutSection />
        <ClientTicker />
        <WorkSection />
        <ServicesList />
        <CampanasSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  )
}
