// ─────────────────────────────────────────────
//  Neon Runner – Telegram Bot
//  Stack: Node.js + Telegraf v4
// ─────────────────────────────────────────────
//  Setup:
//    npm install telegraf dotenv
//    Add BOT_TOKEN and GAME_URL to .env
//    node bot.js
// ─────────────────────────────────────────────

require('dotenv').config();
const { Telegraf, Markup } = require('telegraf');

const BOT_TOKEN = process.env.BOT_TOKEN;
const GAME_URL  = process.env.GAME_URL;   // public HTTPS URL of game.html

if (!BOT_TOKEN) throw new Error('BOT_TOKEN missing in .env');
if (!GAME_URL)  throw new Error('GAME_URL missing in .env');

const bot = new Telegraf(BOT_TOKEN);

// ── /start ────────────────────────────────────
bot.start(async (ctx) => {
  const name = ctx.from.first_name || 'Runner';
  await ctx.reply(
    `👾 *Welcome, ${name}!*\n\nNeon Runner is a fast-paced endless runner.\nDodge barriers, beat your best score!\n\nTap the button below to play 🚀`,
    {
      parse_mode: 'Markdown',
      ...Markup.inlineKeyboard([
        [Markup.button.webApp('🎮  Play Neon Runner', GAME_URL)],
      ]),
    }
  );
});

// ── /play (shortcut) ──────────────────────────
bot.command('play', async (ctx) => {
  await ctx.reply(
    '🎮 *Neon Runner*\nTap to launch the game:',
    {
      parse_mode: 'Markdown',
      ...Markup.inlineKeyboard([
        [Markup.button.webApp('▶️  Play Now', GAME_URL)],
      ]),
    }
  );
});

// ── /help ─────────────────────────────────────
bot.command('help', async (ctx) => {
  await ctx.reply(
    '📖 *How to play*\n\n' +
    '• Tap the screen (or press Space / ↑) to *jump*\n' +
    '• Dodge the glowing neon barriers\n' +
    '• The game speeds up as your score climbs\n' +
    '• Your best score is saved locally in your browser\n\n' +
    'Commands:\n' +
    '/play — launch the game\n' +
    '/help — show this message',
    { parse_mode: 'Markdown' }
  );
});

// ── inline button fallback ────────────────────
bot.on('callback_query', async (ctx) => {
  await ctx.answerCbQuery('Open the game with the Play button!');
});

// ── error handler ─────────────────────────────
bot.catch((err, ctx) => {
  console.error(`Error for ${ctx.updateType}:`, err);
});

// ── launch ────────────────────────────────────
bot.launch().then(() => {
  console.log(`✅  Neon Runner bot is running (@${bot.botInfo?.username ?? '...'})`);
});

// Graceful shutdown
process.once('SIGINT',  () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
