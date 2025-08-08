const logger = require('../utils/logger');

const shipResponses = [
    { range: [0, 20], message: "¡Ni en sueños! 💔", emoji: "❌" },
    { range: [21, 40], message: "Tal vez como amigos... 🤝", emoji: "👫" },
    { range: [41, 60], message: "Tiene potencial 💕", emoji: "💝" },
    { range: [61, 80], message: "¡Buena combinación! 💖", emoji: "💑" },
    { range: [81, 95], message: "¡Match perfecto! 💍", emoji: "👰🤵" },
    { range: [96, 100], message: "¡Almas gemelas! ✨", emoji: "💕✨" }
];

const loveAdvice = [
    "El amor verdadero toma tiempo 💫",
    "La amistad es la base del amor 🤝",
    "Los opuestos a veces se atraen 🧲",
    "La comunicación es clave 💬",
    "El respeto es fundamental 🙏",
    "Love is in the air 💨💕",
    "Todo es posible en el amor 🌟",
    "Los sentimientos no se fuerzan 🌸",
    "El tiempo lo dirá ⏰",
    "¡El amor no tiene límites! 🌈"
];

module.exports = {
    name: 'ship',
    description: 'Porcentaje de compatibilidad de pareja',
    usage: '/ship [@usuario1] [@usuario2] o /ship [nombre1] [nombre2]',
    execute: async (message, args) => {
        try {
            let person1 = '';
            let person2 = '';

            // Si hay menciones, usar esos usuarios
            if (message.mentionedIds.length >= 2) {
                person1 = 'Usuario 1';
                person2 = 'Usuario 2';
            } else if (message.mentionedIds.length === 1) {
                const sender = await message.getContact();
                person1 = sender.pushname || sender.name || 'Tú';
                person2 = 'Usuario mencionado';
            } else if (args.length >= 2) {
                // Usar nombres proporcionados
                person1 = args[0];
                person2 = args[1];
            } else {
                await message.reply(`💕 *Ship Calculator* 💕

💡 *Uso:*
• /ship [nombre1] [nombre2]
• /ship @usuario1 @usuario2
• /ship @usuario (te incluye automáticamente)

❤️ *Ejemplo:* /ship Ana Carlos`);
                return;
            }

            const compatibility = Math.floor(Math.random() * 101);
            const shipResponse = shipResponses.find(r => 
                compatibility >= r.range[0] && compatibility <= r.range[1]
            );
            
            const advice = loveAdvice[Math.floor(Math.random() * loveAdvice.length)];
            
            // Crear nombre de ship combinando los nombres
            const shipName = person1.slice(0, Math.ceil(person1.length/2)) + 
                           person2.slice(Math.floor(person2.length/2));

            const shipMessage = `💕 *Ship Calculator* 💕

👫 *Pareja:* ${person1} + ${person2}
💖 *Ship name:* ${shipName}

📊 *Compatibilidad:* ${compatibility}%
${shipResponse.emoji} ${shipResponse.message}

💫 *Consejo del amor:* ${advice}

💝 *¡El amor es hermoso!* ✨`;

            await message.reply(shipMessage);
            logger.log(`Ship calculado: ${person1} + ${person2} = ${compatibility}%`);

        } catch (error) {
            logger.error(`Error en ship: ${error.message}`);
            await message.reply('❌ Error calculando compatibilidad. ¡El amor es complicado!');
        }
    }
};