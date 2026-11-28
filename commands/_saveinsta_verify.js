/*CMD
  command: _saveinsta_verify
  help: Step 2: Verify request and trigger search
  need_reply: false
CMD*/

var data;
try {
  data = JSON.parse(content);
} catch (e) {
  Bot.sendMessage("❌ Verification failed. Please try again.");
  return;
}

if (!data || !data.token) {
  Bot.sendMessage("❌ Media not found or account is private.");
  return;
}

let cftoken = data.token;
let kExp = User.getProperty("k_exp");
let kToken = User.getProperty("k_token");
let targetUrl = User.getProperty("target_ig_url");

let postBody = 
  "k_exp=" + encodeURIComponent(kExp) +
  "&k_token=" + encodeURIComponent(kToken) +
  "&q=" + encodeURIComponent(targetUrl) +
  "&t=media&lang=en&v=v2&cftoken=" + encodeURIComponent(cftoken);

HTTP.post({
  url: "https://saveinsta.to/api/ajaxSearch",
  headers: {
    "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
    "Origin": "https://saveinsta.to",
    "Referer": "https://saveinsta.to/en/video",
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
  },
  body: postBody,
  success: "_saveinsta_result",
  error: "_on_error"
});
