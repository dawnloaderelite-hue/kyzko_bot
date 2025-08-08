const logger = require('../utils/logger');

const insultosRandoms = [
    "Eres más lento que internet de pueblo 🐌",
    "Tu estrategia es peor que un novato en Lords Mobile 🤡",
    "Tienes menos poder que una cuenta nivel 1 😂",
    "Tu guild probablemente te echó por inútil 🚪",
    "Eres más inofensivo que un escudo de 8 horas 🛡️",
    "Tu castillo es más débil que el tutorial 🏰",
    "Pierdes más tropas que recursos tienes 💀",
    "Eres el tipo de player que ataca granjas y pierde 🤦",
    "Tu equipo está más roto que tus sueños de ser relevante ⚔️",
    "Eres más predecible que un rally anunciado 📢",
    "Tu poder de batalla es igual a tu IQ: inexistente 🧠",
    "Eres el motivo por el que existe la opción de bloquear 🚫",
    "Más falso que un truce en KvK 🎭",
    "Eres más perdido que novato en Darknest 🌚",
    "Tu técnica de rally es peor que tus jokes 🎯"
];

module.exports = {
    name: 'insulto',
    description: 'Envia un insulto random',
    usage: '/insulto [@usuario]',
    execute: async (message, args) => {
        try {
            let targetUser = null;
            let userName = '';
            
            if (message.mentionedIds.length > 0) {
                const contact = await message.getContact();
                targetUser = await message.getChat().then(chat => 
                    chat.getContact ? chat.getContact() : contact
                );
                userName = targetUser.pushname || targetUser.name || 'Alguien';
            }
            
            const insulto = insultosRandoms[Math.floor(Math.random() * insultosRandoms.length)];
            
            let insultoMessage;
            if (targetUser) {
                insultoMessage = `😈 *Insulto Random* 😈

👤 *${userName}:*
${insulto}

💀 *¡Destruido!* 🔥
🎮 *Todo queda en Lords Mobile* 😄`;
            } else {
                insultoMessage = `😈 *Insulto Random* 😈

${insulto}

💀 *¡Para el que lo necesite!* 🔥
🎮 *Todo en broma, somos familia* 😄`;
            }

            await message.reply(insultoMessage);
            logger.log(`Insulto random enviado`);

        } catch (error) {
            logger.error(`Error en insulto: ${error.message}`);
            await message.reply('❌ Error generando insulto. ¡Ni para eso sirves! 😂');
        }
    }
};