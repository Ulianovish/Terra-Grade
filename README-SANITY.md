# Configuración de Sanity CMS

## 🚨 ¿Tienes el Error "Configuration must contain projectId"?

**Si ves este error, ve directamente a:** [`CONFIGURACION-SANITY.md`](./CONFIGURACION-SANITY.md)

Este error significa que necesitas configurar tus credenciales reales de Sanity. La guía de configuración urgente te ayudará a solucionarlo en 5 minutos.

---

Este proyecto utiliza Sanity CMS como sistema de gestión de contenido. Sigue estas instrucciones para configurar y usar Sanity en tu proyecto.

## 📋 Requisitos Previos

- Node.js 18+ instalado
- Una cuenta en [Sanity.io](https://sanity.io)
- Acceso al proyecto Terra Grade

## 🚀 Configuración Inicial

### 1. Crear un Proyecto en Sanity

1. Ve a [sanity.io/manage](https://sanity.io/manage)
2. Haz clic en "Create new project"
3. Elige un nombre para tu proyecto (ej: "terra-grade-cms")
4. Selecciona un dataset name (recomendado: "production")
5. Copia el **Project ID** que se genera

### 2. Configurar Variables de Entorno

1. Abre el archivo `.env` en la raíz del proyecto
2. Reemplaza los placeholders con tus valores reales:

```env
# Reemplaza 'your_project_id_here' con tu Project ID real
PUBLIC_SANITY_PROJECT_ID=tu_project_id_aqui

# Generalmente 'production' para producción
PUBLIC_SANITY_DATASET=production

# Genera un token en Sanity Studio (ver paso 3)
SANITY_API_TOKEN=tu_api_token_aqui
```

### 3. Generar Token de API

1. Ve a [sanity.io/manage](https://sanity.io/manage)
2. Selecciona tu proyecto
3. Ve a **API** → **Tokens**
4. Haz clic en "Add API token"
5. Dale un nombre (ej: "Terra Grade Website")
6. Selecciona permisos **Editor** o **Admin**
7. Copia el token generado y pégalo en tu archivo `.env`

## 🎨 Acceder al Panel de Administración

Una vez configuradas las variables de entorno:

1. Ejecuta el servidor de desarrollo:
   ```bash
   npm run dev
   ```

2. Ve a: `http://localhost:4321/admin`

3. Inicia sesión con tu cuenta de Sanity

## 📝 Esquemas de Contenido Disponibles

El proyecto incluye los siguientes tipos de contenido:

### 🏢 Company Info
- Información general de la empresa
- Datos de contacto
- Descripción y valores

### 🛠️ Services
- Servicios ofrecidos
- Descripciones y precios
- Imágenes y categorías

### 📁 Portfolio Projects
- Proyectos realizados
- Imágenes antes/después
- Descripciones y categorías

### 💬 Testimonials
- Testimonios de clientes
- Calificaciones y comentarios
- Información del cliente

### ⚙️ Site Settings
- Configuraciones generales del sitio
- URLs y textos de botones
- Configuraciones de SEO

## 📊 Agregar Contenido Inicial

### 1. Company Info
1. Ve a **Company Info** en el panel
2. Completa:
   - Nombre de la empresa
   - Teléfono y email
   - Dirección
   - Descripción "About Us"
   - Años de experiencia
   - Área de servicio principal

### 2. Site Settings
1. Ve a **Site Settings**
2. Configura:
   - URLs de botones CTA
   - Textos de botones
   - Configuraciones generales

### 3. Services
1. Ve a **Services**
2. Crea servicios con:
   - Título y descripción
   - Imagen principal
   - Precio (opcional)
   - Estado (activo/inactivo)
   - Destacado (sí/no)

### 4. Portfolio Projects
1. Ve a **Portfolio Projects**
2. Agrega proyectos con:
   - Título y descripción
   - Imágenes del proyecto
   - Categoría
   - Estado y destacado

### 5. Testimonials
1. Ve a **Testimonials**
2. Agrega testimonios con:
   - Nombre del cliente
   - Empresa (opcional)
   - Comentario
   - Calificación (1-5 estrellas)
   - Estado y destacado

## 🔧 Uso en el Código

El contenido de Sanity se obtiene usando las funciones utilitarias en `src/lib/sanity.ts`:

```typescript
import { getServices, getCompanyInfo, getPortfolioProjects } from '../lib/sanity'

// En tu página Astro
const services = await getServices()
const companyInfo = await getCompanyInfo()
const projects = await getPortfolioProjects()
```

## 🖼️ Manejo de Imágenes

Para mostrar imágenes de Sanity, usa la función `urlForImage`:

```typescript
import { urlForImage } from '../lib/sanity'

// En tu componente
<img src={urlForImage(service.image).url()} alt={service.title} />
```

## 📱 Texto Enriquecido (Portable Text)

Para contenido de texto enriquecido, usa el componente `PortableText`:

```astro
---
import PortableText from '../components/PortableText.astro'
---

<PortableText value={content.description} class="prose" />
```

## 🚨 Solución de Problemas

### Error: "Project not found"
- Verifica que el `PUBLIC_SANITY_PROJECT_ID` sea correcto
- Asegúrate de que el proyecto exista en tu cuenta de Sanity

### Error: "Unauthorized"
- Verifica que el `SANITY_API_TOKEN` sea válido
- Asegúrate de que el token tenga permisos suficientes

### Panel de administración no carga
- Verifica que las variables de entorno estén configuradas
- Reinicia el servidor de desarrollo
- Limpia la caché del navegador

### Imágenes no se muestran
- Verifica que las imágenes estén subidas en Sanity
- Comprueba que la función `urlForImage` se esté usando correctamente

## 📚 Recursos Adicionales

- [Documentación de Sanity](https://www.sanity.io/docs)
- [Sanity con Astro](https://docs.astro.build/en/guides/cms/sanity/)
- [GROQ Query Language](https://www.sanity.io/docs/groq)

## 🆘 Soporte

Si tienes problemas con la configuración:

1. Revisa los logs de la consola del navegador
2. Verifica que todas las variables de entorno estén configuradas
3. Consulta la documentación oficial de Sanity
4. Contacta al equipo de desarrollo

---

¡Sanity CMS está listo para usar! 🎉