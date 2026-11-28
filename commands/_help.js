/*CMD
  command: /help
  help: Help instructions
  need_reply: false
CMD*/

let text = 
  "📖 *How to Use This Bot:*\n\n" +
  "1️⃣ Copy any public Instagram link (Reel, Post, or Video).\n" +
  "2️⃣ Paste and send the link in this chat.\n" +
  "3️⃣ Bot will automatically download and send you the media!\n\n" +
  "⚠️ *Note:* Only *public* accounts are supported.";

Api.sendMessage({
  text: text,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [{ text: "🔙 Back to Menu", callback_data: "/start" }]
    ]
  }
});

