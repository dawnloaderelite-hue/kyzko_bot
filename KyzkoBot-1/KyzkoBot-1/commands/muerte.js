const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

module.exports = {
    name: 'muerte',
    description: 'Envía imagen de Muerte',
    usage: '/muerte',
    execute: async (message) => {
        try {
            const imagePath = path.join(__dirname, '..', 'images', 'monsters', 'muerte.jpg');
            
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media);
                logger.log('Imagen de Muerte enviada');
            } else {
                await message.reply('❌ Imagen no encontrada');
                logger.warn('Imagen de Muerte no encontrada');
            }
        } catch (error) {
            logger.error(`Error enviando imagen de Muerte: ${error.message}`);
            await message.reply('❌ Error enviando imagen');
        }
    }
};