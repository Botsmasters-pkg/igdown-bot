/*CMD
  command: /broadcast
  help: Send broadcast message to all users
  need_reply: true
  answer: 📣 *Broadcast Announcement*\n━━━━━━━━━━━━━━━━━━━━━\nPlease send the announcement message you want to broadcast to ALL bot users.\n\n*(You can use Markdown text)*\n\nSend /cancel to abort.
CMD*/

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ *Access Denied!*");
  return;
}

let input = (message || "").trim();

if (!input || input === "/cancel") {
  Bot.sendMessage("❌ *Broadcast Cancelled.*");
  Bot.run({ command: "/admin" });
  return;
}

Bot.sendMessage("⏳ *Broadcasting message to all users... Please wait.*");

Bot.runAll({
  command: "/broadcast_item",
  for_chats: "private-chats",
  options: { message: input }
});

Api.sendMessage({
  text: "✅ *Broadcast Initiated Successfully!*\n━━━━━━━━━━━━━━━━━━━━━\nYour announcement is being delivered in the background to all registered users.",
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [{ text: "🔙 Back to Admin Panel", callback_data: "/admin", style: "success" }]
    ]
  }
});
