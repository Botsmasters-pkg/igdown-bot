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

let apiUrl = Bot.getProperty("API_URL") || "Built-in High-Speed Engine (SnapVideo)";

let text = 
  "⚙️ *API ENGINE SETTINGS*\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "🌐 *Active Engine:*\n`" + apiUrl + "`\n\n" +
  "📌 *Status:* Active & Working natively in Bots.Business\n" +
  "⚡ *No external Vercel or server required!*\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "If you want to use a custom API backend, tap *Change to Custom API* below, or tap *Reset to Built-in* to use the default engine.";

Api.sendMessage({
  text: text,
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [{ text: "✏️ Change to Custom API", callback_data: "/setapi", style: "primary" }],
      [{ text: "🔄 Reset to Built-in Engine", callback_data: "/resetapi", style: "danger" }],
      [{ text: "🔙 Back to Admin Panel", callback_data: "/admin", style: "success" }]
    ]
  }
});
