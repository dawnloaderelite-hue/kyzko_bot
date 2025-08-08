const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

module.exports = {
    name: 'saberfang',
    description: 'Envía imagen de Saberfang',
    usage: '/saberfang',
    execute: async (message) => {
        try {
            const imagePath = path.join(__dirname, '..', 'images', 'monsters', 'saberfang.jpg');
            
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media);
                logger.log('Imagen de Saberfang enviada');
            } else {
                await message.reply('❌ Imagen no encontrada');
                logger.warn('Imagen de Saberfang no encontrada');
            }
        } catch (error) {
            logger.error(`Error enviando imagen de Saberfang: ${error.message}`);
            await message.reply('❌ Error enviando imagen');
        }
    }
};