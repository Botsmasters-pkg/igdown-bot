/*CMD
  command: /setapi
  help: Configure custom API endpoint
  need_reply: false
CMD*/

let newUrl = params ? params.trim() : "";

if (!newUrl) {
  let current = Bot.getProperty("API_URL") || "https://storebix.serv00.net/instagram";
  Bot.sendMessage(
    "⚙️ *Current API URL:*\n`" + current + "`\n\n" +
    "To change it, send:\n`/setapi https://your-api-domain.com`"
  );
  return;
}

if (!newUrl.startsWith("http://") && !newUrl.startsWith("https://")) {
  Bot.sendMessage("❌ URL must start with `http://` or `https://`");
  return;
}

if (newUrl.endsWith("/")) {
  newUrl = newUrl.slice(0, -1);
}

Bot.setProperty("API_URL", newUrl, "string");
Bot.sendMessage("✅ *API URL set to:*\n`" + newUrl + "`");
