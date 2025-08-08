const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

module.exports = {
    name: 'megalarva',
    description: 'Envía imagen de Megalarva',
    usage: '/megalarva',
    execute: async (message) => {
        try {
            const imagePath = path.join(__dirname, '..', 'images', 'monsters', 'megalarva.jpg');
            
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media);
                logger.log('Imagen de Megalarva enviada');
            } else {
                await message.reply('❌ Imagen no encontrada');
                logger.warn('Imagen de Megalarva no encontrada');
            }
        } catch (error) {
            logger.error(`Error enviando imagen de Megalarva: ${error.message}`);
            await message.reply('❌ Error enviando imagen');
        }
    }
};