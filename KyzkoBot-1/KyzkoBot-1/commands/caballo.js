const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

module.exports = {
    name: 'caballo',
    description: 'Envía imagen de Caballo',
    usage: '/caballo',
    execute: async (message) => {
        try {
            const imagePath = path.join(__dirname, '..', 'images', 'monsters', 'caballo.jpg');
            
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media);
                logger.log('Imagen de Caballo enviada');
            } else {
                await message.reply('❌ Imagen no encontrada');
                logger.warn('Imagen de Caballo no encontrada');
            }
        } catch (error) {
            logger.error(`Error enviando imagen de Caballo: ${error.message}`);
            await message.reply('❌ Error enviando imagen');
        }
    }
};