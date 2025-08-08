const logger = require('../utils/logger');

const granjaResponses = [
    "es un player pro, nada de granja aquí 🏆",
    "tiene algunas características de granja 🐔",
    "definitivamente parece granja 🚜",
    "es pura granja 🐷",
    "sus stats gritan 'granja' 🌾",
    "100% confirmado granja 🐓",
    "podría ser granja, pero se disfraza bien 🎭",
    "tiene vibes de granja 🏡",
    "definitivamente alimenta a otros jugadores 🍖",
    "es el/la rey/reina de las granjas 👑🐔"
];

module.exports = {
    name: 'granja',
    description: 'Descubre quién es granja',
    usage: '/granja [@usuario]',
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
            const response = granjaResponses[Math.floor(Math.random() * granjaResponses.length)];
            
            let interpretation = '';
            if (percentage < 20) interpretation = 'Nivel: Player legítimo 💪';
            else if (percentage < 40) interpretation = 'Nivel: Posible alt account 🤔';
            else if (percentage < 60) interpretation = 'Nivel: Sospechoso 👀';
            else if (percentage < 80) interpretation = 'Nivel: Probable granja 🐔';
            else interpretation = 'Nivel: Granja confirmada 🚜';
            
            const granjaMessage = `🐔 *Detector de Granja* 🐔

👤 *${userName}* ${response}

📊 *Nivel de granja:* ${percentage}%
${interpretation}

🎮 *Lords Mobile:* ¡Las granjas también son importantes! 🏰`;

            await message.reply(granjaMessage);
            logger.log(`Comando granja usado para: ${userName}`);

        } catch (error) {
            logger.error(`Error en comando granja: ${error.message}`);
            await message.reply('❌ Error detectando granja.');
        }
    }
};