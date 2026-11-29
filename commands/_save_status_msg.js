/*CMD
  command: /save_status_msg
  help: Save status message ID for auto-deletion
  need_reply: false
CMD*/

if (options && options.result && options.result.message_id) {
  User.setProperty("last_status_msg_id", options.result.message_id, "integer");
}
