import { useEffect, useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { motion } from 'framer-motion'
import { fadeDown, staggerContainer } from '@/components/animations'

export default function Header() {
  const router = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const navigateToSection = async (id: string) => {
    setMenuOpen(false)

    if (router.pathname === '/') {
      scrollToSection(id)
      return
    }

    await router.push(`/#${id}`)
  }

  return (
    <>
      {/* Estilos responsivos */}
      <style jsx global>{`
        @media (max-width: 768px) {
          .mobile-hidden {
            display: none !important;
          }
          .desktop-only {
            display: none !important;
          }
          .mobile-menu-btn {
            display: flex !important;
          }
          .mobile-nav {
            display: ${menuOpen ? 'flex' : 'none'} !important;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: rgba(0, 0, 0, 0.95);
            padding: 1rem;
            border-bottom: 1px solid rgba(0, 255, 0, 0.3);
            gap: 1rem;
          }
        }
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: white;
          font-size: 1.5rem;
          cursor: pointer;
        }
      `}</style>

      <motion.header
        initial="hidden"
        animate="show"
        variants={fadeDown}
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          backdropFilter: 'blur(18px)',
          background: scrolled ? 'rgba(0, 0, 0, 0.95)' : 'rgba(0, 0, 0, 0.85)',
          borderBottom: `1px solid ${scrolled ? 'rgba(0, 255, 0, 0.3)' : 'rgba(0, 255, 0, 0.15)'}`,
          transition: 'all 0.3s ease',
        }}
      >
        <div className="container">
          <motion.nav
            variants={staggerContainer(0.08, 0.08)}
            initial="hidden"
            animate="show"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0.3rem 0',
            }}
          >
            <motion.div
              variants={fadeDown}
              className="logo"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                fontSize: '1.1rem',
              }}
            >
              <Image
                src="/logo.png"
                alt="Do Imagen Grafica Logo"
                width={40}
                height={40}
                style={{
                  width: '97px',
                  height: '80px',
                  objectFit: 'contain',
                }}
              />
              <span style={{ fontSize: '1.05rem' }}>
                {/* Aquí aplicamos la clase que definimos arriba */}
                <span className="mobile-hidden">Do </span>
                Imágen Gráfica
              </span>
            </motion.div>
            <button
              className="mobile-menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              ☰
            </button>
            <motion.div
              variants={fadeDown}
              className={`nav-links ${menuOpen ? 'mobile-nav' : 'desktop-only'}`}
              style={{
                display: 'flex',
                gap: '1.5rem',
                fontSize: '1.05rem',
                alignItems: 'center',
              }}
            >
              <a
                href="#servicios"
                onClick={async (e) => {
                  e.preventDefault()
                  await navigateToSection('servicios')
                }}
                style={{
                  color: '#999999',
                  position: 'relative',
                  paddingBottom: '0.1rem',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#999999')}
              >
                Servicios
              </a>
              <a
                href="#portafolio"
                onClick={async (e) => {
                  e.preventDefault()
                  await navigateToSection('portafolio')
                }}
                style={{
                  color: '#999999',
                  position: 'relative',
                  paddingBottom: '0.1rem',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#999999')}
              >
                Trabajos
              </a>
              <a
                href="#testimonios"
                onClick={async (e) => {
                  e.preventDefault()
                  await navigateToSection('testimonios')
                }}
                style={{
                  color: '#999999',
                  position: 'relative',
                  paddingBottom: '0.1rem',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#999999')}
              >
                Clientes
              </a>
              <a
                href="#contacto"
                onClick={async (e) => {
                  e.preventDefault()
                  await navigateToSection('contacto')
                }}
                style={{
                  color: '#999999',
                  position: 'relative',
                  paddingBottom: '0.1rem',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#999999')}
              >
                Contacto
              </a>
              <button
                className="btn-nav"
                onClick={async () => {
                  await navigateToSection('contacto')
                }}
                style={{
                  padding: '0.5rem 1.1rem',
                  borderRadius: '999px',
                  border: '1px solid rgba(0, 255, 0, 0.45)',
                  background: 'rgba(0, 255, 0, 0.1)',
                  color: '#ffffff',
                  fontSize: '0.94rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(0, 255, 0, 0.2)'
                  e.currentTarget.style.transform = 'translateY(-1px)'
                  e.currentTarget.style.boxShadow = '0 10px 24px rgba(0, 255, 0, 0.3)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(0, 255, 0, 0.1)'
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                Solicitar presupuesto
              </button>
            </motion.div>
          </motion.nav>
        </div>
      </motion.header>
    </>
  )
}
