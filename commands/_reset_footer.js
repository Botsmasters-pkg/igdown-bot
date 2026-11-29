/*CMD
  command: /reset_footer
  help: Reset caption footer to default
  need_reply: false
CMD*/

if (!user) return;

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ <b>Access Denied!</b>", { parse_mode: "HTML" });
  return;
}

let defaultFooter = "⚡ <b>Fast Instagram Downloader</b>";
Bot.setProperty("caption_footer", defaultFooter, "string");

Api.sendMessage({
  text: 
    "✅ <b>Caption Footer Reset to Default!</b>\n" +
    "━━━━━━━━━━━━━━━━━━━━━\n" +
    "📌 <b>Active Footer:</b>\n\n" +
    defaultFooter,
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: [
      [{ text: "📝 View Footer Settings", callback_data: "/footer_settings", style: "primary" }],
      [{ text: "🔙 Back to Admin", callback_data: "/admin", style: "success" }]
    ]
  }
});
