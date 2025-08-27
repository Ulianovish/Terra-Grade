# Estructura de Datos - Sitio Web Terra Grade LLC

## 1. Datos de Servicios (data/services.js)

```javascript
export const services = [
  {
    id: 'grading',
    title: 'Nivelación de Terrenos',
    shortDescription: 'Preparamos su terreno con precisión profesional para cualquier proyecto de construcción.',
    description: 'Nuestros servicios de nivelación de terrenos preparan su propiedad para cualquier proyecto de construcción. Utilizamos equipos especializados y técnicas probadas para crear la base perfecta para su proyecto.',
    icon: 'heroicons:wrench-screwdriver',
    image: '/images/services/grading-800.jpg',
    alt: 'Servicios de Nivelación de Terrenos - Terra Grade LLC',
    href: '/services/grading',
    features: [
      'Evaluación topográfica del terreno',
      'Nivelación y compactación del suelo',
      'Drenaje y control de erosión',
      'Preparación para cimientos',
      'Corrección de pendientes'
    ],
    benefits: [
      'Base sólida para construcción',
      'Prevención de problemas de drenaje',
      'Cumplimiento de códigos locales',
      'Ahorro en costos futuros'
    ],
    process: [
      {
        step: 1,
        title: 'Evaluación del Sitio',
        description: 'Análisis completo del terreno y condiciones existentes'
      },
      {
        step: 2,
        title: 'Planificación',
        description: 'Desarrollo de plan de nivelación y especificaciones técnicas'
      },
      {
        step: 3,
        title: 'Ejecución',
        description: 'Nivelación profesional con equipos especializados'
      },
      {
        step: 4,
        title: 'Verificación',
        description: 'Control de calidad y verificación de especificaciones'
      }
    ]
  },
  {
    id: 'site-preparation',
    title: 'Preparación de Sitios',
    shortDescription: 'Transformamos terrenos en bruto en sitios listos para construcción con precisión y eficiencia.',
    description: 'Transformamos terrenos en bruto en sitios listos para construcción, manejando todos los aspectos de la preparación del terreno con precisión y eficiencia.',
    icon: 'heroicons:cog-6-tooth',
    image: '/images/services/site-preparation-800.jpg',
    alt: 'Servicios de Preparación de Sitios - Terra Grade LLC',
    href: '/services/site-preparation',
    features: [
      'Limpieza y despeje del terreno',
      'Excavación y movimiento de tierra',
      'Instalación de sistemas de drenaje',
      'Preparación de accesos',
      'Estabilización del suelo'
    ],
    benefits: [
      'Sitio listo para construcción',
      'Cumplimiento de regulaciones',
      'Optimización de costos',
      'Cronograma eficiente'
    ],
    process: [
      {
        step: 1,
        title: 'Inspección Inicial',
        description: 'Evaluación completa del terreno y requerimientos'
      },
      {
        step: 2,
        title: 'Permisos y Planificación',
        description: 'Obtención de permisos necesarios y planificación detallada'
      },
      {
        step: 3,
        title: 'Preparación',
        description: 'Limpieza, excavación y preparación del sitio'
      },
      {
        step: 4,
        title: 'Finalización',
        description: 'Inspección final y entrega del sitio preparado'
      }
    ]
  },
  {
    id: 'hardscape',
    title: 'Servicios Hardscape',
    shortDescription: 'Creamos espacios exteriores funcionales y hermosos que perduran en el tiempo.',
    description: 'Creamos espacios exteriores duraderos y atractivos que combinan funcionalidad con belleza estética. Nuestros servicios hardscape transforman su propiedad en un espacio de vida exterior excepcional.',
    icon: 'heroicons:building-office-2',
    image: '/images/services/hardscape-800.jpg',
    alt: 'Servicios de Paisajismo Hardscape - Terra Grade LLC',
    href: '/services/hardscape',
    features: [
      'Muros de contención',
      'Patios y terrazas',
      'Cocinas exteriores',
      'Caminos y senderos',
      'Áreas de entretenimiento'
    ],
    benefits: [
      'Aumento del valor de la propiedad',
      'Espacios funcionales al aire libre',
      'Durabilidad a largo plazo',
      'Diseño personalizado'
    ],
    process: [
      {
        step: 1,
        title: 'Consulta de Diseño',
        description: 'Discusión de ideas y evaluación del espacio disponible'
      },
      {
        step: 2,
        title: 'Diseño Detallado',
        description: 'Creación de planos y selección de materiales'
      },
      {
        step: 3,
        title: 'Construcción',
        description: 'Instalación profesional de elementos hardscape'
      },
      {
        step: 4,
        title: 'Acabados',
        description: 'Detalles finales y limpieza del área'
      }
    ]
  },
  {
    id: 'pavers',
    title: 'Pavimentación',
    shortDescription: 'Instalamos pavimentos de alta calidad que combinan durabilidad y estética.',
    description: 'Instalamos pavimentos de alta calidad que combinan durabilidad excepcional con diseño atractivo. Nuestros pavimentos están diseñados para resistir el clima de Florida y el uso intensivo.',
    icon: 'heroicons:squares-2x2',
    image: '/images/services/pavers-800.jpg',
    alt: 'Servicios de Pavimentación - Terra Grade LLC',
    href: '/services/pavers',
    features: [
      'Pavers de concreto',
      'Piedra natural',
      'Adoquines decorativos',
      'Pavimentos permeables',
      'Diseños personalizados'
    ],
    benefits: [
      'Resistencia al clima de Florida',
      'Variedad de diseños y colores',
      'Fácil mantenimiento',
      'Durabilidad excepcional'
    ],
    process: [
      {
        step: 1,
        title: 'Selección de Materiales',
        description: 'Elección de pavers y diseño del patrón'
      },
      {
        step: 2,
        title: 'Preparación de Base',
        description: 'Excavación y preparación de la base estructural'
      },
      {
        step: 3,
        title: 'Instalación',
        description: 'Colocación precisa de pavers según diseño'
      },
      {
        step: 4,
        title: 'Sellado y Acabado',
        description: 'Sellado de juntas y acabados protectores'
      }
    ]
  },
  {
    id: 'retaining-walls',
    title: 'Muros de Contención',
    shortDescription: 'Diseñamos e instalamos muros que resuelven problemas de erosión y añaden valor estético.',
    description: 'Diseñamos e instalamos muros de contención que no solo resuelven problemas de erosión y estabilidad, sino que también añaden valor estético a su propiedad.',
    icon: 'heroicons:rectangle-stack',
    image: '/images/services/retaining-walls-800.jpg',
    alt: 'Servicios de Muros de Contención - Terra Grade LLC',
    href: '/services/retaining-walls',
    features: [
      'Diseño estructural profesional',
      'Materiales de alta calidad',
      'Sistemas de drenaje integrados',
      'Acabados decorativos',
      'Garantía de estabilidad'
    ],
    benefits: [
      'Control de erosión efectivo',
      'Aprovechamiento de terrenos inclinados',
      'Mejora estética de la propiedad',
      'Solución duradera'
    ],
    process: [
      {
        step: 1,
        title: 'Análisis Estructural',
        description: 'Evaluación de cargas y diseño estructural'
      },
      {
        step: 2,
        title: 'Excavación',
        description: 'Preparación del área y excavación de cimientos'
      },
      {
        step: 3,
        title: 'Construcción',
        description: 'Instalación del muro con sistemas de drenaje'
      },
      {
        step: 4,
        title: 'Acabados',
        description: 'Aplicación de acabados y relleno posterior'
      }
    ]
  },
  {
    id: 'outdoor-kitchens',
    title: 'Cocinas Exteriores',
    shortDescription: 'Diseñamos y construimos cocinas exteriores completas perfectas para el clima de Florida.',
    description: 'Diseñamos y construimos cocinas exteriores completas que extienden su espacio de vida al aire libre, perfectas para el clima de Florida.',
    icon: 'heroicons:fire',
    image: '/images/services/outdoor-kitchens-800.jpg',
    alt: 'Servicios de Cocinas Exteriores - Terra Grade LLC',
    href: '/services/outdoor-kitchens',
    features: [
      'Áreas de preparación',
      'Instalación de parrillas',
      'Almacenamiento integrado',
      'Barras y áreas de comedor',
      'Iluminación y electricidad'
    ],
    benefits: [
      'Extensión del espacio de vida',
      'Perfecto para entretenimiento',
      'Aumento del valor de la propiedad',
      'Diseño personalizado'
    ],
    process: [
      {
        step: 1,
        title: 'Planificación',
        description: 'Diseño del layout y selección de equipos'
      },
      {
        step: 2,
        title: 'Infraestructura',
        description: 'Instalación de servicios (gas, electricidad, agua)'
      },
      {
        step: 3,
        title: 'Construcción',
        description: 'Construcción de estructuras y superficies'
      },
      {
        step: 4,
        title: 'Instalación de Equipos',
        description: 'Instalación de parrillas, electrodomésticos y acabados'
      }
    ]
  }
];

// Función para obtener un servicio por ID
export function getServiceById(id) {
  return services.find(service => service.id === id);
}

// Función para obtener servicios destacados
export function getFeaturedServices(count = 3) {
  return services.slice(0, count);
}
```

