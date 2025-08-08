const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

module.exports = {
    name: 'moai',
    description: 'Envía imagen de Moai',
    usage: '/moai',
    execute: async (message) => {
        try {
            const imagePath = path.join(__dirname, '..', 'images', 'monsters', 'moai.jpg');
            
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media);
                logger.log('Imagen de Moai enviada');
            } else {
                await message.reply('❌ Imagen no encontrada');
                logger.warn('Imagen de Moai no encontrada');
            }
        } catch (error) {
            logger.error(`Error enviando imagen de Moai: ${error.message}`);
            await message.reply('❌ Error enviando imagen');
        }
    }
};