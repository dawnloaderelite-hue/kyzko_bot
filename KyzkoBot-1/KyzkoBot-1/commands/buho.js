const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

module.exports = {
    name: 'buho',
    description: 'Envía imagen de Buho',
    usage: '/buho',
    execute: async (message) => {
        try {
            const imagePath = path.join(__dirname, '..', 'images', 'monsters', 'buho.jpg');
            
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media);
                logger.log('Imagen de Buho enviada');
            } else {
                await message.reply('❌ Imagen no encontrada');
                logger.warn('Imagen de Buho no encontrada');
            }
        } catch (error) {
            logger.error(`Error enviando imagen de Buho: ${error.message}`);
            await message.reply('❌ Error enviando imagen');
        }
    }
};