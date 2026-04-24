import { useEffect, useState } from 'react'
import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from 'next'
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { fadeLeft, fadeRight, fadeUp, softScale, staggerContainer } from '@/components/animations'
import { serviceSlugs } from '@/components/servicesData'

type ServicioPageProps = {
  tag: string
}

const formatTag = (value: string) => {
  if (!value) return ''

  return value
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export default function ServicioTag({
  tag,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const [imageError, setImageError] = useState(false)

  const displayTag = formatTag(tag)
  const imageSrc = `/servicios/${tag}.jpg`

  useEffect(() => {
    setImageError(false)
  }, [tag])

  return (
    <>
      <Head>
        <title>{displayTag ? `${displayTag} | Do Imagen Grafica` : 'Servicio | Do Imagen Grafica'}</title>
        <meta
          name="description"
          content={
            displayTag
              ? `Servicio de ${displayTag} por Do Imagen Grafica`
              : 'Servicios de Do Imagen Grafica'
          }
        />
      </Head>
      <Header />

      <motion.main
        initial="hidden"
        animate="show"
        variants={staggerContainer(0.14, 0.1)}
        style={{
          minHeight: '100vh',
          background: '#000000',
          paddingTop: '120px',
          paddingBottom: '4rem',
        }}
      >
        <div className="container">
          <motion.div variants={fadeUp} style={{ marginBottom: '2rem' }}>
            <Link
              href="/"
              style={{
                color: '#00ff00',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.9rem',
                transition: 'all 0.2s ease',
              }}
            >
              ← Volver al inicio
            </Link>
          </motion.div>

          <motion.h1
            variants={fadeRight}
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800,
              color: '#ffffff',
              marginBottom: '1rem',
            }}
          >
            Servicio: <span style={{ color: '#00ff00' }}>{displayTag || 'Detalle'}</span>
          </motion.h1>

          <motion.p
            variants={fadeRight}
            style={{
              color: '#999999',
              fontSize: '1.1rem',
              marginBottom: '3rem',
              maxWidth: '600px',
            }}
          >
            Explora nuestros trabajos y las caracteristicas de nuestro servicio de{' '}
            {displayTag || 'este rubro'}.
          </motion.p>

          <motion.div
            variants={fadeLeft}
            style={{
              width: '100%',
              maxWidth: '900px',
              height: 'clamp(320px, 60vw, 500px)',
              position: 'relative',
              borderRadius: '1rem',
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.8)',
              border: imageError
                ? '1px dashed rgba(0, 255, 0, 0.4)'
                : '1px solid rgba(0, 255, 0, 0.25)',
              background: imageError ? '#1a1a1a' : '#050505',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {!imageError ? (
              <motion.div
                variants={softScale}
                style={{
                  position: 'absolute',
                  inset: '1rem',
                  borderRadius: '1.4rem',
                  overflow: 'hidden',
                }}
              >
                <Image
                  src={imageSrc}
                  alt={`Foto de ${displayTag}`}
                  fill
                  style={{
                    objectFit: 'contain',
                    objectPosition: 'center',
                    borderRadius: '1.4rem',
                  }}
                  onError={() => setImageError(true)}
                />
              </motion.div>
            ) : (
              <p
                style={{
                  color: '#999999',
                  fontSize: '1.05rem',
                  textAlign: 'center',
                  padding: '1.5rem',
                  lineHeight: 1.7,
                }}
              >
                Todavia no cargaste la imagen para{' '}
                <span style={{ color: '#ffffff' }}>{displayTag || 'este servicio'}</span>.
                <br />
                <span style={{ fontSize: '0.9rem' }}>
                  Agrega el archivo en <strong style={{ color: '#00ff00' }}>{imageSrc}</strong>
                </span>
              </p>
            )}
          </motion.div>
        </div>
      </motion.main>

      <Footer />
    </>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: serviceSlugs.map((tag) => ({
      params: { tag },
    })),
    fallback: false,
  }
}

export const getStaticProps: GetStaticProps<ServicioPageProps> = async ({ params }) => {
  const tagParam = params?.tag
  const tag = typeof tagParam === 'string' ? tagParam : ''

  return {
    props: {
      tag,
    },
  }
}
