///|
fn packet_pick(done : (String, String) -> Unit) -> Unit {
  let input = @web.element("input")
  input.set_with_string("type", "file")
  input.set_with_string("multiple", true)
  fn changed() {
    let files = @web.get(input, "files")
    if @web.absent(files) {
      return
    }
    let count : Int32 = files.get_with_string("length")
    if count == 0 {
      return
    }
    let limit = "请选择最多 12 个非空文件，总计不超过 10 MiB。"
    if count > 12 {
      return done("", limit)
    }
    let names = Set([])
    let mut total = 0.0
    let selections : Array[@js.Value] = []
    for i in 0..<count {
      let file : @js.Value = files.get_with_index(i)
      let n : Double = file.get_with_string("size")
      total += n
      if !(n > 0 && total <= 10485760.0) {
        return done("", limit)
      }
      names.insert(@web.text(file, "name"))
      selections.push(file)
    }
    if names.length() != count {
      return done("", "有同名文件，请先区分版本。")
    }
    let result : Array[Json] = []
    fn failed() {
      done("", "无法读取所选文件，请重新选择。")
    }
    fn next(i : Int32) {
      if i == count {
        return done(Json::array(result).stringify(), "")
      }
      let file = selections[i]
      let reader = @web.construct("FileReader", [])
      reader.set_with_string("onerror", @web.val(failed))
      reader.set_with_string(
        "onload",
        @web.val(() => {
          let encoded = @web.text(reader, "result")
          guard encoded.split(",").to_array() is [_, payload] else {
            return failed()
          }
          result.push({
            "name": @web.text(file, "name"),
            "data": payload.to_owned(),
          })
          next(i + 1)
        }),
      )
      if !@web.attempt(
          () => {
            @web.run(reader, "readAsDataURL", [file])
            true
          },
          false,
        ) {
        failed()
      }
    }
    next(0)
  }
  input.set_with_string("onchange", @web.val(changed))
  @web.run(input, "click", [])
}

///|
fn packet_download(name : String, data : String) -> Unit {
  let bytes = @base64.decode(data) catch { _ => return }
  @web.download_blob(
    @web.blob(@web.val(bytes), "application/octet-stream"),
    name,
    delay=10000,
  )
}
