module.exports = {
    // Configuración del bot
    botName: 'Lords Mobile Bot',
    version: '1.0.0',
    
    // Prefijo de comandos
    commandPrefix: '/',
    
    // Configuración de logs
    logging: {
        enabled: true,
        level: 'info' // info, warn, error
    },
    
    // Configuración de imágenes
    images: {
        path: './images/',
        defaultFormat: 'image/jpeg'
    },
    
    // Mensajes del sistema
    messages: {
        welcome: '🎮 *Bot de Lords Mobile activado*\n\nUsa /help para ver los comandos disponibles.',
        error: '❌ Ha ocurrido un error. Intenta nuevamente.',
        commandNotFound: '❌ Comando no encontrado. Usa /help para ver los comandos disponibles.',
        invalidArgs: '❌ Argumentos inválidos. Revisa la sintaxis del comando.'
    },
    
    // Configuración específica del juego
    game: {
        timezone: 'America/Lima',
        serverReset: '00:00', // Hora de reset del servidor
        events: {
            // Horarios de eventos (se puede expandir)
            colosseum: ['12:00', '20:00'],
            kingdom_vs_kingdom: ['Saturday', 'Sunday']
        }
    }
};
