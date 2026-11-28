/*CMD
  command: /setadmin
  help: Change or transfer Admin ID
  need_reply: false
CMD*/

let currentAdmin = Bot.getProperty("ADMIN_ID");

if (currentAdmin && user.telegramid != currentAdmin) {
  Bot.sendMessage("⛔ *Access Denied!* Only the current Admin can transfer admin ownership.");
  return;
}

let newAdminId = params ? params.trim() : "";

if (!newAdminId) {
  Bot.sendMessage("ℹ️ Current Admin ID: `" + (currentAdmin || "Not set") + "`\n\nTo change, use:\n`/setadmin NEW_TELEGRAM_ID`");
  return;
}

Bot.setProperty("ADMIN_ID", parseInt(newAdminId), "integer");
Bot.sendMessage("✅ *Admin ID successfully updated to:* `" + newAdminId + "`");
