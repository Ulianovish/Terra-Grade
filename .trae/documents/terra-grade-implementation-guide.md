# Guía de Implementación - Sitio Web Terra Grade LLC

## 1. Configuración del Proyecto Astro

### 1.1 Estructura de Directorios Recomendada

```
terra-grade-website/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── images/
│       ├── logo/
│       ├── hero/
│       ├── services/
│       ├── portfolio/
│       └── team/
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Header.astro
│   │   │   ├── Footer.astro
│   │   │   ├── Button.astro
│   │   │   ├── ServiceCard.astro
│   │   │   ├── ProjectCard.astro
│   │   │   ├── TestimonialCard.astro
│   │   │   └── ContactForm.astro
│   │   ├── home/
│   │   │   ├── Hero.astro
│   │   │   ├── FeaturedServices.astro
│   │   │   ├── WhyChooseUs.astro
│   │   │   ├── Testimonials.astro
│   │   │   └── CallToAction.astro
│   │   ├── about/
│   │   │   ├── AboutHero.astro
│   │   │   ├── CompanyHistory.astro
│   │   │   ├── MissionValues.astro
│   │   │   └── TeamSection.astro
│   │   ├── services/
│   │   │   ├── ServicesHero.astro
│   │   │   ├── ServiceDetail.astro
│   │   │   └── WorkProcess.astro
│   │   ├── portfolio/
│   │   │   ├── PortfolioHero.astro
│   │   │   ├── ProjectFilters.astro
│   │   │   └── ProjectGrid.astro
│   │   └── contact/
│   │       ├── ContactHero.astro
│   │       ├── ContactInfo.astro
│   │       └── ServiceArea.astro
│   ├── layouts/
│   │   ├── Layout.astro
│   │   └── ServiceLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── services/
│   │   │   ├── index.astro
│   │   │   ├── grading.astro
│   │   │   ├── site-preparation.astro
│   │   │   ├── hardscape.astro
│   │   │   ├── pavers.astro
│   │   │   ├── retaining-walls.astro
│   │   │   └── outdoor-kitchens.astro
│   │   ├── portfolio.astro
│   │   └── contact.astro
│   ├── styles/
│   │   ├── global.css
│   │   └── utilities.css
│   ├── scripts/
│   │   ├── navigation.js
│   │   ├── form-validation.js
│   │   └── portfolio-filter.js
│   ├── utils/
│   │   └── seo.js
│   └── data/
│       ├── services.js
│       ├── projects.js
│       └── testimonials.js
└── package.json
```

### 1.2 Configuración Inicial

#### Instalación de Astro

```bash
# Crear un nuevo proyecto Astro
npm create astro@latest terra-grade-website

# Navegar al directorio del proyecto
cd terra-grade-website

# Instalar dependencias
npm install
```

#### Configuración de astro.config.mjs

```javascript
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import image from '@astrojs/image';

export default defineConfig({
  site: 'https://terragradellc.com', // Reemplazar con el dominio real cuando esté disponible
  integrations: [
    tailwind(),
    sitemap(),
    image({
      serviceEntryPoint: '@astrojs/image/sharp'
    })
  ],
  vite: {
    ssr: {
      external: ['svgo']
    }
  }
});
```

#### Configuración de tailwind.config.cjs

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9f1',
          100: '#dcf0de',
          200: '#bae0be',
          300: '#8fc896',
          400: '#5eab68',
          500: '#3a8a45', // Primary Green
          600: '#2a6f34',
          700: '#245a2c',
          800: '#1f4726',
          900: '#1b3c22',
          950: '#0c2111',
        },
        secondary: {
          50: '#f6f7f9',
          100: '#eceef2',
          200: '#d5dae2',
          300: '#b3bbc9',
          400: '#8a96ab',
          500: '#6d7991',
          600: '#5e6472', // Secondary Gray
          700: '#4d5260',
          800: '#424651',
          900: '#383c45',
          950: '#24262d',
        },
        accent: {
          50: '#fff8ed',
          100: '#ffefd4',
          200: '#ffdca8',
          300: '#ffc470',
          400: '#ffa337', // Accent Orange
          500: '#ff8800',
          600: '#e46a00',
          700: '#bd4c02',
          800: '#983c0a',
          900: '#7c330d',
          950: '#431805',
        },
        earth: {
          50: '#f7f6ef',
          100: '#eae7d5',
          200: '#d8d2b0',
          300: '#c4b985',
          400: '#b5a665', // Earth Tone
          500: '#a08c4e',
          600: '#8a7441',
          700: '#6f5c37',
          800: '#5c4c32',
          900: '#4e402d',
          950: '#2b2316',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'custom': '0 4px 20px -2px rgba(0, 0, 0, 0.1)',
      },
      borderRadius: {
        'custom': '0.5rem',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};
