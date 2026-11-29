/*CMD
  command: /set_footer
  help: Set custom caption and ads footer
  need_reply: true
  answer: 📝 <b>Change Caption &amp; Ads Footer</b>\n━━━━━━━━━━━━━━━━━━━━━\nPlease enter the new footer message to show below downloaded media.\n\nYou can use HTML formatting (e.g. &lt;b&gt;, &lt;i&gt;, channel links, etc.).\n\n<b>Example:</b>\n<code>⚡ Downloaded via @MyBot\n📢 Join @MyChannel for more updates!</code>\n\nSend /cancel to abort.
CMD*/

if (!user) return;

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ <b>Access Denied!</b>", { parse_mode: "HTML" });
  return;
}

let input = (message || "").trim();

if (!input || input === "/cancel") {
  Bot.sendMessage("❌ <b>Cancelled.</b> Keeping current footer.", { parse_mode: "HTML" });
  Bot.run({ command: "/footer_settings" });
  return;
}

Bot.setProperty("caption_footer", input, "string");

Api.sendMessage({
  text: 
    "✅ <b>Caption Footer Updated Successfully!</b>\n" +
    "━━━━━━━━━━━━━━━━━━━━━\n" +
    "📌 <b>New Active Footer:</b>\n\n" +
    input,
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: [
      [{ text: "📝 View Footer Settings", callback_data: "/footer_settings", style: "primary" }],
      [{ text: "🔙 Back to Admin", callback_data: "/admin", style: "success" }]
    ]
  }
});
