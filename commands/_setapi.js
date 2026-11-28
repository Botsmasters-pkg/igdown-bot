/*CMD
  command: /setapi
  help: Change API URL interactively
  need_reply: true
  answer: ⚙️ *Change API URL*\n━━━━━━━━━━━━━━━━━━━━━\nPlease enter the new API URL starting with `http://` or `https://`:\n\nSend /cancel to keep current URL.
CMD*/

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ *Access Denied!*");
  return;
}

let input = (message || "").trim();

if (!input || input === "/cancel") {
  Bot.sendMessage("❌ *Cancelled.* Keeping current API URL.");
  Bot.run({ command: "/api_settings" });
  return;
}

if (!input.startsWith("http://") && !input.startsWith("https://")) {
  Bot.sendMessage("❌ Invalid URL. URL must start with `http://` or `https://`\n\nPlease try again or send /cancel.");
  Bot.run({ command: "/setapi" });
  return;
}

if (input.endsWith("/")) {
  input = input.slice(0, -1);
}

Bot.setProperty("API_URL", input, "string");

Api.sendMessage({
  text: "✅ *API URL Updated Successfully!*\n━━━━━━━━━━━━━━━━━━━━━\n🌐 *New Endpoint:* `" + input + "`",
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [{ text: "⚙️ View API Settings", callback_data: "/api_settings" }],
      [{ text: "🔙 Back to Admin", callback_data: "/admin" }]
    ]
  }
});