```

### 1.3 Dependencias Recomendadas

```bash
# Instalar dependencias de desarrollo
npm install -D tailwindcss @tailwindcss/forms @tailwindcss/typography postcss autoprefixer

# Instalar integraciones de Astro
npm install @astrojs/tailwind @astrojs/image @astrojs/sitemap sharp

# Instalar dependencias adicionales
npm install astro-seo astro-icon photoswipe swiper
```

## 2. Implementación de Componentes Clave

### 2.1 Layout Base (Layout.astro)

```astro
---
import { SEO } from 'astro-seo';
import Header from '../components/common/Header.astro';
import Footer from '../components/common/Footer.astro';
import '../styles/global.css';

export interface Props {
  title: string;
  description: string;
  image?: string;
}

const { title, description, image = '/images/og-image.jpg' } = Astro.props;

const canonicalURL = new URL(Astro.url.pathname, Astro.site);
---

<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="generator" content={Astro.generator} />
    <link rel="canonical" href={canonicalURL} />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@500;600;700;800&display=swap"
      rel="stylesheet"
    />
    
    <SEO
      title={`${title} | Terra Grade LLC - Servicios de Nivelación y Hardscape`}
      description={description}
      openGraph={{
        basic: {
          title: `${title} | Terra Grade LLC`,
          type: 'website',
          image,
        },
        image: {
          alt: 'Terra Grade LLC - Servicios de Nivelación y Hardscape',
        },
      }}
      twitter={{
        card: 'summary_large_image',
      }}
      extend={{
        meta: [
          { name: 'twitter:image', content: image },
          { name: 'twitter:title', content: `${title} | Terra Grade LLC` },
          { name: 'twitter:description', content: description },
        ],
      }}
    />
    
    <!-- Structured Data for Local Business -->
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Terra Grade LLC",
        "image": "https://terragradellc.com/images/logo.png",
        "@id": "https://terragradellc.com",
        "url": "https://terragradellc.com",
        "telephone": "(904) 813-4719",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "4157 Charles Green Rd",
          "addressLocality": "Hilliard",
          "addressRegion": "FL",
          "postalCode": "32046",
          "addressCountry": "US"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 30.6868,
          "longitude": -81.9179
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday"
            ],
            "opens": "07:00",
            "closes": "18:00"
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": "Saturday",
            "opens": "08:00",
            "closes": "16:00"
          }
        ],
        "sameAs": [
          "https://facebook.com/terragradellc",
          "https://instagram.com/terragradellc"
        ]
      }
    </script>
  </head>
  <body class="flex flex-col min-h-screen bg-white">
    <Header />
    <main class="flex-grow">
      <slot />
    </main>
    <Footer />
    <script>
      // Importar scripts globales aquí
      import "../scripts/navigation.js";
    </script>
  </body>
</html>
```

### 2.2 Componente Header (Header.astro)

```astro
---
const navItems = [
  { text: 'Inicio', href: '/' },
  { text: 'Acerca de', href: '/about' },
  { text: 'Servicios', href: '/services' },
  { text: 'Portafolio', href: '/portfolio' },
  { text: 'Contacto', href: '/contact' },
];

const currentPath = Astro.url.pathname;
---

