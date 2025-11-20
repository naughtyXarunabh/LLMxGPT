require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');
const ComprehensiveAI = require('./comprehensive-ai');

const bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN, { polling: true });
const ai = new ComprehensiveAI();

bot.on('message', (msg) => {
    const chatId = msg.chat.id;
    const userMessage = msg.text;
    
    if (userMessage === '/start') {
        bot.sendMessage(chatId, '🤖 Hello! I\'m your AI assistant. I can help with:\n\n📚 Programming (Python, JavaScript, HTML, CSS)\n🔬 Science (Physics, Chemistry, Biology)\n📊 Math (Algebra, Calculus, Geometry)\n🌍 Geography & History\n💪 Health & Fitness\n💻 Technology\n📖 General Knowledge\n\nAsk me anything!');
        return;
    }
    
    const response = ai.getResponse(userMessage);
    bot.sendMessage(chatId, response);
});

bot.on('polling_error', (error) => {
    console.error('Polling error:', error);
});

console.log('🤖 Comprehensive AI bot is running...');
