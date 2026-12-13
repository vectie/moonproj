///|
// Local file input only. Source URLs are displayed as text and never fetched.
fn research_pick_file(receive : (String, String) -> Unit) -> Unit {
  @web.pick(
    "__moonprojResearchFileCancel", 8000000, "文件超过 8 MB 读取上限。",
    receive,
  )
}

///|
fn research_cancel_file() -> Unit {
  @web.cancel("__moonprojResearchFileCancel")
}

///|
fn research_download_packet(text : String) -> Unit {
  @web.download(
    text, "text/markdown;charset=utf-8", "moonproj-founder-work-packet.md",
  )
}