<header class="sticky top-0 z-50 w-full bg-white shadow-md transition-all duration-200">
  <div class="container mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between items-center py-4">
      <!-- Logo -->
      <a href="/" class="flex items-center space-x-2">
        <img src="/images/logo/terra-grade-logo.svg" alt="Terra Grade LLC" class="h-10 w-auto" />
        <span class="text-xl font-display font-bold text-primary-600">Terra Grade</span>
      </a>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex space-x-8">
        {navItems.map((item) => (
          <a
            href={item.href}
            class={`text-base font-medium transition-colors duration-200 hover:text-primary-500 ${currentPath === item.href ? 'text-primary-600' : 'text-secondary-700'}`}
          >
            {item.text}
          </a>
        ))}
      </nav>

      <!-- CTA Button -->
      <div class="hidden md:block">
        <a
          href="/contact"
          class="inline-flex items-center justify-center px-5 py-2.5 text-base font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-md shadow-sm transition-colors duration-200"
        >
          Solicitar Cotización
        </a>
      </div>

      <!-- Mobile Menu Button -->
      <button
        id="mobile-menu-button"
        class="md:hidden inline-flex items-center justify-center p-2 rounded-md text-secondary-600 hover:text-secondary-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
        aria-expanded="false"
      >
        <span class="sr-only">Abrir menú principal</span>
        <!-- Icon when menu is closed -->
        <svg
          id="menu-closed-icon"
          class="block h-6 w-6"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <!-- Icon when menu is open -->
        <svg
          id="menu-open-icon"
          class="hidden h-6 w-6"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Mobile Menu -->
    <div id="mobile-menu" class="hidden md:hidden pb-4">
      <div class="flex flex-col space-y-4 pt-2 pb-3">
        {navItems.map((item) => (
          <a
            href={item.href}
            class={`px-3 py-2 text-base font-medium rounded-md ${currentPath === item.href ? 'bg-primary-50 text-primary-600' : 'text-secondary-700 hover:bg-gray-50 hover:text-primary-500'}`}
          >
            {item.text}
          </a>
        ))}
        <a
          href="/contact"
          class="mt-2 w-full inline-flex items-center justify-center px-4 py-2.5 text-base font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-md shadow-sm transition-colors duration-200"
        >
          Solicitar Cotización
        </a>
      </div>
    </div>
  </div>
</header>
```

### 2.3 Componente Hero (Hero.astro)

```astro
---
import Button from '../common/Button.astro';
---

<section class="relative bg-gradient-to-r from-secondary-900 to-secondary-800 overflow-hidden">
  <!-- Background Image with Overlay -->
  <div class="absolute inset-0 z-0">
    <img
      src="/images/hero/hero-bg.jpg"
      alt="Terra Grade - Servicios de Nivelación y Hardscape"
      class="w-full h-full object-cover object-center"
    />
    <div class="absolute inset-0 bg-secondary-900/70"></div>
  </div>
  
  <!-- Content -->
  <div class="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
    <div class="max-w-3xl">
      <h1 class="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-6">
        Transformamos Terrenos en Espacios Extraordinarios
      </h1>
      <p class="text-xl text-white/90 mb-8 max-w-2xl">
        Especialistas en nivelación, preparación de sitios y servicios de paisajismo hardscape en Hilliard, Florida. Más de 30 años de experiencia transformando propiedades.
      </p>
      <div class="flex flex-col sm:flex-row gap-4">
        <Button href="/services" variant="primary" size="lg">
          Nuestros Servicios
        </Button>
        <Button href="/contact" variant="secondary" size="lg">
          Solicitar Cotización Gratuita
        </Button>
      </div>
    </div>
  </div>
</section>
```

### 2.4 Componente Button (Button.astro)

```astro
---
export interface Props {
  href: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  class?: string;
  fullWidth?: boolean;
}

const {
  href,
  variant = 'primary',
  size = 'md',
  class: className = '',
  fullWidth = false,
  ...rest
} = Astro.props;

const variants = {
  primary: 'bg-primary-600 hover:bg-primary-700 text-white shadow-sm',
  secondary: 'bg-secondary-600 hover:bg-secondary-700 text-white shadow-sm',
  outline: 'bg-transparent hover:bg-gray-50 text-primary-600 border border-primary-600',
  accent: 'bg-accent-500 hover:bg-accent-600 text-white shadow-sm',
};

const sizes = {
  sm: 'text-sm px-3 py-1.5',
  md: 'text-base px-4 py-2',
  lg: 'text-lg px-6 py-3',
};

const classes = [
  'inline-flex items-center justify-center font-medium rounded-md transition-colors duration-200',
  variants[variant],
  sizes[size],
  fullWidth ? 'w-full' : '',
  className,
];
---

<a href={href} class:list={classes} {...rest}>
  <slot />
</a>
```

### 2.5 Componente ServiceCard (ServiceCard.astro)

```astro
---
import { Icon } from 'astro-icon';

