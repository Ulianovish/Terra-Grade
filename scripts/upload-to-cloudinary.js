import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

// Cargar variables de entorno
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Debug: Verificar variables de entorno
console.log('🔍 Verificando variables de entorno...');
console.log('CLOUDINARY_CLOUD_NAME:', process.env.CLOUDINARY_CLOUD_NAME ? '✅ Configurado' : '❌ No encontrado');
console.log('CLOUDINARY_API_KEY:', process.env.CLOUDINARY_API_KEY ? '✅ Configurado' : '❌ No encontrado');
console.log('CLOUDINARY_API_SECRET:', process.env.CLOUDINARY_API_SECRET ? '✅ Configurado' : '❌ No encontrado');

// Configurar Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Verificar configuración de Cloudinary
try {
  const config = cloudinary.config();
  console.log('📋 Configuración de Cloudinary:');
  console.log('  Cloud Name:', config.cloud_name || 'NO CONFIGURADO');
  console.log('  API Key:', config.api_key ? config.api_key.substring(0, 6) + '...' : 'NO CONFIGURADO');
  console.log('  API Secret:', config.api_secret ? '***configurado***' : 'NO CONFIGURADO');
} catch (error) {
  console.error('❌ Error al verificar configuración de Cloudinary:', error.message);
}

// Función para subir una imagen
async function uploadImage(imagePath, folder, publicId) {
  try {
    const result = await cloudinary.uploader.upload(imagePath, {
      folder: `terra-grade/${folder}`,
      public_id: publicId,
      overwrite: true,
      resource_type: 'image',
      format: 'webp', // Convertir a WebP para mejor optimización
      quality: 'auto:good', // Optimización automática de calidad
      fetch_format: 'auto' // Formato automático según el navegador
    });
    
    console.log(`✅ Subida exitosa: ${result.public_id}`);
    return result;
  } catch (error) {
    console.error(`❌ Error subiendo ${imagePath}:`, error.message);
    return null;
  }
}

// Función para procesar una carpeta
async function processFolder(folderPath, cloudinaryFolder) {
  const files = fs.readdirSync(folderPath);
  const results = [];
  
  console.log(`\n📁 Procesando carpeta: ${cloudinaryFolder}`);
  
  for (const file of files) {
    const filePath = path.join(folderPath, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isFile() && /\.(jpg|jpeg|png|webp)$/i.test(file)) {
      // Crear un public_id limpio (sin espacios ni caracteres especiales)
      const publicId = file
        .replace(/\.[^/.]+$/, '') // Remover extensión
        .replace(/\s+/g, '-') // Reemplazar espacios con guiones
        .toLowerCase(); // Convertir a minúsculas
      
      const result = await uploadImage(filePath, cloudinaryFolder, publicId);
      if (result) {
        results.push({
          originalName: file,
          publicId: result.public_id,
          url: result.secure_url,
          folder: cloudinaryFolder
        });
      }
      
      // Pequeña pausa para evitar límites de rate
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }
  
  return results;
}

// Función principal
async function uploadAllImages() {
  console.log('🚀 Iniciando subida de imágenes a Cloudinary...');
  
  // Verificar configuración
  if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
    console.error('❌ Error: Faltan credenciales de Cloudinary en el archivo .env');
    console.log('Por favor configura CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY y CLOUDINARY_API_SECRET');
    process.exit(1);
  }
  
  const baseDir = path.join(__dirname, '..', 'images_backup');
  const allResults = [];
  
  // Mapeo de carpetas locales a carpetas de Cloudinary
  const folderMapping = {
    'general': 'general',
    'grading': 'grading',
    'hardscape': 'hardscape',
    'landscape': 'landscape'
  };
  
  try {
    for (const [localFolder, cloudinaryFolder] of Object.entries(folderMapping)) {
      const folderPath = path.join(baseDir, localFolder);
      
      if (fs.existsSync(folderPath)) {
        const results = await processFolder(folderPath, cloudinaryFolder);
        allResults.push(...results);
      } else {
        console.log(`⚠️  Carpeta no encontrada: ${folderPath}`);
      }
    }
    
    // Guardar resultados en un archivo JSON
    const outputPath = path.join(__dirname, '..', 'cloudinary-images.json');
    fs.writeFileSync(outputPath, JSON.stringify(allResults, null, 2));
    
    console.log(`\n✅ Proceso completado!`);
    console.log(`📊 Total de imágenes subidas: ${allResults.length}`);
    console.log(`📄 Resultados guardados en: ${outputPath}`);
    
  } catch (error) {
    console.error('❌ Error durante el proceso:', error);
    process.exit(1);
  }
}

// Ejecutar si se llama directamente
const currentFile = fileURLToPath(import.meta.url);
const isMainModule = process.argv[1] === currentFile;

if (isMainModule) {
  console.log('🎯 Ejecutando función principal...');
  uploadAllImages().catch(error => {
    console.error('❌ Error fatal:', error);
    process.exit(1);
  });
} else {
  console.log('📝 Script cargado como módulo, no ejecutando función principal');
}

export { uploadAllImages, uploadImage };