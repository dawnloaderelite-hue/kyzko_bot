const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

module.exports = {
    name: 'guiverno',
    description: 'Envía imagen de Guiverno',
    usage: '/guiverno',
    execute: async (message) => {
        try {
            const imagePath = path.join(__dirname, '..', 'images', 'monsters', 'guiverno.jpg');
            
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media);
                logger.log('Imagen de Guiverno enviada');
            } else {
                await message.reply('❌ Imagen no encontrada');
                logger.warn('Imagen de Guiverno no encontrada');
            }
        } catch (error) {
            logger.error(`Error enviando imagen de Guiverno: ${error.message}`);
            await message.reply('❌ Error enviando imagen');
        }
    }
};