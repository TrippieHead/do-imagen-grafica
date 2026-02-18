import { useEffect, useState } from 'react'
import Image from 'next/image'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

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

  return (
    <>
      {/* Solución CSS Nativa: Esto fuerza el ocultamiento en móvil sin depender de Tailwind */}
      <style jsx global>{`
        @media (max-width: 768px) {
          .mobile-hidden {
            display: none !important;
          }
        }
      `}</style>

      <header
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
          <nav
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0.9rem 0',
            }}
          >
            <div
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
                width={30}
                height={30}
                style={{
                  width: '60px',
                  height: '60px',
                  objectFit: 'contain',
                }}
              />
              <span>
                {/* Aquí aplicamos la clase que definimos arriba */}
                <span className="mobile-hidden">Do </span>
                Imágen Gráfica
              </span>
            </div>
            <div
              className="nav-links"
              style={{
                display: 'flex',
                gap: '1.5rem',
                fontSize: '1.05rem',
              }}
            >
              <a
                href="#servicios"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('servicios')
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
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('portafolio')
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
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('testimonios')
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
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('contacto')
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
            </div>
            <button
              className="btn-nav"
              onClick={() => scrollToSection('contacto')}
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
          </nav>
        </div>
      </header>
    </>
  )
}
