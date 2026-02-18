# Do Imagen Grafica - Landing Page

Landing page moderna para Do Imagen Grafica, desarrollada con Next.js y TypeScript.

## 🚀 Características

- **Next.js 14** con Page Router
- **TypeScript** para type safety
- **Diseño moderno** con paleta de colores personalizada (#00ff00, #000000, #ffffff)
- **Totalmente responsive** para todos los dispositivos
- **Componentes modulares** y reutilizables
- **Animaciones suaves** y efectos hover

## 🎨 Paleta de Colores

- **Acento principal**: #00ff00 (Verde neón)
- **Negro**: #000000
- **Blanco**: #ffffff
- **Grises**: Variaciones para textos y fondos

## 📦 Servicios Incluidos

- Ploteo y desploteo
- Ploteo vehicular
- Cartelería industrial, comercial y personal
- Diseño e impresión de banners
- Vinilos (estándar, micro perforado, polarizado)
- Lonas y tensado de lonas
- Esmerilados

## 🛠️ Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Ejecuta el servidor de desarrollo:
```bash
npm run dev
```

3. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura del Proyecto

```
.
├── pages/
│   ├── _app.tsx          # Configuración de la app
│   └── index.tsx         # Página principal
├── components/
│   ├── Header.tsx        # Navegación
│   ├── Hero.tsx          # Sección hero
│   ├── Services.tsx      # Servicios
│   ├── Portfolio.tsx     # Portafolio
│   ├── Testimonials.tsx  # Testimonios
│   ├── Contact.tsx       # Formulario de contacto
│   └── Footer.tsx        # Footer
├── styles/
│   └── globals.css       # Estilos globales
└── public/               # Archivos estáticos
```

## 🚀 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter

## 📝 Personalización

### Actualizar información de contacto

Edita el componente `Contact.tsx` para actualizar:
- Dirección
- Teléfono
- Email
- Horarios de atención

### Agregar proyectos al portafolio

Edita el array `projects` en `components/Portfolio.tsx`.

### Modificar servicios

Edita el array `services` en `components/Services.tsx`.

## 🌐 Despliegue

Puedes desplegar esta aplicación en:
- **Vercel** (recomendado para Next.js)
- **Netlify**
- **AWS Amplify**
- Cualquier plataforma que soporte Node.js

## 📄 Licencia

Este proyecto es privado y pertenece a Do Imagen Grafica.

