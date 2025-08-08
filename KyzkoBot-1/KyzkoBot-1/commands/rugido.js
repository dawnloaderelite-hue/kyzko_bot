const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

module.exports = {
    name: 'rugido',
    description: 'Envía imagen de Rugido',
    usage: '/rugido',
    execute: async (message) => {
        try {
            const imagePath = path.join(__dirname, '..', 'images', 'monsters', 'rugido.jpg');
            
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media);
                logger.log('Imagen de Rugido enviada');
            } else {
                await message.reply('❌ Imagen no encontrada');
                logger.warn('Imagen de Rugido no encontrada');
            }
        } catch (error) {
            logger.error(`Error enviando imagen de Rugido: ${error.message}`);
            await message.reply('❌ Error enviando imagen');
        }
    }
};