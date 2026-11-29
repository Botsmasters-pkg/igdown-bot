/*CMD
  command: /set_help_admin
  help: Change Help contact admin username
  need_reply: true
  answer: 🆘 <b>Change Help Admin Username</b>\n━━━━━━━━━━━━━━━━━━━━━\nPlease enter the Telegram username for the Help contact button.\n\n<b>Default:</b> <code>@botadminshere</code>\n\n<b>Example input:</b>\n<code>@botadminshere</code> or <code>botadminshere</code>\n\n💡 Send <code>/reset</code> to revert to default, or /cancel to abort.
CMD*/

if (!user) return;

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ <b>Access Denied!</b>", { parse_mode: "HTML" });
  return;
}

let input = (message || "").trim();

if (!input || input === "/cancel") {
  Bot.sendMessage("❌ <b>Cancelled.</b> Keeping current Help Admin username.", { parse_mode: "HTML" });
  Bot.run({ command: "/admin" });
  return;
}

let newUsername = "@botadminshere";
if (input === "/reset") {
  Bot.setProperty("help_admin_username", "@botadminshere", "string");
} else {
  let cleanUser = input.replace(/^@/, "").replace(/https?:\/\/t\.me\//, "").trim();
  newUsername = "@" + cleanUser;
  Bot.setProperty("help_admin_username", newUsername, "string");
}

let cleanDisplay = newUsername.replace(/^@/, "");

Api.sendMessage({
  text: 
    "✅ <b>Help Admin Username Updated!</b>\n" +
    "━━━━━━━━━━━━━━━━━━━━━\n" +
    "👤 <b>Target Handle:</b> <code>" + newUsername + "</code>\n" +
    "🔘 <b>Button Name:</b> <code>CLICK HERE</code> (style: primary)\n" +
    "🔗 <b>Target URL:</b> https://t.me/" + cleanDisplay,
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: [
      [{ text: "📖 View /help Button", callback_data: "/help", style: "primary" }],
      [{ text: "🔙 Back to Admin", callback_data: "/admin", style: "success" }]
    ]
  }
});
