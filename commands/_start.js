/*CMD
  command: /start
  help: Start the bot
  need_reply: false
CMD*/

if (!user) return;

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
let isAdmin = (user.telegramid == adminId || user.telegramid == 8710308658);
let isMaint = Bot.getProperty("maintenance_mode", false);

if (isMaint && !isAdmin) {
  Bot.sendMessage(
    "🛠️ <b>Bot Under Maintenance</b>\n" +
    "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
    "We are currently upgrading our systems to provide you with a faster download experience!\n\n" +
    "⏳ <i>Please check back in a little while. Thank you for your patience!</i>",
    { parse_mode: "HTML" }
  );
  return;
}

let name = user.first_name || "Friend";

let text = 
  "👋 *Hello " + name + "!*\n\n" +
  "Welcome to *Instagram Downloader Bot* 📥\n\n" +
  "Send me any public Instagram link:\n" +
  "• 🎥 *Reels*\n" +
  "• 📸 *Photos / Posts*\n" +
  "• 📺 *IGTV / Videos*\n\n" +
  "👉 *Just paste and send the link here!*";

let botUsername = (bot && bot.name) ? bot.name.replace(/^@/, "") : "InstagramDownloaderBot";
let shareText = encodeURIComponent("🔥 Fast & Free Instagram Reels Downloader Bot! Try it here:");
let shareUrl = "https://t.me/share/url?url=" + encodeURIComponent("https://t.me/" + botUsername) + "&text=" + shareText;

let buttons = [
  [
    { text: "📖 Help", callback_data: "/help", style: "primary" },
    { text: "ℹ️ About", callback_data: "/about", style: "primary" }
  ],
  [
    { text: "📲 Share with Friends", url: shareUrl, style: "success" }
  ]
];

if (isAdmin) {
  buttons.push([{ text: "👑 Pro Admin Panel", callback_data: "/admin", style: "success" }]);
}

Api.sendMessage({
  text: text,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: buttons
  }
});
