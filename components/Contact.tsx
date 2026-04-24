import { motion } from 'framer-motion'
import { fadeLeft, fadeRight, fadeUp, staggerContainer, viewportOnce } from '@/components/animations'

export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const form = e.currentTarget
    const formData = new FormData(form)

    const nombre = formData.get('nombre') as string
    const email = formData.get('email') as string
    const telefono = formData.get('telefono') as string
    const servicio = formData.get('servicio') as string
    const mensaje = formData.get('mensaje') as string

    // Construir el mensaje para WhatsApp
    const mensajeWhatsApp = `Hola! Me interesa solicitar información sobre sus servicios.

*Datos de contacto:*
- Nombre: ${nombre}
- Email: ${email}
- Teléfono: ${telefono}

*Consulta:*
- Servicio: ${servicio}
- Detalles: ${mensaje || 'Sin detalles adicionales'}

Gracias!`

    // Codificar el mensaje para URL
    const mensajeCodificado = encodeURIComponent(mensajeWhatsApp)

    // Abrir WhatsApp con el mensaje prellenado
    const whatsappUrl = `https://wa.me/5493513870127?text=${mensajeCodificado}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <motion.section
      id="contacto"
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
          Contanos tu proyecto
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
          Completá el formulario o escribinos por WhatsApp para recibir un presupuesto sin compromiso.
        </motion.p>

        <motion.div
          variants={staggerContainer(0.14, 0.12)}
          className="contact-wrapper"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: '2rem',
            alignItems: 'flex-start',
          }}
        >
          <motion.form
            variants={fadeRight}
            onSubmit={handleSubmit}
            style={{
              background: '#1a1a1a',
              borderRadius: '1.2rem',
              padding: '1.5rem',
              border: '1px solid rgba(0, 255, 0, 0.4)',
              boxShadow: '0 18px 40px rgba(0, 0, 0, 0.9)',
            }}
          >
            <div
              className="form-group"
              style={{
                marginBottom: '0.9rem',
              }}
            >
              <label
                htmlFor="nombre"
                style={{
                  display: 'block',
                  marginBottom: '0.25rem',
                  fontSize: '0.85rem',
                  color: '#999999',
                }}
              >
                Nombre y apellido
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                placeholder="Ej: Alan González"
                required
                style={{
                  width: '100%',
                  padding: '0.65rem 0.7rem',
                  borderRadius: '0.7rem',
                  border: '1px solid rgba(0, 255, 0, 0.55)',
                  background: '#000000',
                  color: '#ffffff',
                  fontSize: '0.9rem',
                  outline: 'none',
                  transition: 'all 0.15s ease',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(0, 255, 0, 0.9)'
                  e.currentTarget.style.boxShadow = '0 0 0 1px rgba(0, 255, 0, 0.6)'
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(0, 255, 0, 0.55)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              />
            </div>
            <div
              className="form-group"
              style={{
                marginBottom: '0.9rem',
              }}
            >
              <label
                htmlFor="email"
                style={{
                  display: 'block',
                  marginBottom: '0.25rem',
                  fontSize: '0.85rem',
                  color: '#999999',
                }}
              >
                Correo electrónico
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="tu-correo@ejemplo.com"
                required
                style={{
                  width: '100%',
                  padding: '0.65rem 0.7rem',
                  borderRadius: '0.7rem',
                  border: '1px solid rgba(0, 255, 0, 0.55)',
                  background: '#000000',
                  color: '#ffffff',
                  fontSize: '0.9rem',
                  outline: 'none',
                  transition: 'all 0.15s ease',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(0, 255, 0, 0.9)'
                  e.currentTarget.style.boxShadow = '0 0 0 1px rgba(0, 255, 0, 0.6)'
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(0, 255, 0, 0.55)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              />
            </div>
            <div
              className="form-group"
              style={{
                marginBottom: '0.9rem',
              }}
            >
              <label
                htmlFor="telefono"
                style={{
                  display: 'block',
                  marginBottom: '0.25rem',
                  fontSize: '0.85rem',
                  color: '#999999',
                }}
              >
                Teléfono / WhatsApp
              </label>
              <input
                type="tel"
                id="telefono"
                name="telefono"
                placeholder="Ej: 3513870127"
                required
                style={{
                  width: '100%',
                  padding: '0.65rem 0.7rem',
                  borderRadius: '0.7rem',
                  border: '1px solid rgba(0, 255, 0, 0.55)',
                  background: '#000000',
                  color: '#ffffff',
                  fontSize: '0.9rem',
                  outline: 'none',
                  transition: 'all 0.15s ease',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(0, 255, 0, 0.9)'
                  e.currentTarget.style.boxShadow = '0 0 0 1px rgba(0, 255, 0, 0.6)'
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(0, 255, 0, 0.55)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              />
            </div>
            <div
              className="form-group"
              style={{
                marginBottom: '0.9rem',
              }}
            >
              <label
                htmlFor="servicio"
                style={{
                  display: 'block',
                  marginBottom: '0.25rem',
                  fontSize: '0.85rem',
                  color: '#999999',
                }}
              >
                ¿Qué necesitás?
              </label>
              <input
                type="text"
                id="servicio"
                name="servicio"
                placeholder="Ej: Ploteo vehicular, cartelería, banners..."
                required
                style={{
                  width: '100%',
                  padding: '0.65rem 0.7rem',
                  borderRadius: '0.7rem',
                  border: '1px solid rgba(0, 255, 0, 0.55)',
                  background: '#000000',
                  color: '#ffffff',
                  fontSize: '0.9rem',
                  outline: 'none',
                  transition: 'all 0.15s ease',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(0, 255, 0, 0.9)'
                  e.currentTarget.style.boxShadow = '0 0 0 1px rgba(0, 255, 0, 0.6)'
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(0, 255, 0, 0.55)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              />
            </div>
            <div
              className="form-group"
              style={{
                marginBottom: '0.9rem',
              }}
            >
              <label
                htmlFor="mensaje"
                style={{
                  display: 'block',
                  marginBottom: '0.25rem',
                  fontSize: '0.85rem',
                  color: '#999999',
                }}
              >
                Detalles adicionales
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                placeholder="Contanos un poco más sobre tu proyecto y lo que estás buscando."
                rows={4}
                style={{
                  width: '100%',
                  padding: '0.65rem 0.7rem',
                  borderRadius: '0.7rem',
                  border: '1px solid rgba(0, 255, 0, 0.55)',
                  background: '#000000',
                  color: '#ffffff',
                  fontSize: '0.9rem',
                  outline: 'none',
                  resize: 'vertical',
                  transition: 'all 0.15s ease',
                  fontFamily: 'inherit',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(0, 255, 0, 0.9)'
                  e.currentTarget.style.boxShadow = '0 0 0 1px rgba(0, 255, 0, 0.6)'
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(0, 255, 0, 0.55)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              />
            </div>
            <button
              type="submit"
              className="btn-primary"
              style={{
                width: '100%',
                padding: '0.85rem 1.6rem',
                borderRadius: '999px',
                border: 'none',
                cursor: 'pointer',
                background: 'linear-gradient(120deg, #00ff00, #00cc00)',
                color: '#000000',
                fontWeight: 600,
                fontSize: '0.95rem',
                display: 'flex',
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
              Enviar consulta
            </button>
          </motion.form>

          <motion.div
            variants={fadeLeft}
            className="contact-info"
            style={{
              fontSize: '0.94rem',
              color: '#999999',
              display: 'grid',
              gap: '0.9rem',
            }}
          >
            <div className="contact-item">
              <strong
                style={{
                  display: 'block',
                  color: '#ffffff',
                  marginBottom: '0.15rem',
                }}
              >
                Datos de contacto
              </strong>
              <span>📍 Dirección: Colombres 1152 - Barrio San Martin</span>
              <br />
              <span>📞Teléfono: 3513870127</span>
              <br />
              <span>✉️ Email: do.imagen.cordoba@gmail.com</span>
            </div>
            <div className="contact-item">
              <strong
                style={{
                  display: 'block',
                  color: '#ffffff',
                  marginBottom: '0.15rem',
                }}
              >
                Horarios de atención
              </strong>
              <span>Lunes a Viernes de 8:30 a 18hs</span>
              <br />
            </div>
            <div className="contact-item">
              <strong
                style={{
                  display: 'block',
                  color: '#ffffff',
                  marginBottom: '0.15rem',
                }}
              >
                También podemos ayudarte con
              </strong>
              <span>
                Diseño de logos, retoque de imágenes, armado de originales para imprenta y asesoramiento
                en materiales
              </span>
            </div>
            <div
              className="contact-item"
              style={{
                marginTop: '0.5rem',
              }}
            >
              <iframe
                src="https://www.google.com/maps?q=Colombres+1152,+Córdoba,+Argentina&output=embed"
                width="100%"
                height="250"
                style={{
                  border: '1px solid rgba(0, 255, 0, 0.4)',
                  borderRadius: '0.8rem',
                  overflow: 'hidden',
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Do Imagen Grafica - Colombres 1152, Córdoba"
              ></iframe>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  )
}

