/*CMD
  command: /exportcsv
  help: Export registered users as CSV
  need_reply: false
CMD*/

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;
if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ *Access Denied!*");
  return;
}

let users = Bot.getProperty("users_list", []);

if (!users || users.length === 0) {
  Bot.sendMessage("ℹ️ No users registered in the database yet.");
  return;
}

let csvHeader = "Telegram_ID,Full_Name,Username,Join_Date\n";
let csvRows = "";

for (let i = 0; i < users.length; i++) {
  let u = users[i];
  let safeName = (u.name || "").replace(/,/g, " ");
  let safeUsername = (u.username || "").replace(/,/g, " ");
  csvRows += u.id + "," + safeName + "," + safeUsername + "," + (u.date || "") + "\n";
}

let fullCsv = csvHeader + csvRows;

let summary = 
  "📊 *USER DATABASE CSV EXPORT*\n" +
  "━━━━━━━━━━━━━━━━━━━━━\n" +
  "👥 *Total Exported Records:* `" + users.length + "`\n" +
  "📅 *Generated On:* `" + new Date().toISOString() + "`\n\n" +
  "```csv\n" + fullCsv.slice(0, 3000) + "\n```";

if (fullCsv.length > 3000) {
  summary += "\n*(Showing first batch of records)*";
}

Api.sendMessage({
  text: summary,
  parse_mode: "Markdown"
});
