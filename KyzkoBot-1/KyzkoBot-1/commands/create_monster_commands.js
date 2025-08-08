const fs = require('fs');
const path = require('path');

// Lista de todos los monstruos (sin los que ya creé)
const monsters = [
    'ballena', 'necrosis', 'gargantua', 'terrospin', 'apetito', 'saberfang', 
    'megalarva', 'noceros', 'abeja_reina', 'caballo', 'grifo', 'bestia', 
    'drider', 'chaman', 'moai', 'guiverno', 'alaescarcha', 'buho', 'rugido', 'gorila'
];

// Plantilla para cada comando
const createCommand = (monsterName) => {
    const capitalizedName = monsterName.charAt(0).toUpperCase() + monsterName.slice(1);
    
    return `const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

module.exports = {
    name: '${monsterName}',
    description: 'Envía imagen de ${capitalizedName}',
    usage: '/${monsterName}',
    execute: async (message) => {
        try {
            const imagePath = path.join(__dirname, '..', 'images', 'monsters', '${monsterName}.jpg');
            
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media);
                logger.log('Imagen de ${capitalizedName} enviada');
            } else {
                await message.reply('❌ Imagen no encontrada');
                logger.warn('Imagen de ${capitalizedName} no encontrada');
            }
        } catch (error) {
            logger.error(\`Error enviando imagen de ${capitalizedName}: \${error.message}\`);
            await message.reply('❌ Error enviando imagen');
        }
    }
};`;
};

// Crear archivo para cada monstruo
monsters.forEach(monster => {
    const filename = `${monster}.js`;
    const content = createCommand(monster);
    
    fs.writeFileSync(filename, content);
    console.log(`✓ Creado: ${filename}`);
});

console.log(`\n🎉 Se crearon ${monsters.length} comandos de monstruos exitosamente!`);
