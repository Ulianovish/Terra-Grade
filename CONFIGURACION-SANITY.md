# 🚨 Configuración Urgente de Sanity CMS

## Error Actual
El proyecto está mostrando el error: `Configuration must contain projectId` porque las variables de entorno tienen valores de ejemplo.

## Solución Rápida (5 minutos)

### Paso 1: Crear Cuenta en Sanity
1. Ve a [sanity.io](https://sanity.io)
2. Haz clic en "Get started for free"
3. Regístrate con tu email o GitHub

### Paso 2: Crear Nuevo Proyecto
1. Una vez logueado, haz clic en "Create new project"
2. Nombre del proyecto: `Terra Grade CMS`
3. Selecciona el plan gratuito
4. **IMPORTANTE**: Anota el **Project ID** que aparece (formato: abc123de)

### Paso 3: Obtener API Token
1. En tu proyecto, ve a "Settings" → "API"
2. Haz clic en "Add API token"
3. Nombre: `Terra Grade Token`
4. Permisos: Selecciona **Editor** o **Admin**
5. **IMPORTANTE**: Copia el token completo (formato: sk-xxxxxxx...)

### Paso 4: Actualizar Variables de Entorno
Abre el archivo `.env` en tu proyecto y reemplaza:

```env
# Reemplaza 'abc123de' con tu Project ID real
PUBLIC_SANITY_PROJECT_ID=tu_project_id_real_aqui

# Reemplaza con tu token real
SANITY_API_TOKEN=tu_token_real_aqui
```

### Paso 5: Reiniciar el Servidor
1. Para el servidor actual (Ctrl+C)
2. Ejecuta: `npm run dev`
3. El error debería desaparecer

## ✅ Verificación
Si todo está correcto:
- El servidor iniciará sin errores
- Podrás acceder a `http://localhost:4321/admin` para el panel de administración
- Las páginas cargarán sin el error de `projectId`

## 🆘 Si Sigues Teniendo Problemas
1. Verifica que copiaste correctamente el Project ID (sin espacios)
2. Asegúrate de que el token tenga permisos de Editor/Admin
3. Reinicia completamente el servidor
4. Revisa que no haya caracteres especiales en las variables

## 📝 Próximos Pasos
Una vez solucionado el error:
1. Accede al panel de administración en `/admin`
2. Agrega contenido inicial (servicios, proyectos, etc.)
3. Las páginas mostrarán el contenido dinámico de Sanity

---
**Tiempo estimado**: 5-10 minutos
**Prioridad**: ALTA - El sitio no funcionará sin esto