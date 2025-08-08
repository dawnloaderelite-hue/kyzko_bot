const logger = require('../utils/logger');

const perraResponses = [
    "es un angelito total 😇",
    "tiene sus momentos atrevidos 😏",
    "definitivamente tiene actitud 💅",
    "es pura maldad divertida 😈",
    "tiene personalidad fuerte 💪",
    "definitivamente no se deja de nadie 🔥",
    "es toda una bad bitch 😎",
    "tiene el poder en sus manos 👑",
    "definitivamente manda en su territorio 🏰",
    "es el/la rey/reina de la actitud 👑😈"
];

module.exports = {
    name: 'perra',
    description: 'Quien es la perra del dia',
    usage: '/perra [@usuario]',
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
            const response = perraResponses[Math.floor(Math.random() * perraResponses.length)];
            
            let interpretation = '';
            if (percentage < 20) interpretation = 'Nivel: Dulce e inocente 😇';
            else if (percentage < 40) interpretation = 'Nivel: Con chispa 😏';
            else if (percentage < 60) interpretation = 'Nivel: Actitud presente 💅';
            else if (percentage < 80) interpretation = 'Nivel: Bad attitude 😈';
            else interpretation = 'Nivel: Queen suprema 👑';
            
            const perraMessage = `😈 *Medidor de Actitud* 😈

👤 *${userName}* ${response}

📊 *Nivel de actitud:* ${percentage}%
${interpretation}

💫 *¡La actitud también es poder!* 👑`;

            await message.reply(perraMessage);
            logger.log(`Comando perra usado para: ${userName}`);

        } catch (error) {
            logger.error(`Error en comando perra: ${error.message}`);
            await message.reply('❌ Error midiendo la actitud.');
        }
    }
};