export interface Props {
  title: string;
  description: string;
  icon: string;
  href: string;
  class?: string;
}

const { title, description, icon, href, class: className = '' } = Astro.props;
---

<div class={`bg-white rounded-lg shadow-custom overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${className}`}>
  <div class="p-6">
    <div class="w-14 h-14 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mb-4">
      <Icon name={icon} class="w-7 h-7" />
    </div>
    <h3 class="text-xl font-display font-semibold text-secondary-800 mb-3">{title}</h3>
    <p class="text-secondary-600 mb-4">{description}</p>
    <a
      href={href}
      class="inline-flex items-center text-primary-600 font-medium hover:text-primary-700 transition-colors duration-200"
    >
      Ver más
      <Icon name="heroicons:arrow-right" class="w-5 h-5 ml-1" />
    </a>
  </div>
</div>
```

### 2.6 Componente ContactForm (ContactForm.astro)

```astro
---
// Define los tipos de servicios disponibles
const serviceTypes = [
  { value: 'grading', label: 'Nivelación de Terrenos' },
  { value: 'site-preparation', label: 'Preparación de Sitios' },
  { value: 'hardscape', label: 'Servicios Hardscape' },
  { value: 'pavers', label: 'Pavimentación' },
  { value: 'retaining-walls', label: 'Muros de Contención' },
  { value: 'outdoor-kitchens', label: 'Cocinas Exteriores' },
  { value: 'other', label: 'Otro' },
];

// Define los rangos de presupuesto
const budgetRanges = [
  { value: 'under-5k', label: 'Menos de $5,000' },
  { value: '5k-15k', label: '$5,000 - $15,000' },
  { value: '15k-30k', label: '$15,000 - $30,000' },
  { value: '30k-50k', label: '$30,000 - $50,000' },
  { value: 'over-50k', label: 'Más de $50,000' },
];

// Define las opciones de cronograma
const timelineOptions = [
  { value: 'asap', label: 'Lo antes posible' },
  { value: '30-days', label: 'Próximos 30 días' },
  { value: '3-months', label: 'Próximos 3 meses' },
  { value: '6-months', label: 'Próximos 6 meses' },
  { value: 'flexible', label: 'Flexible' },
];
---

<div class="bg-white rounded-lg shadow-custom p-6 md:p-8">
  <h3 class="text-2xl font-display font-semibold text-secondary-800 mb-6">Solicite Su Cotización Gratuita</h3>
  
  <form id="contact-form" class="space-y-6">
    <!-- Información Personal -->
    <div class="space-y-4">
      <h4 class="text-lg font-medium text-secondary-700">Información Personal</h4>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <!-- Nombre Completo -->
        <div>
          <label for="fullName" class="block text-sm font-medium text-secondary-700 mb-1">Nombre Completo *</label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
        
        <!-- Email -->
        <div>
          <label for="email" class="block text-sm font-medium text-secondary-700 mb-1">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
      </div>
      
      <!-- Teléfono -->
      <div>
        <label for="phone" class="block text-sm font-medium text-secondary-700 mb-1">Teléfono</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
        />
      </div>
    </div>
    
    <!-- Información del Proyecto -->
    <div class="space-y-4">
      <h4 class="text-lg font-medium text-secondary-700">Información del Proyecto</h4>
      
      <!-- Tipo de Servicio -->
      <div>
        <label for="serviceType" class="block text-sm font-medium text-secondary-700 mb-1">Tipo de Servicio *</label>
        <select
          id="serviceType"
          name="serviceType"
          required
          class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
        >
          <option value="" disabled selected>Seleccione un servicio</option>
          {serviceTypes.map((service) => (
            <option value={service.value}>{service.label}</option>
          ))}
        </select>
      </div>
      
      <!-- Descripción del Proyecto -->
      <div>
        <label for="projectDescription" class="block text-sm font-medium text-secondary-700 mb-1">Descripción del Proyecto *</label>
        <textarea
          id="projectDescription"
          name="projectDescription"
          rows="4"
          required
          class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
        ></textarea>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <!-- Presupuesto Estimado -->
        <div>
          <label for="budget" class="block text-sm font-medium text-secondary-700 mb-1">Presupuesto Estimado</label>
          <select
            id="budget"
            name="budget"
            class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="" disabled selected>Seleccione un rango</option>
            {budgetRanges.map((budget) => (
              <option value={budget.value}>{budget.label}</option>
            ))}
          </select>
        </div>
        
        <!-- Cronograma Deseado -->
        <div>
          <label for="timeline" class="block text-sm font-medium text-secondary-700 mb-1">Cronograma Deseado</label>
          <select
            id="timeline"
            name="timeline"
            class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="" disabled selected>Seleccione una opción</option>
            {timelineOptions.map((timeline) => (
              <option value={timeline.value}>{timeline.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
    
    <!-- Botón de Envío -->
    <div>
      <button
        type="submit"
        class="w-full px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-md shadow-sm transition-colors duration-200"
      >
        Enviar Solicitud
      </button>
    </div>
    
    <!-- Mensaje de Estado -->
    <div id="form-status" class="hidden mt-4 p-4 rounded-md">
      <p id="form-status-message"></p>
    </div>
  </form>
</div>

<script>
  // Script para manejar el envío del formulario
  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const formStatusMessage = document.getElementById('form-status-message');
    
    if (form && formStatus && formStatusMessage) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Aquí normalmente enviarías los datos a un endpoint de backend
        // Para este ejemplo, simularemos un envío exitoso
        
        try {
          // Simulación de envío (reemplazar con código real de envío)
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          // Mostrar mensaje de éxito
          formStatus.classList.remove('hidden', 'bg-red-100');
          formStatus.classList.add('bg-green-100');
          formStatusMessage.textContent = '¡Gracias por su interés! Nos pondremos en contacto con usted dentro de 24 horas para discutir su proyecto.';
          
          // Resetear el formulario
          form.reset();
        } catch (error) {
          // Mostrar mensaje de error
          formStatus.classList.remove('hidden', 'bg-green-100');
          formStatus.classList.add('bg-red-100');
          formStatusMessage.textContent = 'Hubo un error al enviar su solicitud. Por favor, inténtelo de nuevo o contáctenos directamente por teléfono.';
        }
      });
    }
  });
