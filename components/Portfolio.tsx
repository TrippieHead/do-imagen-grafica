import Image from 'next/image'
import { motion } from 'framer-motion'
import { fadeUp, softScale, staggerContainer, viewportOnce } from '@/components/animations'

export default function Portfolio() {
  const projectImages = [
    '/laburo1.jpeg',
    '/laburo2.jpeg',
    '/laburo3.jpeg',
    '/laburo4.jpeg',
    '/laburo5.jpeg',
    '/laburo6.jpeg',
  ]

  const projects = [
    {
      title: 'Proyecto Integral',
      description:
        'Fachada comercial con revestimiento en ACM, letras corpóreas LED retroiluminadas y diseño moderno de alto impacto visual.',
      client: 'Montironi',
      category: 'Carteleria Backlight',
      gradient: 'linear-gradient(135deg, #00ff00, #00cc00)',
    },
    {
      title: 'Letras Backlight',
      description:
        'Letras retroiluminadas exterior e interior & letras corpóreas y carteles en diversos materiales.',
      client: 'Bumblebee',
      category: 'Señalética',
      gradient: 'linear-gradient(135deg, #00cc00, #009900)',
    },
    {
      title: 'Cartelería Industrial',
      description:
        'Cartelería exterior e interior para planta industrial. Banners, vinilos y señalética con materiales resistentes a la intemperie.',
      client: 'Bridgestone',
      category: 'Carteleria Industrial',
      gradient: 'linear-gradient(135deg, #009900, #00ff00)',
    },
    {
      title: 'Ploteo Comercial Integral',
      description:
        'Espacio comercial con gráfica aplicada en fachada, vidrieras intervenidas y cartelería luminosa de identidad visual.',
      client: 'PagoFacil',
      category: 'Carteleria Comercial',
      gradient: 'linear-gradient(135deg, #00ff00, #33ff33)',
    },
    {
      title: 'Ploteo Vehicular',
      description:
        'Diseño e instalación de gráfica completa para vehículos comerciales. Vinilos de alta calidad con instalación profesional.',
      client: 'Gendacor',
      category: 'Ploteado',
      gradient: 'linear-gradient(135deg, #33ff33, #00ff00)',
    },
    {
      title: 'Vidriera Con Esmerilado',
      description:
        'Aplicación de vinilos esmerilados y micro perforado para local comercial. Diseño personalizado.',
      client: 'Bienestar Quiropraxia',
      category: 'Esmerilados & Vinilos',
      gradient: 'linear-gradient(135deg, #00cc00, #00ff00)',
    },
  ]

  return (
    <motion.section
      id="portafolio"
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={fadeUp}
      style={{
        padding: '3.2rem 0',
        background: '#000000',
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
          Algunos de nuestros trabajos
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
          Proyectos recientes para marcas que apuestan por una imágen profesional.
        </motion.p>

        <motion.div
          variants={staggerContainer(0.14, 0.12)}
          className="grid grid-2"
          style={{
            display: 'grid',
            gap: '1.8rem',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={softScale}
              className="portfolio-item"
              style={{
                borderRadius: '1rem',
                overflow: 'hidden',
                background: '#0a0a0a',
                border: '1px solid rgba(0, 255, 0, 0.4)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.16s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.borderColor = 'rgba(0, 255, 0, 0.7)'
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 255, 0, 0.2)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.borderColor = 'rgba(0, 255, 0, 0.4)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div
                className="portfolio-thumb"
                style={{
                  background: project.gradient,
                  height: '230px',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <Image
                  src={projectImages[index % projectImages.length]}
                  alt={project.title}
                  width={400}
                  height={150}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </div>
              <div
                className="portfolio-content"
                style={{
                  padding: '1rem 1.1rem 1.1rem',
                  fontSize: '0.9rem',
                }}
              >
                <h3
                  style={{
                    marginBottom: '0.2rem',
                    fontSize: '1rem',
                    color: '#ffffff',
                  }}
                >
                  {project.title}
                </h3>
                <p
                  style={{
                    color: '#999999',
                    marginBottom: '0.4rem',
                  }}
                >
                  {project.description}
                </p>
                <div
                  className="portfolio-meta"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    color: '#999999',
                    fontSize: '0.8rem',
                    marginTop: '0.4rem',
                  }}
                >
                  <span>{project.client}</span>
                  <span
                    style={{
                      padding: '0.2rem 0.6rem',
                      borderRadius: '999px',
                      border: '1px solid rgba(0, 255, 0, 0.4)',
                      background: 'rgba(0, 255, 0, 0.05)',
                    }}
                  >
                    {project.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}

