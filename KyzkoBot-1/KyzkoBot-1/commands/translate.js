const logger = require('../utils/logger');

// Detección de idioma basada en patrones de caracteres
const detectLanguage = (text) => {
    // Japonés (Hiragana, Katakana, Kanji)
    if (/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(text)) return 'ja';
    // Coreano
    if (/[\uAC00-\uD7AF]/.test(text)) return 'ko';
    // Chino (simplificado y tradicional)
    if (/[\u4E00-\u9FFF]/.test(text)) return 'zh';
    // Árabe
    if (/[\u0600-\u06FF]/.test(text)) return 'ar';
    // Ruso
    if (/[\u0400-\u04FF]/.test(text)) return 'ru';
    // Tailandés
    if (/[\u0E00-\u0E7F]/.test(text)) return 'th';
    
    // Detección por palabras comunes
    const commonWords = {
        'en': ['the', 'and', 'is', 'in', 'to', 'of', 'a', 'that', 'it', 'with', 'for', 'as', 'was', 'on', 'are', 'you'],
        'es': ['el', 'la', 'de', 'que', 'y', 'es', 'en', 'un', 'se', 'no', 'te', 'lo', 'le', 'da', 'su', 'por', 'son'],
        'fr': ['le', 'de', 'et', 'un', 'il', 'être', 'et', 'en', 'avoir', 'que', 'pour', 'dans', 'ce', 'son', 'une'],
        'de': ['der', 'die', 'und', 'in', 'den', 'von', 'zu', 'das', 'mit', 'sich', 'des', 'auf', 'für', 'ist', 'im'],
        'it': ['il', 'di', 'che', 'e', 'la', 'un', 'a', 'per', 'non', 'in', 'una', 'si', 'ma', 'ed', 'se', 'lo'],
        'pt': ['o', 'de', 'e', 'do', 'a', 'em', 'um', 'para', 'com', 'não', 'uma', 'os', 'no', 'se', 'na', 'por']
    };
    
    const lowerText = text.toLowerCase();
    let maxMatches = 0;
    let detectedLang = 'auto';
    
    for (const [lang, words] of Object.entries(commonWords)) {
        const matches = words.filter(word => lowerText.includes(word)).length;
        if (matches > maxMatches) {
            maxMatches = matches;
            detectedLang = lang;
        }
    }
    
    return maxMatches > 0 ? detectedLang : 'auto';
};

