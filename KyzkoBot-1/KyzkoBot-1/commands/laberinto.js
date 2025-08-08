const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

// Información sobre el laberinto
const labyrinthInfo = {
    general: {
        title: '🏰 El Laberinto',
        description: 'Modo de juego donde exploras niveles para obtener recompensas',
        resetTime: '00:00 (hora del servidor)'
    },
    tips: [
        '🎯 Usa héroes con alta supervivencia para explorar más lejos',
        '💎 Prioriza cofres dorados y plateados',
        '⚔️ Cambia formación según el tipo de enemigos',
        '🏃 Usa speed-ups si tienes poco tiempo',
        '📊 Revisa las estadísticas de tus héroes antes de entrar'
    ],
    rewards: [
        '💰 Oro y recursos',
        '🎁 Materiales de equipo',
        '⭐ Fragmentos de héroes',
        '💎 Gemas (en cofres especiales)',
        '🏆 Puntos de experiencia para héroes'
    ],
    strategies: [
        '1️⃣ Usa tanques fuertes en primera línea',
        '2️⃣ Incluye healers para mayor supervivencia',
        '3️⃣ Equilibra daño físico y mágico',
        '4️⃣ Considera la velocidad de tus héroes',
        '5️⃣ Adapta tu estrategia según el piso'
    ]
};

module.exports = {
    name: 'laberinto',
    description: 'Información y consejos sobre el Laberinto',
    usage: '/laberinto',
    execute: async (message) => {
        try {
            const info = labyrinthInfo;
            
            const tipsText = info.tips.join('\n');
            const rewardsText = info.rewards.join('\n');
            const strategiesText = info.strategies.join('\n');
            
            const response = `${info.general.title}\n\n📖 *Descripción:*\n${info.general.description}\n\n🔄 *Reset:* ${info.general.resetTime}\n\n💡 *Consejos Generales:*\n${tipsText}\n\n🎁 *Recompensas:*\n${rewardsText}\n\n⚔️ *Estrategias:*\n${strategiesText}\n\n🎯 *¡Buena suerte en tu exploración!*`;

            // Intentar enviar imagen del laberinto si existe
            const imagePath = path.join(__dirname, '..', 'images', 'laberinto', 'mapa_laberinto.jpg');
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media, undefined, { caption: response });
                logger.log('Información del laberinto enviada con imagen');
            } else {
                await message.reply(response);
                logger.log('Información del laberinto enviada sin imagen');
            }

        } catch (error) {
            logger.error(`Error enviando información del laberinto: ${error.message}`);
            await message.reply('❌ Error obteniendo información del laberinto. Intenta nuevamente.');
        }
    }
};
