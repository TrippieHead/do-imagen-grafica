import Head from 'next/head'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Portfolio from '@/components/Portfolio'
import Testimonials from '@/components/Testimonials'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export default function Home() {
  return (
    <>
      <Head>
        <title>Do Imágen Gráfica - Ploteo, Cartelería e Impresión</title>
        <meta
          name="description"
          content="Do Imagen Grafica: ploteo, desploteo, ploteo vehicular, carteleria industrial, comercial y personal. Diseno e impresion de banners, vinilos, lonas y mas."
        />
      </Head>
      <Header />
      <Hero />
      <Services />
      <Portfolio />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </>
  )
}
