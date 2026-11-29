/*CMD
  command: /save_status_msg
  help: Save status message ID for auto-deletion
  need_reply: false
CMD*/

var msgId = null;

if (typeof options !== "undefined" && options) {
  if (options.result && options.result.message_id) {
    msgId = options.result.message_id;
  } else if (options.message_id) {
    msgId = options.message_id;
  }
}

if (!msgId && typeof content !== "undefined" && content) {
  try {
    var parsed = JSON.parse(content);
    if (parsed.result && parsed.result.message_id) {
      msgId = parsed.result.message_id;
    }
  } catch (e) {}
}

if (msgId && user) {
  User.setProperty("last_status_msg_id", msgId, "integer");
}
