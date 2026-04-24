import Image from 'next/image'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { fadeLeft, fadeRight, fadeUp, softScale, staggerContainer } from '@/components/animations'

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const images = [
    '/cartel2.jpeg',
    '/cartel4.jpeg',
    '/cartel5.jpeg',
    '/cartel6.jpeg',
    '/cartel7.jpeg',
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length)
    }, 3000) // Cambia cada 3 segundos

    return () => clearInterval(interval)
  }, [images.length])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.section
      initial="hidden"
      animate="show"
      variants={fadeUp}
      className="hero"
      style={{
        padding: '4.5rem 0 3.5rem',
        background: 'radial-gradient(circle at top, #0a0a0a 0, #000000 55%)',
      }}
    >
      <div className="container">
        <motion.div
          variants={staggerContainer(0.12, 0.1)}
          className="hero-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.1fr',
            gap: '3rem',
            alignItems: 'center',
          }}
        >
          <motion.div variants={fadeRight}>
            <motion.div
              variants={softScale}
              className="tag"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                background: 'rgba(0, 255, 0, 0.1)',
                borderRadius: '999px',
                padding: '0.2rem 0.7rem 0.2rem 0.2rem',
                border: '1px solid rgba(0, 255, 0, 0.4)',
                fontSize: '0.78rem',
                color: '#999999',
                marginBottom: '1rem',
              }}
            >
              <div
                className="tag-dot"
                style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '999px',
                  background: '#00ff00',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#000000',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  boxShadow: '0 0 16px rgba(0, 255, 0, 0.7)',
                }}
              >
                ★
              </div>
              Producción gráfica integral con eficacia asegurada
            </motion.div>
            <motion.h1
              variants={fadeUp}
              style={{
                fontSize: 'clamp(2.4rem, 4vw, 3.2rem)',
                lineHeight: 1.1,
                marginBottom: '1rem',
                fontWeight: 800,
              }}
            >
              Hacemos que tu marca se vea en

              <span
                style={{
                  background: 'linear-gradient(90deg, #00ff00, #33ff33)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                &nbsp;grande
              </span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              style={{
                color: '#999999',
                maxWidth: '34rem',
                marginBottom: '1.6rem',
                fontSize: '0.98rem',
              }}
            >
              Realizamos ploteos, desploteos, ploteo vehicular, cartelería industrial, comercial y
              personal. Diseñamos e imprimimos banners, vinilos, lonas, esmerilados y más. Optimizamos
              cada proceso para garantizar resultados de calidad y entregas puntuales en todos nuestros proyectos.
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="hero-cta"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem',
                alignItems: 'center',
                marginBottom: '1.6rem',
              }}
            >
              <button
                className="btn-primary"
                onClick={() => scrollToSection('contacto')}
                style={{
                  padding: '0.85rem 1.6rem',
                  borderRadius: '999px',
                  border: 'none',
                  cursor: 'pointer',
                  background: 'linear-gradient(120deg, #00ff00, #00cc00)',
                  color: '#000000',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem',
                  boxShadow: '0 18px 35px rgba(0, 255, 0, 0.3)',
                  transition: 'all 0.14s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-1px)'
                  e.currentTarget.style.filter = 'brightness(1.1)'
                  e.currentTarget.style.boxShadow = '0 22px 40px rgba(0, 255, 0, 0.4)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.filter = 'brightness(1)'
                  e.currentTarget.style.boxShadow = '0 18px 35px rgba(0, 255, 0, 0.3)'
                }}
              >
                Pedir cotización ahora →
              </button>
              <button
                className="btn-secondary"
                onClick={() => scrollToSection('portafolio')}
                style={{
                  padding: '0.85rem 1.3rem',
                  borderRadius: '999px',
                  border: '1px solid rgba(0, 255, 0, 0.5)',
                  background: 'rgba(0, 255, 0, 0.05)',
                  color: '#ffffff',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  transition: 'all 0.16s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(0, 255, 0, 0.1)'
                  e.currentTarget.style.transform = 'translateY(-1px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(0, 255, 0, 0.05)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                Ver trabajos realizados
              </button>
            </motion.div>
            <motion.div
              variants={fadeUp}
              className="hero-meta"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1.4rem',
                fontSize: '0.8rem',
                color: '#999999',
              }}
            >
              <div>
                <strong style={{ display: 'block', color: '#ffffff', fontSize: '1rem' }}>
                  +10 años
                </strong>
                de experiencia en ploteo e impresión
              </div>

              <div>
                <strong style={{ display: 'block', color: '#ffffff', fontSize: '1rem' }}>
                  +100 marcas
                </strong>
                confían en nuestra gráfica
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            variants={fadeLeft}
            className="hero-card"
            style={{
              background: 'radial-gradient(circle at top left, rgba(0, 255, 0, 0.2), rgba(0, 0, 0, 0.96))',
              borderRadius: '1.7rem',
              padding: '1.1rem 1.2rem',
              border: '1px solid rgba(0, 255, 0, 0.45)',
              boxShadow: '0 18px 45px rgba(0, 0, 0, 1), 0 0 40px rgba(0, 255, 0, 0.4)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <motion.div
              variants={softScale}
              style={{
                position: 'relative',
                width: '100%',
                borderRadius: '0.8rem',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {images.map((image, index) => (
                <Image
                  key={index}
                  src={image}
                  alt={`Cartel ${index + 1}`}
                  width={500}
                  height={400}
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '0.8rem',
                    objectFit: 'contain',
                    opacity: index === currentImageIndex ? 1 : 0,
                    position: index === currentImageIndex ? 'relative' : 'absolute',
                    top: 0,
                    left: 0,
                    transition: 'opacity 0.5s ease-in-out',
                  }}
                />
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  )
}

