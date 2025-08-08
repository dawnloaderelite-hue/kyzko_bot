const logger = require('../utils/logger');

module.exports = {
    name: 'tag',
    description: 'Mencionar a todos',
    usage: '/tag [mensaje]',
    execute: async (message, args) => {
        try {
            const chat = await message.getChat();
            
            if (!chat.isGroup) {
                await message.reply('❌ Este comando solo funciona en grupos.');
                return;
            }

            const customMessage = args.length > 0 ? args.join(' ') : 'Atención a todos';
            
            // Obtener participantes del grupo
            const participants = chat.participants;
            const mentions = participants.map(p => p.id._serialized);
            
            const tagMessage = `📢 *${customMessage}*

👥 @everyone`;

            await chat.sendMessage(tagMessage, {
                mentions: mentions
            });
            
            logger.log(`Tag enviado en grupo: ${chat.name}`);

        } catch (error) {
            logger.error(`Error enviando tag: ${error.message}`);
            await message.reply('❌ Error mencionando a todos los miembros.');
        }
    }
};