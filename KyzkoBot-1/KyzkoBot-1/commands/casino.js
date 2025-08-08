const logger = require('../utils/logger');

const casinoSlots = ['🍒', '🍋', '🍊', '🍇', '⭐', '🔔', '💎', '7️⃣'];
const rouletteNumbers = Array.from({length: 37}, (_, i) => i); // 0-36
const rouletteColors = ['🔴', '⚫', '🟢']; // Red, Black, Green (0)

function getRouletteColor(number) {
    if (number === 0) return '🟢';
    // En ruleta europea: números rojos y negros alternos
    const redNumbers = [1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];
    return redNumbers.includes(number) ? '🔴' : '⚫';
}

module.exports = {
    name: 'casino',
    description: 'Juegos de casino - Slots y Ruleta',
    usage: '/casino [slots/ruleta] [apuesta]',
    execute: async (message, args) => {
        try {
            if (args.length === 0) {
                const helpMessage = `🎰 *Casino KYZKO* 🎰

🎮 *Juegos disponibles:*
• */casino slots* - Máquina tragamonedas
• */casino ruleta [número/color]* - Ruleta europea

🎲 *Ejemplos:*
• /casino slots
• /casino ruleta 7
• /casino ruleta rojo

💰 *¡Buena suerte!* 🍀`;
                
                await message.reply(helpMessage);
                return;
            }

            const game = args[0].toLowerCase();
            
            if (game === 'slots') {
                // Juego de tragamonedas
                const slot1 = casinoSlots[Math.floor(Math.random() * casinoSlots.length)];
                const slot2 = casinoSlots[Math.floor(Math.random() * casinoSlots.length)];
                const slot3 = casinoSlots[Math.floor(Math.random() * casinoSlots.length)];
                
                let result = '';
                let prize = '';
                
                if (slot1 === slot2 && slot2 === slot3) {
                    if (slot1 === '💎') {
                        result = '🎉 ¡JACKPOT MÁXIMO! 🎉';
                        prize = '💰 Premio: 1,000,000 monedas virtuales';
                    } else if (slot1 === '7️⃣') {
                        result = '🎊 ¡SÚPER PREMIO! 🎊';
                        prize = '💰 Premio: 500,000 monedas virtuales';
                    } else {
                        result = '🏆 ¡Triple! 🏆';
                        prize = '💰 Premio: 100,000 monedas virtuales';
                    }
                } else if (slot1 === slot2 || slot2 === slot3 || slot1 === slot3) {
                    result = '🎯 ¡Par ganador!';
                    prize = '💰 Premio: 10,000 monedas virtuales';
                } else {
                    result = '😔 Sin suerte esta vez';
                    prize = '💸 Sin premio';
                }

                const slotsMessage = `🎰 *SLOTS CASINO* 🎰

🎲 [ ${slot1} | ${slot2} | ${slot3} ]

${result}
${prize}

🎮 ¡Juega otra vez con /casino slots!`;

                await message.reply(slotsMessage);
                
            } else if (game === 'ruleta') {
                const winningNumber = rouletteNumbers[Math.floor(Math.random() * rouletteNumbers.length)];
                const winningColor = getRouletteColor(winningNumber);
                
                let bet = args[1] ? args[1].toLowerCase() : null;
                let result = '😔 Sin apuesta';
                let payout = '';
                
                if (bet) {
                    if (!isNaN(bet) && parseInt(bet) >= 0 && parseInt(bet) <= 36) {
                        // Apuesta a número específico
                        const betNumber = parseInt(bet);
                        if (betNumber === winningNumber) {
                            result = '🎉 ¡NÚMERO GANADOR! 🎉';
                            payout = '💰 Premio: 1,800,000 monedas (35:1)';
                        } else {
                            result = '😔 Número perdedor';
                            payout = '💸 Pierdes tu apuesta';
                        }
                    } else if (bet === 'rojo' || bet === 'red') {
                        if (winningColor === '🔴') {
                            result = '🎊 ¡COLOR GANADOR! 🎊';
                            payout = '💰 Premio: 100,000 monedas (1:1)';
                        } else {
                            result = '😔 Color perdedor';
                            payout = '💸 Pierdes tu apuesta';
                        }
                    } else if (bet === 'negro' || bet === 'black') {
                        if (winningColor === '⚫') {
                            result = '🎊 ¡COLOR GANADOR! 🎊';
                            payout = '💰 Premio: 100,000 monedas (1:1)';
                        } else {
                            result = '😔 Color perdedor';
                            payout = '💸 Pierdes tu apuesta';
                        }
                    }
                }

                const rouletteMessage = `🎯 *RULETA EUROPEA* 🎯

🎰 Número ganador: ${winningColor} *${winningNumber}*

${bet ? `🎲 Tu apuesta: ${bet}` : ''}
${result}
${payout}

🎮 Juega otra vez: /casino ruleta [número/color]`;

                await message.reply(rouletteMessage);
            }

            logger.log(`Casino ${game} jugado`);

        } catch (error) {
            logger.error(`Error en casino: ${error.message}`);
            await message.reply('❌ Error en el casino. ¡La casa siempre gana!');
        }
    }
};