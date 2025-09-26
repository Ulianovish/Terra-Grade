import { defineField, defineType } from 'sanity'

export const companyInfo = defineType({
  name: 'companyInfo',
  title: 'Información de la Empresa',
  type: 'document',
  fields: [
    defineField({
      name: 'companyName',
      title: 'Nombre de la Empresa',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tagline',
      title: 'Eslogan',
      type: 'string',
    }),
    defineField({
      name: 'mission',
      title: 'Misión',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'vision',
      title: 'Visión',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'values',
      title: 'Valores',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'title',
              title: 'Título del Valor',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'description',
              title: 'Descripción',
              type: 'text',
              rows: 3,
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'aboutUs',
      title: 'Acerca de Nosotros',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'foundedYear',
      title: 'Año de Fundación',
      type: 'number',
    }),
    defineField({
      name: 'yearsOfExperience',
      title: 'Años de Experiencia',
      type: 'number',
    }),
    defineField({
      name: 'projectsCompleted',
      title: 'Proyectos Completados',
      type: 'number',
    }),
    defineField({
      name: 'teamSize',
      title: 'Tamaño del Equipo',
      type: 'number',
    }),
    defineField({
      name: 'contactInfo',
      title: 'Información de Contacto',
      type: 'object',
      fields: [
        {
          name: 'phone',
          title: 'Teléfono',
          type: 'string',
        },
        {
          name: 'email',
          title: 'Email',
          type: 'string',
        },
        {
          name: 'address',
          title: 'Dirección',
          type: 'text',
          rows: 3,
        },
        {
          name: 'businessHours',
          title: 'Horarios de Atención',
          type: 'text',
          rows: 3,
        },
      ],
    }),
    defineField({
      name: 'socialMedia',
      title: 'Redes Sociales',
      type: 'object',
      fields: [
        {
          name: 'facebook',
          title: 'Facebook',
          type: 'url',
        },
        {
          name: 'instagram',
          title: 'Instagram',
          type: 'url',
        },
        {
          name: 'linkedin',
          title: 'LinkedIn',
          type: 'url',
        },
        {
          name: 'youtube',
          title: 'YouTube',
          type: 'url',
        },
      ],
    }),
    defineField({
      name: 'serviceAreas',
      title: 'Áreas de Servicio',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Ciudades o regiones donde ofrecen servicios',
    }),
    defineField({
      name: 'certifications',
      title: 'Certificaciones',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'name',
              title: 'Nombre de la Certificación',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'issuedBy',
              title: 'Emitida por',
              type: 'string',
            },
            {
              name: 'year',
              title: 'Año',
              type: 'number',
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'companyLogo',
      title: 'Logo de la Empresa',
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
    }),
  ],
  preview: {
    select: {
      title: 'companyName',
      media: 'companyLogo',
      subtitle: 'tagline',
    },
  },
})