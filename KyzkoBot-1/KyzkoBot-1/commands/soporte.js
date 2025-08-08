const logger = require('../utils/logger');

module.exports = {
    name: 'soporte',
    description: 'Contactar al soporte técnico',
    usage: '/soporte [descripción del problema]',
    execute: async (message, args) => {
        try {
            const problema = args.length > 0 ? args.join(' ') : '';
            const usuario = await message.getContact();
            const userName = usuario.pushname || usuario.name || 'Usuario Anónimo';
            
            const soporteMessage = `🛠️ *Soporte Técnico KYZKO* 🛠️

👤 *Usuario:* ${userName}
📝 *Reporte:* ${problema || 'Solicitud general de soporte'}

📋 *Estado:* Ticket registrado
🎫 *ID:* #${Date.now().toString().slice(-6)}

📞 *Canales de soporte:*
• 💬 Responder a este mensaje para más detalles
• 🔧 El equipo revisará tu solicitud
• ⏰ Tiempo de respuesta: 24-48 horas

💡 *Problemas comunes:*
• Bot no responde → Reiniciar con /help
• Comandos no funcionan → Verificar sintaxis
• Errores de conexión → Esperar reconexión

🎮 *¡Gracias por usar KYZKO Bot!* 
🤖 *Tu feedback nos ayuda a mejorar*

Para soporte inmediato, contacta al administrador del bot.`;

            await message.reply(soporteMessage);
            
            // Log del reporte de soporte
            logger.log(`Reporte de soporte - Usuario: ${userName}, Problema: ${problema || 'No especificado'}`);

        } catch (error) {
            logger.error(`Error en soporte: ${error.message}`);
            await message.reply('❌ Error contactando soporte. Por favor intenta más tarde o contacta al administrador.');
        }
    }
};