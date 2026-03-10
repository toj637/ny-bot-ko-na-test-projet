const { Telegraf } = require('telegraf');

// --- 1. CONFIGURATION ---
const BOT_TOKEN = '8720627656:AAF2pRD-qcMIOt_EsN9QZeEIFmXyIZ_gAvY';
// Soloy ny Chat ID-nao manokana aloha satria mbola "Frozen" ny famoronana Group
const CHAT_ID = '@tojo_shop_market'; 
const ELANELANA = 2 * 60 * 60 * 1000; // Isaky ny 2 ora

const bot = new Telegraf(BOT_TOKEN);

// --- 2. NY HAFATRA HALAFA ---
const lahatsoratra = `
🌟 **TOLOTRA VAOVAO AVY AMIN'I TOJO** 🌟

Tongava mitsidika anay hahazoanao ny tsara indrindra.
Misy livraison manerana an'Antananarivo!
📌 Rohy: https://facebook.com/ny-pejinao
`;

// --- 3. FONCTION MANDEFA POST ---
function handefaPost() {
    bot.telegram.sendMessage(CHAT_ID, lahatsoratra, { parse_mode: 'Markdown' })
    .then(() => {
        console.log("✅ Post nalefa tamin'ny: " + new Date().toLocaleTimeString());
    })
    .catch((err) => {
        console.error("❌ Error: ", err.description);
    });
}

// --- 4. FAMELOMANA NY BOT ---
console.log("🚀 Velona ny Bot... Isaky ny 2 ora izy no handefa post.");

// Mandefa ny voalohany avy hatrany rehefa velona
handefaPost();

// Averina isaky ny fe-potoana voafaritra
setInterval(handefaPost, ELANELANA);

bot.launch();

