const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

module.exports = {
    name: 'menu',
    description: 'Muestra el menú principal con todos los comandos disponibles',
    usage: '/menu',
    execute: async (message) => {
        try {
            // Intentar enviar imagen del bot primero  
            const imagePath = path.join(__dirname, '..', 'images', 'bot_logo.jpg');
            let imageMedia = null;
            
            if (fs.existsSync(imagePath)) {
                try {
                    imageMedia = MessageMedia.fromFilePath(imagePath);
                } catch (error) {
                    logger.warn(`No se pudo cargar imagen del bot: ${error.message}`);
                }
            }

            const menuText = `🤖 **KYZKO BOT - MENÚ PRINCIPAL** 🤖

🐉 **MONSTRUOS (Comandos Directos):**
/alanegra • /titan • /serpiente • /muerte
/ballena • /necrosis • /gargantua • /terrospin
/apetito • /saberfang • /megalarva • /noceros
/abeja_reina • /caballo • /grifo • /bestia
/drider • /chaman • /moai • /guiverno
/alaescarcha • /buho • /rugido • /gorila

/monstruos - Ver lista organizada por categorías

📅 **EVENTOS Y CALENDARIO:**
/calendario - Todos los eventos de Lords Mobile
/laberinto - Rotación del laberinto
/magnate - Rotación del magnate

⏰ **UTILIDADES:**
/hora - Hora actual del servidor (33 países)
/translate - Traducir mensajes automáticamente

👥 **ORGANIZACIÓN:**
/rally - Aviso de rally con tag a todos
/tag - Mencionar a todos los miembros

🎮 **ENTRETENIMIENTO:**
/gay - Porcentaje gay 🌈
/lesbiana - Porcentaje lesbiana 🌈
/toxica - ¿Qué tan tóxico eres? ☠️
/granja - Descubre quién es granja 🐔
/cariñosa - Busca la cariñosita 👀
/perra - Quien es la perra del día 😈
/insulto - Insulto random 😈
/bola8 - Pregunta a la bola 8 🎱
/casino - Juegos de casino 🎰
/ship - Porcentaje de pareja 💕
/batalla - Batallas de Lords Mobile ⚔️
/sticker - Convierte imágenes en stickers 🖼️

🛠️ **SOPORTE:**
/soporte - Contactar soporte técnico
/help - Ayuda detallada

**💡 Bot KYZKO para Lords Mobile**
**⚡ Comandos de monstruos solo envían imágenes**`;

            // Enviar imagen con el menú si está disponible
            if (imageMedia) {
                await message.reply(imageMedia, undefined, { caption: menuText });
                logger.log('Menú principal enviado con imagen del bot');
            } else {
                await message.reply(menuText);
                logger.log('Menú principal enviado sin imagen');
            }

        } catch (error) {
            logger.error(`Error enviando menú: ${error.message}`);
            await message.reply('❌ Error mostrando menú');
        }
    }
};