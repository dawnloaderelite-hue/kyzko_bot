const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

module.exports = {
    name: 'grifo',
    description: 'Envía imagen de Grifo',
    usage: '/grifo',
    execute: async (message) => {
        try {
            const imagePath = path.join(__dirname, '..', 'images', 'monsters', 'grifo.jpg');
            
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media);
                logger.log('Imagen de Grifo enviada');
            } else {
                await message.reply('❌ Imagen no encontrada');
                logger.warn('Imagen de Grifo no encontrada');
            }
        } catch (error) {
            logger.error(`Error enviando imagen de Grifo: ${error.message}`);
            await message.reply('❌ Error enviando imagen');
        }
    }
};