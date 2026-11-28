/*CMD
  command: /verify_join
  help: Verify channel subscription and continue download
  need_reply: false
CMD*/

User.setProperty("channel_verified", true, "boolean");

let pending = User.getProperty("pending_link");

if (pending) {
  Bot.sendMessage("✅ *Verification Successful!*\n\n⏳ *Downloading your Instagram media now...*");

  let baseApi = Bot.getProperty("API_URL") || "https://storebix.serv00.net/instagram";
  let endpoint = baseApi + (baseApi.indexOf("?") === -1 ? "?url=" : "&url=") + encodeURIComponent(pending);

  HTTP.get({
    url: endpoint,
    success: "_on_download",
    error: "_on_error"
  });

  User.setProperty("pending_link", null, "string");
} else {
  Bot.sendMessage("✅ *Channel Verified!* You can now send any Instagram link to download.");
}
