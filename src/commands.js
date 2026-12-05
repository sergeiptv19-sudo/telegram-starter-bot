
import { InlineKeyboard } from "grammy"

export function registerCommands(bot) {

  // START
  bot.command("start", async (ctx) => {
    const keyboard = new InlineKeyboard()
      .text("📢 Моя реклама", "promo")
      .row()
      .url("▶ Мой YouTube", "https://www.youtube.com/@NAZARETYAN-SERG")

    await ctx.reply(
      `Привет, ${ctx.from?.first_name ?? "друг"}! ❤️\n\nДобро пожаловать в NAZARETYAN PROMO BOT!\n\nОтправь /help для списка команд.`,
      { reply_markup: keyboard }
    )
  })

  // HELP
  bot.command("help", async (ctx) => {
    await ctx.reply(
      "🤖 NAZARETYAN PROMO BOT\n\n" +
      "/start - Запуск бота\n" +
      "/help - Помощь\n" +
      "/ping - Проверка работы\n" +
      "/id - Твой ID\n" +
      "/promo - Реклама YouTube"
    )
  })

  // PING
  bot.command("ping", (ctx) => ctx.reply("pong ✅ Бот работает!"))

  // ID
  bot.command("id", (ctx) =>
    ctx.reply(`Chat ID: ${ctx.chat.id}\nUser ID: ${ctx.from?.id ?? "unknown"}`)
  )

  // PROMO BUTTON
  bot.callbackQuery("promo", async (ctx) => {
    await ctx.answerCallbackQuery()

    const keyboard = new InlineKeyboard()
      .url("▶ ПОДПИСАТЬСЯ НА YOUTUBE", "https://www.youtube.com/@NAZARETYAN-SERG")

    await ctx.reply(
      "🎵 NAZARETYAN MUSIC 🎵\n\n" +
      "Привет! Подписывайся на мой YouTube-канал!\n\n" +
      "🇦🇲 Армянская музыка\n" +
      "🎧 Новые музыкальные миксы\n" +
      "❤️ Новые видео\n\n" +
      "Буду рад видеть тебя на канале!",
      { reply_markup: keyboard }
    )
  })

  // PROMO COMMAND
  bot.command("promo", async (ctx) => {
    const keyboard = new InlineKeyboard()
      .url("▶ ПОДПИСАТЬСЯ НА YOUTUBE", "https://www.youtube.com/@NAZARETYAN-SERG")

    await ctx.reply(
      "🎵 NAZARETYAN MUSIC 🎵\n\n" +
      "Подписывайся на мой YouTube-канал!\n" +
      "🇦🇲 Армянская музыка и новые видео ❤️",
      { reply_markup: keyboard }
    )
  })

  // TEXT REPLY
  bot.on("message:text", (ctx) => ctx.reply(ctx.message.text))
}
