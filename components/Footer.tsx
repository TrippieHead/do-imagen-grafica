import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { fadeUp } from '@/components/animations'

export default function Footer() {
  const [year, setYear] = useState(2024)

  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  return (
    <motion.footer
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      variants={fadeUp}
      style={{
        padding: '2rem 0 1.6rem',
        borderTop: '1px solid rgba(0, 255, 0, 0.35)',
        marginTop: '1rem',
        fontSize: '0.8rem',
        color: '#999999',
        background: '#000000',
      }}
    >
      <div className="container">
        <div
          className="footer-inner"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '1rem',
            alignItems: 'center',
            flexDirection: 'column', // Mantiene el orden vertical en móviles
          }}
        >
          <div>
            © {year} Do Imagen Grafica. Todos los derechos reservados.
          </div>

          {/* Enlace a Instagram */}
          <a
            href="https://www.instagram.com/do_imagengrafica/" // <--- REEMPLAZA ESTO
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              transition: 'transform 0.2s, color 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.1)'
              e.currentTarget.style.color = '#E1306C' // Color oficial de Instagram
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)'
              e.currentTarget.style.color = '#ffffff'
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
        </div>
      </div>
    </motion.footer>
  )
}
