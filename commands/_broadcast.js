/*CMD
  command: /broadcast
  help: Broadcast message to all users
  need_reply: false
CMD*/

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ *Access Denied!*");
  return;
}

let broadcastText = params ? params.trim() : "";

if (!broadcastText) {
  Bot.sendMessage(
    "📣 *Broadcast System:*\n\n" +
    "Send a message to all users who have started the bot.\n\n" +
    "*Usage:*\n`/broadcast Your announcement message here...`"
  );
  return;
}

Bot.sendMessage("⏳ *Broadcasting message to all users... Please wait.*");

Bot.runAll({
  command: "/broadcast_item",
  for_chats: "private-chats",
  options: { message: broadcastText }
});

Bot.sendMessage("✅ *Broadcast triggered successfully!*\nMessage will be delivered to all private chats.");
