/*CMD
  command: /toggle_maintenance
  help: Toggle maintenance mode on or off
  need_reply: false
CMD*/

if (!user) return;

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ <b>Access Denied!</b>", { parse_mode: "HTML" });
  return;
}

let isMaint = Bot.getProperty("maintenance_mode", false);
let newMaint = !isMaint;
Bot.setProperty("maintenance_mode", newMaint, "boolean");

let statusText = newMaint 
  ? "🔴 <b>Maintenance Mode ENABLED!</b>\n\nRegular users will now see a maintenance notice when attempting to download media."
  : "🟢 <b>Maintenance Mode DISABLED!</b>\n\nThe bot is now fully active and open for all users.";

Api.sendMessage({
  text: statusText,
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: [
      [{ text: "👑 Back to Admin Panel", callback_data: "/admin", style: "primary" }]
    ]
  }
});
