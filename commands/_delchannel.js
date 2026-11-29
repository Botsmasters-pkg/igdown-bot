/*CMD
  command: /delchannel
  help: Delete channel by index or name
  need_reply: false
CMD*/

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ *Access Denied!*");
  return;
}

let target = (params || "").trim();

let rawChannels = Bot.getProperty("channels", []);

if (!target) {
  Bot.sendMessage("❌ Please specify the channel index or name to remove.");
  Bot.run({ command: "/channels" });
  return;
}

let removedName = "";
let asIndex = parseInt(target);

if (!isNaN(asIndex) && asIndex >= 0 && asIndex < rawChannels.length) {
  let item = rawChannels[asIndex];
  removedName = typeof item === "string" ? item : (item.name || "Channel");
  rawChannels.splice(asIndex, 1);
} else {
  let foundIdx = -1;
  for (let i = 0; i < rawChannels.length; i++) {
    let c = rawChannels[i];
    let cName = typeof c === "string" ? c : c.name;
    if (cName.toLowerCase() === target.toLowerCase()) {
      foundIdx = i;
      removedName = cName;
      break;
    }
  }
  if (foundIdx !== -1) {
    rawChannels.splice(foundIdx, 1);
  } else {
    Bot.sendMessage("❌ Channel `" + target + "` not found.");
    Bot.run({ command: "/channels" });
    return;
  }
}

Bot.setProperty("channels", rawChannels, "json");

Api.sendMessage({
  text: "🗑️ *Channel Deleted Successfully!*\n━━━━━━━━━━━━━━━━━━━━━\nRemoved: `" + removedName + "`",
  parse_mode: "Markdown",
  reply_markup: {
    inline_keyboard: [
      [{ text: "📢 View Channels List", callback_data: "/channels", style: "primary" }],
      [{ text: "🔙 Back to Admin", callback_data: "/admin", style: "success" }]
    ]
  }
});
