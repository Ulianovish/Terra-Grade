import { defineField, defineType } from 'sanity'

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonios',
  type: 'document',
  fields: [
    defineField({
      name: 'clientName',
      title: 'Nombre del Cliente',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'clientTitle',
      title: 'Título/Posición del Cliente',
      type: 'string',
    }),
    defineField({
      name: 'company',
      title: 'Empresa',
      type: 'string',
    }),
    defineField({
      name: 'testimonialText',
      title: 'Testimonio',
      type: 'text',
      rows: 5,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'rating',
      title: 'Calificación',
      type: 'number',
      validation: (Rule) => Rule.required().min(1).max(5),
      options: {
        list: [
          { title: '1 Estrella', value: 1 },
          { title: '2 Estrellas', value: 2 },
          { title: '3 Estrellas', value: 3 },
          { title: '4 Estrellas', value: 4 },
          { title: '5 Estrellas', value: 5 },
        ],
      },
    }),
    defineField({
      name: 'clientPhoto',
      title: 'Foto del Cliente',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Texto Alternativo',
          validation: (Rule) => Rule.required(),
        },
      ],
    }),
    defineField({
      name: 'projectReference',
      title: 'Proyecto Relacionado',
      type: 'reference',
      to: [{ type: 'portfolioProject' }],
    }),
    defineField({
      name: 'serviceReference',
      title: 'Servicio Relacionado',
      type: 'reference',
      to: [{ type: 'service' }],
    }),
    defineField({
      name: 'location',
      title: 'Ubicación del Cliente',
      type: 'string',
    }),
    defineField({
      name: 'date',
      title: 'Fecha del Testimonio',
      type: 'date',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'isFeatured',
      title: 'Testimonio Destacado',
      type: 'boolean',
      initialValue: false,
      description: 'Los testimonios destacados aparecerán en la página principal',
    }),
    defineField({
      name: 'isVerified',
      title: 'Testimonio Verificado',
      type: 'boolean',
      initialValue: false,
      description: 'Marca si el testimonio ha sido verificado',
    }),
    defineField({
      name: 'order',
      title: 'Orden de Visualización',
      type: 'number',
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: 'isActive',
      title: 'Testimonio Activo',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'clientName',
      media: 'clientPhoto',
      subtitle: 'testimonialText',
      rating: 'rating',
    },
    prepare(selection) {
      const { title, subtitle, rating } = selection
      const stars = '★'.repeat(rating || 0)
      return {
        title,
        subtitle: `${stars} - ${subtitle?.substring(0, 60)}...`,
        media: selection.media,
      }
    },
  },
  orderings: [
    {
      title: 'Orden',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
    {
      title: 'Fecha',
      name: 'dateDesc',
      by: [{ field: 'date', direction: 'desc' }],
    },
    {
      title: 'Calificación',
      name: 'ratingDesc',
      by: [{ field: 'rating', direction: 'desc' }],
    },
  ],
})