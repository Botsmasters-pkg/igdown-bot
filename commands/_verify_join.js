/*CMD
  command: /verify_join
  help: Verify channel subscription and continue download
  need_reply: false
CMD*/

User.setProperty("channel_verified", true, "boolean");

let pending = User.getProperty("pending_link");

if (pending) {
  let apiUrl = Bot.getProperty("API_URL");

  if (!apiUrl) {
    Bot.sendMessage(
      "⚠️ *API Backend Not Configured!*\n━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
      "Admin needs to set the download API backend URL using:\n`/setapi https://your-vercel-domain.vercel.app/api`"
    );
    return;
  }

  Bot.sendMessage("✅ *Verification Successful!*\n\n⏳ *Downloading your Instagram media now...*");

  let sep = apiUrl.indexOf("?") === -1 ? "?url=" : "&url=";
  let fullUrl = apiUrl + sep + encodeURIComponent(pending);

  HTTP.get({
    url: fullUrl,
    success: "_on_download",
    error: "_on_error"
  });

  User.setProperty("pending_link", null, "string");
} else {
  Bot.sendMessage("✅ *Channel Verified!* You can now send any Instagram link to download.");
}
