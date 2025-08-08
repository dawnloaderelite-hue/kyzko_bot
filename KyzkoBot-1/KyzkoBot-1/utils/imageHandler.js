const fs = require('fs');
const path = require('path');
const { MessageMedia } = require('whatsapp-web.js');
const logger = require('./logger');

class ImageHandler {
    constructor() {
        this.imagePath = path.join(__dirname, '..', 'images');
        this.ensureImageDirectories();
    }

    ensureImageDirectories() {
        try {
            const directories = [
                this.imagePath,
                path.join(this.imagePath, 'monsters'),
                path.join(this.imagePath, 'heroes'),
                path.join(this.imagePath, 'events')
            ];

            directories.forEach(dir => {
                if (!fs.existsSync(dir)) {
                    fs.mkdirSync(dir, { recursive: true });
                    logger.log(`Directorio creado: ${dir}`);
                }
            });
        } catch (error) {
            logger.error(`Error creando directorios de imágenes: ${error.message}`);
        }
    }

    getImagePath(category, filename) {
        return path.join(this.imagePath, category, filename);
    }

    imageExists(category, filename) {
        const imagePath = this.getImagePath(category, filename);
        return fs.existsSync(imagePath);
    }

    getMessageMedia(category, filename) {
        try {
            const imagePath = this.getImagePath(category, filename);
            
            if (!this.imageExists(category, filename)) {
                logger.warn(`Imagen no encontrada: ${imagePath}`);
                return null;
            }

            return MessageMedia.fromFilePath(imagePath);
        } catch (error) {
            logger.error(`Error cargando imagen: ${error.message}`);
            return null;
        }
    }

    // Método para listar imágenes disponibles en una categoría
    listImages(category) {
        try {
            const categoryPath = path.join(this.imagePath, category);
            
            if (!fs.existsSync(categoryPath)) {
                return [];
            }

            return fs.readdirSync(categoryPath)
                .filter(file => {
                    const ext = path.extname(file).toLowerCase();
                    return ['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(ext);
                });
        } catch (error) {
            logger.error(`Error listando imágenes: ${error.message}`);
            return [];
        }
    }

    // Método para obtener información de una imagen
    getImageInfo(category, filename) {
        try {
            const imagePath = this.getImagePath(category, filename);
            
            if (!this.imageExists(category, filename)) {
                return null;
            }

            const stats = fs.statSync(imagePath);
            return {
                path: imagePath,
                size: stats.size,
                created: stats.ctime,
                modified: stats.mtime,
                extension: path.extname(filename)
            };
        } catch (error) {
            logger.error(`Error obteniendo información de imagen: ${error.message}`);
            return null;
        }
    }
}

module.exports = new ImageHandler();