</script>
```

## 3. Implementación de Páginas Principales

### 3.1 Página de Inicio (index.astro)

```astro
---
import Layout from '../layouts/Layout.astro';
import Hero from '../components/home/Hero.astro';
import FeaturedServices from '../components/home/FeaturedServices.astro';
import WhyChooseUs from '../components/home/WhyChooseUs.astro';
import Testimonials from '../components/home/Testimonials.astro';
import CallToAction from '../components/home/CallToAction.astro';

const metaDescription = "Terra Grade LLC - Especialistas en nivelación de terrenos, preparación de sitios y servicios hardscape en Hilliard, FL. Más de 30 años de experiencia. Cotización gratuita.";
---

<Layout title="Inicio" description={metaDescription}>
  <Hero />
  <FeaturedServices />
  <WhyChooseUs />
  <Testimonials />
  <CallToAction />
</Layout>
```

### 3.2 Página de Servicios (services/index.astro)

```astro
---
import Layout from '../../layouts/Layout.astro';
import ServicesHero from '../../components/services/ServicesHero.astro';
import ServiceDetail from '../../components/services/ServiceDetail.astro';
import WorkProcess from '../../components/services/WorkProcess.astro';
import CallToAction from '../../components/home/CallToAction.astro';

// Datos de servicios
import { services } from '../../data/services';

const metaDescription = "Servicios profesionales de nivelación, preparación de sitios, hardscape, pavimentación y muros de contención en Florida. Terra Grade LLC.";
---

<Layout title="Nuestros Servicios" description={metaDescription}>
  <ServicesHero />
  
  <section class="py-16 md:py-24 bg-gray-50">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl mx-auto text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-display font-bold text-secondary-800 mb-4">Soluciones Completas para su Propiedad</h2>
        <p class="text-lg text-secondary-600">Ofrecemos una gama completa de servicios para transformar su terreno y crear espacios exteriores excepcionales.</p>
      </div>
      
      <div class="space-y-16 md:space-y-24">
        {services.map((service, index) => (
          <ServiceDetail
            title={service.title}
            description={service.description}
            features={service.features}
            image={service.image}
            alt={service.alt}
            href={service.href}
            reverse={index % 2 !== 0}
          />
        ))}
      </div>
    </div>
  </section>
  
  <WorkProcess />
  <CallToAction />
