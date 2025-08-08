const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

module.exports = {
    name: 'gargantua',
    description: 'Envía imagen de Gargantua',
    usage: '/gargantua',
    execute: async (message) => {
        try {
            const imagePath = path.join(__dirname, '..', 'images', 'monsters', 'gargantua.jpg');
            
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media);
                logger.log('Imagen de Gargantua enviada');
            } else {
                await message.reply('❌ Imagen no encontrada');
                logger.warn('Imagen de Gargantua no encontrada');
            }
        } catch (error) {
            logger.error(`Error enviando imagen de Gargantua: ${error.message}`);
            await message.reply('❌ Error enviando imagen');
        }
    }
};