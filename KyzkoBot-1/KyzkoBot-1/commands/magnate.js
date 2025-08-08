const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

// Información sobre el evento Magnate
const tycoonInfo = {
    title: '💰 Evento Magnate (Tycoon)',
    description: 'Evento donde gastas recursos para obtener recompensas progresivas',
    duration: 'Típicamente 3-5 días',
    tips: [
        '📊 Planifica tus gastos antes de que empiece el evento',
        '🎯 Enfócate en las recompensas que más necesites',
        '💎 Los packs de gemas suelen ser los más eficientes',
        '⏰ No gastes al inicio, espera a ver todas las fases',
        '🤝 Coordina con tu guild para maximizar beneficios'
    ],
    phases: {
        '1': {
            name: 'Fase 1: Construcción',
            focus: 'Mejora edificios y investigación',
            recommendations: [
                'Mejora el Castillo si es posible',
                'Investiga tecnologías económicas',
                'Usa speed-ups guardados'
            ]
        },
        '2': {
            name: 'Fase 2: Militar',
            focus: 'Entrenar tropas y mejorar ejército',
            recommendations: [
                'Entrena tropas T4 si puedes',
                'Mejora equipo militar',
                'Usa entrenamientos masivos'
            ]
        },
        '3': {
            name: 'Fase 3: Héroes',
            focus: 'Mejorar y equipar héroes',
            recommendations: [
                'Sube nivel de héroes principales',
                'Mejora equipo de héroes',
                'Usa materiales guardados'
            ]
        }
    },
    rewards: [
        '🏆 Títulos exclusivos temporales',
        '💎 Grandes cantidades de gemas',
        '🎁 Materiales raros de equipo',
        '⚔️ Equipo de héroe legendario',
        '🌟 Fragmentos de héroes raros'
    ]
};

module.exports = {
    name: 'magnate',
    description: 'Información y estrategias para el evento Magnate',
    usage: '/magnate',
    execute: async (message) => {
        try {
            const info = tycoonInfo;
            
            const tipsText = info.tips.join('\n');
            const rewardsText = info.rewards.join('\n');
            
            // Información de fases
            const phasesText = Object.keys(info.phases).map(phase => {
                const phaseData = info.phases[phase];
                const recommendations = phaseData.recommendations.map(rec => `  • ${rec}`).join('\n');
                return `*${phaseData.name}*\n${phaseData.focus}\n${recommendations}`;
            }).join('\n\n');
            
            const response = `${info.title}\n\n📖 *Descripción:*\n${info.description}\n\n⏱️ *Duración:* ${info.duration}\n\n💡 *Consejos Generales:*\n${tipsText}\n\n📋 *Fases Típicas:*\n\n${phasesText}\n\n🎁 *Recompensas Comunes:*\n${rewardsText}\n\n⚠️ *Recuerda:* ¡Planifica bien tus gastos y no te apresures!`;

            // Intentar enviar imagen del magnate si existe
            const imagePath = path.join(__dirname, '..', 'images', 'magnate', 'magnate_menu.jpg');
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media, undefined, { caption: response });
                logger.log('Información del evento Magnate enviada con imagen');
            } else {
                await message.reply(response);
                logger.log('Información del evento Magnate enviada sin imagen');
            }

        } catch (error) {
            logger.error(`Error enviando información del Magnate: ${error.message}`);
            await message.reply('❌ Error obteniendo información del Magnate. Intenta nuevamente.');
        }
    }
};
