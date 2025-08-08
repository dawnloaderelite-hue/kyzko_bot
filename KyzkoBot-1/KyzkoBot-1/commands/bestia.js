const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

module.exports = {
    name: 'bestia',
    description: 'Envía imagen de Bestia',
    usage: '/bestia',
    execute: async (message) => {
        try {
            const imagePath = path.join(__dirname, '..', 'images', 'monsters', 'bestia.jpg');
            
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media);
                logger.log('Imagen de Bestia enviada');
            } else {
                await message.reply('❌ Imagen no encontrada');
                logger.warn('Imagen de Bestia no encontrada');
            }
        } catch (error) {
            logger.error(`Error enviando imagen de Bestia: ${error.message}`);
            await message.reply('❌ Error enviando imagen');
        }
    }
};