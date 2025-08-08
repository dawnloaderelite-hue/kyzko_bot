const logger = require('../utils/logger');

const bola8Responses = [
    "Sí, definitivamente",
    "Sin duda alguna",
    "Puedes contar con ello",
    "Sí",
    "Las señales apuntan a que sí",
    "Mis fuentes dicen que sí",
    "Muy probable",
    "Perspectiva buena",
    "Sí, en mi opinión",
    "Pregunta de nuevo más tarde",
    "Mejor no decirte ahora",
    "No puedo predecirlo",
    "Concentrate y pregunta otra vez",
    "No cuentes con ello",
    "Mi respuesta es no",
    "Mis fuentes dicen que no",
    "Las perspectivas no son buenas",
    "Muy dudoso"
];

module.exports = {
    name: 'bola8',
    description: 'Pregunta a la bola 8 mágica',
    usage: '/bola8 [pregunta]',
    execute: async (message, args) => {
        try {
            if (args.length === 0) {
                await message.reply('🎱 *Bola 8 Mágica*\n\n💡 *Uso:* /bola8 [tu pregunta]\n\n❓ *Ejemplo:* /bola8 ¿Ganaré el próximo rally?');
                return;
            }

            const question = args.join(' ');
            const response = bola8Responses[Math.floor(Math.random() * bola8Responses.length)];
            
            const bola8Message = `🎱 *Bola 8 Mágica* 🎱

❓ *Pregunta:* ${question}

🔮 *La bola 8 dice:*
*"${response}"*

✨ *La bola mágica ha hablado* ✨`;

            await message.reply(bola8Message);
            logger.log(`Pregunta a la bola 8: ${question}`);

        } catch (error) {
            logger.error(`Error en bola8: ${error.message}`);
            await message.reply('❌ Error consultando la bola 8 mágica.');
        }
    }
};