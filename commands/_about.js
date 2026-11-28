/*CMD
  command: /about
  help: About the bot
  need_reply: false
CMD*/

let text = 
  "🤖 *Instagram Media Downloader Bot*\n\n" +
  "⚡ *Platform:* Bots.Business\n" +
  "📥 *Features:* Fast Reels & Posts Downloader\n" +
  "🚀 Clean & Lightweight BJS Code.";

Api.sendMessage({
  text: text,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [{ text: "🔙 Back to Menu", callback_data: "/start" }]
    ]
  }
});

