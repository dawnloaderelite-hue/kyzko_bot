const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

module.exports = {
    name: 'drider',
    description: 'Envía imagen de Drider',
    usage: '/drider',
    execute: async (message) => {
        try {
            const imagePath = path.join(__dirname, '..', 'images', 'monsters', 'drider.jpg');
            
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media);
                logger.log('Imagen de Drider enviada');
            } else {
                await message.reply('❌ Imagen no encontrada');
                logger.warn('Imagen de Drider no encontrada');
            }
        } catch (error) {
            logger.error(`Error enviando imagen de Drider: ${error.message}`);
            await message.reply('❌ Error enviando imagen');
        }
    }
};