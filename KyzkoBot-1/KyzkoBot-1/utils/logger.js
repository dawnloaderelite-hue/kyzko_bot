const fs = require('fs');
const path = require('path');

class Logger {
    constructor() {
        this.logFile = path.join(__dirname, '..', 'bot.log');
        this.maxLogSize = 10 * 1024 * 1024; // 10MB
        this.ensureLogFile();
    }

    ensureLogFile() {
        try {
            if (!fs.existsSync(this.logFile)) {
                fs.writeFileSync(this.logFile, '');
            }
        } catch (error) {
            console.error('Error creando archivo de log:', error);
        }
    }

    formatMessage(level, message) {
        const timestamp = new Date().toISOString();
        return `[${timestamp}] [${level.toUpperCase()}] ${message}\n`;
    }

    writeLog(level, message) {
        try {
            // Verificar tamaño del archivo
            const stats = fs.statSync(this.logFile);
            if (stats.size > this.maxLogSize) {
                // Rotar log si es muy grande
                this.rotateLog();
            }

            const logMessage = this.formatMessage(level, message);
            fs.appendFileSync(this.logFile, logMessage);
        } catch (error) {
            console.error('Error escribiendo log:', error);
        }
    }

    rotateLog() {
        try {
            const backupFile = this.logFile + '.old';
            if (fs.existsSync(backupFile)) {
                fs.unlinkSync(backupFile);
            }
            fs.renameSync(this.logFile, backupFile);
            fs.writeFileSync(this.logFile, '');
        } catch (error) {
            console.error('Error rotando log:', error);
        }
    }

    log(message) {
        console.log(`ℹ️  ${message}`);
        this.writeLog('info', message);
    }

    warn(message) {
        console.warn(`⚠️  ${message}`);
        this.writeLog('warn', message);
    }

    error(message) {
        console.error(`❌ ${message}`);
        this.writeLog('error', message);
    }

    debug(message) {
        console.log(`🐛 ${message}`);
        this.writeLog('debug', message);
    }

    // Método para leer los últimos logs
    getRecentLogs(lines = 50) {
        try {
            const content = fs.readFileSync(this.logFile, 'utf8');
            const logLines = content.trim().split('\n');
            return logLines.slice(-lines).join('\n');
        } catch (error) {
            return 'Error leyendo logs: ' + error.message;
        }
    }
}

module.exports = new Logger();
