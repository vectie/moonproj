///|
fn work_packet_pick_file(receive : (String, String) -> Unit) -> Unit {
  @web.pick(
    "__moonprojWorkPacketCancel", 262144, "工作简报超过 256 KiB 读取上限。",
    receive,
  )
}

///|
fn work_packet_cancel_file() -> Unit {
  @web.cancel("__moonprojWorkPacketCancel")
}

///|
fn work_packet_download(text : String) -> Unit {
  @web.download(
    text, "application/json;charset=utf-8", "moonproj-work-brief.json",
  )
}
