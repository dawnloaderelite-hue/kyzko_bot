const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

module.exports = {
    name: 'alanegra',
    description: 'Envía imagen de Alanegra',
    usage: '/alanegra',
    execute: async (message) => {
        try {
            const imagePath = path.join(__dirname, '..', 'images', 'monsters', 'alanegra.jpg');
            
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media);
                logger.log('Imagen de Alanegra enviada');
            } else {
                await message.reply('❌ Imagen no encontrada');
                logger.warn('Imagen de Alanegra no encontrada');
            }
        } catch (error) {
            logger.error(`Error enviando imagen de Alanegra: ${error.message}`);
            await message.reply('❌ Error enviando imagen');
        }
    }
};