const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

module.exports = {
    name: 'apetito',
    description: 'Envía imagen de Apetito',
    usage: '/apetito',
    execute: async (message) => {
        try {
            const imagePath = path.join(__dirname, '..', 'images', 'monsters', 'apetito.jpg');
            
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media);
                logger.log('Imagen de Apetito enviada');
            } else {
                await message.reply('❌ Imagen no encontrada');
                logger.warn('Imagen de Apetito no encontrada');
            }
        } catch (error) {
            logger.error(`Error enviando imagen de Apetito: ${error.message}`);
            await message.reply('❌ Error enviando imagen');
        }
    }
};