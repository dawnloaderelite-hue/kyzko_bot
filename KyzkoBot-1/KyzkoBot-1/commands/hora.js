const config = require('../config');
const logger = require('../utils/logger');

module.exports = {
    name: 'hora',
    description: 'Muestra la hora actual del servidor y próximos eventos',
    usage: '/hora',
    execute: async (message) => {
        try {
            const now = new Date();
            
            // Definir zonas horarias importantes para Lords Mobile
            const timezones = [
                // Servidor Principal
                { name: '🇵🇪 Perú', zone: 'America/Lima', flag: '🇵🇪' },
                
                // Latinoamérica
                { name: '🇲🇽 México', zone: 'America/Mexico_City', flag: '🇲🇽' },
                { name: '🇧🇷 Brasil', zone: 'America/Sao_Paulo', flag: '🇧🇷' },
                { name: '🇦🇷 Argentina', zone: 'America/Argentina/Buenos_Aires', flag: '🇦🇷' },
                { name: '🇨🇴 Colombia', zone: 'America/Bogota', flag: '🇨🇴' },
                { name: '🇻🇪 Venezuela', zone: 'America/Caracas', flag: '🇻🇪' },
                { name: '🇪🇨 Ecuador', zone: 'America/Guayaquil', flag: '🇪🇨' },
                { name: '🇧🇴 Bolivia', zone: 'America/La_Paz', flag: '🇧🇴' },
                { name: '🇵🇾 Paraguay', zone: 'America/Asuncion', flag: '🇵🇾' },
                { name: '🇺🇾 Uruguay', zone: 'America/Montevideo', flag: '🇺🇾' },
                { name: '🇨🇱 Chile', zone: 'America/Santiago', flag: '🇨🇱' },
                
                // Centroamérica y Caribe
                { name: '🇬🇹 Guatemala', zone: 'America/Guatemala', flag: '🇬🇹' },
                { name: '🇭🇳 Honduras', zone: 'America/Tegucigalpa', flag: '🇭🇳' },
                { name: '🇸🇻 El Salvador', zone: 'America/El_Salvador', flag: '🇸🇻' },
                { name: '🇳🇮 Nicaragua', zone: 'America/Managua', flag: '🇳🇮' },
                { name: '🇨🇷 Costa Rica', zone: 'America/Costa_Rica', flag: '🇨🇷' },
                { name: '🇵🇦 Panamá', zone: 'America/Panama', flag: '🇵🇦' },
                { name: '🇩🇴 Rep. Dominicana', zone: 'America/Santo_Domingo', flag: '🇩🇴' },
                { name: '🇵🇷 Puerto Rico', zone: 'America/Puerto_Rico', flag: '🇵🇷' },
                { name: '🇨🇺 Cuba', zone: 'America/Havana', flag: '🇨🇺' },
                
                // América del Norte
                { name: '🇺🇸 USA (Este)', zone: 'America/New_York', flag: '🇺🇸' },
                { name: '🇺🇸 USA (Centro)', zone: 'America/Chicago', flag: '🇺🇸' },
                { name: '🇺🇸 USA (Oeste)', zone: 'America/Los_Angeles', flag: '🇺🇸' },
                { name: '🇨🇦 Canadá (Este)', zone: 'America/Toronto', flag: '🇨🇦' },
                { name: '🇨🇦 Canadá (Oeste)', zone: 'America/Vancouver', flag: '🇨🇦' },
                
                // Europa
                { name: '🇪🇸 España', zone: 'Europe/Madrid', flag: '🇪🇸' },
                { name: '🇩🇪 Alemania', zone: 'Europe/Berlin', flag: '🇩🇪' },
                { name: '🇬🇧 Reino Unido', zone: 'Europe/London', flag: '🇬🇧' },
                { name: '🇫🇷 Francia', zone: 'Europe/Paris', flag: '🇫🇷' },
                { name: '🇮🇹 Italia', zone: 'Europe/Rome', flag: '🇮🇹' },
                { name: '🇷🇺 Rusia (Moscú)', zone: 'Europe/Moscow', flag: '🇷🇺' },
                
                // Asia
                { name: '🇰🇷 Corea del Sur', zone: 'Asia/Seoul', flag: '🇰🇷' },
                { name: '🇯🇵 Japón', zone: 'Asia/Tokyo', flag: '🇯🇵' },
                { name: '🇨🇳 China', zone: 'Asia/Shanghai', flag: '🇨🇳' },
                { name: '🇮🇳 India', zone: 'Asia/Kolkata', flag: '🇮🇳' },
                
                // Oceanía
                { name: '🇦🇺 Australia', zone: 'Australia/Sydney', flag: '🇦🇺' }
            ];
            
            // Generar horarios para cada zona
            let timesList = '';
            timezones.forEach(tz => {
                const time = now.toLocaleTimeString('es-MX', {
                    timeZone: tz.zone,
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false
                });
                timesList += `${tz.flag} **${tz.name}**: ${time}\n`;
            });
            
            // Información del servidor principal (Perú)
            const serverTime = now.toLocaleTimeString('es-PE', {
                timeZone: config.game.timezone,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false
            });
            
            const serverDate = now.toLocaleDateString('es-PE', {
                timeZone: config.game.timezone,
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            });
            
            // Calcular próximos eventos del Coliseo (hora de Perú)
            const peruNow = new Date().toLocaleString("en-US", {timeZone: config.game.timezone});
            const currentHour = new Date(peruNow).getHours();
            let nextColosseum = '';
            
            if (currentHour < 12) {
                nextColosseum = `⚔️ **Próximo Coliseo**: 12:00 (en ${12 - currentHour}h)`;
            } else if (currentHour < 20) {
                nextColosseum = `⚔️ **Próximo Coliseo**: 20:00 (en ${20 - currentHour}h)`;
            } else {
                nextColosseum = `⚔️ **Próximo Coliseo**: 12:00 mañana (en ${24 - currentHour + 12}h)`;
            }
            
            // Tiempo hasta el reset diario (00:00 México)
            const hoursUntilReset = currentHour === 0 ? 24 : 24 - currentHour;
            const resetInfo = `🔄 **Reset diario**: 00:00 (en ${hoursUntilReset}h)`;
            
            const response = `🕒 **HORARIOS MUNDIALES - LORDS MOBILE**

📅 **${serverDate}** (Servidor Perú)
⏰ **Hora Servidor**: ${serverTime}

${nextColosseum}
${resetInfo}

🌍 **HORARIOS POR PAÍS**:
${timesList}
💡 **Tip**: Todos los eventos se rigen por hora de Perú`;

            await message.reply(response);
            logger.log(`Horarios mundiales enviados (servidor Perú): ${serverTime}`);

        } catch (error) {
            logger.error(`Error enviando hora del servidor: ${error.message}`);
            await message.reply('❌ Error obteniendo la hora del servidor. Intenta nuevamente.');
        }
    }
};
