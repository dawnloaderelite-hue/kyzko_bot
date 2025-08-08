const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

module.exports = {
    name: 'chaman',
    description: 'Envía imagen de Chaman',
    usage: '/chaman',
    execute: async (message) => {
        try {
            const imagePath = path.join(__dirname, '..', 'images', 'monsters', 'chaman.jpg');
            
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media);
                logger.log('Imagen de Chaman enviada');
            } else {
                await message.reply('❌ Imagen no encontrada');
                logger.warn('Imagen de Chaman no encontrada');
            }
        } catch (error) {
            logger.error(`Error enviando imagen de Chaman: ${error.message}`);
            await message.reply('❌ Error enviando imagen');
        }
    }
};