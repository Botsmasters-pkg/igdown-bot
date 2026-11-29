/*CMD
  command: /admin
  help: Pro Admin Control Panel
  need_reply: false
CMD*/

if (!user) return;

let adminId = Bot.getProperty("ADMIN_ID") || 8710308658;

if (user.telegramid != adminId && user.telegramid != 8710308658) {
  Bot.sendMessage("⛔ <b>Access Denied!</b> You are not authorized to access the Admin Panel.", { parse_mode: "HTML" });
  return;
}

if (!Bot.getProperty("ADMIN_ID")) {
  Bot.setProperty("ADMIN_ID", 8710308658, "integer");
}

let totalUsers = Bot.getProperty("total_users", 0);
let totalDownloads = Bot.getProperty("total_downloads", 0);
let channels = Bot.getProperty("channels", []);
let apiUrl = Bot.getProperty("API_URL") || "Built-in High-Speed Engine (SnapVideo)";
let defaultUsernames = "@codevexa @TOXIC_ADMINN";
let supportUsers = Bot.getProperty("support_usernames") || defaultUsernames;
let helpAdmin = Bot.getProperty("help_admin_username") || "@botadminshere";
let isMaint = Bot.getProperty("maintenance_mode", false);

let defaultFooter = "⚡ Fast Instagram Downloader";
let activeFooter = Bot.getProperty("caption_footer") || defaultFooter;
let footerSnippet = activeFooter;
while (footerSnippet.indexOf("<") !== -1 && footerSnippet.indexOf(">") !== -1) {
  var fs = footerSnippet.indexOf("<");
  var fe = footerSnippet.indexOf(">");
  if (fe > fs) {
    footerSnippet = footerSnippet.substring(0, fs) + footerSnippet.substring(fe + 1);
  } else {
    break;
  }
}
footerSnippet = footerSnippet.trim();
if (footerSnippet.length > 25) {
  footerSnippet = footerSnippet.substring(0, 25) + "...";
}

// Count public vs private
let publicCount = 0;
let privateCount = 0;
for (let i = 0; i < channels.length; i++) {
  let c = channels[i];
  if (c && c.type === "private") {
    privateCount++;
  } else {
    publicCount++;
  }
}

let maintBadge = isMaint ? "🔴 <b>ON</b> (Bot Paused for Users)" : "🟢 <b>OFF</b> (Live & Active)";

let adminText =
  "👑 <b>PRO ADMIN CONTROL PANEL</b>\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "🆔 <b>Admin ID:</b> <code>8710308658</code>\n" +
  "👥 <b>Total Registered Users:</b> <code>" + totalUsers + "</code>\n" +
  "📥 <b>Total Downloads Served:</b> <code>" + totalDownloads + "</code>\n" +
  "📢 <b>Channels Active:</b> <code>" + channels.length + "</code> (📢 Public: " + publicCount + " | 🔒 Private: " + privateCount + ")\n" +
  "🛠️ <b>Maintenance Mode:</b> " + maintBadge + "\n" +
  "🌐 <b>API Engine:</b> <code>" + apiUrl + "</code>\n" +
  "👤 <b>Support Handle(s):</b> <code>" + supportUsers + "</code>\n" +
  "🆘 <b>Help Admin Handle:</b> <code>" + helpAdmin + "</code>\n" +
  "📝 <b>Caption Footer:</b> <code>" + footerSnippet + "</code>\n" +
  "━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
  "⚡ <b>Control Center — Choose an action below:</b>";

let maintBtn = isMaint
  ? { text: "🟢 Turn Maintenance OFF", callback_data: "/toggle_maintenance", style: "success" }
  : { text: "🔴 Turn Maintenance ON", callback_data: "/toggle_maintenance", style: "danger" };

let keyboard = [
  [
    { text: "📢 Channels Manager", callback_data: "/channels", style: "primary" },
    { text: "📣 Broadcast Message", callback_data: "/broadcast", style: "primary" }
  ],
  [
    { text: "➕ Add Public Channel", callback_data: "/add_public_channel", style: "success" },
    { text: "🔒 Add Private Channel", callback_data: "/add_private_channel", style: "success" }
  ],
  [
    maintBtn,
    { text: "📊 Export Users CSV", callback_data: "/exportcsv", style: "primary" }
  ],
  [
    { text: "🆘 Change Help Admin", callback_data: "/set_help_admin", style: "primary" },
    { text: "💬 Support Msg Settings", callback_data: "/error_settings", style: "primary" }
  ],
  [
    { text: "📝 Caption / Ads Footer", callback_data: "/footer_settings", style: "primary" },
    { text: "⚙️ API Engine Settings", callback_data: "/api_settings", style: "primary" }
  ],
  [
    { text: "🔄 Refresh Stats", callback_data: "/admin", style: "success" }
  ]
];

Api.sendMessage({
  text: adminText,
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: keyboard
  }
});
