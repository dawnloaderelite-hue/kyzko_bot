const logger = require('../utils/logger');

module.exports = {
    name: 'rally',
    description: 'Enviar aviso de rally',
    usage: '/rally [mensaje]',
    execute: async (message, args) => {
        try {
            const chat = await message.getChat();
            
            if (!chat.isGroup) {
                await message.reply('❌ Este comando solo funciona en grupos.');
                return;
            }

            const customMessage = args.length > 0 ? args.join(' ') : '';
            
            // Obtener participantes del grupo para etiquetar a todos
            const participants = chat.participants;
            const mentions = participants.map(p => p.id._serialized);
            
            const rallyMessage = `🚨 *¡RALLY ACTIVO!* 🚨

⚔️ *¡TODOS AL COMBATE!* ⚔️
🏰 Se necesita toda la guild participando
🎯 Objetivo: Máxima participación
⏰ ¡AHORA MISMO!

${customMessage ? `📝 *Mensaje:* ${customMessage}` : ''}

👥 @everyone

💪 ¡Por la gloria de la guild! 🏆`;

            await chat.sendMessage(rallyMessage, {
                mentions: mentions
            });
            
            logger.log(`Rally enviado con tags en grupo: ${chat.name}`);

        } catch (error) {
            logger.error(`Error enviando rally: ${error.message}`);
            await message.reply('❌ Error enviando el aviso de rally.');
        }
    }
};