const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

// Base de datos completa de monstruos y héroes recomendados
const monsterData = {
    'serpiente': {
        name: 'Serpiente',
        heroes: ['Rose Knight', 'Demon Slayer', 'Death Knight', 'Prima Donna', 'Grove Guardian'],
        tips: 'Monstruo básico. Cualquier formación balanceada funciona bien.',
        image: 'serpiente.jpg'
    },
    'ballena': {
        name: 'Ballena',
        heroes: ['Bombin Goblin', 'Sage of Storms', 'Child of Light', 'Trickster', 'Night Raven'],
        tips: 'Alta resistencia física. Usa ataques mágicos de INT.',
        image: 'ballena.jpg'
    },
    'necrosis': {
        name: 'Necrosis',
        heroes: ['Prima Donna', 'Snow Queen', 'Child of Light', 'Sage of Storms', 'Grove Guardian'],
        tips: 'Vulnerable a magia. Evita héroes de STR y AGI.',
        image: 'necrosis.jpg'
    },
    'gargantua': {
        name: 'Gargantua',
        heroes: ['Rose Knight', 'Death Knight', 'Demon Slayer', 'Scarlet Bolt', 'Prima Donna'],
        tips: 'Tanque pesado. Necesitas héroes con alto damage sostenido.',
        image: 'gargantua.jpg'
    },
    'terrospin': {
        name: 'Terrospin',
        heroes: ['Bombin Goblin', 'Night Raven', 'Trickster', 'Shade', 'Scarlet Bolt'],
        tips: 'Rápido y ágil. Usa héroes de AGI para igualar su velocidad.',
        image: 'terrospin.jpg'
    },
    'apetito': {
        name: 'Apetito',
        heroes: ['Death Knight', 'Rose Knight', 'Grove Guardian', 'Prima Donna', 'Demon Slayer'],
        tips: 'Regenera vida. Burst damage alto para eliminarlo rápido.',
        image: 'apetito.jpg'
    },
    'saberfang': {
        name: 'Saberfang',
        heroes: ['Rose Knight', 'Demon Slayer', 'Death Knight', 'Night Raven', 'Scarlet Bolt'],
        tips: 'Ataque físico fuerte. Usa tanques con buena defensa.',
        image: 'saberfang.jpg'
    },
    'megalarva': {
        name: 'Megalarva',
        heroes: ['Bombin Goblin', 'Sage of Storms', 'Child of Light', 'Prima Donna', 'Trickster'],
        tips: 'Débil contra magia. Formación de INT es ideal.',
        image: 'megalarva.jpg'
    },
    'titan': {
        name: 'Titan',
        heroes: ['Rose Knight', 'Death Knight', 'Demon Slayer', 'Prima Donna', 'Grove Guardian'],
        tips: 'Boss nivel alto. Necesitas tu mejor formación balanceada.',
        image: 'titan.jpg'
    },
    'noceros': {
        name: 'Noceros',
        heroes: ['Night Raven', 'Shade', 'Trickster', 'Bombin Goblin', 'Scarlet Bolt'],
        tips: 'Ataque crítico alto. Usa héroes ágiles con evasión.',
        image: 'noceros.jpg'
    },
    'abeja_reina': {
        name: 'Abeja Reina',
        heroes: ['Prima Donna', 'Snow Queen', 'Child of Light', 'Sage of Storms', 'Grove Guardian'],
        tips: 'Invoca abejas. Elimina primero con AoE mágico.',
        image: 'abeja_reina.jpg'
    },
    'caballo': {
        name: 'Caballo',
        heroes: ['Rose Knight', 'Demon Slayer', 'Death Knight', 'Scarlet Bolt', 'Night Raven'],
        tips: 'Velocidad media. Formación física balanceada.',
        image: 'caballo.jpg'
    },
    'grifo': {
        name: 'Grifo',
        heroes: ['Bombin Goblin', 'Night Raven', 'Trickster', 'Sage of Storms', 'Child of Light'],
        tips: 'Vuela y esquiva. Necesitas héroes con alta precisión.',
        image: 'grifo.jpg'
    },
    'bestia': {
        name: 'Bestia',
        heroes: ['Rose Knight', 'Death Knight', 'Demon Slayer', 'Prima Donna', 'Grove Guardian'],
        tips: 'Monstruo versátil. Formación balanceada recomendada.',
        image: 'bestia.jpg'
    },
    'drider': {
        name: 'Drider',
        heroes: ['Prima Donna', 'Snow Queen', 'Child of Light', 'Sage of Storms', 'Trickster'],
        tips: 'Híbrido mágico-físico. Prioriza resistencia mágica.',
        image: 'drider.jpg'
    },
    'chaman': {
        name: 'Chamán',
        heroes: ['Death Knight', 'Rose Knight', 'Demon Slayer', 'Night Raven', 'Scarlet Bolt'],
        tips: 'Healer enemigo. Elimínalo rápido antes que cure.',
        image: 'chaman.jpg'
    },
    'muerte': {
        name: 'Muerte',
        heroes: ['Prima Donna', 'Snow Queen', 'Child of Light', 'Grove Guardian', 'Sage of Storms'],
        tips: 'Boss de alto nivel. Resistencia a debuffs necesaria.',
        image: 'muerte.jpg'
    },
    'moai': {
        name: 'Moai',
        heroes: ['Bombin Goblin', 'Sage of Storms', 'Child of Light', 'Prima Donna', 'Trickster'],
        tips: 'Alta defensa física. Usa ataques mágicos penetrantes.',
        image: 'moai.jpg'
    },
    'guiverno': {
        name: 'Guiverno',
        heroes: ['Rose Knight', 'Death Knight', 'Night Raven', 'Bombin Goblin', 'Scarlet Bolt'],
        tips: 'Dragón menor. Combinación de físico y mágico.',
        image: 'guiverno.jpg'
    },
    'alanegra': {
        name: 'Alanegra',
        heroes: ['Rose Knight', 'Demon Slayer', 'Death Knight', 'Night Raven', 'Bombin Goblin'],
        tips: 'Dragón de oscuridad. Usa héroes de luz si tienes.',
        image: 'alanegra.jpg'
    },
    'alaescarcha': {
        name: 'Alaescarcha',
        heroes: ['Prima Donna', 'Snow Queen', 'Child of Light', 'Sage of Storms', 'Grove Guardian'],
        tips: 'Dragón de hielo. Resistencia a congelamiento importante.',
        image: 'alaescarcha.jpg'
    },
    'buho': {
        name: 'Búho',
        heroes: ['Night Raven', 'Trickster', 'Shade', 'Bombin Goblin', 'Scarlet Bolt'],
        tips: 'Ataque nocturno. Usa héroes ágiles con buena vista.',
        image: 'buho.jpg'
    },
    'rugido': {
        name: 'Rugido',
        heroes: ['Rose Knight', 'Death Knight', 'Demon Slayer', 'Prima Donna', 'Grove Guardian'],
        tips: 'Ataque sónico. Necesitas resistencia a stun.',
        image: 'rugido.jpg'
    },
    'gorila': {
        name: 'Gorila',
        heroes: ['Bombin Goblin', 'Night Raven', 'Trickster', 'Sage of Storms', 'Child of Light'],
        tips: 'Fuerza bruta alta. Mantén distancia con héroes de rango.',
        image: 'gorila.jpg'
    }
};

