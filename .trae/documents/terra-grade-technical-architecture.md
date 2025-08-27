# Documento de Arquitectura Técnica - Sitio Web Terra Grade LLC

## 1. Diseño de Arquitectura

```mermaid
graph TD
    A[Navegador del Usuario] --> B[Aplicación Astro Frontend]
    B --> C[Archivos Estáticos]
    B --> D[Imágenes Optimizadas]
    B --> E[Formulario de Contacto]
    E --> F[Servicio de Email]

    subgraph "Capa Frontend"
        B
        C
        D
    end

    subgraph "Servicios Externos"
        F
    end
```

## 2. Descripción de Tecnologías

* **Frontend**: Astro\@4 + TailwindCSS\@3 + TypeScript

* **Optimización de Imágenes**: @astrojs/image

* **SEO**: @astrojs/sitemap + meta tags optimizados

* **Formularios**: Netlify Forms o Formspree

* **Hosting**: Netlify o Vercel (recomendado para sitios estáticos)

## 3. Definiciones de Rutas

| Ruta       | Propósito                                                     |
| ---------- | ------------------------------------------------------------- |
| /          | Página de inicio, muestra hero section y resumen de servicios |
| /about     | Página acerca de nosotros, historia de la empresa y equipo    |
| /services  | Página de servicios, descripción detallada de ofertas         |
| /portfolio | Galería de proyectos y casos de estudio                       |
| /contact   | Página de contacto con formulario y información               |

## 4. Estructura de Archivos del Proyecto

```
terra-grade-website/
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── ServiceCard.astro
│   │   ├── ProjectGallery.astro
│   │   └── ContactForm.astro
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── services.astro
│   │   ├── portfolio.astro
│   │   └── contact.astro
│   ├── styles/
│   │   └── global.css
│   └── assets/
│       └── images/
├── public/
│   ├── favicon.ico
│   └── robots.txt
├── astro.config.mjs
├── tailwind.config.mjs
├── package.json
└── tsconfig.json
```

## 5. Configuración SEO

### 5.1 Meta Tags Principales

```typescript
interface SEOConfig {
  title: string;
  description: string;
  keywords: string[];
  ogImage: string;
  canonicalURL: string;
}

const seoConfig: SEOConfig = {
  title: "Terra Grade LLC - Servicios de Nivelación y Paisajismo en Florida",
  description: "Especialistas en nivelación de terrenos, preparación de sitios y servicios hardscape en Hilliard, FL. Más de 30 años de experiencia.",
  keywords: ["nivelación terrenos", "grading", "paisajismo", "hardscape", "muros contención", "pavers", "Florida", "Hilliard"],
  ogImage: "/images/terra-grade-og.jpg",
  canonicalURL: "https://terragrade.com"
};
```

### 5.2 Estructura de Datos Schema.org

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Terra Grade LLC",
  "description": "Servicios de nivelación de terrenos, preparación de sitios y paisajismo hardscape",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "4157 Charles Green Rd",
    "addressLocality": "Hilliard",
    "addressRegion": "FL",
    "postalCode": "32046",
    "addressCountry": "US"
  },
  "telephone": "+1-904-813-4719",
  "email": "terragradellc@gmail.com",
  "foundingDate": "2024",
  "serviceArea": "Florida",
  "services": ["Grading", "Site Preparation", "Hardscape Services", "Retaining Walls", "Pavers", "Outdoor Kitchens", "Patios"]
}
```

## 6. Optimización de Rendimiento

### 6.1 Estrategias de Optimización

* **Imágenes**: Formato WebP con fallback, lazy loading, responsive images

* **CSS**: TailwindCSS con purge activado para eliminar CSS no utilizado

* **JavaScript**: Mínimo JS del lado del cliente, hidratación parcial con Astro

* **Fonts**: Preload de fuentes críticas, font-display: swap

* **Compresión**: Gzip/Brotli habilitado en el servidor

### 6.2 Core Web Vitals Targets

* **LCP (Largest Contentful Paint)**: < 2.5s

* **FID (First Input Delay)**: < 100ms

* **CLS (Cumulative Layout Shift)**: < 0.1

## 7. Configuración de Formulario de Contacto

### 7.1 Campos del Formulario

```typescript
interface ContactForm {
  name: string;
  email: string;
  phone?: string;
  serviceType: 'grading' | 'hardscape' | 'site-preparation' | 'other';
  projectDescription: string;
  budget?: string;
  timeline?: string;
}
```

### 7.2 Validación

* Validación del lado del cliente con HTML5

* Validación de email con regex

* Campos requeridos: name, email, serviceType, projectDescription

* Protección anti-spam con honeypot

## 8. Configuración de Hosting y Deployment

### 8.1 Netlify (Recomendado)

```toml
# netlify.toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "18"

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

### 8.2 Variables de Entorno

```env
# .env
SITE_URL=https://terragrade.com
CONTACT_EMAIL=terragradellc@gmail.com
FORM_ENDPOINT=https://formspree.io/f/your-form-id
```

## 9. Análisis y Monitoreo

### 9.1 Google Analytics 4

* Configuración de eventos personalizados para formulario de contacto

* Seguimiento de conversiones (envío de formularios)

* Análisis de páginas más visitadas

### 9.2 Google Search Console

* Verificación de propiedad del sitio

* Envío de sitemap XML

* Monitoreo de errores de indexación

* Análisis de consultas de búsqueda

## 10. Mantenimiento y Actualizaciones

### 10.1 Actualizaciones de Contenido

* Adición regular de nuevos proyectos al portafolio

* Actualización de testimonios de clientes

* Mantenimiento de información de contacto actualizada

### 10.2 Actualizaciones Técnicas

* Actualizaciones mensuales de dependencias

* Monitoreo de Core Web Vitals

* Backup regular del contenido

* Renovación anual de certificados SSL (automático con Netlify/Vercel)

