const { Client, LocalAuth, MessageMedia } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const { execSync } = require('child_process');
const config = require('./config');
const commands = require('./commands');
const logger = require('./utils/logger');
const keepAlive = require('./keep_alive');

// Función para encontrar Chromium
function findChromiumPath() {
    try {
        // Intentar encontrar chromium en el PATH
        const chromiumPath = execSync('which chromium', { encoding: 'utf8' }).trim();
        logger.log(`Chromium encontrado en: ${chromiumPath}`);
        return chromiumPath;
    } catch (error) {
        logger.warn('No se pudo encontrar Chromium en el PATH, usando configuración por defecto');
        return undefined;
    }
}

// Función para limpiar archivos de sesión
function cleanupSession() {
    const fs = require('fs');
    const path = require('path');
    
    try {
        const sessionPath = path.join(__dirname, '.wwebjs_auth', 'session');
        const lockFile = path.join(sessionPath, 'SingletonLock');
        
        if (fs.existsSync(lockFile)) {
            fs.unlinkSync(lockFile);
            logger.log('Archivo de bloqueo de sesión eliminado');
        }
    } catch (error) {
        logger.warn(`Error limpiando sesión: ${error.message}`);
    }
}

// Inicializar cliente de WhatsApp
const puppeteerConfig = {
    headless: true,
    timeout: 60000,
    handleSIGTERM: false,
    handleSIGINT: false,
    args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--no-first-run',
        '--no-zygote',
        '--disable-gpu',
        '--disable-extensions',
        '--disable-default-apps',
        '--disable-background-timer-throttling',
        '--disable-backgrounding-occluded-windows',
        '--disable-renderer-backgrounding',
        '--disable-features=TranslateUI',
        '--disable-web-security',
        '--no-default-browser-check',
        '--disable-plugins',
        '--disable-translate',
        '--disable-notifications',
        '--disable-background-networking',
        '--disable-sync',
        '--metrics-recording-only',
        '--no-report-upload',
        '--user-data-dir=/tmp/chrome-user-data-' + Date.now(),
        '--disable-process-singleton',
        '--disable-session-crashed-bubble',
        '--disable-features=VizDisplayCompositor',
        '--single-process'
    ]
};

// Agregar executablePath solo si encontramos chromium
const chromiumPath = findChromiumPath();
if (chromiumPath) {
    puppeteerConfig.executablePath = chromiumPath;
}

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: puppeteerConfig
});

// Evento para mostrar QR code
client.on('qr', (qr) => {
    console.log('📱 Escanea el código QR con tu WhatsApp:');
    qrcode.generate(qr, { small: true });
    logger.log('QR code generado para autenticación');
});

// Evento cuando el cliente está listo
client.on('ready', () => {
    console.log('🤖 Bot de Lords Mobile conectado y listo!');
    logger.log('Bot iniciado correctamente');
    
    // Mantener vivo el proceso
    keepAlive();
});

// Evento para manejar mensajes
client.on('message', async (message) => {
    const chat = await message.getChat();
    const contact = await message.getContact();
    
    // Log del mensaje recibido (sin mostrar body si es una imagen)
    const logMessage = message.hasMedia ? 
        `Mensaje con media de ${contact.pushname || contact.number}` : 
        `Mensaje de ${contact.pushname || contact.number}: ${message.body}`;
    logger.log(logMessage);
    
    let commandText = message.body;
    let isImageCommand = false;

    // Verificar si es una imagen con caption que empieza con /
    if (message.hasMedia && message.body && message.body.startsWith('/')) {
        commandText = message.body;
        isImageCommand = true;
    }

    // Solo procesar mensajes que empiecen con /
    if (!commandText || !commandText.startsWith('/')) return;
    
    try {
        // Parsear comando y argumentos
        const args = commandText.slice(1).split(' ');
        const commandName = args.shift().toLowerCase();
        
        // Buscar comando
        const command = commands[commandName];
        
        if (command) {
            logger.log(`Ejecutando comando: ${commandName}${isImageCommand ? ' (con imagen)' : ''}`);
            await command.execute(message, args, client);
        } else {
            // Mostrar comandos disponibles
            const availableCommands = Object.keys(commands).map(cmd => `/${cmd}`).join('\n');
            await message.reply(`❌ Comando no reconocido.\n\n📋 *Comandos disponibles:*\n${availableCommands}`);
        }
    } catch (error) {
        logger.error(`Error procesando comando: ${error.message}`);
        await message.reply('❌ Error procesando el comando. Intenta nuevamente.');
    }
});

// Manejo de errores
client.on('auth_failure', (msg) => {
    logger.error(`Error de autenticación: ${msg}`);
    console.error('❌ Error de autenticación:', msg);
});

client.on('disconnected', (reason) => {
    logger.error(`Cliente desconectado: ${reason}`);
    console.log('❌ Cliente desconectado:', reason);
});

// Función para inicializar con reintentos
async function initializeWithRetry(maxRetries = 3) {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            // Limpiar archivos de sesión antes de cada intento
            cleanupSession();
            
            console.log(`🚀 Iniciando bot de Lords Mobile... (Intento ${attempt}/${maxRetries})`);
            await client.initialize();
            break; // Si llega aquí, inicialización exitosa
        } catch (error) {
            logger.error(`Error en intento ${attempt}: ${error.message}`);
            
            if (attempt === maxRetries) {
                console.error('❌ No se pudo inicializar el bot después de varios intentos');
                process.exit(1);
            }
            
            console.log(`⏳ Esperando 10 segundos antes del siguiente intento...`);
            await new Promise(resolve => setTimeout(resolve, 10000));
        }
    }
}

// Inicializar cliente con reintentos
initializeWithRetry();

// Manejo de señales para cierre limpio
process.on('SIGINT', async () => {
    console.log('🛑 Cerrando bot...');
    await client.destroy();
    process.exit(0);
});

process.on('SIGTERM', async () => {
    console.log('🛑 Cerrando bot...');
    await client.destroy();
    process.exit(0);
});
