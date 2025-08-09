import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Partnership from '@/components/Partnership'
import Services from '@/components/Services'
import Trust from '@/components/Trust'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Partnership />
        <Services />
        <Trust />
        <Contact />
      </main>
      <Footer />
    </>
  )
}