// Traductor usando API gratuita de translate.googleapis.com (sin clave)
const translateText = async (text, fromLang = 'auto', toLang = 'es') => {
    try {
        const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${fromLang}&tl=${toLang}&dt=t&q=${encodeURIComponent(text)}`;
        
        const response = await fetch(url);
        const data = await response.json();
        
        if (data && data[0] && data[0][0] && data[0][0][0]) {
            return {
                translated: data[0][0][0],
                detectedLang: data[2] || fromLang
            };
        }
        return null;
    } catch (error) {
        logger.error(`Error en traducción API: ${error.message}`);
        return null;
    }
};

// Diccionario de respaldo para términos de Lords Mobile
const gamingTerms = {
    // Lords Mobile términos específicos
    'rally': 'rally',
    'guild': 'guild/clan',
    'monster hunt': 'caza de monstruos',
    'hero': 'héroe',
    'troops': 'tropas',
    'resources': 'recursos',
    'castle': 'castillo',
    'shelter': 'refugio',
    'shield': 'escudo',
    'attack': 'atacar',
    'defense': 'defensa',
    'war': 'guerra',
    'alliance': 'alianza',
    'kingdom': 'reino',
    'gold': 'oro',
    'gems': 'gemas',
    'energy': 'energía',
    'might': 'poderío'
};

module.exports = {
    name: 'translate',
    description: 'Traducción automática de mensajes',
    usage: '/translate [texto] o responder a un mensaje con /translate',
    execute: async (message, args) => {
        try {
            let textToTranslate = '';
            let isReply = false;
            
            // Comprobar si es respuesta a un mensaje
            if (message.hasQuotedMsg) {
                const quotedMsg = await message.getQuotedMessage();
                textToTranslate = quotedMsg.body;
                isReply = true;
            } else if (args.length > 0) {
                textToTranslate = args.join(' ');
            } else {
                const helpText = `🌐 **TRADUCTOR AUTOMÁTICO**

**📋 Formas de usar:**
• \`/translate [texto]\` - Traducir texto directo
• Responder a cualquier mensaje con \`/translate\`

**🌍 Idiomas soportados:**
🇯🇵 Japonés • 🇰🇷 Coreano • 🇨🇳 Chino
🇷🇺 Ruso • 🇩🇪 Alemán • 🇫🇷 Francés
🇮🇹 Italiano • 🇵🇹 Portugués • 🇬🇧 Inglés
🇪🇸 Español • Y muchos más...

**📝 Ejemplos:**
• \`/translate こんにちは\` (japonés)
• \`/translate Hello friends\` (inglés)
• Responder a mensaje en coreano con \`/translate\`

**🎮 Especializado en términos de Lords Mobile**`;

                await message.reply(helpText);
                return;
            }

            if (!textToTranslate.trim()) {
                await message.reply('❌ No se encontró texto para traducir.');
                return;
            }

            // Detectar idioma automáticamente
            const detectedLang = detectLanguage(textToTranslate);
            
            // Determinar idioma de destino (a español si no es español, a inglés si ya es español)
            const targetLang = detectedLang === 'es' ? 'en' : 'es';
            
            // Intentar traducción con API
            const result = await translateText(textToTranslate, detectedLang, targetLang);
            
            if (result && result.translated) {
                const langNames = {
                    'en': '🇬🇧 Inglés',
                    'es': '🇪🇸 Español', 
                    'ja': '🇯🇵 Japonés',
                    'ko': '🇰🇷 Coreano',
                    'zh': '🇨🇳 Chino',
                    'ru': '🇷🇺 Ruso',
                    'de': '🇩🇪 Alemán',
                    'fr': '🇫🇷 Francés',
                    'it': '🇮🇹 Italiano',
                    'pt': '🇵🇹 Portugués',
                    'ar': '🇸🇦 Árabe',
                    'th': '🇹🇭 Tailandés',
                    'auto': '🌐 Auto-detectado'
                };

                const fromLangName = langNames[result.detectedLang] || `🌐 ${result.detectedLang.toUpperCase()}`;
                const toLangName = langNames[targetLang] || `🌐 ${targetLang.toUpperCase()}`;
                
                let responseText = `🌐 **TRADUCCIÓN ${isReply ? '(Mensaje respondido)' : ''}**

**${fromLangName} ➜ ${toLangName}**

📝 **Original:** ${textToTranslate}

🔄 **Traducción:** ${result.translated}

💡 *Traducción automática con IA*`;

                // Agregar términos de gaming si los detecta
                const lowerOriginal = textToTranslate.toLowerCase();
                const foundTerms = Object.keys(gamingTerms).filter(term => 
                    lowerOriginal.includes(term.toLowerCase())
                );
                
                if (foundTerms.length > 0) {
                    responseText += `\n\n🎮 **Términos de Lords Mobile detectados:**\n`;
                    foundTerms.forEach(term => {
                        responseText += `• ${term} = ${gamingTerms[term]}\n`;
                    });
                }

                await message.reply(responseText);
                logger.log(`Traducción exitosa: ${result.detectedLang} -> ${targetLang}`);
                
            } else {
                // Respaldo con diccionario básico
                let fallbackTranslation = textToTranslate;
                const foundGameTerms = [];
                
                for (const [eng, spa] of Object.entries(gamingTerms)) {
                    if (textToTranslate.toLowerCase().includes(eng.toLowerCase())) {
                        fallbackTranslation = fallbackTranslation.replace(new RegExp(eng, 'gi'), spa);
                        foundGameTerms.push(`${eng} = ${spa}`);
                    }
                }
                
                const responseText = `🌐 **TRADUCCIÓN (Diccionario Gaming)**

📝 **Original:** ${textToTranslate}
🔄 **Traducción:** ${fallbackTranslation}

${foundGameTerms.length > 0 ? `🎮 **Términos encontrados:**\n${foundGameTerms.join('\n')}` : ''}

⚠️ *Traducción básica - Para mejor resultado, verifica conexión*`;

                await message.reply(responseText);
                logger.log(`Traducción básica aplicada`);
            }

        } catch (error) {
            logger.error(`Error en comando translate: ${error.message}`);
            await message.reply('❌ Error realizando la traducción. Intenta nuevamente.');
        }
    }
};