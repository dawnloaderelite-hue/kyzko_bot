const logger = require('../utils/logger');

const lesbianaResponses = [
    "es súper heterosexual 👨‍❤️‍👩",
    "tiene vibras sapphic 💜",
    "definitivamente prefiere chicas 👭",
    "es toda una lesbian queen 👑",
    "tiene energía WLW 🌸",
    "definitivamente está en el team 💖",
    "es pura energía femenina 💅",
    "tiene mucho girl power 💪",
    "es toda una goddess 🌙",
    "definitivamente sabe apreciar la belleza femenina 🌺"
];

module.exports = {
    name: 'lesbiana',
    description: 'Porcentaje de lesbiana',
    usage: '/lesbiana [@usuario]',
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
            const response = lesbianaResponses[Math.floor(Math.random() * lesbianaResponses.length)];
            
            let interpretation = '';
            if (percentage < 20) interpretation = 'Nivel: Team hetero 👨‍👩‍👧‍👦';
            else if (percentage < 40) interpretation = 'Nivel: Bicuriosa 💗💜💙';
            else if (percentage < 60) interpretation = 'Nivel: Questioning 🤔💭';
            else if (percentage < 80) interpretation = 'Nivel: WLW confirmed 👭';
            else interpretation = 'Nivel: Lesbian queen 👑💖';
            
            const lesbianaMessage = `💜 *Medidor Lesbiana* 💜

👤 *${userName}* ${response}

📊 *Resultado:* ${percentage}%
${interpretation}

💡 *Love is love* 🏳️‍🌈✨`;

            await message.reply(lesbianaMessage);
            logger.log(`Comando lesbiana usado para: ${userName}`);

        } catch (error) {
            logger.error(`Error en comando lesbiana: ${error.message}`);
            await message.reply('❌ Error midiendo el nivel lesbiana.');
        }
    }
};