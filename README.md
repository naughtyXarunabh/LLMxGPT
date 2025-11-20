# AI Assistant Telegram Bot

A comprehensive AI-powered Telegram bot that can answer questions across multiple domains including programming, science, math, history, and general knowledge.

## Features

- 🤖 **Multi-domain AI**: Answers questions on programming, science, math, history, geography, health, and technology
- 📱 **Telegram Integration**: Easy to use through Telegram messaging
- 🚀 **Fast Responses**: Quick and accurate answers
- 🔧 **Easy Setup**: Simple configuration and deployment

## Topics Covered

- **Programming**: Python, JavaScript, HTML, CSS
- **Science**: Physics, Chemistry, Biology
- **Mathematics**: Algebra, Calculus, Geometry, Statistics
- **History & Geography**: World events, countries, capitals
- **Health & Fitness**: Exercise, nutrition, wellness
- **Technology**: AI, blockchain, internet, smartphones
- **General Knowledge**: Culture, literature, art, music

## Quick Start

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ai-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your Telegram bot token
   ```

4. **Start the bot**
   ```bash
   node updated-bot.js
   ```

## Configuration

Create a `.env` file with:
```
TELEGRAM_BOT_TOKEN=your_bot_token_here
PORT=3000
NODE_ENV=development
```

## Getting a Telegram Bot Token

1. Message [@BotFather](https://t.me/botfather) on Telegram
2. Send `/newbot` command
3. Follow the instructions to create your bot
4. Copy the token to your `.env` file

## Usage

Start a conversation with your bot on Telegram:

- `/start` - Initialize the bot
- Ask any question like:
  - "What is photosynthesis?"
  - "Explain lambda functions in Python"
  - "Tell me about gravity"
  - "What is blockchain?"

## Project Structure

```
ai-assistant/
├── updated-bot.js          # Main bot file
├── comprehensive-ai.js     # AI response engine
├── package.json           # Dependencies
├── .env                   # Environment variables
└── README.md             # This file
```

## Dependencies

- `node-telegram-bot-api` - Telegram Bot API wrapper
- `dotenv` - Environment variable management

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions, please open a GitHub issue.
