const express = require('express');
const logger = require('./utils/logger');

const app = express();
const PORT = process.env.PORT || 5000;

// Endpoint para mantener vivo el bot
app.get('/', (req, res) => {
    const uptime = process.uptime();
    const hours = Math.floor(uptime / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);
    const seconds = Math.floor(uptime % 60);
    
    res.json({
        status: 'Bot de Lords Mobile está funcionando',
        uptime: `${hours}h ${minutes}m ${seconds}s`,
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// Endpoint de salud
app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString()
    });
});

// Endpoint para ver logs recientes
app.get('/logs', (req, res) => {
    const logs = logger.getRecentLogs(100);
    res.type('text/plain').send(logs);
});

function keepAlive() {
    app.listen(PORT, '0.0.0.0', () => {
        logger.log(`Servidor keep-alive iniciado en puerto ${PORT}`);
        console.log(`🌐 Servidor keep-alive corriendo en puerto ${PORT}`);
    });
}

module.exports = keepAlive;
