// Importar todos los comandos
const monstruitos = require('./monstruitos');
const monstruos = require('./monstruos');
const menu = require('./menu');
const calendario = require('./calendario');
const laberinto = require('./laberinto');
const magnate = require('./magnate');
const hora = require('./hora');

// Comandos individuales de monstruos
const alanegra = require('./alanegra');
const titan = require('./titan');
const serpiente = require('./serpiente');
const muerte = require('./muerte');
const ballena = require('./ballena');
const necrosis = require('./necrosis');
const gargantua = require('./gargantua');
const terrospin = require('./terrospin');
const apetito = require('./apetito');
const saberfang = require('./saberfang');
const megalarva = require('./megalarva');
const noceros = require('./noceros');
const abeja_reina = require('./abeja_reina');
const caballo = require('./caballo');
const grifo = require('./grifo');
const bestia = require('./bestia');
const drider = require('./drider');
const chaman = require('./chaman');
const moai = require('./moai');
const guiverno = require('./guiverno');
const alaescarcha = require('./alaescarcha');
const buho = require('./buho');
const rugido = require('./rugido');
const gorila = require('./gorila');

// Comandos de organización
const rally = require('./rally');
const tag = require('./tag');
const translate = require('./translate');

// Comandos de entretenimiento
const gay = require('./gay');
const lesbiana = require('./lesbiana');
const toxica = require('./toxica');
const bola8 = require('./bola8');
const casino = require('./casino');
const granja = require('./granja');
const cariñosa = require('./cariñosa');
const perra = require('./perra');
const insulto = require('./insulto');
const ship = require('./ship');
const batalla = require('./batalla');
const sticker = require('./sticker');

// Comando de soporte
const soporte = require('./soporte');

// Comando de ayuda
const help = {
    name: 'help',
    description: 'Muestra todos los comandos disponibles',
    usage: '/help',
    execute: async (message) => {
        const helpText = `🤖 *KYZKO Bot - Comandos*

📌 *Organización y Gestión:*
• */rally* – Enviar aviso de rally
• */tag* – Mencionar a todos
• */hora* – Hora actual del servidor
• */caceria* – Monstruitos de Lords Mobile
• */calendario* - Todos los eventos
• */laberinto* - Rotación del laberinto
• */magnate* - Rotación del magnate
• */translate* – Traducción de mensajes

🎮 *Entretenimiento y Juegos:*
• */gay* – Mide tu porcentaje gay 🌈
• */lesbiana* – Porcentaje de lesbiana 🌈
• */toxica* – ¿Qué tan tóxico eres? ☠️
• */granja* – Descubre quién es granja 🐔
• */cariñosa* – Busca la cariñosita 👀
• */perra* – Quien es la perra del día 😈
• */insulto* – Insulto random 😈
• */sticker* – Convierte imágenes en stickers 🖼️
• */bola8* – Pregunta a la bola 8 🎱
• */casino* – Juegos de casino 🎰
• */ship* – Porcentaje de pareja 💕
• */batalla* – Batallas de Lords Mobile ⚔️

🛠️ *Soporte*
• */soporte* – Contactar soporte técnico
• */help* – Muestra esta ayuda

💡 *Ejemplo:* /caceria blackwing
🎯 *Bot KYZKO para Lords Mobile*`;

        await message.reply(helpText);
    }
};

// Exportar todos los comandos
module.exports = {
    // Comandos principales de Lords Mobile
    monstruitos,
    monstruos,
    menu,
    caceria: monstruitos, // Alias
    calendario,
    laberinto,
    magnate,
    hora,
    
    // Comandos individuales de monstruos (24 comandos directos)
    alanegra,
    titan,
    serpiente,
    muerte,
    ballena,
    necrosis,
    gargantua,
    terrospin,
    apetito,
    saberfang,
    megalarva,
    noceros,
    abeja_reina,
    caballo,
    grifo,
    bestia,
    drider,
    chaman,
    moai,
    guiverno,
    alaescarcha,
    buho,
    rugido,
    gorila,
    
    // Comandos de organización
    rally,
    tag,
    translate,
    
    // Comandos de entretenimiento
    gay,
    lesbiana,
    toxica,
    bola8,
    casino,
    granja,
    cariñosa,
    perra,
    insulto,
    ship,
    batalla,
    sticker,
    
    // Soporte
    soporte,
    help
};
