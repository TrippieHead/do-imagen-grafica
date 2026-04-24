import Link from 'next/link'
import { motion } from 'framer-motion'
import { fadeUp, softScale, staggerContainer, viewportOnce } from '@/components/animations'
import { services, slugifyTag } from '@/components/servicesData'

export default function Services() {
  return (
    <motion.section
      id="servicios"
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
          Nuestros servicios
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
          Todo lo que necesitas para comunicar tu marca con claridad y estilo.
        </motion.p>

        <motion.div
          variants={staggerContainer(0.12, 0.1)}
          className="grid grid-3"
          style={{
            display: 'grid',
            gap: '1.8rem',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          }}
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={softScale}
              className="card"
              style={{
                background: '#1a1a1a',
                borderRadius: '1.1rem',
                padding: '1.4rem',
                border: '1px solid rgba(0, 255, 0, 0.3)',
                boxShadow: '0 18px 35px rgba(0, 0, 0, 0.8)',
                transition: 'all 0.16s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.borderColor = 'rgba(0, 255, 0, 0.7)'
                e.currentTarget.style.boxShadow =
                  '0 24px 45px rgba(0, 0, 0, 1), 0 0 26px rgba(0, 255, 0, 0.45)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.borderColor = 'rgba(0, 255, 0, 0.3)'
                e.currentTarget.style.boxShadow = '0 18px 35px rgba(0, 0, 0, 0.8)'
              }}
            >
              <h3
                style={{
                  fontSize: '1.05rem',
                  marginBottom: '0.4rem',
                  color: '#ffffff',
                }}
              >
                {service.title}
              </h3>
              <p
                style={{
                  color: '#999999',
                  fontSize: '0.9rem',
                  marginBottom: '0.7rem',
                }}
              >
                {service.description}
              </p>
              <div
                className="pill"
                style={{
                  display: 'inline-flex',
                  flexWrap: 'wrap',
                  gap: '0.35rem',
                  fontSize: '0.82rem',
                }}
              >
                {service.tags.map((tag) => {
                  const tagSlug = slugifyTag(tag)

                  return (
                    <Link
                      href={`/servicio/${tagSlug}`}
                      key={tag}
                      style={{
                        padding: '0.15rem 0.6rem',
                        borderRadius: '999px',
                        border: '1px solid rgba(0, 255, 0, 0.4)',
                        color: '#cccccc',
                        background: 'rgba(0, 255, 0, 0.05)',
                        textDecoration: 'none',
                        transition: 'all 0.2s ease',
                        cursor: 'pointer',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(0, 255, 0, 0.15)'
                        e.currentTarget.style.color = '#ffffff'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(0, 255, 0, 0.05)'
                        e.currentTarget.style.color = '#cccccc'
                      }}
                    >
                      {tag}
                    </Link>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