</Layout>
```

### 3.3 Página de Contacto (contact.astro)

```astro
---
import Layout from '../layouts/Layout.astro';
import ContactHero from '../components/contact/ContactHero.astro';
import ContactInfo from '../components/contact/ContactInfo.astro';
import ContactForm from '../components/common/ContactForm.astro';
import ServiceArea from '../components/contact/ServiceArea.astro';
import { Icon } from 'astro-icon';

const metaDescription = "Contacte Terra Grade LLC para servicios de nivelación y hardscape en Florida. Consulta gratuita. (904) 813-4719. Hilliard, FL.";
---

<Layout title="Contacto" description={metaDescription}>
  <ContactHero />
  
  <section class="py-16 md:py-24 bg-white">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        <!-- Información de Contacto -->
        <div>
          <h2 class="text-3xl font-display font-bold text-secondary-800 mb-6">Estamos Aquí para Ayudarle</h2>
          <p class="text-lg text-secondary-600 mb-8">¿Tiene preguntas sobre nuestros servicios o desea programar una consulta? Contáctenos hoy mismo y estaremos encantados de ayudarle con su proyecto.</p>
          
          <div class="space-y-6 mb-8">
            <!-- Dirección -->
            <div class="flex items-start">
              <div class="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                <Icon name="heroicons:map-pin" class="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h3 class="text-lg font-medium text-secondary-800 mb-1">Dirección</h3>
                <p class="text-secondary-600">
                  Terra Grade LLC<br />
                  4157 Charles Green Rd<br />
                  Hilliard, FL 32046
                </p>
              </div>
            </div>
            
            <!-- Teléfono -->
            <div class="flex items-start">
              <div class="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                <Icon name="heroicons:phone" class="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h3 class="text-lg font-medium text-secondary-800 mb-1">Teléfono</h3>
                <p class="text-secondary-600">
                  <a href="tel:9048134719" class="hover:text-primary-600 transition-colors">(904) 813-4719</a>
                </p>
              </div>
            </div>
            
            <!-- Email -->
            <div class="flex items-start">
              <div class="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                <Icon name="heroicons:envelope" class="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h3 class="text-lg font-medium text-secondary-800 mb-1">Email</h3>
                <p class="text-secondary-600">
                  <a href="mailto:terragradellc@gmail.com" class="hover:text-primary-600 transition-colors">terragradellc@gmail.com</a>
                </p>
              </div>
            </div>
            
            <!-- Horarios -->
            <div class="flex items-start">
              <div class="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                <Icon name="heroicons:clock" class="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h3 class="text-lg font-medium text-secondary-800 mb-1">Horarios de Atención</h3>
                <p class="text-secondary-600">
                  Lunes a Viernes: 7:00 AM - 6:00 PM<br />
                  Sábados: 8:00 AM - 4:00 PM<br />
                  Domingos: Cerrado
                </p>
              </div>
            </div>
          </div>
          
          <ServiceArea />
        </div>
        
        <!-- Formulario de Contacto -->
        <div>
          <ContactForm />
        </div>
      </div>
    </div>
  </section>
</Layout>
```

## 4. Optimización de Imágenes

### 4.1 Componente de Imagen Optimizada (OptimizedImage.astro)

```astro
---
import { Picture } from '@astrojs/image/components';

export interface Props {
  src: string;
  alt: string;
  widths?: number[];
  sizes?: string;
  aspectRatio?: number;
  fit?: 'cover' | 'contain' | 'fill';
  position?: 'center' | 'top' | 'bottom' | 'left' | 'right';
  formats?: Array<'avif' | 'webp' | 'jpeg' | 'jpg' | 'png' | 'gif'>;
  class?: string;
}

const {
  src,
  alt,
  widths = [400, 800, 1200],
  sizes = '(min-width: 1024px) 1024px, 100vw',
  aspectRatio,
  fit = 'cover',
  position = 'center',
  formats = ['webp', 'avif', 'jpg'],
  class: className = '',
} = Astro.props;
---

<Picture
  src={src}
  alt={alt}
  widths={widths}
  sizes={sizes}
  aspectRatio={aspectRatio}
  fit={fit}
  position={position}
  formats={formats}
  class={className}
/>
```

### 4.2 Uso de Imágenes Optimizadas

```astro
---
import OptimizedImage from '../components/common/OptimizedImage.astro';
---

