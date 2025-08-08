const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

module.exports = {
    name: 'abeja_reina',
    description: 'Envía imagen de Abeja_reina',
    usage: '/abeja_reina',
    execute: async (message) => {
        try {
            const imagePath = path.join(__dirname, '..', 'images', 'monsters', 'abeja_reina.jpg');
            
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media);
                logger.log('Imagen de Abeja_reina enviada');
            } else {
                await message.reply('❌ Imagen no encontrada');
                logger.warn('Imagen de Abeja_reina no encontrada');
            }
        } catch (error) {
            logger.error(`Error enviando imagen de Abeja_reina: ${error.message}`);
            await message.reply('❌ Error enviando imagen');
        }
    }
};