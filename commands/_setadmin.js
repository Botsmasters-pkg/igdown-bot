/*CMD
  command: /setadmin
  help: Change or transfer Admin ID
  need_reply: false
CMD*/

let currentAdmin = Bot.getProperty("ADMIN_ID") || 8710308658;

if (currentAdmin && user.telegramid != currentAdmin && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ *Access Denied!* Only the current Admin can transfer admin ownership.");
  return;
}

let newAdminId = params ? params.trim() : "";

if (!newAdminId) {
  Bot.sendMessage("ℹ️ Current Admin ID: `" + (currentAdmin || "8710308658") + "`\n\nTo change, use:\n`/setadmin NEW_TELEGRAM_ID`");
  return;
}

Bot.setProperty("ADMIN_ID", parseInt(newAdminId), "integer");
Bot.sendMessage("✅ *Admin ID successfully updated to:* `" + newAdminId + "`");
