# Overview

This is KYZKO, a WhatsApp bot specifically designed for the mobile game Lords Mobile. The bot provides automated assistance to players by offering monster hunting recommendations, event schedules, game tips, and server information. It runs 24/7 on Replit and uses WhatsApp Web.js to interact with users through WhatsApp messages.

The bot responds to slash commands and provides detailed information about game mechanics, including hero recommendations for different monsters, event calendars, labyrinth strategies, and server timing information. It's built to help Lords Mobile players optimize their gameplay experience.

## Recent Changes (August 7, 2025)
- Successfully configured the bot to work in Replit environment
- Fixed Chromium/Puppeteer integration issues by adding system-level Chromium installation
- Implemented dynamic Chromium path detection for better portability
- Added retry mechanism for WhatsApp client initialization
- Bot is now successfully generating QR codes for WhatsApp authentication
- Configured proper Puppeteer arguments for headless operation in containerized environment
- Updated server timezone configuration from Mexico to Peru (America/Lima)
- Enhanced /hora command to display international time zones with Peru as primary server
- Modified /rally command to automatically tag all group members for Lords Mobile rallies
- All event timing and server resets now based on Peru timezone
- **MAJOR UPDATE: Created 24 individual monster commands for direct access**
- Replaced complex "/monstruitos [name]" with simple commands like "/alanegra", "/titan", "/serpiente"
- Each monster command only sends the image (no text) for faster, cleaner usage
- Added /monstruos command to display all available monster commands organized by category
- All 24 monster images working correctly with JPG format

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Core Application Structure
- **Entry Point**: `index.js` serves as the main application file that initializes the WhatsApp client
- **Command System**: Modular command structure located in the `/commands` directory with individual files for each bot command
- **Configuration Management**: Centralized configuration in `config.js` for bot settings, game-specific parameters, and system messages
- **Utility Layer**: Helper modules in `/utils` for logging and image handling

## WhatsApp Integration
- **Library**: Uses `whatsapp-web.js` for WhatsApp Web API integration
- **Authentication**: Implements LocalAuth strategy for persistent login sessions
- **QR Code**: Generates QR codes via `qrcode-terminal` for initial setup
- **Message Processing**: Event-driven architecture that listens for incoming messages and processes commands

## Command Architecture
- **Command Registration**: All commands are centrally managed through `commands/index.js`
- **Modular Design**: Each command is a separate module with execute functions
- **Help System**: Built-in help command that dynamically lists available commands
- **Game Data**: Static data structures containing Lords Mobile game information (monsters, heroes, events)

## Logging and Monitoring
- **Custom Logger**: Centralized logging system with file rotation and different log levels
- **Log Management**: Automatic log file rotation when size limits are reached
- **Activity Tracking**: Comprehensive logging of user interactions and bot operations

## Keep-Alive System
- **Express Server**: Lightweight HTTP server for health checks and monitoring
- **Health Endpoints**: Multiple endpoints for status checking and log viewing
- **Uptime Tracking**: Real-time uptime statistics and status reporting
- **Replit Integration**: Designed to work with Replit's hosting environment

## Image Handling
- **Image Management**: Dedicated image handler utility for managing game-related images
- **Directory Structure**: Organized image storage with categories (monsters, heroes, events)
- **Media Integration**: WhatsApp media message support for sending images with responses

## Error Handling and Resilience
- **Graceful Degradation**: Proper error handling throughout the application
- **Configuration-based Messages**: Standardized error messages and responses
- **Puppeteer Configuration**: Optimized Puppeteer settings for headless browser operation in cloud environments

# External Dependencies

## Core Dependencies
- **whatsapp-web.js**: WhatsApp Web API client for bot functionality
- **express**: Lightweight web server for keep-alive functionality and health monitoring
- **qrcode-terminal**: Terminal-based QR code generation for WhatsApp authentication

## Runtime Environment
- **Node.js**: JavaScript runtime environment (version 16+)
- **Replit**: Cloud hosting platform for 24/7 bot operation
- **WhatsApp**: Integration with WhatsApp messaging platform requiring phone authentication

## Game Integration
- **Lords Mobile**: Game-specific data and information integration (no direct API, static data only)
- **Timezone Management**: Mexico City timezone configuration for server time calculations