module.exports = {
    name: 'caceria',
    aliases: ['monstruitos'],
    description: 'Muestra héroes recomendados para cazar monstruos específicos',
    usage: '/caceria [nombre_del_monstruo]',
    execute: async (message, args) => {
        if (args.length === 0) {
            const monsterList = `🐉 **MONSTRUOS DISPONIBLES:**

serpiente • ballena • necrosis • gargantua • terrospin • apetito • saberfang • megalarva • titan • noceros • abeja_reina • caballo • grifo • bestia • drider • chaman • muerte • moai • guiverno • alanegra • alaescarcha • buho • rugido • gorila

📝 **Uso:** /monstruitos [nombre]
📷 **Solo envía la imagen**`;
            
            await message.reply(monsterList);
            return;
        }

        const monsterName = args[0].toLowerCase();
        const monster = monsterData[monsterName];

        if (!monster) {
            await message.reply(`❌ Monstruo no encontrado.\n\nUsa /caceria para ver la lista completa de monstruos disponibles.`);
            return;
        }

        try {
            // Intentar enviar solo imagen
            const imagePath = path.join(__dirname, '..', 'images', 'monsters', monster.image);
            
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media);
                logger.log(`Imagen enviada para monstruo: ${monster.name}`);
            } else {
                await message.reply(`❌ Imagen no encontrada para ${monster.name}`);
                logger.warn(`Imagen no encontrada para monstruo: ${monster.name}`);
            }

        } catch (error) {
            logger.error(`Error enviando imagen de monstruo: ${error.message}`);
            await message.reply(`❌ Error enviando imagen. Intenta nuevamente.`);
        }
    }
};
