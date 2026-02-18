export default function Services() {
  const services = [
    {
      title: 'Ploteo & Desploteo',
      description:
        'Servicios profesionales de ploteo y desploteo para todo tipo de aplicaciones. Ploteo vehicular, comercial e industrial con materiales de primera calidad.',
      tags: ['Ploteo', 'Desploteo', 'Ploteo vehicular'],
    },
    {
      title: 'Cartelería',
      description:
        'Cartelería industrial, comercial y personal. Diseñamos e instalamos carteles que comunican tu mensaje de forma efectiva y profesional.',
      tags: ['Cartelería industrial', 'Cartelería comercial', 'Cartelería personal'],
    },
    {
      title: 'Banners & Vinilos',
      description:
        'Diseño e impresión de banners, vinilos estándar, vinilos micro perforado y polarizado. Soluciones para interiores y exteriores con durabilidad garantizada.',
      tags: ['Banners', 'Vinilos', 'Vinilos micro perforado', 'Polarizado'],
    },
    {
      title: 'Lonas & Tensado',
      description:
        'Lonas de alta calidad para eventos, publicidad y protección. Servicio de tensado de lonas profesional para instalaciones perfectas y duraderas.',
      tags: ['Lonas', 'Tensado de lonas'],
    },
    {
      title: 'Esmerilados',
      description:
        'Aplicación de vinilos esmerilados para privacidad y diseño. Perfectos para vidrieras, oficinas y espacios que requieren elegancia y funcionalidad.',
      tags: ['Esmerilados', 'Microperforados'],
    },
    {
      title: 'Letras Corpóreas & Carteles',
      description:
        'Fabricación e instalación de letras corpóreas y carteles en diversos materiales. Soluciones personalizadas para destacar tu marca con calidad profesional.',
      tags: [
        'Letras corpóreas de chapa',
        'Acrílicos',
        'Carteles salientes',
        'Carteles backlight',
      ],
    },
  ]

  return (
    <section
      id="servicios"
      style={{
        padding: '3.2rem 0',
        background: 'radial-gradient(circle at center, #0a0a0a 0, #000000 100%)',
      }}
    >
      <div className="container">
        <h2
          className="section-title"
          style={{
            textAlign: 'center',
            marginBottom: '0.6rem',
            fontSize: '1.8rem',
            fontWeight: 700,
          }}
        >
          Servicios de ploteo e impresión
        </h2>
        <p
          className="section-subtitle"
          style={{
            textAlign: 'center',
            color: '#999999',
            fontSize: '1rem',
            marginBottom: '2rem',
          }}
        >
          Todo lo que necesitas para comunicar tu marca con claridad y estilo.
        </p>

        <div
          className="grid grid-3"
          style={{
            display: 'grid',
            gap: '1.8rem',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          }}
        >
          {services.map((service, index) => (
            <div
              key={index}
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
                {service.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    style={{
                      padding: '0.15rem 0.6rem',
                      borderRadius: '999px',
                      border: '1px solid rgba(0, 255, 0, 0.4)',
                      color: '#cccccc',
                      background: 'rgba(0, 255, 0, 0.05)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

