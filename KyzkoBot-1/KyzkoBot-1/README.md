# Bot de WhatsApp para Lords Mobile

Bot automatizado de WhatsApp que proporciona información útil sobre el juego Lords Mobile, incluyendo recomendaciones de héroes para cazar monstruos, horarios de eventos y consejos estratégicos.

## 🚀 Características

- **Conexión 24/7**: Bot siempre activo usando Replit
- **Comandos informativos**: Calendario, eventos, horarios del servidor
- **Recomendaciones de monstruos**: Héroes ideales para cada tipo de monstruo
- **Interfaz simple**: Fácil de usar y expandir
- **Sistema de logs**: Monitoreo completo del bot

## 📋 Comandos Disponibles

| Comando | Descripción | Ejemplo |
|---------|-------------|---------|
| `/help` | Muestra todos los comandos disponibles | `/help` |
| `/monstruitos [nombre]` | Héroes recomendados para cazar monstruos | `/monstruitos blackwing` |
| `/calendario` | Eventos programados para hoy | `/calendario` |
| `/laberinto` | Información sobre el laberinto | `/laberinto` |
| `/magnate` | Guía del evento Magnate | `/magnate` |
| `/hora` | Hora actual del servidor y próximos eventos | `/hora` |

## 🛠️ Instalación

### Requisitos
- Node.js 16+
- Cuenta de Replit
- Teléfono con WhatsApp

### Pasos de instalación

1. **Crear proyecto en Replit**:
   - Ve a [Replit](https://replit.com)
   - Crear nuevo Repl con Node.js
   - Nombrar como "kyzko-bot" o similar

2. **Subir el código**:
   - Copiar todos los archivos del proyecto
   - Pegar en el editor de Replit

3. **Instalar dependencias**:
   ```bash
   npm install whatsapp-web.js qrcode-terminal express
   ```

4. **Ejecutar el bot**:
   ```bash
   npm start
   ```

5. **Conectar WhatsApp**:
   - Escanear el código QR que aparece en la consola
   - Con WhatsApp Web en tu teléfono

## 📁 Estructura del Proyecto

