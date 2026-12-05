
import { InlineKeyboard } from "grammy";

export function registerCommands(bot) {
  const menu = new InlineKeyboard()
    .text("📢 Реклама", "promo")
    .row()
    .text("💚 Проверить бота", "ping");

  // START
  bot.command("start", async (ctx) => {
    await ctx.reply(
      `🚀 NAZARETYAN PROMO BOT

Добро пожаловать!

Я помогу управлять рекламой и публикациями.

Выбери действие в меню:
 /help — все команды
 /ping — проверка работы
 /id — твой ID
 /promo — публикация рекламы`,
      { reply_markup: menu }
    );
  });

  // HELP
  bot.command("help", async (ctx) => {
    await ctx.reply(
      `📋 КОМАНДЫ

/start — Главное меню
/help — Помощь
/ping — Проверить работу
/id — Узнать ID
/promo ТЕКСТ — Опубликовать рекламу`
    );
  });

  // PING
  bot.command("ping", async (ctx) => {
    await ctx.reply("💚 NAZARETYAN PROMO BOT работает!");
  });

  // ID
  bot.command("id", async (ctx) => {
    await ctx.reply(
      `Chat ID: ${ctx.chat.id}\nUser ID: ${ctx.from.id}`
    );
  });

  // PROMO
  bot.command("promo", async (ctx) => {
    const adminId = process.env.ADMIN_ID;
    const channelId = process.env.PROMO_CHANNEL_ID;
    const message = ctx.match?.trim();

    if (!adminId || String(ctx.from.id) !== adminId) {
      return ctx.reply("⛔ Команда доступна только администратору.");
    }

    if (!channelId) {
      return ctx.reply("⚠️ Сначала настрой PROMO_CHANNEL_ID в .env.");
    }

    if (!message) {
      return ctx.reply("Напиши текст после команды /promo");
    }

    try {
      await ctx.api.sendMessage(channelId, message);
      await ctx.reply("✅ Реклама опубликована!");
    } catch (error) {
      console.error(error);
      await ctx.reply("❌ Не удалось опубликовать. Проверь права бота в канале.");
    }
  });

  // BUTTONS
  bot.callbackQuery("ping", async (ctx) => {
    await ctx.answerCallbackQuery();
    await ctx.reply("💚 Бот работает!");
  });

  bot.callbackQuery("promo", async (ctx) => {
    await ctx.answerCallbackQuery();
    await ctx.reply("📢 Используй команду:\n/promo Текст рекламы");
  });

  // OTHER TEXT
  bot.on("message:text", async (ctx) => {
    if (ctx.message.text.startsWith("/")) return;
    await ctx.reply("✅ Сообщение получено!");
  });
}
