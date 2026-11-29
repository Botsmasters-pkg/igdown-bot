/*CMD
  command: /about
  help: About the bot
  need_reply: false
CMD*/

if (!user) return;

let text = 
  "📖 <b>How to Use This Bot:</b>\n\n" +
  "1️⃣ Copy any public Instagram link (Reel, Post, or Video).\n" +
  "2️⃣ Paste and send the link in this chat.\n" +
  "3️⃣ Bot will automatically download and send you the media!\n\n" +
  "⚠️ <b>Note:</b> Only public accounts are supported.";

Api.sendMessage({
  text: text,
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: [
      [{ text: "🔙 Back to Menu", callback_data: "/start", style: "primary" }]
    ]
  }
});
