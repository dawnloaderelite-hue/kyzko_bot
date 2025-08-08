const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

module.exports = {
    name: 'alaescarcha',
    description: 'Envía imagen de Alaescarcha',
    usage: '/alaescarcha',
    execute: async (message) => {
        try {
            const imagePath = path.join(__dirname, '..', 'images', 'monsters', 'alaescarcha.jpg');
            
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media);
                logger.log('Imagen de Alaescarcha enviada');
            } else {
                await message.reply('❌ Imagen no encontrada');
                logger.warn('Imagen de Alaescarcha no encontrada');
            }
        } catch (error) {
            logger.error(`Error enviando imagen de Alaescarcha: ${error.message}`);
            await message.reply('❌ Error enviando imagen');
        }
    }
};