export const services = [
  {
    title: 'Vidrieras',
    description:
      'Servicios profesionales de ploteo y desploteo para todo tipo de aplicaciones. Ploteo vehicular, comercial e industrial con materiales de primera calidad.',
    tags: ['Vinilo', 'Microperforado', 'Esmerilado'],
  },
  {
    title: 'Cartelería',
    description:
      'Cartelería industrial, comercial y personal. Diseñamos e instalamos carteles que comunican tu mensaje de forma efectiva y profesional.',
    tags: ['Cartelería front', 'Cartelería back', 'Cerramientos'],
  },
  {
    title: 'Interiores',
    description:
      'Diseño e impresión de banners, vinilos estandar, vinilos micro perforado y polarizado. Soluciones para interiores y exteriores con durabilidad garantizada.',
    tags: ['Murales', 'Portabanners', 'Cuadros rígidos', 'Muebles'],
  },
  {
    title: 'Vehicular',
    description:
      'Aplicación de vinilos esmerilados para privacidad y diseño. Perfectos para vidrieras, oficinas y espacios que requieren elegancia y funcionalidad.',
    tags: ['Parcial & Total publicitario', 'Motos', 'Otros'],
  },
  {
    title: 'Señalética & Publicidad Estática',
    description:
      'Lonas de alta calidad para eventos, publicidad y protección. Servicio de tensado de lonas profesional para instalaciones perfectas y duraderas.',
    tags: ['Lonas', 'Tensado de lonas'],
  },
  {
    title: 'Productos & Servicios Gráficos',
    description:
      'Fabricación e instalación de letras corporeas y carteles en diversos materiales. Soluciones personalizadas para destacar tu marca con calidad profesional.',
    tags: ['Frente acrílico', 'Retroiluminadas', 'Acero inoxidable', 'Polifan', 'MDF'],
  },
] as const

export const slugifyTag = (tag: string) =>
  tag
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

export const serviceSlugs = services.flatMap((service) => service.tags.map(slugifyTag))
