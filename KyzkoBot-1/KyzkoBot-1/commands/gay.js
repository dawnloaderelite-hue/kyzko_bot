const logger = require('../utils/logger');

const gayResponses = [
    "es súper heterosexual 👨‍👩‍👧‍👦",
    "tiene un toque de color 🌈",
    "es bastante rainbow 🏳️‍🌈",
    "definitivamente tiene estilo 💅",
    "es fabuloso/a 💫",
    "irradia energía colorida 🌈✨",
    "es toda una queen 👑",
    "tiene mucho flow 💃",
    "es puro glamour ✨",
    "definitivamente sabe de moda 👗"
];

module.exports = {
    name: 'gay',
    description: 'Mide tu porcentaje de gay',
    usage: '/gay [@usuario]',
    execute: async (message, args) => {
        try {
            let targetUser;
            
            if (message.mentionedIds.length > 0) {
                const contact = await message.getContact();
                targetUser = await message.getChat().then(chat => 
                    chat.getContact ? chat.getContact() : contact
                );
            } else {
                targetUser = await message.getContact();
            }
            
            const userName = targetUser.pushname || targetUser.name || 'Usuario';
            const percentage = Math.floor(Math.random() * 101);
            const response = gayResponses[Math.floor(Math.random() * gayResponses.length)];
            
            let interpretation = '';
            if (percentage < 20) interpretation = 'Nivel: Hetero confirmado 👨‍👩‍👧‍👦';
            else if (percentage < 40) interpretation = 'Nivel: Tiene sus momentos 😄';
            else if (percentage < 60) interpretation = 'Nivel: Medio rainbow 🌈';
            else if (percentage < 80) interpretation = 'Nivel: Bastante colorido 🏳️‍🌈';
            else interpretation = 'Nivel: Fabuloso total 💖';
            
            const gayMessage = `🌈 *Medidor Gay* 🌈

👤 *${userName}* ${response}

📊 *Resultado:* ${percentage}%
${interpretation}

💡 *Esto es solo diversión, todos somos geniales* 🎉`;

            await message.reply(gayMessage);
            logger.log(`Comando gay usado para: ${userName}`);

        } catch (error) {
            logger.error(`Error en comando gay: ${error.message}`);
            await message.reply('❌ Error midiendo el nivel gay.');
        }
    }
};