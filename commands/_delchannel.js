/*CMD
  command: /delchannel
  help: Remove a mandatory channel
  need_reply: false
CMD*/

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ *Access Denied!*");
  return;
}

let channel = params ? params.trim() : "";

if (!channel) {
  Bot.sendMessage("❌ Please specify the channel to remove.\n\n*Usage:*\n`/delchannel @channel_username`");
  return;
}

let channels = Bot.getProperty("channels", []);
let index = channels.indexOf(channel);

if (index === -1) {
  Bot.sendMessage("❌ Channel `" + channel + "` was not found in the list.");
  return;
}

channels.splice(index, 1);
Bot.setProperty("channels", channels, "json");

Bot.sendMessage("🗑️ *Channel Removed!*\n\nChannel `" + channel + "` has been removed from mandatory channels.");