## 2. Datos de Proyectos (data/projects.js)

```javascript
export const projects = [
  {
    id: 'residential-patio-pavers',
    title: 'Patio Residencial con Pavers',
    category: 'hardscape',
    categories: ['hardscape', 'pavers'],
    description: 'Transformación completa de patio trasero con pavimentación decorativa y área de entretenimiento',
    longDescription: 'Este proyecto involucró la transformación completa de un patio trasero en Hilliard, FL. Instalamos pavers de concreto en un patrón herringbone, creamos áreas definidas para comedor y relajación, e integramos iluminación LED para uso nocturno.',
    location: 'Hilliard, FL',
    year: '2024',
    size: '800 sq ft',
    duration: '2 semanas',
    image: '/images/portfolio/residential-patio-1200.jpg',
    thumbnail: '/images/portfolio/residential-patio-400.jpg',
    gallery: [
      {
        src: '/images/portfolio/residential-patio-before-800.jpg',
        alt: 'Patio antes de la transformación',
        caption: 'Estado inicial del patio'
      },
      {
        src: '/images/portfolio/residential-patio-progress-800.jpg',
        alt: 'Proceso de instalación de pavers',
        caption: 'Instalación en progreso'
      },
      {
        src: '/images/portfolio/residential-patio-after-800.jpg',
        alt: 'Patio completado con pavers',
        caption: 'Resultado final'
      }
    ],
    services: ['pavers', 'hardscape'],
    materials: [
      'Pavers de concreto premium',
      'Arena de nivelación',
      'Geotextil',
      'Sellador de pavers'
    ],
    features: [
      'Patrón herringbone decorativo',
      'Bordes definidos con pavers contrastantes',
      'Sistema de drenaje integrado',
      'Preparación para iluminación LED'
    ]
  },
  {
    id: 'decorative-retaining-wall',
    title: 'Muro de Contención Decorativo',
    category: 'retaining-walls',
    categories: ['hardscape', 'retaining-walls'],
    description: 'Muro de contención estructural con acabado decorativo para control de erosión',
    longDescription: 'Construcción de un muro de contención de 4 pies de altura para resolver problemas de erosión en una propiedad con pendiente. El muro incluye sistema de drenaje posterior y acabado en piedra natural.',
    location: 'Jacksonville, FL',
    year: '2024',
    size: '120 ft lineales',
    duration: '1 semana',
    image: '/images/portfolio/retaining-wall-1200.jpg',
    thumbnail: '/images/portfolio/retaining-wall-400.jpg',
    gallery: [
      {
        src: '/images/portfolio/retaining-wall-excavation-800.jpg',
        alt: 'Excavación para muro de contención',
        caption: 'Preparación y excavación'
      },
      {
        src: '/images/portfolio/retaining-wall-construction-800.jpg',
        alt: 'Construcción del muro',
        caption: 'Proceso de construcción'
      },
      {
        src: '/images/portfolio/retaining-wall-finished-800.jpg',
        alt: 'Muro de contención terminado',
        caption: 'Muro completado'
      }
    ],
    services: ['retaining-walls', 'grading'],
    materials: [
      'Bloques de concreto estructural',
      'Piedra natural para acabado',
      'Grava para drenaje',
      'Geotextil'
    ],
    features: [
      'Diseño estructural certificado',
      'Sistema de drenaje posterior',
      'Acabado en piedra natural',
      'Integración con paisajismo existente'
    ]
  },
  {
    id: 'commercial-site-preparation',
    title: 'Preparación de Sitio Comercial',
    category: 'site-preparation',
    categories: ['grading', 'site-preparation'],
    description: 'Preparación completa de terreno para desarrollo comercial de 2 acres',
    longDescription: 'Proyecto de preparación de sitio para un desarrollo comercial en Fernandina Beach. Incluyó limpieza del terreno, nivelación, instalación de sistemas de drenaje y preparación de accesos.',
    location: 'Fernandina Beach, FL',
    year: '2024',
    size: '2 acres',
    duration: '3 semanas',
    image: '/images/portfolio/commercial-site-1200.jpg',
    thumbnail: '/images/portfolio/commercial-site-400.jpg',
    gallery: [
      {
        src: '/images/portfolio/commercial-site-before-800.jpg',
        alt: 'Terreno antes de preparación',
        caption: 'Estado inicial del terreno'
      },
      {
        src: '/images/portfolio/commercial-site-clearing-800.jpg',
        alt: 'Limpieza del terreno',
        caption: 'Proceso de limpieza'
      },
      {
        src: '/images/portfolio/commercial-site-grading-800.jpg',
        alt: 'Nivelación del terreno',
        caption: 'Nivelación en progreso'
      },
      {
        src: '/images/portfolio/commercial-site-finished-800.jpg',
        alt: 'Sitio preparado para construcción',
        caption: 'Sitio listo para construcción'
      }
    ],
    services: ['site-preparation', 'grading'],
    materials: [
      'Material de relleno certificado',
      'Tubería de drenaje',
      'Grava para base',
      'Geotextil'
    ],
    features: [
      'Nivelación de precisión',
      'Sistema de drenaje completo',
      'Accesos vehiculares',
      'Cumplimiento de códigos comerciales'
    ]
  },
  {
    id: 'outdoor-kitchen-installation',
    title: 'Cocina Exterior Completa',
    category: 'outdoor-kitchens',
    categories: ['hardscape', 'outdoor-kitchens'],
    description: 'Instalación de cocina exterior completa con parrilla, bar y área de comedor',
    longDescription: 'Diseño e instalación de una cocina exterior completa que incluye área de parrilla, bar con asientos, almacenamiento y área de preparación. Integrada con el paisajismo existente.',
    location: 'Yulee, FL',