const logger = require('../utils/logger');

module.exports = {
    name: 'monstruos',
    description: 'Lista todos los monstruos disponibles como comandos directos',
    usage: '/monstruos',
    execute: async (message) => {
        try {
            const monsterList = `🐉 **COMANDOS DE MONSTRUOS**

**🔥 Dragones:**
/alanegra • /alaescarcha • /guiverno

**👑 Bosses:**
/titan • /muerte • /gargantua

**🌊 Acuáticos:**
/ballena • /serpiente

**💀 Oscuros:**
/necrosis • /apetito • /chaman

**⚡ Veloces:**
/terrospin • /noceros • /grifo

**🗡️ Físicos:**
/saberfang • /bestia • /caballo

**🎭 Especiales:**
/megalarva • /abeja_reina • /drider
/moai • /buho • /rugido • /gorila

**💡 Uso:** Solo escribe el comando y recibes la imagen
**📷 Ejemplo:** /alanegra → Imagen del dragón`;

            await message.reply(monsterList);
            logger.log('Lista de comandos de monstruos enviada');

        } catch (error) {
            logger.error(`Error enviando lista de monstruos: ${error.message}`);
            await message.reply('❌ Error mostrando lista de monstruos');
        }
    }
};