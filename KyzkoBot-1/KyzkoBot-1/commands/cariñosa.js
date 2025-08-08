const logger = require('../utils/logger');

const cariñosaResponses = [
    "es súper fría como hielo ❄️",
    "tiene sus momentos tiernos 💝",
    "definitivamente es cariñosa 🥰",
    "es puro amor y ternura 💖",
    "derrama cariño por todas partes 🌸",
    "es la definición de dulzura 🍯",
    "tiene un corazón gigante 💕",
    "es toda una mimosa 🤗",
    "definitivamente necesita abrazos 🫂",
    "es el/la rey/reina del cariño 👑💖"
];

module.exports = {
    name: 'cariñosa',
    description: 'Busca la cariñosita',
    usage: '/cariñosa [@usuario]',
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
            const response = cariñosaResponses[Math.floor(Math.random() * cariñosaResponses.length)];
            
            let interpretation = '';
            if (percentage < 20) interpretation = 'Nivel: Corazón de piedra 🪨';
            else if (percentage < 40) interpretation = 'Nivel: Ocasionalmente tierna 😊';
            else if (percentage < 60) interpretation = 'Nivel: Bastante cariñosa 💝';
            else if (percentage < 80) interpretation = 'Nivel: Súper mimosa 🥰';
            else interpretation = 'Nivel: Océano de ternura 🌊💖';
            
            const cariñosaMessage = `💖 *Medidor de Cariño* 💖

👤 *${userName}* ${response}

📊 *Nivel cariñoso:* ${percentage}%
${interpretation}

🤗 *¡El mundo necesita más cariño!* ✨`;

            await message.reply(cariñosaMessage);
            logger.log(`Comando cariñosa usado para: ${userName}`);

        } catch (error) {
            logger.error(`Error en comando cariñosa: ${error.message}`);
            await message.reply('❌ Error midiendo el nivel de cariño.');
        }
    }
};