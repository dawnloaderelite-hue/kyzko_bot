const { MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');
const config = require('../config');
const logger = require('../utils/logger');

// Eventos del juego por día de la semana
const gameEvents = {
    'monday': {
        day: 'Lunes',
        events: [
            '🏟️ Coliseo: 12:00 y 20:00',
            '⚔️ Arena Solo: Todo el día',
            '💎 Gemas Gratis: Cada 6 horas',
            '🎁 Regalos Diarios: 00:00 reset'
        ]
    },
    'tuesday': {
        day: 'Martes',
        events: [
            '🏟️ Coliseo: 12:00 y 20:00',
            '🏰 Guerra de Reinos disponible',
            '💰 Mercader Errante: Horario variable',
            '🎁 Regalos Diarios: 00:00 reset'
        ]
    },
    'wednesday': {
        day: 'Miércoles',
        events: [
            '🏟️ Coliseo: 12:00 y 20:00',
            '🌟 Evento Héroe: Posible activación',
            '⚡ Energía extra disponible',
            '🎁 Regalos Diarios: 00:00 reset'
        ]
    },
    'thursday': {
        day: 'Jueves',
        events: [
            '🏟️ Coliseo: 12:00 y 20:00',
            '🎯 Hell Events: Posible inicio',
            '💎 Descuentos en tienda',
            '🎁 Regalos Diarios: 00:00 reset'
        ]
    },
    'friday': {
        day: 'Viernes',
        events: [
            '🏟️ Coliseo: 12:00 y 20:00',
            '🎉 Eventos de fin de semana preparándose',
            '🏆 Torneo de Héroes posible',
            '🎁 Regalos Diarios: 00:00 reset'
        ]
    },
    'saturday': {
        day: 'Sábado',
        events: [
            '🏟️ Coliseo: 12:00 y 20:00',
            '👑 Reino vs Reino: Si está programado',
            '🎊 Eventos especiales de fin de semana',
            '🎁 Regalos Diarios: 00:00 reset'
        ]
    },
    'sunday': {
        day: 'Domingo',
        events: [
            '🏟️ Coliseo: 12:00 y 20:00',
            '👑 Reino vs Reino: Si está activo',
            '📈 Preparación para la nueva semana',
            '🎁 Regalos Diarios: 00:00 reset'
        ]
    }
};

module.exports = {
    name: 'calendario',
    description: 'Muestra los eventos programados para hoy',
    usage: '/calendario',
    execute: async (message) => {
        try {
            const now = new Date();
            const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
            const currentDay = days[now.getDay()];
            
            const todayEvents = gameEvents[currentDay];
            
            // Formatear hora actual
            const currentTime = now.toLocaleTimeString('es-MX', {
                timeZone: config.game.timezone,
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            });
            
            const currentDate = now.toLocaleDateString('es-MX', {
                timeZone: config.game.timezone,
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            // Crear respuesta
            const eventList = todayEvents.events.join('\n');
            const response = `📅 *Calendario Lords Mobile*\n\n📆 *${currentDate}*\n⏰ *Hora actual:* ${currentTime}\n\n🎯 *Eventos de hoy:*\n${eventList}\n\n💡 *Tip:* ¡No olvides reclamar tus recompensas diarias!`;

            // Intentar enviar imagen del calendario si existe
            const imagePath = path.join(__dirname, '..', 'images', 'calendario', 'calendario_eventos.jpg');
            if (fs.existsSync(imagePath)) {
                const media = MessageMedia.fromFilePath(imagePath);
                await message.reply(media, undefined, { caption: response });
                logger.log(`Calendario enviado con imagen para: ${todayEvents.day}`);
            } else {
                await message.reply(response);
                logger.log(`Calendario enviado sin imagen para: ${todayEvents.day}`);
            }

        } catch (error) {
            logger.error(`Error enviando calendario: ${error.message}`);
            await message.reply('❌ Error obteniendo el calendario. Intenta nuevamente.');
        }
    }
};