<div class="relative overflow-hidden rounded-lg">
  <OptimizedImage
    src="/images/services/grading.jpg"
    alt="Servicios de Nivelación de Terrenos"
    aspectRatio={16/9}
    class="w-full h-full object-cover"
  />
</div>
```

## 5. Configuración de SEO

### 5.1 Archivo robots.txt

```
# robots.txt para Terra Grade LLC
User-agent: *
Allow: /

Sitemap: https://terragradellc.com/sitemap-index.xml
```

### 5.2 Configuración de Sitemap

El sitemap se generará automáticamente con la integración `@astrojs/sitemap` configurada en `astro.config.mjs`.

### 5.3 Utilidad para SEO (utils/seo.js)

```javascript
/**
 * Genera metadatos estructurados para Schema.org
 * @param {Object} options - Opciones para los metadatos
 * @returns {Object} - Objeto de metadatos estructurados
 */
export function generateLocalBusinessSchema(options = {}) {
  const defaults = {
    name: 'Terra Grade LLC',
    image: 'https://terragradellc.com/images/logo.png',
    url: 'https://terragradellc.com',
    telephone: '(904) 813-4719',
    address: {
      streetAddress: '4157 Charles Green Rd',
      addressLocality: 'Hilliard',
      addressRegion: 'FL',
      postalCode: '32046',
      addressCountry: 'US'
    },
    geo: {
      latitude: 30.6868,
      longitude: -81.9179
    },
    openingHours: [
      {
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '07:00',
        closes: '18:00'
      },
      {
        days: ['Saturday'],
        opens: '08:00',
        closes: '16:00'
      }
    ],
    sameAs: [
      'https://facebook.com/terragradellc',
      'https://instagram.com/terragradellc'
    ]
  };

  const config = { ...defaults, ...options };
  
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    'name': config.name,
    'image': config.image,
    '@id': config.url,
    'url': config.url,
    'telephone': config.telephone,
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': config.address.streetAddress,
      'addressLocality': config.address.addressLocality,
      'addressRegion': config.address.addressRegion,
      'postalCode': config.address.postalCode,
      'addressCountry': config.address.addressCountry
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': config.geo.latitude,
      'longitude': config.geo.longitude
    },
    'openingHoursSpecification': config.openingHours.map(hours => ({
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': hours.days,
      'opens': hours.opens,
      'closes': hours.closes
    })),
    'sameAs': config.sameAs
  };
}

/**
 * Genera metadatos para servicios específicos
 * @param {Object} options - Opciones para los metadatos de servicio
 * @returns {Object} - Objeto de metadatos estructurados para servicio
 */
export function generateServiceSchema(options = {}) {
  const defaults = {
    name: 'Nivelación de Terrenos',
    description: 'Servicios profesionales de nivelación de terrenos en Florida',
    provider: 'Terra Grade LLC',
    url: 'https://terragradellc.com/services/grading',
    image: 'https://terragradellc.com/images/services/grading.jpg',
    areaServed: ['Hilliard', 'Jacksonville', 'Nassau County', 'Duval County']
  };

  const config = { ...defaults, ...options };
  
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'name': config.name,
    'description': config.description,
    'provider': {
      '@type': 'LocalBusiness',
      'name': config.provider
    },
    'url': config.url,
    'image': config.image,
    'areaServed': config.areaServed.map(area => ({
      '@type': 'City',
      'name': area
    }))
  };
}
```

## 6. Configuración de Despliegue

### 6.1 Configuración para Netlify (netlify.toml)

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Content-Security-Policy = "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: https://www.google-analytics.com; font-src 'self' https://fonts.gstatic.com; connect-src 'self' https://www.google-analytics.com;"

[[headers]]
  for = "/*.js"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*.css"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/images/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

### 6.2 Configuración para Vercel (vercel.json)

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" },
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }
      ]
    },
    {
      "source": "/assets/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    },
    {
      "source": "/images/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    }
  ]
}
```

## 7. Procesamiento de Imágenes

### 7.1 Script para Procesar Imágenes (scripts/process-images.js)

