/*CMD
  command: /start
  help: Start the bot
  need_reply: false
CMD*/

let name = user.first_name || "Friend";

let text = 
  "👋 *Hello " + name + "!*\n\n" +
  "Welcome to *Instagram Downloader Bot* 📥\n\n" +
  "Send me any public Instagram link:\n" +
  "• 🎥 *Reels*\n" +
  "• 📸 *Photos / Posts*\n" +
  "• 📺 *IGTV / Videos*\n\n" +
  "👉 *Just paste and send the link here!*";

let buttons = [
  [
    { text: "📖 Help", callback_data: "/help", style: "primary" },
    { text: "ℹ️ About", callback_data: "/about", style: "primary" }
  ]
];

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid == adminId || user.telegramid == 8710308658) {
  buttons.push([{ text: "👑 Pro Admin Panel", callback_data: "/admin", style: "success" }]);
}

Api.sendMessage({
  text: text,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: buttons
  }
});
