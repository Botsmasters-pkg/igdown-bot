/*CMD
  command: /addchannel
  help: Add a mandatory channel
  need_reply: false
CMD*/

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ *Access Denied!*");
  return;
}

let channel = params ? params.trim() : "";

if (!channel) {
  Bot.sendMessage(
    "📢 *Add Channel:*\n\n" +
    "Please specify the channel username with `@`.\n\n" +
    "*Usage:*\n`/addchannel @mychannel`"
  );
  return;
}

if (!channel.startsWith("@") && !channel.startsWith("-100")) {
  Bot.sendMessage("❌ Channel username must start with `@` (e.g. `@mychannel`).");
  return;
}

let channels = Bot.getProperty("channels", []);

if (channels.indexOf(channel) !== -1) {
  Bot.sendMessage("⚠️ Channel `" + channel + "` is already in the list!");
  return;
}

channels.push(channel);
Bot.setProperty("channels", channels, "json");

Bot.sendMessage("✅ *Channel Added Successfully!*\n\nChannel: `" + channel + "`\nUsers must join this channel before downloading media.");