```javascript
/**
 * Este script procesa las imágenes del sitio web para optimizarlas
 * Requiere sharp y fs-extra instalados
 * npm install sharp fs-extra
 */

const sharp = require('sharp');
const fs = require('fs-extra');
const path = require('path');

// Directorios
const sourceDir = path.join(__dirname, '../raw-images');
const outputDir = path.join(__dirname, '../public/images');

// Asegurarse de que el directorio de salida existe
fs.ensureDirSync(outputDir);

// Configuraciones para diferentes tipos de imágenes
const imageConfigs = {
  hero: {
    sizes: [1920, 1280, 640],
    quality: 80,
    format: 'jpg'
  },
  services: {
    sizes: [800, 600, 400],
    quality: 80,
    format: 'jpg'
  },
  portfolio: {
    sizes: [1200, 800, 400],
    quality: 85,
    format: 'jpg'
  },
  team: {
    sizes: [400, 200],
    quality: 85,
    format: 'jpg'
  },
  logo: {
    sizes: [200, 100],
    quality: 90,
    format: 'png'
  }
};

// Procesar imágenes por categoría
async function processImages() {
  try {
    // Leer directorios de categorías
    const categories = await fs.readdir(sourceDir);
    
    for (const category of categories) {
      const categoryPath = path.join(sourceDir, category);
      const categoryStats = await fs.stat(categoryPath);
      
      // Saltar si no es un directorio
      if (!categoryStats.isDirectory()) continue;
      
      // Crear directorio de salida para la categoría
      const outputCategoryDir = path.join(outputDir, category);
      await fs.ensureDir(outputCategoryDir);
      
      // Obtener configuración para esta categoría
      const config = imageConfigs[category] || imageConfigs.services; // Default a services config
      
      // Leer imágenes en la categoría
      const images = await fs.readdir(categoryPath);
      
      for (const image of images) {
        const imagePath = path.join(categoryPath, image);
        const imageStats = await fs.stat(imagePath);
        
        // Saltar si no es un archivo
        if (!imageStats.isFile()) continue;
        
        // Procesar imagen en diferentes tamaños
        for (const size of config.sizes) {
          const outputFilename = path.parse(image).name + `-${size}.` + config.format;
          const outputPath = path.join(outputCategoryDir, outputFilename);
          
          await sharp(imagePath)
            .resize(size)
            .toFormat(config.format, { quality: config.quality })
            .toFile(outputPath);
          
          console.log(`Processed: ${outputPath}`);
        }
        
        // Generar WebP para cada tamaño
        for (const size of config.sizes) {
          const outputFilename = path.parse(image).name + `-${size}.webp`;
          const outputPath = path.join(outputCategoryDir, outputFilename);
          
          await sharp(imagePath)
            .resize(size)
            .toFormat('webp', { quality: config.quality })
            .toFile(outputPath);
          
          console.log(`Processed WebP: ${outputPath}`);
        }
      }
    }
    
    console.log('Image processing completed successfully!');
  } catch (error) {
    console.error('Error processing images:', error);
  }
}

processImages();
```

## 8. Consideraciones Adicionales

### 8.1 Análisis y Seguimiento

#### Google Analytics 4

Agregar el siguiente script en el componente Layout.astro para implementar Google Analytics 4:

```html
<!-- Google Analytics 4 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX'); // Reemplazar con el ID real de GA4
</script>
```

#### Google Search Console

Agregar la etiqueta de verificación en el head del componente Layout.astro:

```html
<meta name="google-site-verification" content="XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX" />
```

### 8.2 Mantenimiento y Actualizaciones

1. **Actualización de Contenido**: Crear un proceso para actualizar regularmente el portafolio con nuevos proyectos y testimonios.

2. **Actualizaciones de Dependencias**: Establecer un cronograma para revisar y actualizar las dependencias del proyecto para mantener la seguridad y el rendimiento.

3. **Monitoreo de Rendimiento**: Implementar herramientas como Lighthouse o WebPageTest para monitorear regularmente el rendimiento del sitio.

4. **Copias de Seguridad**: Configurar copias de seguridad automáticas del código y contenido del sitio.

5. **Revisión de SEO**: Programar revisiones trimestrales de SEO para asegurar que el sitio mantiene un buen posicionamiento en los motores de búsqueda.

### 8.3 Recursos Adicionales

* **Documentación de Astro**: <https://docs.astro.build>

* **Documentación de TailwindCSS**: <https://tailwindcss.com/docs>

* **Optimización de Imágenes**: <https://docs.astro.build/en/guides/images/>

* **Guía de SEO para Astro**: <https://docs.astro.build/en/guides/seo/>

