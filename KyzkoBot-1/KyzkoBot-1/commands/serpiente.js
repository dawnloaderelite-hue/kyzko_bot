const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

module.exports = {
    name: 'serpiente',
    description: 'Envía imagen de Serpiente',
    usage: '/serpiente',
    execute: async (message) => {
        try {
            const imagePath = path.join(__dirname, '..', 'images', 'monsters', 'serpiente.jpg');
            
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media);
                logger.log('Imagen de Serpiente enviada');
            } else {
                await message.reply('❌ Imagen no encontrada');
                logger.warn('Imagen de Serpiente no encontrada');
            }
        } catch (error) {
            logger.error(`Error enviando imagen de Serpiente: ${error.message}`);
            await message.reply('❌ Error enviando imagen');
        }
    }
};