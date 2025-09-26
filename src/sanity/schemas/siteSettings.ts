import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Configuración del Sitio',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título del Sitio',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Descripción del Sitio',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(160),
      description: 'Descripción para SEO (máximo 160 caracteres)',
    }),
    defineField({
      name: 'keywords',
      title: 'Palabras Clave',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Palabras clave para SEO',
    }),
    defineField({
      name: 'siteUrl',
      title: 'URL del Sitio',
      type: 'url',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'favicon',
      title: 'Favicon',
      type: 'image',
      options: {
        accept: '.ico,.png',
      },
    }),
    defineField({
      name: 'ogImage',
      title: 'Imagen para Redes Sociales (Open Graph)',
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
      description: 'Imagen que aparece cuando se comparte el sitio en redes sociales',
    }),
    defineField({
      name: 'headerSettings',
      title: 'Configuración del Header',
      type: 'object',
      fields: [
        {
          name: 'showContactInfo',
          title: 'Mostrar Información de Contacto',
          type: 'boolean',
          initialValue: true,
        },
        {
          name: 'ctaButton',
          title: 'Botón de Llamada a la Acción',
          type: 'object',
          fields: [
            {
              name: 'text',
              title: 'Texto del Botón',
              type: 'string',
            },
            {
              name: 'link',
              title: 'Enlace',
              type: 'string',
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'footerSettings',
      title: 'Configuración del Footer',
      type: 'object',
      fields: [
        {
          name: 'copyrightText',
          title: 'Texto de Copyright',
          type: 'string',
        },
        {
          name: 'additionalLinks',
          title: 'Enlaces Adicionales',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                {
                  name: 'title',
                  title: 'Título',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: 'url',
                  title: 'URL',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                },
              ],
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'homePageSettings',
      title: 'Configuración de la Página Principal',
      type: 'object',
      fields: [
        {
          name: 'heroTitle',
          title: 'Título Principal',
          type: 'string',
        },
        {
          name: 'heroSubtitle',
          title: 'Subtítulo',
          type: 'text',
          rows: 3,
        },
        {
          name: 'heroImage',
          title: 'Imagen Principal',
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
        },
        {
          name: 'ctaButtons',
          title: 'Botones de Llamada a la Acción',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                {
                  name: 'text',
                  title: 'Texto',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: 'link',
                  title: 'Enlace',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: 'isPrimary',
                  title: 'Botón Primario',
                  type: 'boolean',
                  initialValue: false,
                },
              ],
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'contactFormSettings',
      title: 'Configuración del Formulario de Contacto',
      type: 'object',
      fields: [
        {
          name: 'emailRecipient',
          title: 'Email Destinatario',
          type: 'string',
          validation: (Rule) => Rule.email(),
        },
        {
          name: 'successMessage',
          title: 'Mensaje de Éxito',
          type: 'text',
          rows: 3,
        },
        {
          name: 'errorMessage',
          title: 'Mensaje de Error',
          type: 'text',
          rows: 3,
        },
      ],
    }),
    defineField({
      name: 'analyticsSettings',
      title: 'Configuración de Analytics',
      type: 'object',
      fields: [
        {
          name: 'googleAnalyticsId',
          title: 'Google Analytics ID',
          type: 'string',
        },
        {
          name: 'facebookPixelId',
          title: 'Facebook Pixel ID',
          type: 'string',
        },
      ],
    }),
    defineField({
      name: 'maintenanceMode',
      title: 'Modo de Mantenimiento',
      type: 'object',
      fields: [
        {
          name: 'enabled',
          title: 'Activado',
          type: 'boolean',
          initialValue: false,
        },
        {
          name: 'message',
          title: 'Mensaje de Mantenimiento',
          type: 'text',
          rows: 3,
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'description',
    },
  },
})