///|
fn download_blob(blob : @dom.Blob, filename : String) -> Unit {
  @web.download_blob(@web.val(blob), filename, attach=true, delay=0)
}

///|
fn download_text(text : String, filename : String) -> Unit {
  @web.download_blob(
    @web.blob(@web.val(text), "text/csv;charset=utf-8"),
    filename,
    attach=true,
    delay=0,
  )
}

///|
fn read_file_input_text(input_id : String, callback : (String) -> Unit) -> Unit {
  @web.read_text(@web.by_id(input_id), callback)
}

///|
fn import_nonce() -> String {
  @web.nonce()
}
