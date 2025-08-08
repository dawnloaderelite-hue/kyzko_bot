const logger = require('../utils/logger');

const toxicResponses = [
    "es un angelito 😇",
    "tiene sus momentos tóxicos ☠️",
    "definitivamente es problemático/a 🔥",
    "es pura toxicidad 💀",
    "puede ser un poco venenoso/a 🐍",
    "es moderadamente tóxico/a ⚠️",
    "definitivamente causa drama 🎭",
    "es bastante conflictivo/a ⚡",
    "tiene tendencias tóxicas 🦠",
    "es el/la rey/reina del drama 👑💀"
];

const toxicAdvice = [
    "Mantén la paz ✌️",
    "Respira profundo 🧘‍♀️",
    "No alimentes el drama 🚫",
    "Spread love, not hate 💖",
    "Choose kindness 🌸",
    "Be the bigger person 👑",
    "Toxic free zone 🚭",
    "Good vibes only ✨",
    "Drama free life 🌈",
    "Peace and love 🕊️"
];

module.exports = {
    name: 'toxica',
    description: '¿Qué tan tóxico eres?',
    usage: '/toxica [@usuario]',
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
            const response = toxicResponses[Math.floor(Math.random() * toxicResponses.length)];
            const advice = toxicAdvice[Math.floor(Math.random() * toxicAdvice.length)];
            
            let interpretation = '';
            if (percentage < 20) interpretation = 'Nivel: Santo/a 😇';
            else if (percentage < 40) interpretation = 'Nivel: Casi inocente 😊';
            else if (percentage < 60) interpretation = 'Nivel: Medio problemático/a ⚠️';
            else if (percentage < 80) interpretation = 'Nivel: Bastante tóxico/a ☠️';
            else interpretation = 'Nivel: Peligro biológico 🦠💀';
            
            const toxicMessage = `☠️ *Medidor de Toxicidad* ☠️

👤 *${userName}* ${response}

📊 *Nivel tóxico:* ${percentage}%
${interpretation}

💡 *Consejo:* ${advice}

⚠️ *Recuerda: La toxicidad no es cool* 🌱`;

            await message.reply(toxicMessage);
            logger.log(`Comando toxica usado para: ${userName}`);

        } catch (error) {
            logger.error(`Error en comando toxica: ${error.message}`);
            await message.reply('❌ Error midiendo el nivel de toxicidad.');
        }
    }
};