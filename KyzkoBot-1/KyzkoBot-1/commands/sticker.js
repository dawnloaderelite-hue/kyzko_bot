const logger = require('../utils/logger');
const { MessageMedia } = require('whatsapp-web.js');

module.exports = {
    name: 'sticker',
    description: 'Convierte imágenes en stickers',
    usage: '/sticker (responder a una imagen) o enviar imagen con caption "/sticker"',
    execute: async (message, args) => {
        try {
            let imageMedia = null;
            let sourceMessage = message;

            // Verificar si el mensaje actual tiene una imagen
            if (message.hasMedia) {
                const media = await message.downloadMedia();
                if (media.mimetype.startsWith('image/')) {
                    imageMedia = media;
                }
            }

            // Si no hay imagen en el mensaje actual, verificar si es una respuesta a una imagen
            if (!imageMedia && message.hasQuotedMsg) {
                const quotedMessage = await message.getQuotedMessage();
                if (quotedMessage.hasMedia) {
                    const quotedMedia = await quotedMessage.downloadMedia();
                    if (quotedMedia.mimetype.startsWith('image/')) {
                        imageMedia = quotedMedia;
                        sourceMessage = quotedMessage;
                    }
                }
            }

            // Si no se encontró imagen, mostrar ayuda
            if (!imageMedia) {
                const helpMessage = `🖼️ *Creador de Stickers* 🖼️

💡 *Cómo usar:*
1️⃣ Envía una imagen con caption "/sticker"
2️⃣ O responde a una imagen con "/sticker"

📱 *Formatos soportados:*
• JPG, PNG, GIF, WEBP
• Tamaño recomendado: 512x512px

✨ *El bot convertirá automáticamente tu imagen en sticker*

📝 *Ejemplos:*
• Envía foto → escribe "/sticker"  
• Ve una imagen → responde con "/sticker"`;

                await message.reply(helpMessage);
                return;
            }

            // Validar que sea una imagen
            if (!imageMedia.mimetype.startsWith('image/')) {
                await message.reply('❌ Solo puedo convertir imágenes en stickers.\n\nFormatos: JPG, PNG, GIF, WEBP');
                return;
            }

            await message.reply('🔄 Convirtiendo imagen a sticker...');

            // Preparar la imagen para sticker
            // WhatsApp Web.js maneja automáticamente la conversión a WebP
            const stickerMedia = new MessageMedia(
                'image/webp',
                imageMedia.data,
                `sticker_${Date.now()}.webp`
            );

            // Enviar como sticker
            await message.reply(stickerMedia, undefined, { 
                sendMediaAsSticker: true,
                stickerAuthor: 'KYZKO Bot',
                stickerName: 'Lords Mobile Sticker'
            });

            // Mensaje de confirmación
            const confirmMessage = `✅ *¡Sticker creado exitosamente!*

🎨 Tu imagen ha sido convertida a sticker
📱 Ya puedes usarla en tus conversaciones
🤖 Creado por KYZKO Bot

💡 *Tip:* Puedes convertir cualquier imagen enviando "/sticker"`;

            setTimeout(() => {
                message.reply(confirmMessage);
            }, 1500);

            logger.log(`Sticker creado desde imagen: ${imageMedia.mimetype}`);

        } catch (error) {
            logger.error(`Error creando sticker desde imagen: ${error.message}`);
            
            // Mensaje de error más específico
            let errorMessage = '❌ Error creando el sticker.';
            
            if (error.message.includes('media')) {
                errorMessage += '\n\n🔍 Posibles causas:\n• Imagen muy pesada (máx 16MB)\n• Formato no soportado\n• Error de descarga';
            } else if (error.message.includes('sticker')) {
                errorMessage += '\n\n🔍 Intenta:\n• Usar una imagen más pequeña\n• Formato JPG o PNG\n• Volver a intentar';
            }
            
            errorMessage += '\n\n💡 Prueba con otra imagen o contacta soporte con /soporte';
            
            await message.reply(errorMessage);
        }
    }
};