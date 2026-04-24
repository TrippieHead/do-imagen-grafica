import { motion } from 'framer-motion'
import { fadeUp, softScale, staggerContainer, viewportOnce } from '@/components/animations'

export default function Testimonials() {
  const testimonials = [
    {
      text: 'Nos acompañan desde que abrimos el local. Siempre cumplen con los tiempos y cuidan cada detalle de instalación. Nuestros clientes notan la diferencia en la calidad del ploteo.',
      author: 'María Silvia',
      role: 'Dueña de "VeraSens", Heladería Premium',
    },
    {
      text: 'Les mandamos los archivos y ellos se encargan del resto. La calidad de los banners y lonas es excelente, y la instalación es impecable. Muy recomendados.',
      author: 'Juan Carlos',
      role: 'Gerente, "Instalcor Centro de Equipamiento y Estética Vehicular"',
    },
  ]

  return (
    <motion.section
      id="testimonios"
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={fadeUp}
      style={{
        padding: '3.2rem 0',
        background: 'radial-gradient(circle at center, #0a0a0a 0, #000000 100%)',
      }}
    >
      <div className="container">
        <motion.h2
          variants={fadeUp}
          className="section-title"
          style={{
            textAlign: 'center',
            marginBottom: '0.6rem',
            fontSize: '1.8rem',
            fontWeight: 700,
          }}
        >
          Clientes que nos recomiendan
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="section-subtitle"
          style={{
            textAlign: 'center',
            color: '#999999',
            fontSize: '1rem',
            marginBottom: '2rem',
          }}
        >
          Trabajamos codo a codo con cada cliente para lograr el resultado que imagina.
        </motion.p>

        <motion.div
          variants={staggerContainer(0.16, 0.12)}
          className="grid grid-2"
          style={{
            display: 'grid',
            gap: '1.8rem',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={softScale}
              className="testimonial"
              style={{
                background: 'radial-gradient(circle at top, rgba(0, 255, 0, 0.23), rgba(0, 0, 0, 1))',
                borderRadius: '1rem',
                padding: '1.4rem',
                border: '1px solid rgba(0, 255, 0, 0.5)',
                fontSize: '0.9rem',
              }}
            >
              <p
                style={{
                  marginBottom: '0.8rem',
                  color: '#ffffff',
                  lineHeight: 1.6,
                }}
              >
                "{testimonial.text}"
              </p>
              <strong
                style={{
                  display: 'block',
                  fontSize: '0.85rem',
                  color: '#00ff00',
                  marginBottom: '0.2rem',
                }}
              >
                {testimonial.author}
              </strong>
              <span
                style={{
                  color: '#999999',
                  fontSize: '0.8rem',
                }}
              >
                {testimonial.role}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}

