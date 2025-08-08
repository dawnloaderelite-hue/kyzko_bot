const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

module.exports = {
    name: 'titan',
    description: 'Envía imagen de Titan',
    usage: '/titan',
    execute: async (message) => {
        try {
            const imagePath = path.join(__dirname, '..', 'images', 'monsters', 'titan.jpg');
            
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media);
                logger.log('Imagen de Titan enviada');
            } else {
                await message.reply('❌ Imagen no encontrada');
                logger.warn('Imagen de Titan no encontrada');
            }
        } catch (error) {
            logger.error(`Error enviando imagen de Titan: ${error.message}`);
            await message.reply('❌ Error enviando imagen');
        }
    }
};