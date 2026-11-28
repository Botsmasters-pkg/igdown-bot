/*CMD
  command: /api_settings
  help: View and configure API settings
  need_reply: false
CMD*/

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ *Access Denied!*");
  return;
}

let apiUrl = Bot.getProperty("API_URL") || "https://storebix.serv00.net/instagram";

let text = 
  "⚙️ *API ENDPOINT SETTINGS*\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "🌐 *Current API URL:*\n`" + apiUrl + "`\n\n" +
  "📌 *Status:* Active & Online\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "To change the API URL to your own server or Vercel app, tap *Change API URL* below:";

Api.sendMessage({
  text: text,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [{ text: "✏️ Change API URL", callback_data: "/setapi" }],
      [{ text: "🔙 Back to Admin Panel", callback_data: "/admin" }]
    ]
  }
});
