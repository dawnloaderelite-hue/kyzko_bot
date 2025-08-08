const logger = require('../utils/logger');

const batallaOutcomes = [
    {
        type: 'victoria_epica',
        message: '¡VICTORIA ÉPICA!',
        description: 'dominó completamente el campo de batalla',
        emoji: '🏆'
    },
    {
        type: 'victoria_estrecha',
        message: '¡Victoria por poco!',
        description: 'ganó por los pelos',
        emoji: '⚔️'
    },
    {
        type: 'empate',
        message: '¡Empate técnico!',
        description: 'fue un combate muy igualado',
        emoji: '🤝'
    },
    {
        type: 'derrota_estrecha',
        message: 'Derrota por poco',
        description: 'luchó valientemente pero perdió',
        emoji: '💪'
    },
    {
        type: 'derrota_total',
        message: '¡Destruido totalmente!',
        description: 'fue completamente aplastado',
        emoji: '💀'
    }
];

const battleScenarios = [
    'Rally vs Rally',
    'Solo vs Solo',
    'Defensa de Castillo',
    'Caza de Monstruo',
    'Batalla de Darknest',
    'Guerra de Reinos',
    'Duelo de Honor',
    'Invasión Sorpresa',
    'Defensa de Base',
    'Ataque Coordinado'
];

const battleStats = {
    tropas_perdidas: () => Math.floor(Math.random() * 100000) + 10000,
    poder_destruido: () => Math.floor(Math.random() * 5000000) + 500000,
    recursos_robados: () => Math.floor(Math.random() * 10000000) + 1000000,
    heridas: () => Math.floor(Math.random() * 50000) + 5000
};

module.exports = {
    name: 'batalla',
    description: 'Simula batallas de Lords Mobile',
    usage: '/batalla [@usuario1] [@usuario2] o /batalla [nombre1] [nombre2]',
    execute: async (message, args) => {
        try {
            let fighter1 = '';
            let fighter2 = '';

            if (message.mentionedIds.length >= 2) {
                fighter1 = 'Guerrero 1';
                fighter2 = 'Guerrero 2';
            } else if (message.mentionedIds.length === 1) {
                const sender = await message.getContact();
                fighter1 = sender.pushname || sender.name || 'Tú';
                fighter2 = 'Enemigo';
            } else if (args.length >= 2) {
                fighter1 = args[0];
                fighter2 = args[1];
            } else if (args.length === 1) {
                const sender = await message.getContact();
                fighter1 = sender.pushname || sender.name || 'Tú';
                fighter2 = args[0];
            } else {
                await message.reply(`⚔️ *Simulador de Batalla* ⚔️

💡 *Uso:*
• /batalla [nombre1] [nombre2]
• /batalla @usuario1 @usuario2
• /batalla [enemigo] (te incluye)

🏰 *Ejemplo:* /batalla Ana Carlos`);
                return;
            }

            const scenario = battleScenarios[Math.floor(Math.random() * battleScenarios.length)];
            const outcome = batallaOutcomes[Math.floor(Math.random() * batallaOutcomes.length)];
            
            // Determinar ganador basado en el outcome
            let winner, loser;
            if (['victoria_epica', 'victoria_estrecha'].includes(outcome.type)) {
                winner = fighter1;
                loser = fighter2;
            } else if (['derrota_estrecha', 'derrota_total'].includes(outcome.type)) {
                winner = fighter2;
                loser = fighter1;
            } else {
                winner = 'Nadie';
                loser = 'Ambos';
            }

            // Generar estadísticas de batalla
            const stats = {
                tropas: battleStats.tropas_perdidas(),
                poder: battleStats.poder_destruido(),
                recursos: outcome.type !== 'empate' ? battleStats.recursos_robados() : 0,
                heridas: battleStats.heridas()
            };

            let battleMessage = `⚔️ *BATALLA DE LORDS MOBILE* ⚔️

🏰 *Tipo:* ${scenario}
👊 *${fighter1}* VS *${fighter2}*

${outcome.emoji} *${outcome.message}*
📋 *Resultado:* ${fighter1} ${outcome.description}

📊 *Estadísticas de Batalla:*
💀 Tropas perdidas: ${stats.tropas.toLocaleString()}
⚡ Poder destruido: ${stats.poder.toLocaleString()}
🏥 Heridas: ${stats.heridas.toLocaleString()}`;

            if (stats.recursos > 0) {
                battleMessage += `\n💰 Recursos robados: ${stats.recursos.toLocaleString()}`;
            }

            if (outcome.type !== 'empate') {
                battleMessage += `\n\n🏆 *Ganador:* ${winner}`;
            }

            battleMessage += `\n\n⚔️ *¡Que la guerra continúe!* 🏰`;

            await message.reply(battleMessage);
            logger.log(`Batalla simulada: ${fighter1} vs ${fighter2} - ${outcome.type}`);

        } catch (error) {
            logger.error(`Error en batalla: ${error.message}`);
            await message.reply('❌ Error en el campo de batalla. ¡Retirada táctica!');
        }
    }
};